/**
 * Versions alternatives des vidéos (remontages « Modif_TOF »).
 * Un bouton par vidéo concernée bascule entre la version en ligne (emedia)
 * et la/les vidéo(s) alternative(s), hébergées sur eMedia. Les vidéos en plusieurs parties
 * s'affichent avec des onglets « 1 sur N ».
 * Clé = identifiant du permalien emedia de la vidéo d'origine.
 */
(function () {
    function v(oid, label) { return { src: "https://emedia.paris-saclay.fr/permalink/" + oid + "/iframe/", label: label || "" }; }

    var ALT = {
        /* ---- Témoins ---- */
        "v126d6e78edeepa27yj8": [v("v126d6e87b1ec74ztxuu")],
        "v126d6e78ee10i898s48": [v("v126d6e87b253u6klsxt")],
        "v126d6e78ee62kyn4v9d": [v("v126d6e87b2cbjq1uv55")],
        "v126d6e78eeafljb20jf": [v("v126d6e87b3364yii28t")],
        "v126d6e78ef070i3x7bh": [v("v126d6e87b3ab59jbxqa")],
        "v126d6e78ef2bzl8i6aj": [v("v126d6e87b405j7zlvh4")],
        "v126d6e78ef7eun3faci": [v("v126d6e87b47992lf3e3")],
        "v126d6e78efd7k6zcgku": [v("v126d6e87b4e0zj5l478")],
        "v126d6e78effcmzvqey1": [v("v126d6e87b578q9duu3t")],
        "v126d6e78f047f5pd3bh": [v("v126d6e87b5daoekqpfa")],
        "v126d6e78f05cs7cvw2r": [v("v126d6e87b64653dxwxc")], /* page grain 11 (titrée T12) */
        "v126d6e78f099v79osg9": [v("v126d6e87b6aeq9vir1r")], /* page grain 12 (titrée T11) */
        "v126d6e78f0c1d5hjvjd": [v("v126d6e87b72e2a386a7")],
        /* ---- Experts (découpés) ---- */
        "v126d6e79094245iw5d9": [
            v("v126d6e87addatg2wx1d", "Les origines d'une innovation issue de la recherche"),
            v("v126d6e87ae2ecqwxbbz", "Circonstances, opportunités et motivations")
        ],
        "v126d6e790b30gb4pkum": [
            v("v126d6e87afbahhv1c9o", "Cadre et création d'entreprise"),
            v("v126d6e87afcfcyztnfq", "Concours scientifique"),
            v("v126d6e87b013yodosbj", "Participation à la gouvernance")
        ],
        "v126d6e790ad8177bgwr": [
            v("v126d6e87ae81esli6qj", "La SATT et la prématuration"),
            v("v126d6e87aef0ydsnk0b", "Étude de marché et proposition de valeur"),
            v("v126d6e87af43ci5nh8w", "La maturation à la SATT")
        ],
        "v126d6e790b5am7x8wcz": [
            v("v126d6e87b072ki7nuwn", "Du diagnostic à la preuve de concept"),
            v("v126d6e87b0cc42oc0wf", "Du prototype à la levée de fonds")
        ]
    };

    var CSS = ".alt-toggle{margin-left:auto;background:#63003C;color:#fff;border:none;border-radius:999px;padding:8px 16px;font-weight:700;font-size:.9rem;cursor:pointer;display:inline-flex;gap:8px;align-items:center;font-family:inherit}" +
        ".alt-toggle[aria-pressed=true]{background:#F0821A}" +
        ".alt-zone{display:none}.video-card.is-alt-on .alt-zone{display:block}.video-card.is-alt-on .alt-original{display:none}" +
        ".alt-tabs{display:flex;flex-wrap:wrap;gap:8px;padding:12px 1.5rem;border-bottom:1px solid rgba(0,0,0,.05)}" +
        ".alt-tab{border:2px solid #63003C;background:transparent;color:inherit;border-radius:999px;padding:6px 14px;font-weight:600;cursor:pointer;font-family:inherit;font-size:.88rem}" +
        ".alt-tab.is-current{background:#63003C;color:#fff}" +
        ".alt-zone video,.alt-zone iframe{position:absolute;inset:0;width:100%;height:100%;border:0;background:#000}";

    function idOf(src) {
        var m = String(src || "").match(/permalink\/([^/]+)/);
        return m ? m[1] : "";
    }

    function media(item) {
        if (/\/iframe\/?$/.test(item.src)) {
            var f = document.createElement("iframe");
            f.src = item.src;
            f.setAttribute("allow", "autoplay; fullscreen");
            f.setAttribute("allowfullscreen", "");
            return f;
        }
        var vid = document.createElement("video");
        vid.controls = true;
        vid.preload = "metadata";
        vid.src = item.src;
        return vid;
    }

    function stopAll(card) {
        card.querySelectorAll(".alt-zone video").forEach(function (x) { x.pause(); });
    }

    function decorate(card, iframe, list) {
        var header = card.querySelector(".video-header");
        var wrapper = iframe.closest(".video-wrapper");
        if (!header || !wrapper) return;
        var original = wrapper.parentNode.classList.contains("incrust-stage") ? wrapper.parentNode : wrapper;
        original.classList.add("alt-original");

        var zone = document.createElement("div");
        zone.className = "alt-zone";
        var screen = document.createElement("div");
        screen.className = "video-wrapper";

        function show(i) {
            stopAll(card);
            screen.innerHTML = "";
            screen.appendChild(media(list[i]));
            zone.querySelectorAll(".alt-tab").forEach(function (b, j) { b.classList.toggle("is-current", i === j); });
        }

        if (list.length > 1) {
            var tabs = document.createElement("div");
            tabs.className = "alt-tabs";
            list.forEach(function (item, i) {
                var b = document.createElement("button");
                b.type = "button";
                b.className = "alt-tab";
                b.textContent = (i + 1) + " sur " + list.length + (item.label ? " — " + item.label : "");
                b.addEventListener("click", function () { show(i); });
                tabs.appendChild(b);
            });
            zone.appendChild(tabs);
        }
        zone.appendChild(screen);
        original.insertAdjacentElement("afterend", zone);

        var btn = document.createElement("button");
        btn.type = "button";
        btn.className = "alt-toggle";
        btn.setAttribute("aria-pressed", "false");
        var label = list.length > 1 ? "Version découpée (" + list.length + " vidéos)" : "Version alternative";
        btn.innerHTML = '<i class="fa-solid fa-repeat"></i> <span>' + label + "</span>";
        btn.addEventListener("click", function () {
            var on = card.classList.toggle("is-alt-on");
            btn.setAttribute("aria-pressed", on ? "true" : "false");
            btn.querySelector("span").textContent = on ? "Version d'origine" : label;
            if (on && !screen.firstChild) show(0);
            if (!on) stopAll(card);
        });
        var actions = header.querySelector(".video-header-actions");
        if (!actions) {
            actions = document.createElement("div");
            actions.className = "video-header-actions";
            header.appendChild(actions);
        }
        actions.insertBefore(btn, actions.firstChild);
    }

    function start() {
        var style = document.createElement("style");
        style.textContent = CSS;
        document.head.appendChild(style);
        document.querySelectorAll(".video-card").forEach(function (card) {
            var iframe = card.querySelector(".video-wrapper iframe");
            var list = iframe && ALT[idOf(iframe.getAttribute("src"))];
            if (list) decorate(card, iframe, list);
        });
    }

    if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", start);
    else start();
})();
