function createLabVoting({ panel, scenario, approach, labels }) {
  const endpoint = panel.dataset.votesEndpoint.trim();
  if (!endpoint) return null;

  const button = panel.querySelector("button");
  const status = panel.querySelector(".vote-status");
  const results = panel.querySelector(".vote-results");
  const totalLabel = panel.querySelector(".vote-total");
  const resultList = panel.querySelector("ul");
  const storageKey = "acrossai-lab-voter";
  const number = new Intl.NumberFormat();
  let currentVote = null;
  let loading = null;
  let saving = false;

  function updateButton() {
    button.disabled = saving || currentVote === approach();
    button.textContent = saving ? "Saving…" : currentVote ? "Change my vote" : "Vote for this approach";
    if (!saving && currentVote === approach()) button.textContent = "Vote saved";
  }

  async function request(key, token, choice, signal) {
    const url = new URL(endpoint, window.location.href);
    url.searchParams.set("scenario", key);
    const headers = token ? { "X-Lab-Voter": token } : {};
    if (choice) headers["Content-Type"] = "application/json";
    const response = await fetch(url, {
      method: choice ? "PUT" : "GET",
      headers,
      body: choice ? JSON.stringify({ choice }) : undefined,
      signal,
    });
    if (!response.ok) throw new Error("Vote service unavailable");
    return response.json();
  }

  function render(key, { counts, choice }) {
    const entries = Object.entries(labels(key));
    const total = entries.reduce((sum, [id]) => sum + counts[id], 0);
    currentVote = choice;
    status.textContent = choice ? `Your vote: ${labels(key)[choice]}.` : "";
    totalLabel.textContent = `· ${number.format(total)} ${total === 1 ? "vote" : "votes"}`;
    resultList.replaceChildren(...entries.map(([id, label]) => {
      const votes = counts[id];
      const row = document.createElement("li");
      const text = document.createElement("div");
      const count = document.createElement("span");
      const bar = document.createElement("span");
      const fill = document.createElement("span");
      text.className = "vote-result-label";
      count.textContent = number.format(votes);
      text.append(label, count);
      bar.className = "vote-bar";
      bar.setAttribute("aria-hidden", "true");
      fill.style.width = `${total ? votes / total * 100 : 0}%`;
      bar.append(fill);
      row.append(text, bar);
      return row;
    }));
    results.hidden = false;
    updateButton();
  }

  async function load() {
    loading?.abort();
    const query = new AbortController();
    loading = query;
    const key = scenario();
    currentVote = null;
    results.hidden = true;
    status.textContent = "Loading community votes…";
    updateButton();

    try {
      let token;
      try { token = localStorage.getItem(storageKey); } catch { /* Results are public. */ }
      const snapshot = await request(key, token, null, query.signal);
      if (!query.signal.aborted) render(key, snapshot);
    } catch {
      if (!query.signal.aborted) status.textContent = "Community votes are temporarily unavailable.";
    }
  }

  button.addEventListener("click", async () => {
    const key = scenario();
    const choice = approach();
    let token;
    try {
      token = localStorage.getItem(storageKey) || crypto.randomUUID();
      localStorage.setItem(storageKey, token);
    } catch {
      status.textContent = "Voting needs browser storage to remember your choice.";
      return;
    }

    loading?.abort();
    saving = true;
    status.textContent = "";
    updateButton();
    try {
      const snapshot = await request(key, token, choice, AbortSignal.timeout(12000));
      if (scenario() === key) {
        loading?.abort();
        render(key, snapshot);
      }
    } catch {
      if (scenario() === key) {
        loading?.abort();
        status.textContent = "We couldn’t confirm your vote. Try again.";
      }
    } finally {
      saving = false;
      updateButton();
    }
  });

  panel.hidden = false;
  return { load, updateButton };
}
