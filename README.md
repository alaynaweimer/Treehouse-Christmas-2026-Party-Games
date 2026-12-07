# Treehouse Holiday Party

A party site with four games and one combined scoreboard. Scores are saved to a Google Sheet.

## Step 1: Set up the score sheet (about 5 minutes)

1. Create a new Google Sheet, for example "Holiday Party Scores".
2. Open **Extensions > Apps Script**. Delete what's there, paste in everything from `Code.gs`, and click **Save**.
3. Click **Deploy > New deployment**. Click the gear icon and choose **Web app**.
   - Execute as: **Me**
   - Who has access: **Anyone**
4. Click **Deploy**, approve the permissions (Google will warn that the app is unverified: click Advanced, then Go to project), and **copy the Web app URL**. It ends in `/exec`.
5. Open `config.js` and paste that URL between the quotes.

## Step 2: Put the site on GitHub Pages

1. Create a new **public** repository on GitHub, for example `holiday-party`.
2. Click **Add file > Upload files** and drag in every file from this folder. Commit.
3. Open **Settings > Pages**. Under "Branch," choose **main** and **/(root)**, then **Save**.
4. After about 1 minute, your site is live at `https://YOUR-USERNAME.github.io/holiday-party/`.

## Step 3: Do a test run before the meeting

- Play one game yourself. A row should show up in the "Scores" tab of the Google Sheet.
- Delete your test rows from the sheet, keeping the header row.

## At the party

| What | Link |
|---|---|
| Party home (share this in the Meet chat) | `.../holiday-party/` |
| Scoreboard to share on screen | `.../holiday-party/scoreboard.html` |
| **Your host view** (+/− buttons for live games) | `.../holiday-party/scoreboard.html?host` |

- **Online games** (Emoji Decode, Holiday Trivia) add points to the board automatically. If someone plays twice, only their best score counts. Time spent breaks ties.
- **Live games** (Scavenger Hunt, Two Truths & a Lie): in the host view, open that game's tab and tap + for each point. Use "Add players" for anyone who hasn't played an online game yet.
- At the end, **Copy final results** gives you a ranked list to paste into the chat.
- Online scores are counted in each browser, so this is a friendly honor system and isn't cheat-proof.
- Names are matched by spelling, so ask everyone to type their name the same way each time. The site remembers it on their device.
