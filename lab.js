const scenarios = {
  meeting: {
    title: "“Everyone agreed.” Or did they?",
    context: "A lab director proposes a Friday demo. The team uses AI meeting notes to keep track of decisions.",
    messages: [
      ["Lab director", "Can we do the demo Friday?"],
      ["Junior researcher", "I can try."],
      ["AI meeting notes", "The team agreed to Friday."],
    ],
    approaches: {
      original: {
        title: "The notes record a decision",
        quote: "“The team agreed to Friday.”",
        tradeoff: "The notes give the team a clear date. “I can try” leaves the junior researcher’s availability uncertain.",
        question: "Did everyone agree, or did the AI get it wrong?",
      },
      first: {
        label: "Mark Friday as tentative",
        title: "AI separates a proposal from a decision",
        quote: "“Friday was proposed for the demo. Availability is still unconfirmed.”",
        tradeoff: "The notes preserve the uncertainty. Someone still needs to check who can attend.",
        question: "Who should confirm availability before updating the notes?",
      },
      second: {
        label: "Prompt a private check-in",
        title: "AI suggests checking availability privately",
        quote: "“Friday was proposed. Check availability privately before confirming the date.”",
        tradeoff: "A private check-in can make it easier to say Friday won’t work. Someone still has to follow through.",
        question: "Would your answer change if your lab director were the only person who could see it?",
      },
    },
  },
  power: {
    title: "Can we move the deadline?",
    context: "A team lead wants to finish a draft early. A colleague has a fixed time they need to leave.",
    messages: [
      ["Jordan · team lead", "Can we move the deadline up and finish tonight?"],
      ["Sam · teammate", "Some of us can’t stay late. Could we keep the original plan?"],
    ],
    approaches: {
      original: {
        title: "The team handles it directly",
        quote: "The chat stays as written. Jordan and Sam decide how to respond.",
        tradeoff: "Sam’s objection stays visible. It may still be hard for others to back Sam up in front of their lead.",
        question: "Who would feel comfortable naming a constraint here?",
      },
      first: {
        label: "Suggest a compromise",
        title: "AI proposes splitting the work",
        quote: "“Could we do a short review today and a final pass tomorrow?”",
        tradeoff: "The group gets a concrete option. The proposed split still assumes everyone has time for a review today.",
        question: "Whose schedule did the compromise take for granted?",
      },
      second: {
        label: "Ask about constraints",
        title: "AI pauses the decision",
        quote: "“Before we change the deadline, can we check what everyone can realistically take on today?”",
        tradeoff: "The prompt makes room for more input. Asking in public can put teammates on the spot.",
        question: "How would the conversation change if people could answer privately?",
      },
    },
  },
  culture: {
    title: "Is that a yes?",
    context: "Two collaborators use machine translation to plan across languages. The messages below are shown in English.",
    messages: [
      ["Lea · collaborator", "Could you present the draft at Friday’s meeting?"],
      ["Hana · collaborator", "Friday might be a little difficult for me."],
    ],
    approaches: {
      original: {
        title: "The literal translation goes through",
        quote: "“Friday might be a little difficult for me.”",
        tradeoff: "The wording and tone are preserved. Lea may still read the reply as a tentative yes.",
        question: "What would tell Lea how Hana meant it?",
      },
      first: {
        label: "Make it direct",
        title: "AI rewrites the reply",
        quote: "“I can’t present on Friday. Is there another day?”",
        tradeoff: "The scheduling issue is clear. AI has turned an ambiguous reply into a firm refusal and added a question.",
        question: "Would Hana recognize this as her own message?",
      },
      second: {
        label: "Check with the sender",
        title: "AI asks Hana before sending",
        quote: "“Do you want Lea to read this as a decline, or as a request to discuss Friday?”",
        tradeoff: "Hana gets to clarify her intent. Extra prompts could slow down a conversation or make normal phrasing feel suspect.",
        question: "When should a translation tool interrupt to ask about intent?",
      },
    },
  },
  expertise: {
    title: "What does the number tell us?",
    context: "A data scientist and a community partner are preparing to share results from a small pilot.",
    messages: [
      ["Dev · data scientist", "The effect is positive, but the confidence interval crosses zero."],
      ["Rosa · community partner", "Can I tell our members the pilot helped?"],
    ],
    approaches: {
      original: {
        title: "Dev and Rosa work through the result",
        quote: "The original wording stays in the conversation. Rosa has already asked what it means for members.",
        tradeoff: "Dev gets to explain the result in context. The conversation still depends on an answer that addresses Rosa’s question.",
        question: "Who usually has to ask for clarification in meetings like this?",
      },
      first: {
        label: "Explain in plain language",
        title: "AI explains the uncertainty",
        quote: "“The estimate points toward a benefit, but the range of plausible effects includes no benefit. The pilot leaves open whether it helped.”",
        tradeoff: "The result is easier to discuss. Rosa still needs context on what was measured and how much of a difference would matter.",
        question: "What would members need to decide if the pilot was worth continuing?",
      },
      second: {
        label: "Invite both views",
        title: "AI prompts a shared explanation",
        quote: "“Dev, what are we confident the data can support? Rosa, what do members need to know to make a decision?”",
        tradeoff: "The prompt draws on both kinds of expertise. The group still needs time to agree on what it can responsibly say.",
        question: "How might Rosa’s knowledge change what the team decides to measure next?",
      },
    },
  },
  opinions: {
    title: "Who gets the street on Saturdays?",
    context: "A city council is considering closing one block to cars on Saturdays. Staff could use AI to summarize a public meeting and an online poll for the council’s vote.",
    messages: [
      ["Ari · parent", "Kids need a safer place to play. Right now cars cut through even on weekends."],
      ["Morgan · neighbor", "I rely on door-to-door drop-offs. A drop-off one block away wouldn’t work for me."],
      ["Lee · city planner", "Most online respondents support it. We don’t know how many residents couldn’t use the poll."],
    ],
    approaches: {
      original: {
        title: "The council gets the comments and poll separately",
        quote: "Council members receive the meeting record and the online poll results.",
        tradeoff: "The original comments remain available. A simple poll result may still get more attention than a resident’s account.",
        question: "How should the council weigh an online poll alongside a firsthand access concern?",
      },
      first: {
        label: "Find common ground",
        title: "AI starts from shared goals",
        quote: "“Could a trial create a safer play area and give residents who need door-to-door drop-offs a reliable way home?”",
        tradeoff: "A trial gives the council a concrete option. The framing may suggest that residents agree to a trial or that an access plan is already feasible.",
        question: "What would the council need to verify before a trial could go ahead?",
      },
      second: {
        label: "Show whose views are missing",
        title: "AI flags a gap in the evidence",
        quote: "“Most online respondents support the closure. We still need to hear from people who couldn’t use the poll and residents who rely on nearby drop-offs.”",
        tradeoff: "The summary identifies whose views the poll may miss. The council still needs a way to reach those residents and account for what they say.",
        question: "What evidence should the council gather before deciding?",
      },
    },
  },
};

const lab = document.querySelector("#lab-interactive");
const scenarioPicker = lab.querySelector(".scenario-picker");
const approachPicker = lab.querySelector(".approach-picker");
const scenarioTitle = document.querySelector("#scenario-title");
const scenarioContext = document.querySelector("#scenario-context");
const messages = document.querySelector("#messages");
const firstApproach = document.querySelector("#approach-first");
const secondApproach = document.querySelector("#approach-second");
const responseTitle = document.querySelector("#response-title");
const responseQuote = document.querySelector("#response-quote");
const responseTradeoff = document.querySelector("#response-tradeoff");
const reflection = document.querySelector("#reflection");
const voting = createLabVoting({
  panel: lab.querySelector(".lab-vote"),
  scenario: () => scenarioPicker.querySelector(":checked").value,
  approach: () => approachPicker.querySelector(":checked").value,
  labels: key => ({
    original: "Leave as is",
    first: scenarios[key].approaches.first.label,
    second: scenarios[key].approaches.second.label,
  }),
});

function selectedScenario() {
  return scenarios[scenarioPicker.querySelector(":checked").value];
}

function showResponse() {
  const approach = approachPicker.querySelector(":checked").value;
  const { title, quote, tradeoff, question } = selectedScenario().approaches[approach];
  responseTitle.textContent = title;
  responseQuote.textContent = quote;
  responseTradeoff.textContent = tradeoff;
  reflection.textContent = question;
  voting?.updateButton();
}

function showScenario() {
  const scenario = selectedScenario();
  scenarioTitle.textContent = scenario.title;
  scenarioContext.textContent = scenario.context;
  messages.replaceChildren(...scenario.messages.map(([speaker, text]) => {
    const message = document.createElement("li");
    const name = document.createElement("strong");
    message.className = "message";
    name.textContent = speaker;
    message.append(name, text);
    return message;
  }));
  firstApproach.textContent = scenario.approaches.first.label;
  secondApproach.textContent = scenario.approaches.second.label;
  approachPicker.querySelector('[value="original"]').checked = true;
  showResponse();
  voting?.load();
}

scenarioPicker.addEventListener("change", showScenario);
approachPicker.addEventListener("change", showResponse);
document.querySelector("#featured-example").addEventListener("click", () => {
  const meetingScenario = scenarioPicker.querySelector('[value="meeting"]');
  if (meetingScenario.checked) return;
  meetingScenario.checked = true;
  showScenario();
});
showScenario();
lab.hidden = false;
