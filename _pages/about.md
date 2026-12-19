---
layout: archive
permalink: /
title: ""
excerpt: "About me"
description: "Songhua Hu is an Assistant Professor of Transportation Engineering at City University of Hong Kong, using spatiotemporal data mining, network science, and AI to advance smart, sustainable, and resilient mobility."
author_profile: true
redirect_from:

  - /about/
  - /about.html

---

{% comment %}
  Publication counts, recounted monthly from the Google Scholar profile by
  .github/workflows/refresh-scholar-metrics.yml. Assigned once up here because two places
  render from it: the intro sentence just below, and the Publications section further down.
  Keeping one assign is the point -- those two used to be typed separately and had drifted
  apart before this existed.
{% endcomment %}
{% assign pubs = site.data.scholar_publications %}

{% comment %}
  Bilingual page. Each pair below is one block of prose in English followed by
  the same block in Chinese; _sass/_i18n.scss hides whichever the reader is not
  using. markdown="1" is what keeps kramdown parsing the contents of these divs
  -- without it the markdown inside is emitted verbatim.

  Only the prose is duplicated. Anything language-neutral -- the figures, every
  number rendered from `pubs` -- stays written once and shared, which is what
  stops the two halves drifting apart.
{% endcomment %}

<div class="lang-en" markdown="1">
Greetings! I'm <span style="color: #2c3e50; font-weight: bold;">Songhua Hu</span> (胡松华), an [<span style="color: #e67e22;">Assistant Professor of Transportation Engineering</span>](https://scholars.cityu.edu.hk/en/persons/songhuhu/) at the
Department of Architecture and Civil Engineering, City University of Hong Kong.
Previously, I was a Postdoctoral Researcher at [MIT Senseable City Lab](https://senseable.mit.edu/).
I received my <span style="color: #2980b9;">Ph.D.</span> (2023) from the University of Maryland, College Park,
<span style="color: #2980b9;">M.S.</span> (2019) from Tongji University (同济大学),
and <span style="color: #2980b9;">B.S.</span> (2016) from Huazhong University of Science and Technology (华中科技大学启明学院).

My research leverages <span style="color: #e67e22;">spatiotemporal data mining</span>, <span style="color: #e67e22;">network science</span>, <span style="color: #e67e22;">artificial intelligence</span>, <span style="color: #e67e22;">transportation modeling</span>, and <span style="color: #e67e22;">advanced statistics</span>
to advance <span style="color: #27ae60;">smart, sustainable, resilient, and equitable mobility systems</span>.
I have published **over {{ pubs.journal_papers_rounded | default: 40 }}** journal papers (**{{ pubs.first_author | default: 21 }}** first-authored) in _Nature Sustainability_, _PNAS_, _Transportation Research Part A/C/D/E_, etc.
I have secured funding from <span style="color: #8e44ad;">**HK RGC ECS (PI)**</span>, <span style="color: #8e44ad;">**TRS (Co-PI)**</span>, and <span style="color: #8e44ad;">**NSFC (PI)**</span>.
I serve as a reviewer for **over 60** journals including _Nature Cities_, _Nature Communications_, _Transportation Research Part A-E_, among others.
</div>

<div class="lang-zh" markdown="1">
您好！我是<span style="color: #2c3e50; font-weight: bold;">胡松华</span>（Songhua Hu），香港城市大学建筑学及土木工程学系[<span style="color: #e67e22;">交通工程助理教授</span>](https://scholars.cityu.edu.hk/en/persons/songhuhu/)。
此前在 [MIT Senseable City Lab](https://senseable.mit.edu/) 从事博士后研究。
<span style="color: #2980b9;">博士</span>（2023）毕业于美国马里兰大学帕克分校，
<span style="color: #2980b9;">硕士</span>（2019）毕业于同济大学，
<span style="color: #2980b9;">学士</span>（2016）毕业于华中科技大学启明学院。

我的研究综合运用<span style="color: #e67e22;">时空数据挖掘</span>、<span style="color: #e67e22;">网络科学</span>、<span style="color: #e67e22;">人工智能</span>、<span style="color: #e67e22;">交通建模</span>与<span style="color: #e67e22;">高级统计方法</span>，
致力于推动<span style="color: #27ae60;">智能、可持续、有韧性且公平的交通出行系统</span>。
已在 _Nature Sustainability_、_PNAS_、_Transportation Research Part A/C/D/E_ 等期刊发表期刊论文 **{{ pubs.journal_papers_rounded | default: 40 }} 余篇**（其中第一作者 **{{ pubs.first_author | default: 21 }}** 篇）。
主持<span style="color: #8e44ad;">**香港研资局杰出青年学者计划（ECS）**</span>与<span style="color: #8e44ad;">**国家自然科学基金（NSFC）**</span>，共同主持<span style="color: #8e44ad;">**香港研资局主题研究计划（TRS）**</span>。
现担任 _Nature Cities_、_Nature Communications_、_Transportation Research Part A-E_ 等 **60 余**本期刊审稿人。
</div>

<img src="/images/research_interests.svg" alt="Research interests" loading="lazy" decoding="async" style="width: 100%; max-width: 1100px; display: block; margin: 1em auto;" />


***

<span class="lang-en">Publications</span><span class="lang-zh">论文发表</span>
======

<!-- Every count here comes from `pubs`, assigned at the top of this file: recounted each
     month from the Google Scholar profile and landing in _data/scholar_publications.json.
     Nothing in this paragraph is typed by hand any more. The F and C figures come from the
     † and * markers on the profile's own author lines, so correcting one means editing the
     profile, not this file. What the profile cannot say -- which records count as journal
     papers, what each venue is called in one line of prose, and the presentation count --
     lives in scripts/publication-rules.js. Rendered by Liquid rather than fetched in the
     browser, for the same reasons as the metrics line below. The guard keeps the page
     building if the data file is ever missing; the intro sentence up top uses `default:`
     filters for the same reason, since it cannot be skipped without breaking a sentence. -->
{% if pubs and pubs.journal_papers %}
<div class="lang-en" markdown="1">
Over {{ pubs.journal_papers_rounded }} journal papers (<span style="color: green">**{{ pubs.first_author }}** First-Author</span>{% if pubs.corresponding > 0 %}, <span style="color: orange">**{{ pubs.corresponding }}** Corresponding</span>{% endif %}) including
{% for v in pubs.featured %}_{{ v.display }}_ (**{{ v.count }}**{% if v.first > 0 %}, <span style="color: green">**{{ v.first }}**F</span>{% endif %}{% if v.corresponding > 0 %} <span style="color: orange">**{{ v.corresponding }}**C</span>{% endif %}),
{% endfor %}among others. **>{{ pubs.presentations }}** presentations at TRB, IEEE ITSC, NetMob, INFORMS, AGU, etc.
</div>
<div class="lang-zh" markdown="1">
期刊论文 {{ pubs.journal_papers_rounded }} 余篇（<span style="color: green">第一作者 **{{ pubs.first_author }}** 篇</span>{% if pubs.corresponding > 0 %}，<span style="color: orange">通讯作者 **{{ pubs.corresponding }}** 篇</span>{% endif %}），其中
{% for v in pubs.featured %}_{{ v.display }}_（**{{ v.count }}**{% if v.first > 0 %}，<span style="color: green">**{{ v.first }}** 篇一作</span>{% endif %}{% if v.corresponding > 0 %} <span style="color: orange">**{{ v.corresponding }}** 篇通讯</span>{% endif %}），
{% endfor %}等。在 TRB、IEEE ITSC、NetMob、INFORMS、AGU 等会议作报告 **{{ pubs.presentations }} 次以上**。
</div>
{% endif %}

<div style="margin: 1.2em 0;">
  <div id="coauthor-network" style="width: 100%; max-width: 1100px; height: 360px; margin: 0 auto; position: relative; overflow: hidden;">
    <div style="padding: 1em; color: #999; font-size: 0.9em;"><span class="lang-en">Loading network…</span><span class="lang-zh">正在加载合作者网络…</span></div>
  </div>
  <div style="font-size: 0.85em; color: #666; text-align: center; margin-top: 0.4em;"><span class="lang-en">Co-authorship network (OpenAlex)</span><span class="lang-zh">合作者网络（数据来源：OpenAlex）</span></div>
</div>

<!-- Citation metrics. The figures live in _data/scholar_metrics.json, refreshed monthly by
     .github/workflows/refresh-scholar-metrics.yml, and are rendered here by Liquid rather
     than fetched in the browser: no empty strip while JS runs, and the numbers survive JS
     being off. The guard keeps the page building if that data file is ever missing. -->
{% assign gs = site.data.scholar_metrics %}
{% if gs and gs.citations %}
<style>
/* One caption-weight line rather than a bordered panel: it sits under the network caption,
   so matching that weight keeps the section from carrying two competing headline blocks.
   Only the figures themselves are emphasised. */
.gs-stats { max-width: 1100px; margin: 0 auto 1em; text-align: center; font-size: 0.8em; color: #666; }
.gs-stats strong { color: #2c3e50; font-weight: 700; }
.gs-stats a { color: #2980b9; }
</style>

<div class="gs-stats"><span class="lang-en"><strong>{{ gs.citations_display | default: gs.citations }}</strong> citations · <strong>{{ gs.h_index }}</strong> h-index · <strong>{{ gs.i10_index }}</strong> i10-index · <a href="{{ gs.profile_url }}">Google Scholar</a>, updated {{ gs.generated }}</span><span class="lang-zh">被引 <strong>{{ gs.citations_display | default: gs.citations }}</strong> 次 · h 指数 <strong>{{ gs.h_index }}</strong> · i10 指数 <strong>{{ gs.i10_index }}</strong> · <a href="{{ gs.profile_url }}">谷歌学术</a>，更新于 {{ gs.generated }}</span></div>
{% endif %}

{% comment %}
  Research Topics panel, hidden for now.

  To bring it back, delete this comment tag and its matching end tag, and do the same for the
  second pair further down that wraps the topic-evolution script. Both halves are needed --
  the markup alone renders a permanent "Loading per-year terms…".

  A Liquid comment rather than an HTML one on purpose: this is removed at build time, so the
  hidden markup and its ~8KB of drawing code are not shipped to every visitor as dead bytes.

  Nothing needs rebuilding first. build-coauthor-network.js still refreshes
  assets/topic_evolution.json every week, so the data stays current while the panel is hidden.

***

Research Topics
======

<div id="topic-evolution" style="width: 100%; max-width: 1100px; height: 320px; margin: 1em auto 0.4em; position: relative; overflow-x: auto; overflow-y: hidden;">
  <div style="padding: 1em; color: #999; font-size: 0.9em;">Loading per-year terms…</div>
</div>
<div style="font-size: 0.85em; color: #666; text-align: center; max-width: 1100px; margin: 0 auto 1em;">Each panel below highlights a set of <span style="color: #e67e22; font-weight: 600;">dominant themes</span> varying by year. Themes are <span style="color: #8e44ad; font-weight: 600;">AI-synthesized</span> by reading my papers from (<a href="https://openalex.org/" style="color: #2980b9;">OpenAlex</a>).
</div>
{% endcomment %}

<style>
.cn-tooltip {
  position: absolute;
  pointer-events: none;
  background: rgba(44, 62, 80, 0.95);
  color: white;
  padding: 0.4em 0.7em;
  border-radius: 4px;
  font-size: 0.78em;
  font-family: 'Segoe UI', 'Helvetica Neue', Arial, sans-serif;
  white-space: nowrap;
  opacity: 0;
  transition: opacity 0.12s;
  z-index: 1000;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
}
#coauthor-network svg { display: block; cursor: grab; }
#coauthor-network svg:active { cursor: grabbing; }
#coauthor-network text { user-select: none; }
</style>

{% comment %}
  Vendored for the same reason as count.js: readers in mainland China cannot count on
  jsDelivr. An unmodified dist/d3.min.js from the d3 npm package; to update it, copy the
  new file over and change the version here.
{% endcomment %}
<script defer src="{{ site.baseurl }}/assets/js/d3.min.js?v=7.9.2"></script>

{% comment %} Second half of the hidden Research Topics panel -- see the note above. {% endcomment %}
{% comment %}
<script>
(function () {
  var container = document.getElementById('topic-evolution');
  if (!container || !window.d3) return;

  fetch('/assets/topic_evolution.json').then(function (r) { return r.json(); }).then(function (data) {
    container.innerHTML = '';
    /* Force a minimum drawing width so columns stay readable on narrow screens;
       the container has overflow-x:auto, so mobile viewers swipe horizontally. */
    var MIN_W = 900;
    var W = Math.max(container.clientWidth, MIN_W);
    var H = container.clientHeight;
    var margin = { top: 8, right: 6, bottom: 4, left: 6 };
    var iw = W - margin.left - margin.right;
    var ih = H - margin.top - margin.bottom;

    var svg = d3.select(container).append('svg')
      .attr('viewBox', '0 0 ' + W + ' ' + H)
      .attr('width', W).attr('height', H)
      .style('display', 'block')
      .style('font-family', "'Segoe UI', 'Helvetica Neue', Arial, sans-serif");

    var years = data.years;
    var N = years.length;
    var colW = iw / N;
    var headerH = 54;
    var pillsTop = margin.top + headerH;
    var pillsArea = ih - headerH - 4;

    var yrExtent = d3.extent(years, function (y) { return y.year; });
    var color = d3.scaleSequential(d3.interpolateRdYlBu).domain([yrExtent[1], yrExtent[0]]);

    years.forEach(function (yr, i) {
      var x0 = margin.left + i * colW;
      var cx = x0 + colW / 2;
      var heat = color(yr.year);

      /* Year header */
      svg.append('text').attr('x', cx).attr('y', margin.top + 16).attr('text-anchor', 'middle')
        .attr('font-size', 13).attr('font-weight', 700).attr('fill', heat).text(yr.label || yr.year);
      if (yr.institution) {
        svg.append('text').attr('x', cx).attr('y', margin.top + 32).attr('text-anchor', 'middle')
          .attr('font-size', 11).attr('font-weight', 600).attr('fill', '#444').text(yr.institution);
      }
      svg.append('text').attr('x', cx).attr('y', margin.top + 46).attr('text-anchor', 'middle')
        .attr('font-size', 10).attr('fill', '#999').text(yr.papers + (yr.papers === 1 ? ' paper' : ' papers'));

      /* Phrase pills, stacked vertically */
      var n = yr.phrases.length;
      if (!n) return;
      var maxCount = yr.phrases[0].count;
      var pillH = Math.min(46, (pillsArea - (n - 1) * 4) / n);
      var pillW = colW - 8;

      yr.phrases.forEach(function (p, idx) {
        var y = pillsTop + idx * (pillH + 4);
        var op = 0.18 + 0.32 * (p.count / maxCount);
        svg.append('rect').attr('x', x0 + 4).attr('y', y)
          .attr('width', pillW).attr('height', pillH).attr('rx', 5)
          .attr('fill', heat).attr('opacity', op);
        var fontPx = Math.min(14, Math.max(11, pillH * 0.32));
        /* foreignObject lets CSS handle real text wrapping (multi-line for long phrases). */
        var fo = svg.append('foreignObject')
          .attr('x', x0 + 4).attr('y', y)
          .attr('width', pillW).attr('height', pillH);
        fo.append('xhtml:div')
          .attr('xmlns', 'http://www.w3.org/1999/xhtml')
          .style('width', '100%').style('height', '100%')
          .style('display', 'flex').style('align-items', 'center').style('justify-content', 'center')
          .style('text-align', 'center')
          .style('padding', '2px 6px').style('box-sizing', 'border-box')
          .style('font-size', fontPx + 'px')
          .style('font-weight', 600)
          .style('line-height', '1.15')
          .style('color', '#2c3e50')
          .style('font-family', "'Segoe UI', 'Helvetica Neue', Arial, sans-serif")
          .style('overflow-wrap', 'break-word').style('word-break', 'normal')
          .text(p.phrase);
        if (p.count > 1) {
          svg.append('text').attr('x', x0 + 4 + pillW - 4).attr('y', y + 10)
            .attr('text-anchor', 'end').attr('font-size', 8.5)
            .attr('fill', '#7a8e9e').attr('font-weight', 600)
            .text('×' + p.count);
        }
      });

      /* Light vertical separator */
      if (i > 0) {
        svg.append('line').attr('x1', x0).attr('x2', x0)
          .attr('y1', margin.top + 4).attr('y2', H - margin.bottom)
          .attr('stroke', '#eee').attr('stroke-width', 1);
      }
    });
  }).catch(function (err) {
    container.innerHTML = '<div style="padding: 1em; color: #c0392b;">Per-year phrases failed to load: ' + err.message + '</div>';
  });
})();
</script>
{% endcomment %}

<script>
/* DOMContentLoaded is what waits for the deferred d3 above. */
document.addEventListener('DOMContentLoaded', function () {
  var container = document.getElementById('coauthor-network');
  if (!container) return;

  function fail(reason) {
    container.innerHTML = '<div style="padding: 1em; color: #c0392b;"><span class="lang-en">Network failed to load: </span><span class="lang-zh">合作者网络加载失败：</span></div>';
    container.firstChild.appendChild(document.createTextNode(reason));
  }
  if (!window.d3) return fail('d3.min.js');

  fetch('/assets/coauthor_network.json').then(function (r) { return r.json(); }).then(function (data) {
    container.innerHTML = '';
    var w = container.clientWidth || 900;
    var h = container.clientHeight || 360;
    var maxW = Math.max.apply(null, data.links.map(function (l) { return l.weight; }));
    var radius = function (d) {
      if (d.isSelf) return 12;
      return 3 + Math.sqrt(d.count) * 3.2;
    };
    var INST_COLORS = {
      'UMD':       '#4e79a7',
      'MIT':       '#f28e2c',
      'USF':       '#edc949',
      'Tongji':    '#af7aa1',
      'Villanova': '#76b7b2',
      'Other':     '#bbbbbb',
    };
    var color = function (d) {
      if (d.isSelf) return '#c0392b';
      return INST_COLORS[d.instGroup] || '#bbbbbb';
    };

    /* Written by script, so out of reach of the stylesheet: picked at call time
       instead. The tooltip is rebuilt on every hover, so it needs no redraw on a
       language switch. */
    function t(en, zh) {
      return document.documentElement.getAttribute('data-lang') === 'zh' ? zh : en;
    }

    var autoFit = true, labelScale = 1;

    var tooltip = d3.select('body').append('div').attr('class', 'cn-tooltip');

    var svg = d3.select(container).append('svg')
      .attr('viewBox', '0 0 ' + w + ' ' + h)
      .attr('width', '100%').attr('height', '100%');

    var g = svg.append('g');

    /* On a phone the legend becomes a row across the top. */
    var narrow = w < 600;

    /* Left alone the layout comes out round, which in a box this wide leaves both sides
       empty. The wider the box, the looser the pull towards its middle and the firmer the
       pull towards its horizontal axis; a phone's near-square box gets the same of each.
       The exponents were picked by trying them against several months of this data. */
    var aspect = Math.max(1, w / h);

    var sim = d3.forceSimulation(data.nodes)
      .force('link', d3.forceLink(data.links).id(function (d) { return d.id; })
        .distance(function (l) { return 60 / Math.sqrt(l.weight); }).strength(0.35))
      .force('charge', d3.forceManyBody().strength(-210))
      .force('x', d3.forceX(w / 2).strength(0.13 / Math.pow(aspect, 2)))
      .force('y', d3.forceY(h / 2).strength(0.13 * Math.pow(aspect, 1.25)))
      .force('collide', d3.forceCollide().radius(function (d) { return radius(d) + 4; }));

    var link = g.append('g').attr('stroke', '#cbd5dc').attr('fill', 'none')
      .selectAll('line').data(data.links).join('line')
      .attr('stroke-width', function (d) { return 0.4 + (d.weight / maxW) * 1.6; })
      .attr('stroke-opacity', function (d) { return 0.25 + (d.weight / maxW) * 0.5; });

    var node = g.append('g').selectAll('circle').data(data.nodes).join('circle')
      .attr('r', radius).attr('fill', color).attr('stroke', 'white').attr('stroke-width', 1.2)
      .style('cursor', 'pointer')
      .on('mouseover', function (e, d) {
        tooltip.style('opacity', 1).html('<strong>' + d.name + '</strong> &middot; ' + t(d.count + ' paper' + (d.count > 1 ? 's' : ''), d.count + ' 篇合作论文'));
      })
      .on('mousemove', function (e) {
        /* Held inside the window: beside a phone's right edge the name would run off it. */
        var room = window.scrollX + document.documentElement.clientWidth - tooltip.node().offsetWidth - 6;
        tooltip.style('left', Math.max(6, Math.min(e.pageX + 12, room)) + 'px').style('top', (e.pageY + 12) + 'px');
      })
      .on('mouseout', function () { tooltip.style('opacity', 0); })
      /* Mouse only: on a touch screen a finger landing on a node is nearly always
         scrolling the page. Tapping a node still brings up its tooltip. */
      .call(d3.drag().touchable(false)
        .on('start', function (e) { autoFit = false; if (!e.active) sim.alphaTarget(0.3).restart(); e.subject.fx = e.subject.x; e.subject.fy = e.subject.y; })
        .on('drag', function (e) { e.subject.fx = e.x; e.subject.fy = e.y; })
        .on('end', function (e) { if (!e.active) sim.alphaTarget(0); e.subject.fx = null; e.subject.fy = null; }));

    var HIDE_LABELS = new Set(['yingrui zhao', 'yuan jiang']);
    /* A phone has room for fewer names; tapping any dot still brings up whose it is. */
    var minPapers = narrow ? 4 : 3;
    var labelData = data.nodes.filter(function (d) {
      if (HIDE_LABELS.has(d.name.toLowerCase())) return false;
      return d.isSelf || d.count >= minPapers;
    }).sort(function (a, b) { return (b.isSelf - a.isSelf) || (b.count - a.count); });
    function labelSize(d) { return (d.isSelf ? 12 : 9.5) * labelScale; }
    var label = g.append('g').selectAll('text').data(labelData).join('text')
      .text(function (d) { return d.name; })
      .attr('text-anchor', 'middle')
      .attr('font-size', labelSize)
      .attr('font-weight', function (d) { return d.isSelf ? 700 : 500; })
      .attr('fill', '#2c3e50')
      .style('pointer-events', 'none')
      .style('font-family', "'Segoe UI', 'Helvetica Neue', Arial, sans-serif");

    label.each(function (d) {
      d.halfW = this.getComputedTextLength() / 2;
      d.halfH = d.isSelf ? 7 : 5.5;
      d.slot = 0;
    });

    /* Names keep out of each other's way. Each has twelve spots around its dot, as
       [sideways, up or down] with the customary one, centred underneath, first; on every
       tick it takes the one that covers least. Another name costs far more than a dot, and
       a named dot more than an anonymous one. Leaving the present spot costs a little too,
       or names would flicker between two that are equally good. */
    var SLOTS = [[0, 1], [0, -1], [1, 0], [-1, 0], [0.5, 1], [-0.5, 1], [0.5, -1], [-0.5, -1],
                 [1, 1], [-1, 1], [1, -1], [-1, -1]];
    function slotOffset(d, s) {
      var r = radius(d), hw = d.halfW * labelScale, hh = d.halfH * labelScale, gap = 2.2 * labelScale;
      if (!s[1]) return [s[0] * (r + gap + hw), 0];
      if (Math.abs(s[0]) === 1) return [s[0] * (hw + r * 0.4), s[1] * (r * 0.75 + hh)];
      return [s[0] * hw, s[1] * (r + gap + hh)];
    }
    /* Shared area of two boxes given by centre and half size. */
    function overlap(x1, y1, w1, h1, x2, y2, w2, h2) {
      var dx = w1 + w2 - Math.abs(x1 - x2), dy = h1 + h2 - Math.abs(y1 - y2);
      return dx > 0 && dy > 0 ? Math.min(dx, 2 * w1, 2 * w2) * Math.min(dy, 2 * h1, 2 * h2) : 0;
    }
    function placeLabels() {
      var unit = labelScale * labelScale;
      labelData.forEach(function (d) {
        var hw = d.halfW * labelScale, hh = d.halfH * labelScale, best = Infinity, pick = 0;
        SLOTS.forEach(function (s, i) {
          var o = slotOffset(d, s), x = d.x + o[0], y = d.y + o[1];
          var cost = (i * 1.5 + (i === d.slot ? 0 : 20)) * unit;
          labelData.forEach(function (e) {
            if (e !== d) cost += 60 * overlap(x, y, hw, hh, e.x + e.toX, e.y + e.toY, (e.halfW + 1) * labelScale, e.halfH * labelScale);
          });
          data.nodes.forEach(function (e) {
            var r = radius(e);
            if (e !== d) cost += (e.halfW ? 4 : 1) * overlap(x, y, hw, hh, e.x, e.y, r, r);
          });
          if (cost < best) { best = cost; pick = i; }
        });
        d.slot = pick;
        var to = slotOffset(d, SLOTS[pick]);
        d.toX = to[0]; d.toY = to[1];
      });
    }
    labelData.forEach(function (d) {
      var o = slotOffset(d, SLOTS[0]);
      d.toX = d.offX = o[0]; d.toY = d.offY = o[1];
    });

    /* Keeps the whole graph in view while it settles: the layout's natural size has
       nothing to do with the size of the box, and on a phone a third of it, names
       included, used to land outside. Labels are scaled back by the same factor so
       they keep one readable size. The first zoom or drag hands control to the reader. */
    var PAD = 6, TOP = narrow ? 22 : PAD;
    function fit() {
      var x0 = Infinity, x1 = -Infinity, y0 = Infinity, y1 = -Infinity;
      data.nodes.forEach(function (d) {
        var r = radius(d);
        x0 = Math.min(x0, d.x - r); x1 = Math.max(x1, d.x + r);
        y0 = Math.min(y0, d.y - r); y1 = Math.max(y1, d.y + r);
      });
      labelData.forEach(function (d) {
        var x = d.x + d.offX, y = d.y + d.offY, hw = d.halfW * labelScale, hh = (d.halfH + 1.5) * labelScale;
        x0 = Math.min(x0, x - hw); x1 = Math.max(x1, x + hw);
        y0 = Math.min(y0, y - hh); y1 = Math.max(y1, y + hh);
      });
      var k = Math.min(1.4, (w - 2 * PAD) / (x1 - x0), (h - TOP - PAD) / (y1 - y0));
      labelScale = 1 / k;
      label.attr('font-size', labelSize);
      return d3.zoomIdentity
        .translate(w / 2 - k * (x0 + x1) / 2, (TOP + h - PAD) / 2 - k * (y0 + y1) / 2)
        .scale(k);
    }

    /* ease: how much of the way to its chosen spot a name moves in this frame. */
    function draw(ease) {
      labelData.forEach(function (d) {
        d.offX += (d.toX - d.offX) * ease;
        d.offY += (d.toY - d.offY) * ease;
      });
      link.attr('x1', function (d) { return d.source.x; }).attr('y1', function (d) { return d.source.y; })
          .attr('x2', function (d) { return d.target.x; }).attr('y2', function (d) { return d.target.y; });
      node.attr('cx', function (d) { return d.x; }).attr('cy', function (d) { return d.y; });
      /* y is the baseline, a third of the type size below the middle of the letters. */
      label.attr('x', function (d) { return d.x + d.offX; })
           .attr('y', function (d) { return d.y + d.offY + labelSize(d) * 0.35; });
      if (autoFit) svg.call(zoom.transform, fit());
    }
    sim.on('tick', function () { placeLabels(); draw(0.2); })
       .on('end', function () { draw(1); });

    /* The page keeps its own scrolling: a bare wheel or a one-finger swipe passes
       through, Ctrl/Cmd + wheel (what a trackpad pinch sends) or two fingers zoom. */
    var zoom = d3.zoom().scaleExtent([0.3, 4])
      .filter(function (e) {
        if (e.type === 'wheel') return e.ctrlKey || e.metaKey;
        if (e.touches) return e.touches.length > 1;
        return !e.ctrlKey && !e.button;
      })
      .on('zoom', function (e) {
        if (e.sourceEvent) autoFit = false;
        g.attr('transform', e.transform);
      });
    svg.call(zoom).style('touch-action', 'pan-y');

    /* Legend for institution colors (top-right corner, or a centred row on a narrow screen;
       fixed position inside SVG, ignored by zoom). */
    var legendItems = ['UMD', 'MIT', 'USF', 'Tongji', 'Villanova', 'Other'];
    var legend = svg.append('g').attr('transform', 'translate(' + (w - 78) + ',6)');
    var rowX = 0;
    legendItems.forEach(function (key, i) {
      var row = legend.append('g').attr('transform', 'translate(0,' + (i * 13) + ')');
      row.append('circle').attr('cx', 5).attr('cy', 5).attr('r', 4).attr('fill', INST_COLORS[key]);
      row.append('text').attr('x', 13).attr('y', 8).attr('font-size', 9.5).attr('fill', '#444').text(key);
      if (narrow) {
        row.attr('transform', 'translate(' + rowX + ',0)');
        rowX += 13 + row.select('text').node().getComputedTextLength() + 8;
      }
    });
    if (narrow) legend.attr('transform', 'translate(' + (w - rowX + 8) / 2 + ',2)');
  }).catch(function (err) { fail(err.message); });
});
</script>


