/* =========================================================
   PLOT TWIST — GAME LOGIC
   Reads the case from window.CASE_014 (case-data.js).
   Sections:
     1. State and saving
     2. Time helpers
     3. Evidence locker and document viewer
     4. Progress tracker
     5. Timeline puzzle (clocks, then event order)
     6. Accusation system (6 suspects, 2 attempts)
     7. Start-up
========================================================= */

(function () {
    "use strict";

    const C = window.CASE_014;
    if (!C) { return; }

    const STORAGE_KEY = "plotTwist.case014.v1";
    const $ = (selector, root) => (root || document).querySelector(selector);
    const $$ = (selector, root) => Array.from((root || document).querySelectorAll(selector));

    const docIds = Object.keys(C.documents);
    const eventById = {};
    C.events.forEach((e) => { eventById[e.id] = e; });
    const correctOrder = C.events.map((e) => e.id);
    const suspectById = {};
    C.suspects.forEach((s) => { suspectById[s.id] = s; });

    const els = {
        viewer: $("#document-viewer"),
        notes: $("#detective-notes"),
        progressText: $("#progress-text"),
        progressFill: $("#progress-fill"),
        stageList: $("#stage-list"),
        resetAll: $("#reset-all"),
        timeline: $("#timeline-body"),
        accuse: $("#accuse-root"),
        docList: $(".document-list")
    };
    const emptyViewerHTML = els.viewer ? els.viewer.innerHTML : "";

    /* -----------------------------------------------------
       1. STATE AND SAVING
    ----------------------------------------------------- */

    function freshState() {
        return {
            examined: [],
            notes: "",
            clocks: { console: null, lbcam: null, controller: null, recorder: null },
            clocksSolved: false,
            order: C.initialOrder.slice(),
            orderSolved: false,
            accused: [],
            status: "playing"          // playing | solved | failed
        };
    }

    function clocksAllCorrect(clocks) {
        return C.clocks.every((c) => clocks[c.id] === c.correct);
    }

    function loadState() {
        const base = freshState();
        try {
            const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));
            if (!saved || typeof saved !== "object") { return base; }
            const s = Object.assign(base, saved);
            s.examined = (Array.isArray(s.examined) ? s.examined : []).filter((id) => docIds.indexOf(id) !== -1);
            s.notes = typeof s.notes === "string" ? s.notes : "";
            const validOrder = Array.isArray(s.order) && s.order.length === correctOrder.length &&
                correctOrder.every((id) => s.order.indexOf(id) !== -1);
            if (!validOrder) { s.order = C.initialOrder.slice(); s.orderSolved = false; }
            s.clocks = Object.assign(freshState().clocks, s.clocks || {});
            s.clocksSolved = clocksAllCorrect(s.clocks);
            s.orderSolved = s.clocksSolved && s.orderSolved === true && s.order.join() === correctOrder.join();
            s.accused = (Array.isArray(s.accused) ? s.accused : []).filter((id, i, a) => suspectById[id] && a.indexOf(id) === i);
            if (s.status === "solved" && s.accused.indexOf(C.culprit) === -1) { s.status = "playing"; }
            return s;
        } catch (err) {
            return base;
        }
    }

    function saveState() {
        try { localStorage.setItem(STORAGE_KEY, JSON.stringify(state)); } catch (err) { /* private mode: play on without saving */ }
    }

    let state = loadState();

    /* Temporary screen-only values (not saved) */
    let clockFeedback = "";
    let showHint = false;
    let orderFeedback = null;      // { right: [bool...], text }
    let pendingSuspect = null;
    let busy = false;
    let resetArmed = false;

    function wrongAccusations() { return state.accused.filter((id) => id !== C.culprit).length; }
    function attemptsLeft() { return Math.max(0, C.attempts - wrongAccusations()); }
    function docsReady() {
        return C.unlock.requiredDocs.every((id) => state.examined.indexOf(id) !== -1) &&
            state.examined.length >= C.unlock.minimumDocs;
    }
    function timelineSolved() { return state.clocksSolved && state.orderSolved; }

    /* -----------------------------------------------------
       2. TIME HELPERS
    ----------------------------------------------------- */

    function toSec(text) {
        const p = text.split(":").map(Number);
        return p[0] * 3600 + p[1] * 60 + (p[2] || 0);
    }
    function pad(n) { return (n < 10 ? "0" : "") + n; }
    function fmt(sec, withSeconds) {
        const s = ((sec % 86400) + 86400) % 86400;
        const out = pad(Math.floor(s / 3600)) + ":" + pad(Math.floor((s % 3600) / 60));
        return withSeconds ? out + ":" + pad(s % 60) : out;
    }
    function correctOffset(device) {
        const c = C.clocks.find((x) => x.id === device);
        return c ? c.correct : 0;                 // the handwritten ledger has no machine error
    }
    function correctedTime(ev) {
        const hasSeconds = ev.rec.split(":").length === 3;
        return fmt(toSec(ev.rec) - correctOffset(ev.device) * 60, hasSeconds);
    }
    function applyText(ev) {
        if (ev.device === "ledger") { return "handwritten (±2 min)"; }
        const o = state.clocks[ev.device];
        if (o === null || o === undefined || o === 0) { return "no correction"; }
        return o > 0 ? "subtract " + o + " min" : "add " + (-o) + " min";
    }

    /* -----------------------------------------------------
       3. EVIDENCE LOCKER AND DOCUMENT VIEWER
    ----------------------------------------------------- */

    function renderDocButtons(openId) {
        $$(".document-card").forEach((btn) => {
            const id = btn.dataset.document;
            btn.classList.toggle("is-examined", state.examined.indexOf(id) !== -1);
            btn.classList.toggle("is-open", id === openId);
            if (id === openId) { btn.setAttribute("aria-current", "true"); } else { btn.removeAttribute("aria-current"); }
        });
    }

    function openDocument(id) {
        const doc = C.documents[id];
        if (!doc || !els.viewer) { return; }
        els.viewer.innerHTML = doc.html;
        const firstRead = state.examined.indexOf(id) === -1;
        if (firstRead) { state.examined.push(id); saveState(); }
        renderDocButtons(id);
        if (firstRead) { renderProgress(); renderTimeline(); renderAccuse(); }
        if (window.matchMedia("(max-width: 700px)").matches) {
            els.viewer.closest(".document-viewer").scrollIntoView({ behavior: "smooth", block: "start" });
        }
    }

    /* -----------------------------------------------------
       4. PROGRESS TRACKER
    ----------------------------------------------------- */

    function renderProgress() {
        const total = docIds.length;
        const n = state.examined.length;
        els.progressText.textContent = "Documents examined: " + n + " / " + total;
        els.progressFill.style.width = Math.round((n / total) * 100) + "%";

        const stages = [
            { label: "Examine the evidence (" + Math.min(n, C.unlock.minimumDocs) + "/" + C.unlock.minimumDocs + ")", done: docsReady() },
            { label: "Calibrate the clocks", done: state.clocksSolved },
            { label: "Reconstruct the timeline", done: state.orderSolved },
            { label: state.status === "failed" ? "Case unsolved" : "Accuse the culprit", done: state.status === "solved" }
        ];
        let currentSet = false;
        els.stageList.innerHTML = stages.map((s) => {
            let cls = "";
            if (s.done) { cls = "is-done"; } else if (!currentSet) { cls = "is-current"; currentSet = true; }
            return '<li class="' + cls + '">' + s.label + "</li>";
        }).join("");
    }

    /* -----------------------------------------------------
       5. TIMELINE PUZZLE
    ----------------------------------------------------- */

    function lockedTimelineHTML() {
        const items = C.unlock.requiredDocs.map((id) => {
            const done = state.examined.indexOf(id) !== -1;
            return '<li class="' + (done ? "is-done" : "") + '">Document ' + id.replace("doc", "") + ": " +
                C.documents[id].title + "</li>";
        }).join("");
        return '<div class="challenge-placeholder">' +
            '<span aria-hidden="true">&#128274;</span>' +
            "<p>Timeline reconstruction unlocks after you examine documents 1 to 4 and at least " +
            C.unlock.minimumDocs + " documents in total (" + state.examined.length + " so far).</p>" +
            '<ul class="check-list">' + items + "</ul></div>";
    }

    function clockStepHTML() {
        if (state.clocksSolved) {
            const lines = C.clocks.map((c) => {
                const choice = C.clockChoices.find((x) => x.value === c.correct);
                return "<li><strong>" + c.label + ":</strong> " + choice.label.toLowerCase() + "</li>";
            }).join("");
            return '<div class="tl-step is-complete"><h4>Step 1 &middot; Clocks calibrated &#10003;</h4>' +
                '<ul class="clock-summary">' + lines + "</ul></div>";
        }
        const rows = C.clocks.map((c) => {
            const options = '<option value="">Choose&hellip;</option>' + C.clockChoices.map((o) =>
                '<option value="' + o.value + '"' + (state.clocks[c.id] === o.value ? " selected" : "") + ">" + o.label + "</option>").join("");
            return '<label class="clock-row"><span>' + c.label + '</span><select data-clock="' + c.id + '">' + options + "</select></label>";
        }).join("");
        return '<div class="tl-step"><h4>Step 1 &middot; Which clocks can you trust?</h4>' +
            "<p>Some machines in this building are wrong. Say how far out each one is. " +
            "Door-card and camera times must be corrected before you can put events in order.</p>" +
            '<div class="clock-grid">' + rows + "</div>" +
            '<div class="tl-actions"><button type="button" class="primary-button tl-button" id="check-clocks">Check the clocks</button>' +
            '<button type="button" class="link-button" id="clock-hint-btn">' + (showHint ? "Hide hint" : "Need a hint?") + "</button></div>" +
            '<p class="tl-feedback" id="clock-feedback" aria-live="polite">' + clockFeedback + "</p>" +
            '<p class="tl-hint"' + (showHint ? "" : " hidden") + ">" + C.clockHint + "</p></div>";
    }

    function orderStepHTML() {
        if (!state.clocksSolved) { return ""; }
        if (state.orderSolved) {
            const items = correctOrder.map((id) => {
                const ev = eventById[id];
                const key = id === "e7" || id === "e13";
                return '<li class="' + (key ? "is-key" : "") + '"><time>' + correctedTime(ev) + "</time><span>" + ev.title +
                    '<small>Document ' + ev.doc + " &middot; " + C.deviceNames[ev.device] + "</small></span></li>";
            }).join("");
            const facts = C.establishedFacts.map((f) => "<li>" + f + "</li>").join("");
            return '<div class="tl-step is-complete"><h4>Step 2 &middot; Timeline verified &#10003;</h4>' +
                '<ol class="verified-timeline">' + items + "</ol>" +
                '<div class="facts-box"><h5>Established facts</h5><ul>' + facts + "</ul>" +
                '<p class="final-question">' + C.finalQuestion + "</p>" +
                '<a class="primary-button tl-button" href="#guess">Go to the accusation</a></div></div>';
        }
        const cards = state.order.map((id, i) => {
            const ev = eventById[id];
            const cls = orderFeedback ? (orderFeedback.right[i] ? " is-right" : "") : "";
            return '<li class="event-card' + cls + '" data-id="' + id + '">' +
                '<div class="event-text"><strong>' + ev.title + "</strong>" +
                "<span>Document " + ev.doc + " &middot; " + C.deviceNames[ev.device] + " &middot; recorded " + ev.rec +
                " &middot; <em>" + applyText(ev) + "</em></span></div>" +
                '<div class="event-controls">' +
                '<button type="button" data-move="up" aria-label="Move earlier: ' + ev.title + '"' + (i === 0 ? " disabled" : "") + ">&#9650;</button>" +
                '<button type="button" data-move="down" aria-label="Move later: ' + ev.title + '"' + (i === state.order.length - 1 ? " disabled" : "") + ">&#9660;</button>" +
                "</div></li>";
        }).join("");
        return '<div class="tl-step"><h4>Step 2 &middot; Put the night in order</h4>' +
            "<p>Apply your corrections, then arrange the events from earliest (top) to latest (bottom).</p>" +
            '<ol class="event-list" id="event-list">' + cards + "</ol>" +
            '<div class="tl-actions"><button type="button" class="primary-button tl-button" id="check-order">Check the order</button></div>' +
            '<p class="tl-feedback" id="order-feedback" aria-live="polite">' + (orderFeedback ? orderFeedback.text : "") + "</p></div>";
    }

    function renderTimeline() {
        if (!els.timeline) { return; }
        els.timeline.innerHTML = docsReady()
            ? clockStepHTML() + orderStepHTML()
            : '<p class="challenge-intro">The records don\'t agree with each other. Before you accuse anyone, reconstruct what actually happened.</p>' + lockedTimelineHTML();
    }

    function onTimelineChange(e) {
        const sel = e.target.closest("select[data-clock]");
        if (!sel) { return; }
        state.clocks[sel.dataset.clock] = sel.value === "" ? null : Number(sel.value);
        saveState();
    }

    function onTimelineClick(e) {
        const t = e.target;
        if (t.closest("#clock-hint-btn")) {
            showHint = !showHint;
            renderTimeline();
            return;
        }
        if (t.closest("#check-clocks")) {
            const missing = C.clocks.some((c) => state.clocks[c.id] === null);
            if (missing) { clockFeedback = "Choose a value for every clock first."; renderTimeline(); return; }
            const results = C.clocks.map((c) => ({ c: c, ok: state.clocks[c.id] === c.correct }));
            const good = results.filter((r) => r.ok).length;
            if (good === C.clocks.length) {
                state.clocksSolved = true;
                clockFeedback = "";
                showHint = false;
                saveState();
                renderProgress();
                renderTimeline();
                return;
            }
            clockFeedback = good + " of " + C.clocks.length + " correct. Check again: " +
                results.filter((r) => !r.ok).map((r) => r.c.label).join(", ") + ".";
            renderTimeline();
            return;
        }
        const move = t.closest("button[data-move]");
        if (move) {
            const card = move.closest(".event-card");
            const id = card.dataset.id;
            const i = state.order.indexOf(id);
            const j = move.dataset.move === "up" ? i - 1 : i + 1;
            if (j < 0 || j >= state.order.length) { return; }
            state.order[i] = state.order[j];
            state.order[j] = id;
            orderFeedback = null;
            saveState();
            renderTimeline();
            const again = $('.event-card[data-id="' + id + '"] button[data-move="' + move.dataset.move + '"]', els.timeline) ||
                $('.event-card[data-id="' + id + '"] button', els.timeline);
            if (again) { again.focus(); }
            return;
        }
        if (t.closest("#check-order")) {
            const right = state.order.map((id, i) => id === correctOrder[i]);
            const n = right.filter(Boolean).length;
            if (n === correctOrder.length) {
                state.orderSolved = true;
                orderFeedback = null;
                saveState();
                renderProgress();
                renderTimeline();
                renderAccuse();
                return;
            }
            orderFeedback = { right: right, text: n + " of " + correctOrder.length + " events are in the right place (marked in green)." };
            renderTimeline();
        }
    }

    /* -----------------------------------------------------
       6. ACCUSATION SYSTEM
    ----------------------------------------------------- */

    function lockedAccuseHTML() {
        const items = [
            [docsReady(), "Examine documents 1 to 4 and at least " + C.unlock.minimumDocs + " in total (" + state.examined.length + " so far)"],
            [state.clocksSolved, "Calibrate the clocks"],
            [state.orderSolved, "Reconstruct the timeline"]
        ].map((x) => '<li class="' + (x[0] ? "is-done" : "") + '">' + x[1] + "</li>").join("");
        return '<div class="accuse-locked"><span aria-hidden="true">&#128274;</span>' +
            "<p>The Chief Inspector has authorised two formal accusations. They unlock when your investigation is ready.</p>" +
            '<ul class="check-list">' + items + "</ul></div>";
    }

    function accusationLogHTML() {
        const wrong = state.accused.filter((id) => id !== C.culprit);
        if (!wrong.length) { return ""; }
        return '<ul class="accusation-log">' + wrong.map((id) =>
            "<li><strong>" + suspectById[id].name + " is not the culprit.</strong> " + suspectById[id].clearing + "</li>").join("") + "</ul>";
    }

    function endingHTML() {
        if (state.status === "solved") {
            const used = state.accused.length;
            const sections = C.solved.sections.map((s) => "<h4>" + s[0] + "</h4><p>" + s[1] + "</p>").join("");
            return '<div class="ending is-solved"><p class="ending-label">CASE FILE 014 &middot; CLOSED</p><h3>' + C.solved.headline + "</h3>" +
                '<p class="ending-stats">Solved with ' + used + " of " + C.attempts + " accusations used.</p>" + sections +
                '<div class="ending-actions"><button type="button" class="guess-reset" id="new-game">Play again</button></div></div>';
        }
        return '<div class="ending is-failed"><p class="ending-label">CASE FILE 014 &middot; UNSOLVED</p><h3>' + C.failed.headline + "</h3>" +
            "<p>" + C.failed.text + "</p><p>" + C.failed.why + "</p>" +
            '<div class="ending-actions"><button type="button" class="guess-reset" id="reopen-case">Reopen the case</button>' +
            '<button type="button" class="link-button" id="new-game">Start a new investigation</button></div>' +
            '<p class="ending-note">Reopening restores your two accusations and keeps your documents, notes and timeline.</p></div>';
    }

    function renderAccuse() {
        if (!els.accuse) { return; }
        if (state.status === "playing" && !timelineSolved()) {
            els.accuse.innerHTML = lockedAccuseHTML();
            return;
        }
        const left = attemptsLeft();
        const playing = state.status === "playing";
        let pips = "";
        for (let i = 0; i < C.attempts; i++) { pips += '<span class="pip' + (i < left ? " is-full" : "") + '"></span>'; }

        const buttons = C.suspects.map((s) => {
            const accused = state.accused.indexOf(s.id) !== -1;
            const isCulprit = accused && s.id === C.culprit;
            const cls = "guess-button" + (accused ? (isCulprit ? " is-correct" : " is-incorrect") : "") +
                (pendingSuspect === s.id ? " is-selected" : "");
            const disabled = !playing || accused || busy || pendingSuspect !== null;
            return '<button type="button" class="' + cls + '" data-suspect="' + s.id + '"' + (disabled ? " disabled" : "") + ">" +
                s.name + "<small>" + s.role + "</small></button>";
        }).join("");

        let confirm = "";
        if (playing && pendingSuspect) {
            confirm = '<div class="confirm-panel" id="confirm-panel" role="group" aria-label="Confirm accusation">' +
                "<p>Accuse <strong>" + suspectById[pendingSuspect].name + "</strong>? This uses 1 of your " + left +
                " remaining accusation" + (left === 1 ? "" : "s") + ".</p>" +
                '<div class="confirm-actions"><button type="button" class="guess-button" id="confirm-accuse"' + (busy ? " disabled" : "") + ">Confirm accusation</button>" +
                '<button type="button" class="link-button" id="cancel-accuse">Cancel</button></div></div>';
        }

        els.accuse.innerHTML =
            '<div class="attempts" role="status" aria-label="' + left + " of " + C.attempts + ' accusations remaining">' +
            "<span>ACCUSATIONS REMAINING</span><span class=\"pips\">" + pips + "</span><strong>" + left + " / " + C.attempts + "</strong></div>" +
            '<div class="guess-options">' + buttons + "</div>" + confirm +
            '<div class="guess-result" id="guess-result" aria-live="polite">' + accusationLogHTML() + "</div>" +
            (playing ? "" : endingHTML());
    }

    function onAccuseClick(e) {
        const t = e.target;
        const suspectBtn = t.closest("button[data-suspect]");
        if (suspectBtn) {
            if (busy || state.status !== "playing" || suspectBtn.disabled) { return; }
            pendingSuspect = suspectBtn.dataset.suspect;
            renderAccuse();
            const c = $("#confirm-accuse", els.accuse);
            if (c) { c.focus(); }
            return;
        }
        if (t.closest("#cancel-accuse")) {
            const id = pendingSuspect;
            pendingSuspect = null;
            renderAccuse();
            const b = id && $('button[data-suspect="' + id + '"]', els.accuse);
            if (b) { b.focus(); }
            return;
        }
        if (t.closest("#confirm-accuse")) {
            /* The lock: only one accusation can be processed at a time */
            if (busy || !pendingSuspect || state.status !== "playing") { return; }
            busy = true;
            const id = pendingSuspect;
            pendingSuspect = null;
            if (state.accused.indexOf(id) === -1) {
                state.accused.push(id);
                if (id === C.culprit) { state.status = "solved"; }
                else if (attemptsLeft() <= 0) { state.status = "failed"; }
            }
            saveState();
            renderProgress();
            renderAccuse();
            setTimeout(function () { busy = false; renderAccuse(); }, 700);
            return;
        }
        if (t.closest("#reopen-case")) {
            state.accused = [];
            state.status = "playing";
            pendingSuspect = null;
            saveState();
            renderProgress();
            renderAccuse();
            return;
        }
        if (t.closest("#new-game")) { startNewInvestigation(); }
    }

    /* -----------------------------------------------------
       7. START-UP, RESET AND EVENTS
    ----------------------------------------------------- */

    function startNewInvestigation() {
        state = freshState();
        clockFeedback = ""; showHint = false; orderFeedback = null; pendingSuspect = null; busy = false; resetArmed = false;
        saveState();
        els.viewer.innerHTML = emptyViewerHTML;
        els.notes.value = "";
        els.resetAll.textContent = "Start a new investigation";
        renderDocButtons(null);
        renderProgress();
        renderTimeline();
        renderAccuse();
        const sec = $("#investigation");
        if (sec) { sec.scrollIntoView({ behavior: "smooth", block: "start" }); }
    }

    function init() {
        els.notes.value = state.notes;
        els.notes.addEventListener("input", function () { state.notes = els.notes.value; saveState(); });

        els.docList.addEventListener("click", function (e) {
            const btn = e.target.closest(".document-card");
            if (btn) { openDocument(btn.dataset.document); }
        });

        els.timeline.addEventListener("click", onTimelineClick);
        els.timeline.addEventListener("change", onTimelineChange);
        els.accuse.addEventListener("click", onAccuseClick);

        els.resetAll.addEventListener("click", function () {
            if (!resetArmed) {
                resetArmed = true;
                els.resetAll.textContent = "Click again to erase all progress";
                setTimeout(function () {
                    if (resetArmed) { resetArmed = false; els.resetAll.textContent = "Start a new investigation"; }
                }, 4000);
                return;
            }
            startNewInvestigation();
        });

        renderDocButtons(null);
        renderProgress();
        renderTimeline();
        renderAccuse();
    }

    init();
})();
