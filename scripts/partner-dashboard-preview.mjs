import http from "node:http";

const port = 3700;

const html = `<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <title>Partner Dashboard</title>
    <style>
      :root {
        --ink: #101418;
        --text: #26312d;
        --muted: #6c7772;
        --line: #d7dfdb;
        --paper: #f4f6f2;
        --sheet: #ffffff;
        --teal: #0d8584;
        --blue: #174b70;
        --orange: #ef5b2a;
        --green-soft: #e6f4ef;
        --blue-soft: #e8f1f7;
        --orange-soft: #fff0e8;
        --shadow: 0 18px 42px rgba(16, 20, 24, .08);
      }

      * { box-sizing: border-box; }
      body {
        margin: 0;
        background:
          linear-gradient(90deg, rgba(16, 20, 24, .035) 1px, transparent 1px),
          linear-gradient(var(--paper), var(--paper));
        background-size: 56px 56px, auto;
        color: var(--ink);
        font-family: Inter, ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
      }
      .shell {
        display: grid;
        grid-template-columns: 74px minmax(0, 1fr);
        min-height: 100vh;
      }
      .rail {
        position: sticky;
        top: 0;
        height: 100vh;
        border-right: 1px solid var(--line);
        background: #101418;
        color: white;
        padding: 18px 14px;
      }
      .rail-mark {
        display: grid;
        place-items: center;
        width: 46px;
        height: 46px;
        border: 1px solid rgba(255,255,255,.2);
        border-radius: 12px;
        font-weight: 950;
      }
      .rail-word {
        writing-mode: vertical-rl;
        transform: rotate(180deg);
        margin: 32px auto 0;
        color: rgba(255,255,255,.55);
        font-size: 11px;
        font-weight: 900;
        letter-spacing: .18em;
        text-transform: uppercase;
      }
      header {
        border-bottom: 1px solid var(--line);
        background: rgba(244, 246, 242, .9);
        backdrop-filter: blur(10px);
      }
      .wrap { max-width: 1220px; margin: 0 auto; padding: 22px 26px; }
      .topbar {
        display: grid;
        grid-template-columns: minmax(260px, 1fr) auto;
        align-items: end;
        gap: 18px;
      }
      .brandline small {
        display: block;
        color: var(--teal);
        font-size: 11px;
        font-weight: 950;
        letter-spacing: .16em;
        text-transform: uppercase;
      }
      .brandline strong { display: block; margin-top: 4px; font-size: 17px; }
      .controls {
        display: grid;
        grid-template-columns: 190px 160px 160px auto;
        gap: 10px;
        align-items: end;
      }
      label span {
        display: block;
        margin-bottom: 6px;
        color: var(--muted);
        font-size: 10px;
        font-weight: 950;
        letter-spacing: .12em;
        text-transform: uppercase;
      }
      select, button {
        min-height: 42px;
        width: 100%;
        border-radius: 10px;
        border: 1px solid var(--line);
        background: var(--sheet);
        color: var(--ink);
        font: inherit;
        font-size: 14px;
      }
      select { padding: 0 12px; font-weight: 750; }
      button {
        border-color: var(--ink);
        background: var(--ink);
        color: white;
        padding: 0 16px;
        font-weight: 900;
        white-space: nowrap;
      }

      main.wrap { display: grid; gap: 22px; padding-top: 26px; padding-bottom: 42px; }
      h1, h2, h3, p { margin: 0; letter-spacing: 0; }
      h1 { max-width: 820px; font-size: clamp(42px, 6vw, 78px); line-height: .94; }
      h2 { font-size: 22px; line-height: 1.15; }
      h3 { font-size: 15px; line-height: 1.25; }
      p { color: var(--muted); line-height: 1.55; }

      .hero {
        display: grid;
        grid-template-columns: minmax(0, 1fr) 340px;
        gap: 18px;
        align-items: stretch;
      }
      .hero-copy {
        min-height: 420px;
        border: 1px solid var(--line);
        border-radius: 18px;
        background:
          linear-gradient(90deg, rgba(13, 133, 132, .12), transparent 38%),
          linear-gradient(var(--sheet), var(--sheet));
        box-shadow: var(--shadow);
        padding: 34px;
        position: relative;
        overflow: hidden;
      }
      .hero-copy:after {
        content: "";
        position: absolute;
        right: -58px;
        top: 34px;
        width: 220px;
        height: 320px;
        border: 1px solid rgba(16, 20, 24, .12);
        transform: rotate(8deg);
      }
      .question {
        display: inline-flex;
        border-left: 4px solid var(--orange);
        background: var(--orange-soft);
        padding: 8px 12px;
        color: #9d3a18;
        font-size: 12px;
        font-weight: 950;
        letter-spacing: .08em;
        text-transform: uppercase;
      }
      .hero-copy h1 { margin-top: 22px; }
      .lede {
        max-width: 660px;
        margin-top: 20px;
        color: var(--text);
        font-size: 22px;
        font-weight: 750;
      }
      .sublede {
        max-width: 680px;
        margin-top: 10px;
        font-size: 16px;
      }
      .answer-band {
        display: grid;
        grid-template-columns: repeat(3, minmax(0, 1fr));
        gap: 10px;
        margin-top: 32px;
        max-width: 760px;
      }
      .answer {
        border: 1px solid var(--line);
        border-radius: 14px;
        background: rgba(255,255,255,.78);
        padding: 16px;
      }
      .answer span { color: var(--muted); font-size: 13px; }
      .answer strong { display: block; margin-top: 8px; font-size: 34px; line-height: 1; }

      .docket-card {
        border-radius: 18px;
        background: #101418;
        color: white;
        padding: 22px;
        box-shadow: var(--shadow);
      }
      .docket-card h2 { color: white; }
      .docket-card p { color: rgba(255,255,255,.64); margin-top: 6px; }
      .docket-list { display: grid; gap: 12px; margin-top: 22px; }
      .docket-item {
        display: grid;
        grid-template-columns: 42px minmax(0, 1fr);
        gap: 12px;
        align-items: center;
      }
      .docket-num {
        display: grid;
        place-items: center;
        width: 42px;
        height: 42px;
        border-radius: 12px;
        background: rgba(255,255,255,.08);
        color: #76d6ce;
        font-weight: 950;
      }
      .docket-item strong { display: block; color: white; }
      .docket-item span { display: block; color: rgba(255,255,255,.58); font-size: 13px; margin-top: 2px; }

      .journey {
        border: 1px solid var(--line);
        border-radius: 18px;
        background: var(--sheet);
        box-shadow: var(--shadow);
        padding: 24px;
      }
      .section-head {
        display: flex;
        justify-content: space-between;
        align-items: end;
        gap: 18px;
        margin-bottom: 18px;
      }
      .section-head p { margin-top: 5px; font-size: 14px; }
      .journey-grid {
        display: grid;
        grid-template-columns: repeat(7, minmax(0, 1fr));
        gap: 0;
        border: 1px solid var(--line);
        border-radius: 16px;
        overflow: hidden;
      }
      .station {
        min-height: 174px;
        padding: 15px;
        background: linear-gradient(180deg, #ffffff, #fbfcfb);
        border-left: 1px solid var(--line);
        position: relative;
      }
      .station:first-child { border-left: 0; }
      .station:before {
        content: "";
        position: absolute;
        left: 15px;
        right: 15px;
        top: 70px;
        height: 8px;
        border-radius: 999px;
        background: #dfe9e5;
      }
      .station:after {
        content: "";
        position: absolute;
        left: 15px;
        top: 70px;
        height: 8px;
        border-radius: 999px;
        background: var(--teal);
      }
      .s100:after { right: 15px; }
      .s74:after { width: 74%; }
      .s49:after { width: 49%; }
      .s39:after { width: 39%; }
      .s24:after { width: 24%; }
      .s17:after { width: 17%; }
      .s7:after { width: 7%; }
      .station small { color: var(--muted); font-size: 10px; font-weight: 950; letter-spacing: .12em; text-transform: uppercase; }
      .station strong { display: block; margin-top: 8px; font-size: 15px; }
      .station .count { margin-top: 42px; font-size: 28px; font-weight: 950; line-height: 1; }
      .station p { margin-top: 6px; font-size: 12px; }

      .glance {
        display: grid;
        grid-template-columns: repeat(4, minmax(0, 1fr));
        gap: 14px;
      }
      .glance-card {
        border: 1px solid var(--line);
        border-radius: 16px;
        background: var(--sheet);
        box-shadow: var(--shadow);
        padding: 18px;
      }
      .glance-card b { display: block; font-size: 13px; }
      .glance-card strong { display: block; margin-top: 14px; font-size: 34px; line-height: 1; }
      .glance-card p { margin-top: 12px; font-size: 13px; }

      .split {
        display: grid;
        grid-template-columns: minmax(0, .9fr) minmax(0, 1.1fr);
        gap: 18px;
      }
      .panel, .table-card {
        border: 1px solid var(--line);
        border-radius: 18px;
        background: var(--sheet);
        box-shadow: var(--shadow);
      }
      .panel { padding: 22px; }
      .result-list, .help-list { display: grid; gap: 12px; margin-top: 18px; }
      .result, .help {
        border: 1px solid var(--line);
        border-radius: 14px;
        background: #fbfcfb;
        padding: 15px;
      }
      .result-top, .help-top { display: flex; justify-content: space-between; gap: 14px; font-weight: 950; }
      .meter { height: 8px; border-radius: 999px; background: #e3ebe7; overflow: hidden; margin: 12px 0 10px; }
      .meter span { display: block; height: 100%; border-radius: 999px; background: var(--teal); }
      .meter .gray { background: #8d9994; }
      .meter .orange { background: var(--orange); }
      .note { margin-top: 14px; font-size: 12px; }

      .program-board {
        display: grid;
        grid-template-columns: repeat(3, minmax(0, 1fr));
        gap: 14px;
      }
      .program {
        min-height: 186px;
        border: 1px solid var(--line);
        border-radius: 18px;
        background: var(--sheet);
        box-shadow: var(--shadow);
        padding: 18px;
        display: grid;
        align-content: space-between;
      }
      .program-tag { width: max-content; border-radius: 999px; background: var(--green-soft); color: #0d7668; padding: 5px 10px; font-size: 12px; font-weight: 950; }
      .program h3 { margin-top: 14px; font-size: 22px; }
      .program strong { display: block; margin-top: 18px; font-size: 38px; line-height: 1; }
      .program p { margin-top: 4px; }

      .table-title { padding: 20px 22px; border-bottom: 1px solid var(--line); }
      .table-title p { margin-top: 5px; font-size: 14px; }
      .scroll { overflow-x: auto; }
      table { width: 100%; border-collapse: collapse; font-size: 14px; }
      th {
        background: #eef4f1;
        color: #5a6762;
        padding: 13px 15px;
        text-align: left;
        font-size: 11px;
        font-weight: 950;
        letter-spacing: .09em;
        text-transform: uppercase;
        white-space: nowrap;
      }
      td {
        border-top: 1px solid var(--line);
        padding: 15px;
        color: var(--text);
        white-space: nowrap;
      }
      td:first-child { color: var(--ink); font-weight: 850; }
      .status { display: inline-flex; border-radius: 999px; background: var(--green-soft); color: #0d7668; padding: 5px 10px; font-size: 12px; font-weight: 950; }
      .details {
        display: grid;
        grid-template-columns: .78fr 1.22fr;
        gap: 18px;
      }
      .help span { display: block; margin-top: 6px; color: var(--muted); font-size: 13px; }
      footer { border-top: 1px solid var(--line); padding-top: 16px; font-size: 12px; }

      @media (max-width: 1050px) {
        .shell { grid-template-columns: 1fr; }
        .rail { display: none; }
        .topbar, .hero, .split, .details { grid-template-columns: 1fr; }
        .controls, .glance, .program-board { grid-template-columns: repeat(2, minmax(0, 1fr)); }
        .journey-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); }
        .station { border-top: 1px solid var(--line); }
      }
      @media (max-width: 680px) {
        .wrap { padding: 16px; }
        .controls, .answer-band, .glance, .program-board, .journey-grid { grid-template-columns: 1fr; }
        h1 { font-size: 42px; }
      }
    </style>
  </head>
  <body>
    <div class="shell">
      <aside class="rail" aria-label="LegalEase">
        <div class="rail-mark">LE</div>
        <div class="rail-word">Referral docket</div>
      </aside>

      <div>
        <header>
          <div class="wrap topbar">
            <div class="brandline">
              <small>LegalEase partner view</small>
              <strong>Current Partner</strong>
            </div>
            <div class="controls">
              <label><span>Partner</span><select><option>Current Partner</option></select></label>
              <label><span>Date range</span><select><option>Last 90 days</option><option>Last 30 days</option><option>Year to date</option></select></label>
              <label><span>State</span><select><option>All States</option><option>Mississippi</option><option>Illinois</option><option>Georgia</option></select></label>
              <button id="exportReport" type="button">Export report</button>
            </div>
          </div>
        </header>

        <main class="wrap">
          <section class="hero">
            <div class="hero-copy">
              <div class="question">What happened to the people we referred?</div>
              <h1>Partner Dashboard</h1>
              <p class="lede">See what happened after your referrals came in.</p>
              <p class="sublede">Track how many people were referred, screened, started, completed paperwork, and moved toward filing.</p>
              <div class="answer-band">
                <div class="answer"><span>People referred</span><strong>1,248</strong></div>
                <div class="answer"><span>Paperwork completed</span><strong>302</strong></div>
                <div class="answer"><span>Outcomes received</span><strong>89</strong></div>
              </div>
            </div>

            <aside class="docket-card">
              <h2>Board meeting answer</h2>
              <p>Last 90 days, simplified for partner reporting.</p>
              <div class="docket-list">
                <div class="docket-item"><div class="docket-num">1</div><div><strong>How many people did we help?</strong><span>1,248 referred, 924 screened</span></div></div>
                <div class="docket-item"><div class="docket-num">2</div><div><strong>Where are they?</strong><span>302 finished paperwork, 217 filed</span></div></div>
                <div class="docket-item"><div class="docket-num">3</div><div><strong>What needs attention?</strong><span>Screening reminders and missing documents</span></div></div>
              </div>
            </aside>
          </section>

          <section class="journey">
            <div class="section-head">
              <div>
                <h2>Referral progress</h2>
                <p>A simple view of where people are in the process.</p>
              </div>
            </div>
            <div class="journey-grid">
              <div class="station s100"><small>01</small><strong>Referred</strong><div class="count">1,248</div><p>100% of referrals</p></div>
              <div class="station s74"><small>02</small><strong>Screened</strong><div class="count">924</div><p>74% of referrals</p></div>
              <div class="station s49"><small>03</small><strong>Likely Ready</strong><div class="count">612</div><p>49% of referrals</p></div>
              <div class="station s39"><small>04</small><strong>Started</strong><div class="count">488</div><p>39% of referrals</p></div>
              <div class="station s24"><small>05</small><strong>Paperwork Done</strong><div class="count">302</div><p>24% of referrals</p></div>
              <div class="station s17"><small>06</small><strong>Filed</strong><div class="count">217</div><p>17% of referrals</p></div>
              <div class="station s7"><small>07</small><strong>Outcome Received</strong><div class="count">89</div><p>7% of referrals</p></div>
            </div>
          </section>

          <section>
            <div class="section-head">
              <div><h2>At a glance</h2><p>The key numbers from your referral activity.</p></div>
            </div>
            <div class="glance">
              <div class="glance-card"><b>People Referred</b><strong>1,248</strong><p>People sent to LegalEase by this partner.</p></div>
              <div class="glance-card"><b>Screenings Completed</b><strong>924</strong><p>People who answered the required screening questions.</p></div>
              <div class="glance-card"><b>Likely Ready to Continue</b><strong>612</strong><p>People who may be able to move forward based on their answers.</p></div>
              <div class="glance-card"><b>Paperwork Completed</b><strong>302</strong><p>People who finished the required packet steps.</p></div>
            </div>
          </section>

          <section class="split">
            <div class="panel">
              <div class="section-head"><div><h2>Screening results</h2><p>Based on the information people provided.</p></div></div>
              <div class="result-list">
                <div class="result"><div class="result-top"><span>Likely Ready</span><span>612</span></div><div class="meter"><span style="width:66%"></span></div><p>The person's answers suggest they may be able to continue.</p></div>
                <div class="result"><div class="result-top"><span>May Not Be Ready</span><span>178</span></div><div class="meter"><span class="gray" style="width:19%"></span></div><p>The person's answers suggest they may not be able to continue right now.</p></div>
                <div class="result"><div class="result-top"><span>Needs Review</span><span>134</span></div><div class="meter"><span class="orange" style="width:15%"></span></div><p>The person's answers are missing, unclear, or need a closer look.</p></div>
              </div>
              <p class="note">Screening results are not final legal decisions.</p>
            </div>

            <div>
              <div class="section-head">
                <div><h2>Active programs</h2><p>Current campaigns connected to this partner.</p></div>
              </div>
              <div class="program-board">
                <div class="program"><div><span class="program-tag">Active</span><h3>Fresh Start Month</h3></div><div><strong>184</strong><p>referrals</p></div></div>
                <div class="program"><div><span class="program-tag">Active</span><h3>Fresh Start Fridays</h3></div><div><strong>126</strong><p>referrals</p></div></div>
                <div class="program"><div><span class="program-tag">Active</span><h3>Expungement Clinic</h3></div><div><strong>153</strong><p>referrals</p></div></div>
              </div>
            </div>
          </section>

          <section class="table-card">
            <div class="table-title"><h2>Campaign results</h2><p>See which programs are bringing people in and helping them move forward.</p></div>
            <div class="scroll">
              <table>
                <thead><tr><th>Campaign</th><th>State</th><th>Referred</th><th>Screened</th><th>Started</th><th>Paperwork Done</th><th>Filed</th><th>Rate</th><th>Status</th></tr></thead>
                <tbody>
                  <tr><td>Fresh Start Month</td><td>Mississippi</td><td>184</td><td>139</td><td>86</td><td>51</td><td>34</td><td>18.5%</td><td><span class="status">Active</span></td></tr>
                  <tr><td>Fresh Start Fridays</td><td>Illinois</td><td>126</td><td>94</td><td>57</td><td>33</td><td>22</td><td>17.5%</td><td><span class="status">Active</span></td></tr>
                  <tr><td>Expungement Clinic</td><td>Georgia</td><td>153</td><td>109</td><td>65</td><td>39</td><td>29</td><td>19.0%</td><td><span class="status">Active</span></td></tr>
                </tbody>
              </table>
            </div>
          </section>

          <section class="details">
            <div class="panel">
              <div class="section-head"><div><h2>Where people need help</h2><p>These are the biggest places people are getting stuck.</p></div></div>
              <div class="help-list">
                <div class="help"><div class="help-top"><strong>Did not complete screening</strong><strong>324 people</strong></div><span>Next step: Send reminder</span></div>
                <div class="help"><div class="help-top"><strong>Screened but did not start</strong><strong>286 people</strong></div><span>Next step: Offer RecordShield</span></div>
                <div class="help"><div class="help-top"><strong>Paperwork not finished</strong><strong>186 people</strong></div><span>Next step: Request missing documents</span></div>
              </div>
            </div>

            <div class="table-card">
              <div class="table-title"><h2>Recent activity</h2><p>Recent movement from referred users. Users are anonymized by default.</p></div>
              <div class="scroll">
                <table>
                  <thead><tr><th>User</th><th>State</th><th>Product</th><th>Status</th><th>Last Activity</th><th>Outcome</th></tr></thead>
                  <tbody>
                    <tr><td>User-1048</td><td>Pennsylvania</td><td>RecordShield</td><td>Screening complete</td><td>2 hours ago</td><td>Needs review</td></tr>
                    <tr><td>User-1051</td><td>Georgia</td><td>Expungement.ai</td><td>Paperwork complete</td><td>1 day ago</td><td>Outcome pending</td></tr>
                    <tr><td>User-1063</td><td>Mississippi</td><td>RecordShield</td><td>Started</td><td>1 day ago</td><td>No outcome yet</td></tr>
                  </tbody>
                </table>
              </div>
            </div>
          </section>

          <footer><p>Screening results are based on user-provided information and are not final legal decisions.</p></footer>
        </main>
      </div>
    </div>
    <script>
      const reportData = {
        summary: [
          ["People referred", "1,248"],
          ["Paperwork completed", "302"],
          ["Outcomes received", "89"]
        ],
        process: [
          ["Referred", "1,248", "100%"],
          ["Screened", "924", "74%"],
          ["Likely Ready", "612", "49%"],
          ["Started", "488", "39%"],
          ["Paperwork Done", "302", "24%"],
          ["Filed", "217", "17%"],
          ["Outcome Received", "89", "7%"]
        ],
        screening: [
          ["Likely Ready", "612", "The person's answers suggest they may be able to continue."],
          ["May Not Be Ready", "178", "The person's answers suggest they may not be able to continue right now."],
          ["Needs Review", "134", "The person's answers are missing, unclear, or need a closer look."]
        ],
        campaigns: [
          ["Fresh Start Month", "Mississippi", "184", "139", "86", "51", "34", "18.5%", "Active"],
          ["Fresh Start Fridays", "Illinois", "126", "94", "57", "33", "22", "17.5%", "Active"],
          ["Expungement Clinic", "Georgia", "153", "109", "65", "39", "29", "19.0%", "Active"]
        ],
        help: [
          ["Did not complete screening", "324 people", "Send reminder"],
          ["Screened but did not start", "286 people", "Offer RecordShield"],
          ["Paperwork not finished", "186 people", "Request missing documents"]
        ],
        activity: [
          ["User-1048", "Pennsylvania", "RecordShield", "Screening complete", "2 hours ago", "Needs review"],
          ["User-1051", "Georgia", "Expungement.ai", "Paperwork complete", "1 day ago", "Outcome pending"],
          ["User-1063", "Mississippi", "RecordShield", "Started", "1 day ago", "No outcome yet"]
        ]
      };

      function escapeHtml(value) {
        return String(value ?? "")
          .replaceAll("&", "&amp;")
          .replaceAll("<", "&lt;")
          .replaceAll(">", "&gt;")
          .replaceAll('"', "&quot;")
          .replaceAll("'", "&#039;");
      }

      function renderTable(headers, rows) {
        return [
          "<table>",
          "<thead><tr>" + headers.map((header) => "<th>" + escapeHtml(header) + "</th>").join("") + "</tr></thead>",
          "<tbody>" + rows.map((row) => "<tr>" + row.map((cell) => "<td>" + escapeHtml(cell) + "</td>").join("") + "</tr>").join("") + "</tbody>",
          "</table>"
        ].join("");
      }

      function buildFormattedReport() {
        const summaryCards = reportData.summary.map((item) =>
          '<div class="metric"><span>' + escapeHtml(item[0]) + '</span><strong>' + escapeHtml(item[1]) + '</strong></div>'
        ).join("");

        const helpCards = reportData.help.map((item) =>
          '<div class="help"><strong>' + escapeHtml(item[0]) + '</strong><b>' + escapeHtml(item[1]) + '</b><span>Next step: ' + escapeHtml(item[2]) + '</span></div>'
        ).join("");

        return [
          "<!doctype html>",
          '<html lang="en">',
          "<head>",
          '<meta charset="utf-8" />',
          '<meta name="viewport" content="width=device-width, initial-scale=1" />',
          "<title>LegalEase Partner Report</title>",
          "<style>",
          "body{margin:0;background:#f4f6f2;color:#101418;font-family:Inter,Arial,sans-serif;} .page{max-width:980px;margin:0 auto;padding:42px 32px 56px;} .cover{background:#101418;color:white;border-radius:18px;padding:34px;margin-bottom:22px;} .eyebrow{color:#7bd7d0;font-size:11px;font-weight:900;letter-spacing:.16em;text-transform:uppercase;} h1{font-size:44px;line-height:1;margin:10px 0 12px;} h2{font-size:22px;margin:0 0 6px;} p{color:#667085;line-height:1.55;margin:0;} .cover p{color:rgba(255,255,255,.76);font-size:16px;max-width:680px;} .meta{display:flex;gap:10px;flex-wrap:wrap;margin-top:22px;} .pill{border:1px solid rgba(255,255,255,.18);border-radius:999px;padding:7px 11px;color:rgba(255,255,255,.78);font-size:13px;} .section{background:white;border:1px solid #d7dfdb;border-radius:16px;padding:22px;margin-top:16px;break-inside:avoid;} .metrics{display:grid;grid-template-columns:repeat(3,1fr);gap:12px;margin-top:16px;} .metric{border:1px solid #d7dfdb;border-radius:14px;background:#fbfcfb;padding:16px;} .metric span{display:block;color:#667085;font-size:13px;} .metric strong{display:block;margin-top:8px;font-size:34px;line-height:1;} table{width:100%;border-collapse:collapse;margin-top:14px;font-size:13px;} th{background:#eef4f1;color:#5a6762;text-align:left;font-size:10px;letter-spacing:.08em;text-transform:uppercase;padding:10px;} td{border-top:1px solid #d7dfdb;padding:11px 10px;color:#26312d;} td:first-child{font-weight:800;color:#101418;} .help-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:12px;margin-top:16px;} .help{border:1px solid #d7dfdb;border-radius:14px;background:#fbfcfb;padding:15px;} .help strong,.help b,.help span{display:block;} .help b{font-size:22px;margin-top:8px;} .help span{margin-top:8px;color:#667085;font-size:13px;} .note{margin-top:18px;border-left:4px solid #f05a28;background:#fff0e8;padding:12px 14px;color:#7c3416;font-size:13px;} @media print{body{background:white}.page{padding:0}.cover,.section{box-shadow:none}.section{break-inside:avoid}} @media(max-width:760px){.metrics,.help-grid{grid-template-columns:1fr}.page{padding:20px}}",
          "</style>",
          "</head>",
          "<body>",
          '<main class="page">',
          '<section class="cover"><div class="eyebrow">LegalEase Partner Report</div><h1>What happened after your referrals came in?</h1><p>A simple report showing referral progress, screening results, program activity, and where people may need help.</p><div class="meta"><span class="pill">Current Partner</span><span class="pill">Last 90 days</span><span class="pill">Generated from dashboard</span></div></section>',
          '<section class="section"><h2>Summary</h2><p>The key numbers from your referral activity.</p><div class="metrics">' + summaryCards + "</div></section>",
          '<section class="section"><h2>Where people are in the process</h2><p>Count and percent of referred users.</p>' + renderTable(["Stage", "People", "Percent of referrals"], reportData.process) + "</section>",
          '<section class="section"><h2>Screening results</h2><p>Based on the information people provided.</p>' + renderTable(["Result", "People", "What it means"], reportData.screening) + '<p class="note">Screening results are not final legal decisions.</p></section>',
          '<section class="section"><h2>Campaign results</h2><p>Programs bringing people in and helping them move forward.</p>' + renderTable(["Campaign", "State", "Referred", "Screened", "Started", "Paperwork Done", "Filed", "Rate", "Status"], reportData.campaigns) + "</section>",
          '<section class="section"><h2>Where people need help</h2><p>The biggest places people are getting stuck.</p><div class="help-grid">' + helpCards + "</div></section>",
          '<section class="section"><h2>Recent activity</h2><p>Users are anonymized by default.</p>' + renderTable(["User", "State", "Product", "Status", "Last Activity", "Outcome"], reportData.activity) + "</section>",
          '<p class="note">Screening results are based on user-provided information and are not final legal decisions.</p>',
          "</main>",
          "</body>",
          "</html>"
        ].join("");
      }

      document.getElementById("exportReport")?.addEventListener("click", () => {
        const report = buildFormattedReport();
        const blob = new Blob([report], { type: "text/html;charset=utf-8" });
        const url = URL.createObjectURL(blob);
        const anchor = document.createElement("a");
        anchor.href = url;
        anchor.download = "legalease-partner-report.html";
        document.body.appendChild(anchor);
        anchor.click();
        anchor.remove();
        URL.revokeObjectURL(url);
      });
    </script>
  </body>
</html>`;

const server = http.createServer((request, response) => {
  if (request.url === "/" || request.url === "/dashboard/partners") {
    response.writeHead(200, { "content-type": "text/html; charset=utf-8" });
    response.end(html);
    return;
  }

  response.writeHead(404, { "content-type": "text/plain; charset=utf-8" });
  response.end("Not found");
});

server.listen(port, "127.0.0.1", () => {
  console.log(`Partner dashboard preview ready at http://localhost:${port}/dashboard/partners`);
});
