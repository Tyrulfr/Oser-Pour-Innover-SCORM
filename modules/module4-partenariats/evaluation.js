/**
 * Tuile « Évaluation » d'un module : activités de validation (notées) et réflexives (non notées).
 * Types : sort (trier), match (relier), order (remettre dans l'ordre), scale (curseur), situation (mise en situation).
 * Interaction au clic / tactile (choisir une carte, puis sa destination), au glisser-déposer et au clavier.
 * Contenu : window.EVALUATION_BANK[moduleKey]. Suivi : ProgressApp.markEval / finishEval.
 */
(function (global) {
    var bank, root, moduleKey, answers = {};

    function el(tag, cls, html) {
        var n = document.createElement(tag);
        if (cls) n.className = cls;
        if (html != null) n.innerHTML = html;
        return n;
    }
    function esc(s) {
        return String(s).replace(/[&<>"']/g, function (c) {
            return ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c];
        });
    }
    function shuffle(arr, seed) {
        var a = arr.slice(), s = seed || 7, i, j, t;
        for (i = a.length - 1; i > 0; i--) {
            s = (s * 9301 + 49297) % 233280;
            j = Math.floor((s / 233280) * (i + 1));
            t = a[i]; a[i] = a[j]; a[j] = t;
        }
        return a;
    }
    function seedOf(str) {
        var h = 0, i;
        for (i = 0; i < str.length; i++) h = (h * 31 + str.charCodeAt(i)) % 100000;
        return h + 11;
    }
    function scored(act) { return act.type === "sort" || act.type === "match" || act.type === "order"; }

    function block(act, idx) {
        var b = el("section", "evx-block");
        b.setAttribute("data-type", act.type);
        b.setAttribute("data-scored", scored(act) ? "1" : "0");
        var head = el("div", "evx-head",
            '<p class="evx-kicker">Activité ' + (idx + 1) + " · " + esc(act.label || "") + "</p>" +
            "<h2>" + esc(act.title) + "</h2>" +
            (act.consigne ? '<p class="evx-consigne">' + esc(act.consigne) + "</p>" : ""));
        b.appendChild(head);
        var body = el("div", "evx-body");
        b.appendChild(body);
        var foot = el("div", "evx-foot");
        b.appendChild(foot);
        return { node: b, body: body, foot: foot };
    }

    function feedbackBox(text, ok) {
        return el("div", "evx-feedback " + (ok === true ? "is-ok" : ok === false ? "is-ko" : "is-neutral"), text);
    }

    function doneState(act, res) {
        answers[act.id] = res;
        global.ProgressApp && ProgressApp.markEval && ProgressApp.markEval(act.id, res.s, res.r, act.title, scored(act));
        updateSummary();
    }

    /* ---------- sélection partagée (clic / tactile / clavier) ---------- */
    var picked = null;
    function pick(card) {
        if (picked) picked.classList.remove("is-picked");
        if (picked === card) { picked = null; return; }
        picked = card;
        if (card) card.classList.add("is-picked");
    }
    function makeCard(text, id) {
        var c = el("button", "evx-card", esc(text));
        c.type = "button";
        c.setAttribute("data-id", id);
        c.draggable = true;
        c.addEventListener("dragstart", function (e) {
            pick(c);
            try { e.dataTransfer.setData("text/plain", id); } catch (err) {}
        });
        return c;
    }
    function makeDrop(zone, onDrop) {
        zone.addEventListener("dragover", function (e) { e.preventDefault(); zone.classList.add("is-over"); });
        zone.addEventListener("dragleave", function () { zone.classList.remove("is-over"); });
        zone.addEventListener("drop", function (e) {
            e.preventDefault(); zone.classList.remove("is-over");
            if (picked) onDrop(picked);
        });
        zone.addEventListener("click", function (e) {
            if (e.target.closest(".evx-card") && e.target.closest(".evx-card").parentNode === zone.querySelector(".evx-zone-cards")) {
                return;
            }
            if (picked) onDrop(picked);
        });
    }

    /* ---------- TRIER ---------- */
    function renderSort(act, ui, prev) {
        var pool = el("div", "evx-pool");
        pool.setAttribute("aria-label", "Cartes à classer");
        var zones = el("div", "evx-zones");
        var zoneMap = {};
        act.categories.forEach(function (cat) {
            var z = el("div", "evx-zone");
            z.setAttribute("data-cat", cat.id);
            z.innerHTML = '<div class="evx-zone-title">' + esc(cat.label) + '</div><div class="evx-zone-cards"></div>';
            zones.appendChild(z);
            zoneMap[cat.id] = z;
        });
        var items = shuffle(act.items.map(function (it, i) { return { text: it.text, cat: it.cat, id: act.id + "_" + i }; }), seedOf(act.id));
        var cards = {};
        items.forEach(function (it) {
            var c = makeCard(it.text, it.id);
            cards[it.id] = { node: c, item: it };
            c.addEventListener("click", function (e) { e.stopPropagation(); pick(c); });
            pool.appendChild(c);
        });
        function place(card, zone) {
            (zone ? zone.querySelector(".evx-zone-cards") : pool).appendChild(card);
            pick(null);
            check.disabled = pool.querySelectorAll(".evx-card").length > 0;
        }
        Object.keys(zoneMap).forEach(function (k) { makeDrop(zoneMap[k], function (c) { place(c, zoneMap[k]); }); });
        makeDrop(pool, function (c) { place(c, null); });
        ui.body.appendChild(pool);
        ui.body.appendChild(zones);
        ui.body.appendChild(el("p", "evx-help", "Choisissez une carte, puis la colonne où la ranger (ou glissez-la)."));
        var check = el("button", "evx-btn", "Vérifier");
        check.type = "button"; check.disabled = true;
        ui.foot.appendChild(check);
        function correct(r) {
            var ok = 0;
            Object.keys(cards).forEach(function (id) {
                var c = cards[id], z = c.node.closest(".evx-zone"), good = z && z.getAttribute("data-cat") === c.item.cat;
                c.node.classList.add(good ? "is-ok" : "is-ko");
                c.node.disabled = true; c.node.draggable = false;
                if (good) ok++;
                else {
                    var hint = el("span", "evx-correction", " → " + esc(act.categories.filter(function (k) { return k.id === c.item.cat; })[0].label));
                    c.node.appendChild(hint);
                }
            });
            return ok / items.length;
        }
        function finish(res) {
            var s = correct(res);
            check.remove();
            ui.foot.appendChild(feedbackBox("<strong>" + Math.round(s * 100) + " % bien classé.</strong> " + esc(act.feedback || ""), s >= 0.7));
            return s;
        }
        if (prev) {
            Object.keys(prev.r || {}).forEach(function (id) { if (cards[id] && zoneMap[prev.r[id]]) zoneMap[prev.r[id]].querySelector(".evx-zone-cards").appendChild(cards[id].node); });
            finish(prev);
            return;
        }
        check.addEventListener("click", function () {
            var r = {};
            Object.keys(cards).forEach(function (id) { var z = cards[id].node.closest(".evx-zone"); r[id] = z ? z.getAttribute("data-cat") : ""; });
            var s = finish({ r: r });
            doneState(act, { s: s, r: r });
        });
    }

    /* ---------- RELIER ---------- */
    function renderMatch(act, ui, prev) {
        var wrap = el("div", "evx-match");
        var left = el("div", "evx-col"), right = el("div", "evx-col");
        var pairs = act.pairs.map(function (p, i) { return { l: p.left, r: p.right, i: i }; });
        var rights = shuffle(pairs, seedOf(act.id));
        var links = {}; // index gauche -> index droite
        var colors = ["#00AE68", "#F0821A", "#1D3258", "#63003C", "#2A8FBD", "#8C6D1F", "#5B3FA6"];
        var lnodes = [], rnodes = [];
        var selL = null;
        pairs.forEach(function (p) {
            var b = el("button", "evx-mcard evx-left", esc(p.l)); b.type = "button";
            b.addEventListener("click", function () {
                if (b.disabled) return;
                lnodes.forEach(function (n) { n.classList.remove("is-picked"); });
                selL = (selL === p.i) ? null : p.i;
                if (selL !== null) b.classList.add("is-picked");
            });
            lnodes[p.i] = b; left.appendChild(b);
        });
        rights.forEach(function (p) {
            var b = el("button", "evx-mcard evx-right", esc(p.r)); b.type = "button";
            b.addEventListener("click", function () {
                if (b.disabled || selL === null) return;
                Object.keys(links).forEach(function (k) { if (links[k] === p.i) delete links[k]; });
                links[selL] = p.i;
                selL = null;
                paint();
            });
            rnodes[p.i] = b; right.appendChild(b);
        });
        function paint() {
            lnodes.forEach(function (n) { n.classList.remove("is-picked"); n.style.borderColor = ""; n.removeAttribute("data-tag"); });
            rnodes.forEach(function (n) { n.style.borderColor = ""; n.removeAttribute("data-tag"); });
            var k = 0;
            Object.keys(links).forEach(function (li) {
                var col = colors[k % colors.length], tag = String.fromCharCode(65 + k);
                lnodes[li].style.borderColor = col; lnodes[li].setAttribute("data-tag", tag);
                rnodes[links[li]].style.borderColor = col; rnodes[links[li]].setAttribute("data-tag", tag);
                k++;
            });
            check.disabled = Object.keys(links).length < pairs.length;
        }
        wrap.appendChild(left); wrap.appendChild(right);
        ui.body.appendChild(wrap);
        ui.body.appendChild(el("p", "evx-help", "Choisissez un terme à gauche, puis sa définition à droite. Les paires prennent la même couleur et la même lettre."));
        var check = el("button", "evx-btn", "Vérifier");
        check.type = "button"; check.disabled = true;
        ui.foot.appendChild(check);
        function finish() {
            var ok = 0;
            pairs.forEach(function (p) {
                var good = links[p.i] === p.i;
                if (good) ok++;
                lnodes[p.i].classList.add(good ? "is-ok" : "is-ko");
                lnodes[p.i].disabled = true;
                if (!good) lnodes[p.i].appendChild(el("span", "evx-correction", " → " + esc(p.r)));
            });
            rnodes.forEach(function (n) { n.disabled = true; });
            check.remove();
            var s = ok / pairs.length;
            ui.foot.appendChild(feedbackBox("<strong>" + ok + " / " + pairs.length + " paires justes.</strong> " + esc(act.feedback || ""), s >= 0.7));
            return s;
        }
        if (prev) { links = prev.r || {}; paint(); finish(); return; }
        check.addEventListener("click", function () {
            var r = JSON.parse(JSON.stringify(links));
            var s = finish();
            doneState(act, { s: s, r: r });
        });
    }

    /* ---------- ORDONNER ---------- */
    function renderOrder(act, ui, prev) {
        var list = el("ol", "evx-order");
        var items = act.items.map(function (t, i) { return { t: t, i: i }; });
        var order = prev ? prev.r : shuffle(items, seedOf(act.id)).map(function (x) { return x.i; });
        if (!prev && order.every(function (v, k) { return v === k; })) order.reverse();
        function draw(locked) {
            list.innerHTML = "";
            order.forEach(function (ix, pos) {
                var li = el("li", "evx-oitem");
                li.setAttribute("data-ix", ix);
                li.draggable = !locked;
                li.innerHTML = '<span class="evx-onum">' + (pos + 1) + '</span><span class="evx-otext">' + esc(items[ix].t) + "</span>";
                if (!locked) {
                    var up = el("button", "evx-obtn", '<i class="fa-solid fa-arrow-up"></i>'); up.type = "button"; up.setAttribute("aria-label", "Monter"); up.disabled = pos === 0;
                    var dn = el("button", "evx-obtn", '<i class="fa-solid fa-arrow-down"></i>'); dn.type = "button"; dn.setAttribute("aria-label", "Descendre"); dn.disabled = pos === order.length - 1;
                    up.addEventListener("click", function () { move(pos, pos - 1); });
                    dn.addEventListener("click", function () { move(pos, pos + 1); });
                    li.appendChild(up); li.appendChild(dn);
                    li.addEventListener("dragstart", function (e) { try { e.dataTransfer.setData("text/plain", String(pos)); } catch (err) {} li.classList.add("is-picked"); });
                    li.addEventListener("dragover", function (e) { e.preventDefault(); });
                    li.addEventListener("drop", function (e) {
                        e.preventDefault();
                        var from = parseInt(e.dataTransfer.getData("text/plain"), 10);
                        if (!isNaN(from)) move(from, pos);
                    });
                } else {
                    var good = ix === pos;
                    li.classList.add(good ? "is-ok" : "is-ko");
                    if (!good) li.appendChild(el("span", "evx-correction", "place attendue : " + (ix + 1)));
                }
                list.appendChild(li);
            });
        }
        function move(a, b) {
            if (b < 0 || b >= order.length) return;
            var v = order.splice(a, 1)[0];
            order.splice(b, 0, v);
            draw(false);
        }
        ui.body.appendChild(list);
        ui.body.appendChild(el("p", "evx-help", "Utilisez les flèches (ou glissez les étapes) pour les remettre dans l’ordre."));
        var check = el("button", "evx-btn", "Vérifier");
        check.type = "button";
        ui.foot.appendChild(check);
        function finish() {
            draw(true);
            var ok = order.filter(function (v, k) { return v === k; }).length;
            var s = ok / order.length;
            check.remove();
            ui.foot.appendChild(feedbackBox("<strong>" + ok + " / " + order.length + " étapes à la bonne place.</strong> " + esc(act.feedback || ""), s >= 0.7));
            return s;
        }
        if (prev) { finish(); return; }
        draw(false);
        check.addEventListener("click", function () {
            var r = order.slice();
            var s = finish();
            doneState(act, { s: s, r: r });
        });
    }

    /* ---------- CURSEUR / MISE EN SITUATION (réflexif) ---------- */
    function renderChoice(act, ui, prev) {
        var opts = act.type === "scale" ? act.levels : act.options;
        var list = el("div", act.type === "scale" ? "evx-scale" : "evx-situation");
        if (act.question) ui.body.appendChild(el("p", "evx-question", esc(act.question)));
        var out = el("div", "evx-reflect-out");
        var btns = [];
        function show(i, save) {
            btns.forEach(function (b, k) { b.classList.toggle("is-chosen", k === i); b.setAttribute("aria-pressed", k === i ? "true" : "false"); });
            out.innerHTML = "";
            out.appendChild(feedbackBox(opts[i].feedback, null));
            if (act.closing) out.appendChild(el("p", "evx-closing", esc(act.closing)));
            if (save) doneState(act, { s: null, r: i });
        }
        opts.forEach(function (o, i) {
            var b = el("button", "evx-choice", (act.type === "scale" ? '<span class="evx-step">' + (i + 1) + "</span>" : "") + "<span>" + esc(o.label || o.text) + "</span>");
            b.type = "button";
            b.setAttribute("aria-pressed", "false");
            b.addEventListener("click", function () { show(i, true); });
            btns.push(b); list.appendChild(b);
        });
        ui.body.appendChild(list);
        ui.body.appendChild(out);
        ui.foot.appendChild(el("p", "evx-help", "Choisissez ce qui vous correspond, puis lisez le retour. Vous pouvez changer d’avis."));
        if (prev && prev.r != null && opts[prev.r]) show(prev.r, false);
    }

    /* ---------- synthèse ---------- */
    var summary;
    function stats() {
        var acts = bank.activities, sc = 0, n = 0, done = 0, refl = 0, reflDone = 0;
        acts.forEach(function (a) {
            var r = answers[a.id];
            if (scored(a)) { n++; if (r) { done++; sc += r.s; } }
            else { refl++; if (r) reflDone++; }
        });
        return { pct: n ? Math.round((sc / n) * 100) : 0, scoredDone: done, scoredTotal: n, refl: refl, reflDone: reflDone, all: done === n && reflDone === refl };
    }
    function updateSummary() {
        if (!summary) return;
        var st = stats(), th = bank.threshold || 70;
        var html = '<div class="evx-sum-row"><span>Activités faites</span><strong>' + (st.scoredDone + st.reflDone) + " / " + (st.scoredTotal + st.refl) + "</strong></div>";
        if (st.all) {
            var ok = st.pct >= th;
            html += '<div class="evx-result ' + (ok ? "is-ok" : "is-ko") + '"><strong>' + st.pct + " %</strong> — " +
                (ok ? "Module validé. " + esc(bank.success || "") : "Pour valider le module, il faut atteindre " + th + " %. Revoyez les grains concernés, puis recommencez l’évaluation.") + "</div>";
            if (global.ProgressApp && ProgressApp.finishEval) ProgressApp.finishEval(st.pct, th);
        } else {
            html += '<p class="evx-help">Votre résultat s’affiche lorsque toutes les activités sont faites.</p>';
        }
        summary.querySelector(".evx-sum-body").innerHTML = html;
        var redo = summary.querySelector(".evx-redo");
        redo.hidden = !st.all;
    }

    function mount(key) {
        moduleKey = key;
        bank = (global.EVALUATION_BANK || {})[key];
        root = document.getElementById("evaluation-root");
        if (!bank || !root) return;
        var prev = (global.ProgressApp && ProgressApp.getEvalAnswers) ? ProgressApp.getEvalAnswers() : {};
        answers = {};
        bank.activities.forEach(function (a) { if (prev[a.id]) answers[a.id] = prev[a.id]; });
        root.innerHTML = "";
        if (bank.intro) root.appendChild(el("div", "evx-intro", bank.intro));
        bank.activities.forEach(function (act, i) {
            var ui = block(act, i);
            var p = answers[act.id];
            if (act.type === "sort") renderSort(act, ui, p);
            else if (act.type === "match") renderMatch(act, ui, p);
            else if (act.type === "order") renderOrder(act, ui, p);
            else renderChoice(act, ui, p);
            root.appendChild(ui.node);
        });
        summary = el("section", "evx-summary", '<h2>Votre bilan</h2><div class="evx-sum-body"></div><button type="button" class="evx-btn evx-redo" hidden>Recommencer l’évaluation</button>');
        summary.querySelector(".evx-redo").addEventListener("click", function () {
            if (!confirm("Effacer vos réponses et recommencer l’évaluation ?")) return;
            if (global.ProgressApp && ProgressApp.resetEval) ProgressApp.resetEval();
            mount(moduleKey);
            window.scrollTo(0, 0);
        });
        root.appendChild(summary);
        updateSummary();
    }

    global.EvaluationApp = { mount: mount };
})(window);
