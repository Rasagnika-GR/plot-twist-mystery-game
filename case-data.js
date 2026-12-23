/* =========================================================
   PLOT TWIST — CASE 014 DATA  ("The Midnight Archive")
   Everything the game needs to know about this case lives
   here, so a new case can be added by writing a new data
   file instead of changing the game code.
   (This file contains the solution: it is a spoiler.)
========================================================= */

window.CASE_014 = {

    id: "case014",
    culprit: "priya",
    attempts: 2,

    /* The accusation unlocks after: these documents + the timeline */
    unlock: {
        requiredDocs: ["doc1", "doc2", "doc3", "doc4"],
        minimumDocs: 6
    },

    /* ---------- SUSPECTS ---------- */
    suspects: [
        {
            id: "elena",
            name: "Elena Voss",
            role: "Archive Curator",
            clearing:
                "Elena left the Wing at 9:49 PM (the door-card log is 8 minutes fast and the " +
                "West Hall recorder 3 minutes slow; both agree once corrected). No card re-entered " +
                "the Wing afterwards. The disposal job was created at 9:54:12 PM, five minutes later, " +
                "and can only be created inside the Wing."
        },
        {
            id: "marcus",
            name: "Marcus Reed",
            role: "Security Officer",
            clearing:
                "Marcus holds no Records Manager card and cannot enter the Wing. At 9:54 PM he was " +
                "on the Loading Bay camera, and his patrol scan there is logged at 9:50:12 PM."
        },
        {
            id: "noah",
            name: "Noah Vale",
            role: "Researcher",
            clearing:
                "Noah left the building at 7:58 PM and did not return until 10:31 PM, " +
                "37 minutes after the job was created. A visitor card cannot create a disposal job."
        },
        {
            id: "priya",
            name: "Priya Nair",
            role: "Provenance & Acquisitions Officer",
            clearing: ""
        },
        {
            id: "julian",
            name: "Dr. Julian Hart",
            role: "Director",
            clearing:
                "Julian left the building at 9:05 PM and his card never entered the Wing. " +
                "Disposal jobs can only be created inside the Wing, with a Records Manager card and PIN."
        },
        {
            id: "tessa",
            name: "Tessa Brandt",
            role: "Night Contractor",
            clearing:
                "Tessa was on the Loading Bay camera from 9:47 PM to 10:02 PM, which includes 9:54 PM. " +
                "A contractor card cannot create disposal jobs."
        }
    ],

    /* ---------- CLOCKS (offset = what the device shows minus the true time) ---------- */
    clocks: [
        { id: "console",    label: "Security console",          correct: 0  },
        { id: "lbcam",      label: "Loading Bay camera",        correct: 0  },
        { id: "controller", label: "Door-card controller",      correct: 8  },
        { id: "recorder",   label: "West Hall camera recorder", correct: -3 }
    ],
    clockChoices: [
        { value: -8, label: "8 minutes slow" },
        { value: -3, label: "3 minutes slow" },
        { value: 0,  label: "Accurate" },
        { value: 3,  label: "3 minutes fast" },
        { value: 8,  label: "8 minutes fast" }
    ],
    clockHint:
        "Compare the same event on two machines. A door crossing appears in Documents 2 and 3, " +
        "and the camera power failure appears in Documents 3 and 4. The gaps between the clocks " +
        "tell you who is wrong, and by how much. Document 1 lists the measured errors.",

    /* ---------- TIMELINE EVENTS (listed in true order; the game scrambles them) ---------- */
    initialOrder: ["e9", "e3", "e12", "e6", "e1", "e11", "e8", "e4", "e13", "e2", "e7", "e10", "e5"],
    events: [
        { id: "e1",  title: "Noah Vale leaves the building",                       doc: 2, device: "controller", rec: "20:06" },
        { id: "e2",  title: "Elena Voss enters the Wing",                          doc: 2, device: "controller", rec: "21:03" },
        { id: "e3",  title: "Dr. Julian Hart leaves the building",                 doc: 2, device: "controller", rec: "21:13" },
        { id: "e4",  title: "Priya Nair enters the Wing",                          doc: 2, device: "controller", rec: "21:56" },
        { id: "e5",  title: "Elena Voss leaves the Wing",                          doc: 3, device: "recorder",   rec: "21:46:10" },
        { id: "e6",  title: "Elena Voss returns the digitisation key at the desk", doc: 5, device: "ledger",     rec: "21:53" },
        { id: "e7",  title: "Disposal job DJ-0417 is created",                     doc: 4, device: "console",    rec: "21:54:12" },
        { id: "e8",  title: "Priya Nair leaves the Wing",                          doc: 3, device: "recorder",   rec: "21:54:05" },
        { id: "e9",  title: "Priya Nair leaves the building",                      doc: 2, device: "controller", rec: "22:11" },
        { id: "e10", title: "A man unlocks the Loading Bay door and enters",       doc: 6, device: "lbcam",      rec: "22:31:40" },
        { id: "e11", title: "Elena Voss leaves the building",                      doc: 2, device: "controller", rec: "23:23" },
        { id: "e12", title: "West Hall camera recorder loses power",               doc: 3, device: "recorder",   rec: "23:35:10" },
        { id: "e13", title: "Disposal job DJ-0417 runs; the tape is deleted",      doc: 4, device: "console",    rec: "23:47:00" }
    ],
    deviceNames: {
        controller: "Door-card controller",
        recorder: "West Hall recorder",
        console: "Security console",
        lbcam: "Loading Bay camera",
        ledger: "Key ledger (handwritten)"
    },
    establishedFacts: [
        "The deletion at 11:47 PM was a scheduled job. It was created at 9:54:12 PM, nearly two hours earlier.",
        "A disposal job can only be created at terminal WT-1, inside the Restricted Wing, with a Records Manager card and that cardholder's personal PIN.",
        "The console recorded only the authority class. The operator's identity was erased with the recording."
    ],
    finalQuestion: "Who was inside the Wing at 9:54:12 PM?",

    /* ---------- ENDINGS ---------- */
    solved: {
        headline: "Case closed: Priya Nair",
        sections: [
            ["What happened",
                "The Calloway Tape did not vanish at 11:47 PM. It was destroyed by a disposal job that " +
                "Priya Nair scheduled at 9:54:12 PM from the Wing terminal, nearly two hours before it ran."],
            ["How she did it",
                "She entered the Wing at 9:48 PM just as Elena Voss was leaving, created the job with her " +
                "Records Manager card and PIN, and left the Wing by 9:57 PM. The door-card log runs eight " +
                "minutes fast, so on paper she seemed to arrive after the job existed, and Elena seemed to " +
                "still be inside. Her statement quoted the faulty log's times to the minute. She never touched a clock. " +
                "She built her story on a clock she knew was wrong. The 11:47 slot was chosen to fall just " +
                "after the polisher usually trips the West Hall cameras."],
            ["Why nothing named her",
                "The records system keeps authorisation history inside each item's own package and erases it " +
                "when the item is permanently disposed of (open ticket #1874). The console only ever received " +
                "the authority class (ticket #1902). The door log showed who was in the Wing, but not who touched " +
                "the terminal. Only the corrected timeline shows she was alone in there."],
            ["Why she did it",
                "On the tape, Harold Calloway said his dealer, Mr. Ashby, had arranged for the paperwork on the " +
                "Calloway Letters to be taken care of, and that Ashby looked after the people who signed things off. " +
                "Priya had certified the Letters' provenance in return for a £30,000 'consultancy' payment from Ashby. " +
                "The Letters were forgeries, and the tape would have exposed her."],
            ["The other secrets",
                "Elena was privately digitising restricted material in the Wing. Marcus left his post for a " +
                "smoke break and ignored the camera alarm. Noah slipped back in to photograph papers for his book. " +
                "Julian skipped the gala to meet Ashby at a hotel. None of them touched the tape."],
            ["What the evidence proved, and what it didn't",
                "Proven: the Loading Bay key LB-2 was the only key issued; someone unlocked the door at 10:31 PM; " +
                "Noah, who claimed he never returned, was the man on camera; Tessa stepped outside briefly at 10:25 PM. " +
                "Only suspected: that Tessa handed Noah her key. No camera saw a handover and she denied it. " +
                "(In later interviews she admitted it: £200. It had nothing to do with the tape.)"]
        ]
    },
    failed: {
        headline: "Case unsolved",
        text:
            "Both formal accusations are used. The case goes cold. The culprit was Priya Nair, and the proof " +
            "was there: the 11:47 deletion was a scheduled job created at 9:54:12 PM, and once the clocks " +
            "are corrected, Priya was the only person inside the Wing at that moment.",
        why:
            "The door-card log runs 8 minutes fast, so it seemed to show Elena inside and Priya arriving afterwards. " +
            "Corrected, Priya entered at 9:48 PM, Elena left at 9:49 PM, and Priya left at 9:57 PM."
    },

    /* =====================================================
       THE NINE EVIDENCE DOCUMENTS
    ===================================================== */
    documents: {

        /* ---------- 1. CLOCK CALIBRATION MEMO ---------- */
        doc1: {
            title: "Clock Calibration Memo",
            html: `
<article class="evidence-paper">
<p class="paper-label">EVIDENCE 01 · INTERNAL MEMO</p>
<h2>Weekly Time-Check</h2>
<p class="paper-reference">From: R. Okafor, Facilities &amp; Systems<br>To: All staff and contractors<br>Sent: Monday, 09:30</p>
<hr>
<p>Today's check compared every timed system in the building against the building time server. The results are below. Please use them when reading any log or recording until the corrections are made.</p>
<div class="table-scroll"><table class="evidence-table">
<thead><tr><th>Device</th><th>Location</th><th>Measured error</th><th>Action</th></tr></thead>
<tbody>
<tr><td>Security console and records scheduler</td><td>Security office</td><td>0 seconds</td><td>Syncs hourly to the time server.</td></tr>
<tr><td>Loading Bay camera</td><td>Loading Bay</td><td>0 seconds</td><td>Syncs to the time server.</td></tr>
<tr><td>Front Desk wall clock (used for the key ledger)</td><td>Front Desk</td><td>0 seconds</td><td>Checked 09:00. Times written in the ledger are by hand: allow &plusmn;2 minutes.</td></tr>
<tr><td>Door-card controller (all readers, including FD-1 and RW-1)</td><td>Plant room</td><td><strong>8 minutes FAST</strong></td><td>A restart is needed to correct it; booked Friday 08:00. Until then, subtract 8 minutes. The export shows hours and minutes only.</td></tr>
<tr><td>West Hall camera recorder</td><td>West Hall cabinet</td><td><strong>3 minutes SLOW</strong></td><td>It is not on network time. Reset at the next maintenance window. Until then, add 3 minutes.</td></tr>
</tbody></table></div>
<h3>Reminders</h3>
<p>Statements and handwritten ledgers are not machine-timed, so treat them as estimates. Ticket numbers for these faults are listed on the Maintenance Schedule.</p>
<p class="paper-signature">R. Okafor<br>Facilities &amp; Systems</p>
</article>`
        },

        /* ---------- 2. ACCESS CONTROL EXTRACT ---------- */
        doc2: {
            title: "Access Control Extract",
            html: `
<article class="evidence-paper">
<p class="paper-label">EVIDENCE 02 · DOOR-CARD CONTROLLER EXPORT</p>
<h2>Access Control Extract</h2>
<p class="paper-reference">Tuesday, 17:00 to 23:59 · Times as recorded by the controller (hours and minutes only)</p>
<hr>
<h3>Readers</h3>
<div class="table-scroll"><table class="evidence-table">
<thead><tr><th>Reader</th><th>Door</th><th>Rules</th></tr></thead>
<tbody>
<tr><td>FD-1</td><td>Front Desk (in and out)</td><td>All cards.</td></tr>
<tr><td>RW-1</td><td>Restricted Wing entrance (in and out)</td><td>Records Manager (RM) cards only. One person per swipe. There is no key override. The Wing fire exit FE-1 is alarmed to the Security console.</td></tr>
</tbody></table></div>
<h3>Card roster</h3>
<div class="table-scroll"><table class="evidence-table">
<thead><tr><th>Holder</th><th>Role</th><th>Class</th><th>Wing access</th></tr></thead>
<tbody>
<tr><td>Voss, Elena</td><td>Archive Curator</td><td>RM</td><td>Yes</td></tr>
<tr><td>Hart, Julian</td><td>Director</td><td>RM</td><td>Yes</td></tr>
<tr><td>Nair, Priya</td><td>Provenance &amp; Acquisitions Officer</td><td>RM</td><td>Yes</td></tr>
<tr><td>Reed, Marcus</td><td>Security Officer</td><td>SEC</td><td>No</td></tr>
<tr><td>Brandt, Tessa</td><td>Maintenance contractor</td><td>CON</td><td>No</td></tr>
<tr><td>Vale, Noah</td><td>Visiting researcher</td><td>VIS (expires 20:00)</td><td>No</td></tr>
<tr><td>Ames, Gareth</td><td>Volunteer</td><td>VOL</td><td>No</td></tr>
</tbody></table></div>
<p class="paper-note">RM = Records Manager. An RM cardholder also holds a personal PIN for the Records System and the Wing terminal WT-1.</p>
<h3>Log</h3>
<div class="table-scroll"><table class="evidence-table">
<thead><tr><th>Time</th><th>Reader</th><th>Direction</th><th>Cardholder</th></tr></thead>
<tbody>
<tr><td>17:08</td><td>FD-1</td><td>IN</td><td>Reed, M.</td></tr>
<tr><td>17:18</td><td>FD-1</td><td>IN</td><td>Ames, G.</td></tr>
<tr><td>18:08</td><td>FD-1</td><td>IN</td><td>Brandt, T.</td></tr>
<tr><td>20:06</td><td>FD-1</td><td>OUT</td><td>Vale, N.</td></tr>
<tr><td>21:03</td><td>RW-1</td><td>IN</td><td>Voss, E.</td></tr>
<tr><td>21:13</td><td>FD-1</td><td>OUT</td><td>Hart, J.</td></tr>
<tr><td>21:56</td><td>RW-1</td><td>IN</td><td>Nair, P.</td></tr>
<tr><td>21:57</td><td>RW-1</td><td>OUT</td><td>Voss, E.</td></tr>
<tr><td>22:05</td><td>RW-1</td><td>OUT</td><td>Nair, P.</td></tr>
<tr><td>22:11</td><td>FD-1</td><td>OUT</td><td>Nair, P.</td></tr>
<tr><td>23:23</td><td>FD-1</td><td>OUT</td><td>Voss, E.</td></tr>
<tr><td>23:28</td><td>FD-1</td><td>OUT</td><td>Ames, G.</td></tr>
</tbody></table></div>
<p class="paper-note">RW-1 events in this export: 4. Door events record who passed through a door. They do not record what that person did inside.</p>
</article>`
        },

        /* ---------- 3. WEST HALL CCTV LOG ---------- */
        doc3: {
            title: "West Hall CCTV Log",
            html: `
<article class="evidence-paper">
<p class="paper-label">EVIDENCE 03 · CAMERA 02 EVENT LOG</p>
<h2>West Hall Camera</h2>
<p class="paper-reference">Tuesday evening · Times as recorded by the camera recorder</p>
<hr>
<p>The camera looks along the length of West Hall from the far end, so people are seen from behind or side-on. Identification is by lanyard colour only: teal is staff, green is volunteer, yellow hi-vis is contractor, orange is visitor. This log lists every person detected at the Wing door and in the corridor.</p>
<div class="table-scroll"><table class="evidence-table">
<thead><tr><th>Recorded time</th><th>Event</th></tr></thead>
<tbody>
<tr><td>20:52:20</td><td>Person (teal, staff) enters the Wing door RW-1 from the Admin corridor.</td></tr>
<tr><td>21:45:40</td><td>Person (green, volunteer) enters frame from the Transcription Room side, walking toward the water cooler at the far end.</td></tr>
<tr><td>21:45:50</td><td>Person (teal, staff) arrives at the Wing door from the Admin corridor. Hands empty. Enters the Wing.</td></tr>
<tr><td>21:46:10</td><td>Person (teal, staff) leaves the Wing door carrying a laptop bag. Walks toward the Admin corridor.</td></tr>
<tr><td>21:46:20</td><td>Volunteer leaves frame at the far end.</td></tr>
<tr><td>21:54:05</td><td>Person (teal, staff) leaves the Wing door. Nothing carried. Walks toward the Admin corridor.</td></tr>
<tr><td>23:27:00</td><td>Contractor (yellow) enters with a floor polisher and begins polishing.</td></tr>
<tr><td>23:35:05</td><td>Contractor plugs the polisher into wall socket WH-4.</td></tr>
<tr><td>23:35:09</td><td>Last recorded frame.</td></tr>
<tr><td colspan="2"><strong>23:35:10 to 23:42:20: NO RECORDING (7 min 10 s). The recorder lost power.</strong></td></tr>
<tr><td>23:42:21</td><td>Recording resumes. Contractor still polishing.</td></tr>
</tbody></table></div>
<p class="paper-note">No other person was detected at the Wing door between 20:52:20 and 23:59:00. The log records no one between 21:46:20 and 21:54:05.</p>
</article>`
        },

        /* ---------- 4. SECURITY CONSOLE LOG ---------- */
        doc4: {
            title: "Security Console Log",
            html: `
<article class="evidence-paper">
<p class="paper-label">EVIDENCE 04 · SECURITY CONSOLE AND EVENT FEED</p>
<h2>Security Console Log</h2>
<p class="paper-reference">Tuesday · Operator: M. Reed · Times to the second</p>
<hr>
<h3>How this log works</h3>
<p><strong>Clock.</strong> The console checks itself against the building time server every evening. Its own sync lines are shown below.</p>
<p><strong>Disposal jobs.</strong> The Records Management System (RMS) can permanently dispose of items. A disposal job can only be created at terminal <strong>WT-1, inside the Restricted Wing</strong>. It requires a Records Manager card and that cardholder's personal PIN. Remote creation is disabled.</p>
<p><strong>What the console receives.</strong> The RMS sends this console event type, target and authority class only, never a name, card number or PIN. That is how the 2014 security bridge was specified. RMS keeps authorisation history inside each item's own record package, and a permanent disposal erases the package (retention rule 4.3). This is a known limitation: see tickets #1874 and #1902 on the Maintenance Schedule.</p>
<hr>
<div class="table-scroll"><table class="evidence-table">
<thead><tr><th>Time</th><th>Event</th></tr></thead>
<tbody>
<tr><td>17:02:11</td><td>CONSOLE: operator session started (M. Reed).</td></tr>
<tr><td>17:32:05</td><td>PATROL CP-4 Wing lock-up sweep: Wing empty. RW-1 secured (M. Reed).</td></tr>
<tr><td>18:00:00</td><td>TIME SYNC: building time server. Offset +0.3 s. OK.</td></tr>
<tr><td>19:30:00</td><td>ROUTINE: climate alarm check. OK.</td></tr>
<tr><td>20:00:00</td><td>ROUTINE: public-area intruder zones armed.</td></tr>
<tr><td>21:50:12</td><td>PATROL CP-1 Loading Bay: scan OK (M. Reed, handheld SC-2).</td></tr>
<tr><td><strong>21:54:12</strong></td><td><strong>RMS EVENT: DISPOSAL JOB DJ-0417 CREATED.</strong> Origin: terminal WT-1 (Restricted Wing). Authority: RM class, PIN verified. Target: VOICES/FINAL/CALLOWAY_INTERVIEW_MASTER. Action: PERMANENT DISPOSAL (deaccession, no retention). Scheduled: 23:47:00. Backup: NONE. Operator: not forwarded (class-level feed).</td></tr>
<tr><td>22:00:00</td><td>ROUTINE: climate alarm check. OK.</td></tr>
<tr><td>22:12:40</td><td>PATROL CP-3 Reading Room corridor: scan OK.</td></tr>
<tr><td>23:00:00</td><td>TIME SYNC: building time server. Offset +0.2 s. OK.</td></tr>
<tr><td>23:34:05</td><td>CONSOLE: operator session LOCKED (manual).</td></tr>
<tr><td>23:38:10</td><td>ALARM: West Hall camera recorder, power loss (circuit WH-4). Unacknowledged.</td></tr>
<tr><td>23:45:20</td><td>West Hall camera recorder: power restored, recording resumed.</td></tr>
<tr><td>23:46:35</td><td>CONSOLE: operator session UNLOCKED (M. Reed).</td></tr>
<tr><td>23:46:40</td><td>ALARM acknowledged (M. Reed).</td></tr>
<tr><td><strong>23:47:00</strong></td><td><strong>RMS EVENT: DISPOSAL JOB DJ-0417 EXECUTED.</strong> Target removed. Backup: NONE. Authorisation history for target erased (retention rule 4.3).</td></tr>
<tr><td>00:05:30</td><td>RMS NOTICE: integrity check cannot find item VOICES/FINAL/CALLOWAY_INTERVIEW_MASTER. Flagged to Director and Security.</td></tr>
</tbody></table></div>
<p class="paper-note">Summary: Wing fire exit FE-1 alarm events, 0. Spare Loading Bay key LB-3 (sealed envelope in console safe): seal intact at 17:05 and 23:58.</p>
</article>`
        },

        /* ---------- 5. KEY ISSUE REGISTER ---------- */
        doc5: {
            title: "Key Issue Register",
            html: `
<article class="evidence-paper">
<p class="paper-label">EVIDENCE 05 · HANDWRITTEN LEDGER</p>
<h2>Key Issue Register</h2>
<p class="paper-reference">Front Desk · Tuesday · Self-service ledger</p>
<hr>
<p>Key-holders write their own times from the Front Desk wall clock when they take or return a key. Times are by hand: allow &plusmn;2 minutes.</p>
<div class="table-scroll"><table class="evidence-table">
<thead><tr><th>Key</th><th>Opens</th><th>Signed by</th><th>Out</th><th>In</th></tr></thead>
<tbody>
<tr><td>SC-2</td><td>Security handheld scanner</td><td>M. Reed</td><td>17:02</td><td>(on duty)</td></tr>
<tr><td>RR-3</td><td>Reading Room display cabinet</td><td>N. Vale</td><td>14:10</td><td>19:55</td></tr>
<tr><td>VC-1</td><td>Vault cabinet inside the Wing (holds the Calloway Letters). <strong>It does not open the Wing entrance.</strong></td><td>J. Hart</td><td>08:35</td><td>20:55</td></tr>
<tr><td>PO-1</td><td>Provenance office</td><td>P. Nair</td><td>08:50</td><td>22:01</td></tr>
<tr><td>LB-2</td><td>Loading Bay outer door (the only key issued)</td><td>T. Brandt</td><td>18:01</td><td>23:52</td></tr>
<tr><td>DS-1</td><td>Digitisation suite (inside the Wing)</td><td>E. Voss</td><td>20:50</td><td>21:53 <em>(hurried handwriting)</em></td></tr>
</tbody></table></div>
<p class="paper-note">The Wing entrance RW-1 has no key. It opens only for Records Manager cards. A spare Loading Bay key (LB-3) is kept sealed in the console safe.</p>
</article>`
        },

        /* ---------- 6. LOADING BAY CCTV ---------- */
        doc6: {
            title: "Loading Bay CCTV",
            html: `
<article class="evidence-paper">
<p class="paper-label">EVIDENCE 06 · CAMERA 01 EVENT LOG</p>
<h2>Loading Bay Camera</h2>
<p class="paper-reference">Tuesday · Times as recorded by the camera (synced to the building time server)</p>
<hr>
<p>The Loading Bay outer door has no card reader. It opens from outside with a key only. This log lists every person and door event at the Loading Bay.</p>
<div class="table-scroll"><table class="evidence-table">
<thead><tr><th>Recorded time</th><th>Event</th></tr></thead>
<tbody>
<tr><td>18:04:10</td><td>Contractor (yellow hi-vis) enters frame and checks the outer door lock. Leaves frame 18:06:30.</td></tr>
<tr><td colspan="2"><em>No events 18:06:30 to 21:47:10.</em></td></tr>
<tr><td>21:47:10</td><td>Contractor enters frame and begins moving recycling bins.</td></tr>
<tr><td>21:50:30</td><td>Security officer (uniform) enters frame. The two talk briefly.</td></tr>
<tr><td>21:58:10</td><td>Security officer leaves frame.</td></tr>
<tr><td>22:02:00</td><td>Contractor leaves frame.</td></tr>
<tr><td>22:25:40</td><td>Contractor opens the outer door and steps outside.</td></tr>
<tr><td>22:26:30</td><td>Contractor comes back inside, closes the door, leaves frame.</td></tr>
<tr><td>22:31:40</td><td>Outer door unlocked from outside with a key. A man in a grey raincoat, hood up, carrying a camera bag, enters and walks toward the service corridor. Face not visible.</td></tr>
<tr><td>23:20:50</td><td>The same man leaves through the outer door and pulls it shut behind him.</td></tr>
<tr><td>23:36:10</td><td>Security officer steps outside through the outer door. A cigarette is lit.</td></tr>
<tr><td>23:43:50</td><td>Security officer comes back inside.</td></tr>
</tbody></table></div>
</article>`
        },

        /* ---------- 7. WITNESS STATEMENT ---------- */
        doc7: {
            title: "Witness Statement",
            html: `
<article class="evidence-paper">
<p class="paper-label">EVIDENCE 07 · WITNESS STATEMENT</p>
<h2>Statement of Gareth Ames</h2>
<p class="paper-reference">Volunteer transcriber · Taken Wednesday, 09:30 · Not a person of interest</p>
<hr>
<h3>The recording</h3>
<p>I transcribe the Voices Collection on Tuesdays and Thursdays. A fortnight ago I typed up the first forty minutes of the Calloway interview. He wandered a lot. He said the Letters "weren't quite what the paperwork says". He said his dealer, a Mr. Ashby, told him the provenance had "been taken care of", and that Ashby "looks after the people who sign things off". I stopped typing there. It didn't feel like my business. I did mention to one or two people at tea that Mr. Calloway had said something odd about the paperwork.</p>
<h3>Tuesday night</h3>
<p>I was working in the Transcription Room off West Hall until about twenty past eleven. At about 9:47 by my watch I left to fill my water bottle at the cooler at the far end of the hall. A little before ten to ten, as I passed the Wing door, two staff members, both with teal lanyards, were crossing at the door: one going in, one coming out. The one going in had nothing in their hands. The one coming out had a laptop bag on their shoulder. Neither looked at me. I wasn't wearing my glasses and I didn't see faces. I was back in my room by about ten to ten.</p>
<p>At about twenty to eleven I went to the Reading Room to return a reference volume. Noah Vale was at the long table photographing pages with his phone. He had his grey raincoat on and a camera bag beside him. He saw me and turned away. I know his visitor pass expires at eight, but I assumed he had permission.</p>
<p>When I left at about twenty past eleven, the Front Desk was empty. I saw nobody else on the way out.</p>
<p class="paper-signature">Gareth Ames</p>
</article>`
        },

        /* ---------- 8. SUSPECT STATEMENTS ---------- */
        doc8: {
            title: "Suspect Statements",
            html: `
<article class="evidence-paper">
<p class="paper-label">EVIDENCE 08 · RECORDED INTERVIEWS</p>
<h2>Suspect Statements</h2>
<p class="paper-reference">Taken Wednesday morning · Summarised in the speaker's own words</p>
<hr>
<h3>Elena Voss, Archive Curator</h3>
<p>"I left the building at about quarter past eleven. I was in my office most of the evening. I haven't been near the Wing tonight. If the door log says I badged out later than that, the log is wrong. When the Calloway Letters came in, I raised concerns about the condition reports and I was overruled. I signed them into the collection because the Director and the provenance file said they were sound. Mr. Ashby's paperwork arrived complete. Rather too complete, I thought. I've no idea what was on Mr. Calloway's tape."</p>
<h3>Marcus Reed, Security Officer</h3>
<p>"I was at the console all night. I never left it. The camera outage was a fault, not me. Mr. Calloway recorded after hours once. I let him in because the Director had approved it."</p>
<h3>Noah Vale, Researcher</h3>
<p>"I left at eight and didn't come back. If somebody says they saw me later, they're mistaken. My book depends on the Calloway Letters being genuine. If that tape supported that, I'd have wanted it kept, not destroyed."</p>
<h3>Priya Nair, Provenance &amp; Acquisitions Officer</h3>
<p>"I work late on Tuesdays. I went into the Wing at 9:56 to return the Calloway Letters box, was out by 10:05, and badged out of the building at 10:11. I went straight home. I certified the provenance on the documents Mr. Ashby supplied and I stand by it. Audio isn't my area. I don't know what Mr. Calloway said on that tape."</p>
<h3>Dr. Julian Hart, Director</h3>
<p>"I left just after nine for the Meridian Hotel charity gala, and I returned the cabinet key to the desk first. The Calloway Letters were thoroughly vetted. Mr. Ashby is a respected dealer and I've known him socially for years. I won't have it suggested that the acquisition was improper."</p>
<h3>Tessa Brandt, Night Contractor</h3>
<p>"Boiler room check, then the bins at the Loading Bay, then polishing West Hall from half past eleven. The camera going off was my polisher tripping the circuit. It's done it before; it's in the tickets. I never lent my key to anyone. When I cleaned the Reading Room the night Mr. Calloway recorded, I heard him talking about letters and a dealer. I didn't understand it."</p>
</article>`
        },

        /* ---------- 9. MAINTENANCE SCHEDULE ---------- */
        doc9: {
            title: "Maintenance Schedule",
            html: `
<article class="evidence-paper">
<p class="paper-label">EVIDENCE 09 · FACILITIES</p>
<h2>Maintenance Schedule and Open Tickets</h2>
<p class="paper-reference">Circulated to all staff and contractors · This week</p>
<hr>
<h3>Scheduled work</h3>
<div class="table-scroll"><table class="evidence-table">
<thead><tr><th>When</th><th>Task</th><th>Who</th></tr></thead>
<tbody>
<tr><td>Tuesday 20:00 to 21:00</td><td>Boiler room check</td><td>T. Brandt</td></tr>
<tr><td>Tuesday 21:30 to 22:15</td><td>Loading Bay bins and recycling</td><td>T. Brandt</td></tr>
<tr><td>Tuesday 23:30 to 00:15</td><td>West Hall floor polishing (socket WH-4)</td><td>T. Brandt</td></tr>
<tr><td>Friday 08:00</td><td>Door-card controller restart (clock correction)</td><td>Facilities</td></tr>
</tbody></table></div>
<p class="paper-note">Wing vault alcove deep clean: completed three weeks ago (T. Brandt, escorted by E. Voss).</p>
<h3>Open tickets</h3>
<div class="table-scroll"><table class="evidence-table">
<thead><tr><th>No.</th><th>Issue</th><th>Status</th></tr></thead>
<tbody>
<tr><td>#2291</td><td>Floor-polisher socket WH-4 shares a circuit with the West Hall camera recorder. It has tripped three times in two months, each time within ten minutes of the polisher starting.</td><td>Open, awaiting electrician</td></tr>
<tr><td>#2310</td><td>Door-card controller clock runs 8 minutes fast.</td><td>Fix booked Friday 08:00</td></tr>
<tr><td>#2305</td><td>West Hall recorder clock runs 3 minutes slow.</td><td>Reset at next maintenance window</td></tr>
<tr><td>#1874</td><td>RMS stores authorisation history inside each item's own record package (original 2009 design). A separate audit database was never bought. As a result, permanently disposing of an item erases its authorisation history.</td><td>Open for three years. Low priority (budget)</td></tr>
<tr><td>#1902</td><td>The security bridge forwards event type, target and authority class only. Staff identities are excluded by Security's own data-protection specification (2014).</td><td>Closed as working as specified</td></tr>
</tbody></table></div>
</article>`
        }
    }
};
