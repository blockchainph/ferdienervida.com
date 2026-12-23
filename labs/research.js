/* Labs page: figures and the contact form.
   Figures come from /public/research/stats.json, written by `./run.sh export-public` in vasp-collector.
   The page renders only its `page` section ({display, label} items). There is no live search:
   the sample records are static, and visitors ask for a sample instead. */
(function () {
    'use strict';

    function get(obj, path) {
        return path.split('.').reduce(function (o, k) { return o == null ? o : o[k]; }, obj);
    }
    /* "753K+" -> 753000, so the chain bars can be drawn to scale from the rounded figures alone. */
    function approx(display) {
        var m = /^([\d.,]+)\s*([KM]?)/i.exec(display || '');
        if (!m) return 0;
        var n = parseFloat(m[1].replace(/,/g, ''));
        return n * (m[2].toUpperCase() === 'M' ? 1e6 : m[2].toUpperCase() === 'K' ? 1e3 : 1);
    }

    function renderStats(stats) {
        document.querySelectorAll('[data-stat]').forEach(function (node) {
            var v = get(stats, node.getAttribute('data-stat'));
            if (v && typeof v === 'object') v = v.display;
            if (typeof v === 'string' && v) node.textContent = v;
        });
        var bars = document.querySelector('[data-chain-bars]');
        var chains = get(stats, 'page.chains') || [];
        if (bars && chains.length) {
            var max = chains.reduce(function (m, c) { return Math.max(m, approx(c.display)); }, 0);
            bars.textContent = '';
            chains.forEach(function (c) {
                var row = document.createElement('div'); row.className = 're-bar';
                var name = document.createElement('span'); name.textContent = c.label;
                var track = document.createElement('span'); track.className = 're-bar-track';
                var fill = document.createElement('span'); fill.className = 're-bar-fill';
                fill.style.width = (max ? Math.max(2, approx(c.display) / max * 100) : 0).toFixed(1) + '%';
                track.appendChild(fill);
                var val = document.createElement('span'); val.className = 're-bar-value'; val.textContent = c.display;
                row.appendChild(name); row.appendChild(track); row.appendChild(val);
                bars.appendChild(row);
            });
        }
    }
    function loadStats(retry) {
        fetch('/public/research/stats.json', { cache: 'no-cache', credentials: 'omit' })
            .then(function (r) { if (!r.ok) throw new Error('HTTP ' + r.status); return r.json(); })
            .then(renderStats)
            .catch(function () { if (retry) setTimeout(function () { loadStats(false); }, 1500); });
    }
    loadStats(true);

    /* Contact form: opens an email to Ferdie with the details filled in, the same way the proposal page works. */
    var form = document.getElementById('re-contact-form');
    if (!form) return;
    var topic = '';
    var PREFILL = {
        sample: 'Sample request. The case, entity or address I am looking at: ',
        corrections: 'Correction or takedown request. Address or entity: '
    };
    var SUBJECT = {
        sample: 'Research Engines: sample request',
        corrections: 'Research Engines: correction or takedown request',
        '': 'Research Engines: call request'
    };
    document.querySelectorAll('[data-topic]').forEach(function (a) {
        a.addEventListener('click', function () {
            topic = a.getAttribute('data-topic') || '';
            var box = form.elements.work;
            if (PREFILL[topic] && (!box.value || Object.keys(PREFILL).some(function (k) { return box.value === PREFILL[k]; }))) box.value = PREFILL[topic];
        });
    });
    var err = form.querySelector('.re-form-error');
    form.addEventListener('input', function () { err.hidden = true; });
    form.addEventListener('submit', function (e) {
        e.preventDefault();
        var name = form.elements.name.value.trim();
        var email = form.elements.email.value.trim();
        var work = form.elements.work.value.trim();
        if (!name || !email || !form.elements.email.checkValidity()) {
            err.hidden = false;
            err.textContent = !name ? 'Please add your name.' : 'Please add a valid work email.';
            (!name ? form.elements.name : form.elements.email).focus();
            return;
        }
        err.hidden = true;
        var body = 'Name: ' + name + '\nWork email: ' + email + '\n\nWhat I am working on:\n' + (work || '(not given)') + '\n';
        window.location.href = 'mailto:contact@ferdienervida.com?subject=' + encodeURIComponent(SUBJECT[topic] || SUBJECT['']) +
            '&body=' + encodeURIComponent(body);
    });
})();
