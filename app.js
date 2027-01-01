(function () {
    'use strict';

    var EOSL = 'https://eosl.ai/api/v1/check';
    var CP = 'https://componentpartner.com/api/bom-check';
    var MAX_PARTS = 25;

    var dict = {
        en: {
            dir: 'ltr',
            title: 'Is this part still made?',
            fact: 'A live check of two vendor-notice databases',
            intro: "Type a part number. SpareSignal reads the vendor end-of-life notices behind two databases and tells you the part's status, the dates that matter, the replacement the maker names, and the bulletin it came from. When neither database knows the part, it says so instead of guessing.",
            scope: 'Coverage: enterprise IT hardware and electronic components. Not industrial automation, packaging or food-processing machinery.',
            checkLabel: 'Check a part',
            fieldLabel: 'Part numbers',
            button: 'Check',
            busy: 'Checking\u2026',
            example: 'Try WS-C3850-24T-L',
            hint: 'One number, or a list separated by commas, spaces or new lines. Up to 25 at a time.',
            resultsLabel: 'What the notices say',
            idle: 'Nothing checked yet. Type a part number above.',
            coverageHeading: 'What this checks, and what it does not',
            itLabel: 'IT hardware',
            itValue: "30 vendors and 4,961 product families, with the end-of-sale and end-of-service-life date read from the vendor's own bulletin (EOSL.ai).",
            compLabel: 'Electronic components',
            compValue: '2,334 parts, 1,533 of them with a last-time-buy date taken from a manufacturer notice (Component Partner).',
            gapTitle: 'What comes back as not known',
            gapBody: 'No open notice database exists for industrial automation (PLCs, drives, servos) or for packaging and food-processing machinery. Those parts come back as not known, which is the honest answer, not a clean bill of health. Stock levels, prices and remanufacture options are not on this page either.',
            closing: 'Every row keeps its source link and the date its source last checked it. Confirm critical dates against the vendor bulletin before you buy or plan a shutdown. Nothing is ordered, sold or stored on this page.',
            errorNetwork: 'The check did not finish: one of the two databases did not answer. Try again in a minute.',
            noticeEosl: 'EOSL.ai did not answer, so this check carries no IT-hardware result.',
            noticeCp: 'Component Partner did not answer, so this check carries no component result.',
            noneChecked: 'Enter at least one part number.',
            partOne: 'part',
            partMany: 'parts',
            partsCount: null,
            dead: 'no longer supported',
            ending: 'ending soon',
            alive: 'supported',
            unknown: 'not known',
            statuses: {
                pastEosl: 'Past end of service life',
                ending: 'Ending soon',
                alive: 'Supported',
                endedNoDate: 'Ended, no date published',
                pastLtb: 'Last time buy has passed',
                aheadLtb: 'Last time buy ahead',
                newerPart: 'Newer part noted',
                statusNote: 'Status note in force',
                noNotice: 'No notice on file',
                notFound: 'Not in either database'
            },
            facts: {
                lastOrder: 'Last order date',
                lastShip: 'Last shipment',
                eosSale: 'End of sale',
                eoslDate: 'End of service life',
                replacement: 'Replacement named',
                notice: 'Notice',
                alsoEosl: 'Also listed by EOSL.ai'
            },
            notFoundNote: 'Neither database has a record of this number. That says nothing about whether the part is still made or in stock.',
            srcCpRecord: 'Component Partner \u2014 record',
            srcCpFind: 'Component Partner \u2014 look it up',
            srcEoslBulletin: 'EOSL.ai \u2014 vendor bulletin',
            srcEoslRecord: 'EOSL.ai \u2014 record'
        },
        ar: {
            dir: 'rtl',
            title: 'هل هذه القطعة ما زالت تُصنع؟',
            fact: 'فحص حيّ في قاعدتَي إشعارات المصنّعين',
            intro: 'اكتب رقم القطعة. يقرأ سبير سيجنال إشعارات انتهاء العمر خلف قاعدتين للبيانات، ويعطيك حالة القطعة، والتواريخ المهمة، والبديل الذي يسمّيه المصنّع، والنشرة التي جاءت منها المعلومة. وإذا لم تعرف أي من القاعدتين القطعة، يقول ذلك ولا يخمّن.',
            scope: 'التغطية: عتاد تقنية المعلومات والمكوّنات الإلكترونية. لا تشمل الأتمتة الصناعية ولا آلات التعبئة والتغليف والأغذية.',
            checkLabel: 'افحص قطعة',
            fieldLabel: 'أرقام القطع',
            button: 'افحص',
            busy: 'جارٍ الفحص\u2026',
            example: 'جرّب WS-C3850-24T-L',
            hint: 'رقم واحد، أو قائمة مفصولة بفواصل أو مسافات أو أسطر جديدة. حتى ٢٥ رقمًا في المرة.',
            resultsLabel: 'ما تقوله الإشعارات',
            idle: 'لم يُفحص شيء بعد. اكتب رقم قطعة في الأعلى.',
            coverageHeading: 'ما يفحصه هذا الموقع، وما لا يفحصه',
            itLabel: 'عتاد تقنية المعلومات',
            itValue: '٣٠ مصنّعًا و٤٩٦١ عائلة منتجات، بتاريخَي انتهاء البيع وانتهاء العمر التشغيلي مقروءَين من نشرة المصنّع نفسها (EOSL.ai).',
            compLabel: 'المكوّنات الإلكترونية',
            compValue: '٢٣٣٤ قطعة، منها ١٥٣٣ لها تاريخ آخر موعد للشراء مأخوذ من إشعار مصنّع (Component Partner).',
            gapTitle: 'ما يعود بـ«غير معروف»',
            gapBody: 'لا توجد قاعدة إشعارات مفتوحة للأتمتة الصناعية (وحدات التحكم والدرايفات والسيرفو) ولا لآلات التعبئة والتغليف والأغذية. هذه القطع تعود بـ«غير معروف»، وهي الإجابة الصادقة، لا شهادة سلامة. كذلك لا يعرض هذا الموقع كميات المخزون ولا الأسعار ولا جهات إعادة التصنيع.',
            closing: 'كل سطر يحفظ رابط مصدره وتاريخ آخر تحقق من المصدر. أكّد التواريخ الحرجة على نشرة المصنّع قبل الشراء أو التخطيط لإيقاف خط. لا بيع ولا شراء ولا تخزين من هذه الصفحة.',
            errorNetwork: 'لم يكتمل الفحص: إحدى القاعدتين لم تُجب. أعد المحاولة بعد دقيقة.',
            noticeEosl: 'EOSL.ai لم تُجب، فهذا الفحص لا يحمل نتيجة عتاد تقنية المعلومات.',
            noticeCp: 'Component Partner لم تُجب، فهذا الفحص لا يحمل نتيجة المكوّنات.',
            noneChecked: 'اكتب رقم قطعة واحدًا على الأقل.',
            partOne: 'قطعة',
            partMany: 'قطع',
            partsCount: function (n) { return n === 1 ? 'قطعة واحدة' : n === 2 ? 'قطعتان' : n <= 10 ? 'قطع' : 'قطعة'; },
            dead: 'لم يعد مدعومًا',
            ending: 'قارب على التوقف',
            alive: 'مدعوم',
            unknown: 'غير معروف',
            statuses: {
                pastEosl: 'تجاوز نهاية العمر التشغيلي',
                ending: 'قارب على التوقف',
                alive: 'مدعوم',
                endedNoDate: 'انتهى بلا تاريخ منشور',
                pastLtb: 'انتهى آخر موعد للشراء',
                aheadLtb: 'آخر موعد للشراء لم يأتِ بعد',
                newerPart: 'يوجد بديل أحدث',
                statusNote: 'ملاحظة حالة سارية',
                noNotice: 'لا يوجد إشعار في الملف',
                notFound: 'غير موجود في القاعدتين'
            },
            facts: {
                lastOrder: 'آخر موعد للشراء',
                lastShip: 'آخر شحنة',
                eosSale: 'انتهاء البيع',
                eoslDate: 'نهاية العمر التشغيلي',
                replacement: 'البديل المسمّى',
                notice: 'الإشعار',
                alsoEosl: 'وردت أيضًا في EOSL.ai'
            },
            notFoundNote: 'لا سجل لهذا الرقم في أي من القاعدتين. وهذا لا يقول شيئًا عن كون القطعة ما زالت تُصنع أو متوفرة.',
            srcCpRecord: 'Component Partner \u2014 السجل',
            srcCpFind: 'Component Partner \u2014 ابحث عنه',
            srcEoslBulletin: 'EOSL.ai \u2014 نشرة المصنّع',
            srcEoslRecord: 'EOSL.ai \u2014 السجل'
        }
    };

    var lang = 'en';
    var rows = [];
    var ran = false;

    function t() { return dict[lang]; }

    function el(tag, cls, text) {
        var node = document.createElement(tag);
        if (cls) node.className = cls;
        if (text !== undefined) node.textContent = text;
        return node;
    }

    function parseParts(raw) {
        var seen = {}, out = [], tokens = String(raw).split(/[\s,;\n\r]+/);
        for (var i = 0; i < tokens.length; i++) {
            var part = tokens[i].trim();
            if (!part) continue;
            var key = part.toUpperCase();
            if (seen[key]) continue;
            seen[key] = true;
            out.push(part);
            if (out.length >= MAX_PARTS) break;
        }
        return out;
    }

    function getJson(url) {
        return fetch(url, { headers: { Accept: 'application/json' } }).then(function (response) {
            if (!response.ok) throw new Error('HTTP ' + response.status);
            return response.json();
        });
    }

    function eoslStatus(status) {
        var s = String(status || '').toLowerCase();
        if (s.indexOf('past') !== -1) return { key: 'pastEosl', tone: 'dead' };
        if (s.indexOf('ending') !== -1) return { key: 'ending', tone: 'ending' };
        if (s.indexOf('supported') !== -1 || s.indexOf('active') !== -1) return { key: 'alive', tone: 'alive' };
        if (s.indexOf('ended') !== -1) return { key: 'endedNoDate', tone: 'dead' };
        return { key: 'notFound', tone: 'unknown' };
    }

    function cpStatus(state) {
        var s = String(state || '').toLowerCase();
        if (s.indexOf('passed') !== -1) return { key: 'pastLtb', tone: 'dead' };
        if (s.indexOf('ahead') !== -1) return { key: 'aheadLtb', tone: 'ending' };
        if (s.indexOf('newer') !== -1) return { key: 'newerPart', tone: 'ending' };
        if (s.indexOf('status note') !== -1) return { key: 'statusNote', tone: 'unknown' };
        if (s.indexOf('no notice') !== -1) return { key: 'noNotice', tone: 'unknown' };
        return { key: 'notFound', tone: 'unknown' };
    }

    function merge(parts, cpData, eoslData) {
        var cpMap = {}, eoslMap = {}, i, line;
        if (cpData && cpData.results) {
            for (i = 0; i < cpData.results.length; i++) {
                line = cpData.results[i];
                cpMap[String(line.input || '').toUpperCase()] = line;
            }
        }
        if (eoslData && eoslData.results) {
            for (i = 0; i < eoslData.results.length; i++) {
                line = eoslData.results[i];
                eoslMap[String(line.part || '').toUpperCase()] = line;
            }
        }
        return parts.map(function (part) {
            var key = part.toUpperCase();
            var cp = cpMap[key];
            var eosl = eoslMap[key];
            var cpHit = !!(cp && cp.matched);
            var eoslHit = !!(eosl && eosl.found);
            var facts = [], sources = [], statusKey = 'notFound', tone = 'unknown', sub = '';

            if (cpHit) {
                var cpState = cpStatus(cp.state);
                statusKey = cpState.key;
                tone = cpState.tone;
                sub = [cp.manufacturer, cp.description].filter(Boolean).join(' \u00b7 ');
                if (cp.last_time_buy) facts.push({ key: 'lastOrder', value: String(cp.last_time_buy) });
                if (cp.last_shipment) facts.push({ key: 'lastShip', value: String(cp.last_shipment) });
                if (cp.replacement) facts.push({ key: 'replacement', value: String(cp.replacement) });
                if (cp.notice) facts.push({ key: 'notice', value: String(cp.notice) });
                if (cp.url) sources.push({ kind: 'cpRecord', href: String(cp.url) });
            }

            if (eoslHit) {
                if (!cpHit) {
                    var eoslState = eoslStatus(eosl.status);
                    statusKey = eoslState.key;
                    tone = eoslState.tone;
                    sub = [eosl.vendor, eosl.family].filter(Boolean).join(' \u00b7 ');
                }
                var dates = [];
                if (eosl.endOfSaleDate || eosl.endOfSale) dates.push(String(eosl.endOfSaleDate || eosl.endOfSale));
                if (eosl.endOfServiceLifeDate || eosl.endOfServiceLife) dates.push(String(eosl.endOfServiceLifeDate || eosl.endOfServiceLife));
                if (cpHit) {
                    facts.push({ key: 'alsoEosl', value: dates.join(' \u00b7 ') || String(eosl.status || '') });
                } else {
                    if (eosl.endOfSaleDate || eosl.endOfSale) facts.push({ key: 'eosSale', value: String(eosl.endOfSaleDate || eosl.endOfSale) });
                    if (eosl.endOfServiceLifeDate || eosl.endOfServiceLife) facts.push({ key: 'eoslDate', value: String(eosl.endOfServiceLifeDate || eosl.endOfServiceLife) });
                }
                if (eosl.sourceUrl) sources.push({ kind: 'eoslBulletin', href: String(eosl.sourceUrl) });
                if (eosl.pageUrl) sources.push({ kind: 'eoslRecord', href: String(eosl.pageUrl) });
            }

            var notFound = !cpHit && !eoslHit;
            if (notFound && cp && cp.find_url) sources.push({ kind: 'cpFind', href: String(cp.find_url) });

            return { part: part, tone: tone, statusKey: statusKey, sub: sub, facts: facts, sources: sources, notFound: notFound };
        });
    }

    function sourceLabel(kind) {
        var d = t();
        if (kind === 'cpRecord') return d.srcCpRecord;
        if (kind === 'cpFind') return d.srcCpFind;
        if (kind === 'eoslBulletin') return d.srcEoslBulletin;
        return d.srcEoslRecord;
    }

    function render() {
        var d = t();
        var host = document.getElementById('rows');
        var summary = document.getElementById('summary');
        var idle = document.getElementById('idle');
        host.textContent = '';

        if (!ran || !rows.length) {
            idle.hidden = false;
            idle.textContent = d.idle;
            summary.textContent = '';
            return;
        }
        idle.hidden = true;

        var counts = { dead: 0, ending: 0, alive: 0, unknown: 0 };
        rows.forEach(function (row) { counts[row.tone] += 1; });
        var bits = [d.partsCount ? d.partsCount(rows.length) : rows.length + ' ' + (rows.length === 1 ? d.partOne : d.partMany)];
        if (counts.dead) bits.push(counts.dead + ' ' + d.dead);
        if (counts.ending) bits.push(counts.ending + ' ' + d.ending);
        if (counts.alive) bits.push(counts.alive + ' ' + d.alive);
        if (counts.unknown) bits.push(counts.unknown + ' ' + d.unknown);
        summary.textContent = bits.join(' \u00b7 ');

        rows.forEach(function (row) {
            var block = el('div', 'part');
            var head = el('div', 'part-head');
            head.appendChild(el('span', 'part-name', row.part));
            head.appendChild(el('span', 'pill ' + row.tone, d.statuses[row.statusKey]));
            block.appendChild(head);

            if (row.sub) block.appendChild(el('p', 'part-sub', row.sub));

            if (row.facts.length) {
                var dl = el('dl', 'facts');
                row.facts.forEach(function (fact) {
                    dl.appendChild(el('dt', '', d.facts[fact.key]));
                    dl.appendChild(el('dd', '', fact.value));
                });
                block.appendChild(dl);
            }

            if (row.notFound) block.appendChild(el('p', 'note', d.notFoundNote));

            if (row.sources.length) {
                var p = el('p', 'sources');
                row.sources.forEach(function (source) {
                    var a = el('a', '', sourceLabel(source.kind));
                    a.href = source.href;
                    a.target = '_blank';
                    a.rel = 'noopener noreferrer';
                    p.appendChild(a);
                });
                block.appendChild(p);
            }

            host.appendChild(block);
        });
    }

    function applyLang() {
        var d = t();
        document.documentElement.lang = lang;
        document.documentElement.dir = d.dir;
        var nodes = document.querySelectorAll('[data-i18n]');
        for (var i = 0; i < nodes.length; i++) {
            var key = nodes[i].getAttribute('data-i18n');
            if (d[key]) nodes[i].textContent = d[key];
        }
        document.getElementById('langBtn').textContent = lang === 'en' ? '\u0627\u0644\u0639\u0631\u0628\u064a\u0629' : 'English';
        document.getElementById('parts').placeholder = 'WS-C3850-24T-L, AD9240ASZ';
        document.title = lang === 'en' ? 'SpareSignal \u2014 is this part still made?' : 'سبير سيجنال \u2014 هل هذه القطعة ما زالت تُصنع؟';
        render();
    }

    function run(value) {
        var input = document.getElementById('parts');
        var raw = String(value !== undefined ? value : input.value).trim();
        var error = document.getElementById('error');
        var button = document.getElementById('checkBtn');
        if (!raw) {
            error.hidden = false;
            error.textContent = t().noneChecked;
            return Promise.resolve();
        }
        error.hidden = true;
        button.disabled = true;
        button.textContent = t().busy;
        var parts = parseParts(raw);
        var query = encodeURIComponent(parts.join(','));
        var cp = getJson(CP + '?parts=' + query).catch(function () { return null; });
        var eosl = getJson(EOSL + '?parts=' + query).catch(function () { return null; });
        return Promise.all([cp, eosl]).then(function (out) {
            if (!out[0] && !out[1]) {
                error.hidden = false;
                error.textContent = t().errorNetwork;
                return;
            }
            rows = merge(parts, out[0], out[1]);
            ran = true;
            render();
            var notice = document.getElementById('notice');
            if (!out[1]) {
                notice.hidden = false;
                notice.textContent = t().noticeEosl;
            } else if (!out[0]) {
                notice.hidden = false;
                notice.textContent = t().noticeCp;
            } else {
                notice.hidden = true;
            }
        }).catch(function () {
            error.hidden = false;
            error.textContent = t().errorNetwork;
        }).then(function () {
            button.disabled = false;
            button.textContent = t().button;
        });
    }

    function boot() {
        document.getElementById('checkBtn').addEventListener('click', function () { run(); });
        document.getElementById('exampleBtn').addEventListener('click', function () {
            document.getElementById('parts').value = 'WS-C3850-24T-L';
            run('WS-C3850-24T-L');
        });
        document.getElementById('parts').addEventListener('keydown', function (event) {
            if (event.key === 'Enter') {
                event.preventDefault();
                run();
            }
        });
        document.getElementById('langBtn').addEventListener('click', function () {
            lang = lang === 'en' ? 'ar' : 'en';
            applyLang();
        });

        var params = new URLSearchParams(window.location.search);
        if (params.get('lang') === 'ar') lang = 'ar';
        applyLang();
        var query = params.get('parts');
        if (query) {
            document.getElementById('parts').value = query;
            run(query);
        }
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', boot);
    } else {
        boot();
    }
})();
