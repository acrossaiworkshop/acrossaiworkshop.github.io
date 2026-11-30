CREATE TABLE votes (
    scenario TEXT NOT NULL,
    voter TEXT NOT NULL,
    choice TEXT NOT NULL CHECK (choice IN ('original', 'first', 'second')),
    PRIMARY KEY (scenario, voter)
) WITHOUT ROWID;
