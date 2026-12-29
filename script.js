// Portfolio interactions: day/dusk sun, stockroom demo, skill filter, contact form.
(function () {
    "use strict";
    var $ = function (id) { return document.getElementById(id); };

    /* ---------- The sun: day and dusk ---------- */
    var sun = $("sun");
    sun.addEventListener("click", function () {
        var dusk = document.documentElement.classList.toggle("dusk");
        $("sun-greeting").textContent = dusk ? "Добра вечер" : "Добар ден";
        $("sun-hint").textContent = dusk ? "Good evening" : "Good day";
        sun.setAttribute("aria-label", dusk
            ? "Добра вечер, good evening. Raise the sun"
            : "Добар ден, good day. Set the sun");
        document.querySelector('meta[name="theme-color"]').content = dusk ? "#13202A" : "#D5E6E9";
    });

    /* ---------- Stockroom demo ----------
       Same idea as the real KLIG system: stock is never stored,
       it is the sum of IN movements minus the sum of OUT movements. */
    var SHELF_MAX = 40;
    var START = [
        { type: "in", doc: "Goods receipt", qty: 24 },
        { type: "out", doc: "Invoice", qty: 4 },
        { type: "out", doc: "Shop sale", qty: 1 }
    ];
    var BATTERY =
        '<rect x="5" width="7" height="6" rx="1.5" fill="#13202A"/>' +
        '<rect x="22" width="7" height="6" rx="1.5" fill="#13202A"/>' +
        '<rect y="4" width="34" height="24" rx="4" fill="currentColor"/>' +
        '<path d="M6 16h6M22 16h6M25 13v6" style="stroke: var(--mark)" stroke-width="2" stroke-linecap="round"/>';
    var moves = START.slice();
    var nextNo = 2;

    function stockOnHand() {
        return moves.reduce(function (sum, m) {
            return m.type === "in" ? sum + m.qty : sum - m.qty;
        }, 0);
    }

    function renderStock(newUnits, note) {
        var total = stockOnHand();
        var shelf = "";
        for (var i = 0; i < total; i++) {
            shelf += '<svg class="battery' + (i >= total - newUnits ? " is-new" : "") +
                '" viewBox="0 0 34 28">' + BATTERY + "</svg>";
        }
        $("shelf").innerHTML = shelf;
        $("stock-total").textContent = total;
        $("stock-note").textContent = note;
        $("ledger-rows").innerHTML = moves.slice(-4).reverse().map(function (m) {
            var isIn = m.type === "in";
            return "<tr><td>" + (isIn ? "In" : "Out") + "</td><td>" + m.doc +
                '</td><td class="num">' + (isIn ? "+" : "−") + m.qty + "</td></tr>";
        }).join("");
    }

    $("stock-actions").addEventListener("click", function (e) {
        var btn = e.target.closest("button[data-move]");
        if (!btn) return;
        var action = btn.dataset.move;

        if (action === "reset") {
            moves = START.slice();
            nextNo = 2;
            renderStock(0, "Back to the start.");
        } else if (action === "in") {
            if (stockOnHand() + 10 > SHELF_MAX) {
                $("stock-note").textContent = "The shelf is full. Sell a few first.";
                return;
            }
            moves.push({ type: "in", doc: "Goods receipt #" + nextNo++, qty: 10 });
            renderStock(10, "Ten new batteries on the shelf.");
        } else {
            if (stockOnHand() < 2) {
                $("stock-note").textContent = "Not enough stock. Receive a delivery first.";
                return;
            }
            moves.push({ type: "out", doc: "Shop sale #" + nextNo++, qty: 2 });
            renderStock(0, "Two sold. The history and the shelf still match.");
        }
    });
    renderStock(0, "Press a button and watch the shelf.");

    /* ---------- Skill filter ---------- */
    $("filters").addEventListener("click", function (e) {
        var btn = e.target.closest("button[data-filter]");
        if (!btn) return;
        var project = btn.dataset.filter;
        $("filters").querySelectorAll("button").forEach(function (b) {
            b.setAttribute("aria-pressed", String(b === btn));
        });
        $("skill-groups").classList.toggle("is-filtered", project !== "");
        $("skill-groups").querySelectorAll("li").forEach(function (li) {
            li.classList.toggle("is-lit", project !== "" && (li.dataset.in || "").split(" ").indexOf(project) !== -1);
        });
    });

    /* ---------- Contact form: opens the visitor's email app ---------- */
    var TO = "ivosardzovski@hotmail.com";
    var HINT = "This opens your email app with the message filled in.";
    var messageEl = $("cf-message");
    var subjectEl = $("cf-subject");
    var noteEl = $("form-note");
    var suggested = ""; // last text we filled in, so we never overwrite the visitor's own words

    function setError(text) {
        noteEl.textContent = text || HINT;
        noteEl.classList.toggle("is-error", Boolean(text));
        messageEl.setAttribute("aria-invalid", String(Boolean(text)));
    }

    $("service-grid").addEventListener("click", function (e) {
        var card = e.target.closest("a[data-subject]");
        if (!card) return;
        subjectEl.value = card.dataset.subject;
        if (!messageEl.value.trim() || messageEl.value === suggested) {
            messageEl.value = suggested = card.dataset.message;
        }
        setError("");
    });

    messageEl.addEventListener("input", function () { setError(""); });

    $("contact-form").addEventListener("submit", function (e) {
        e.preventDefault();
        var message = messageEl.value.trim();
        if (!message) {
            setError("Write a short message first.");
            messageEl.focus();
            return;
        }
        var name = $("cf-name").value.trim();
        window.location.href = "mailto:" + TO +
            "?subject=" + encodeURIComponent(subjectEl.value.trim() || "Message from your portfolio") +
            "&body=" + encodeURIComponent(message + (name ? "\n\n" + name : ""));
    });

    /* ---------- Footer year ---------- */
    $("year").textContent = new Date().getFullYear();
})();
