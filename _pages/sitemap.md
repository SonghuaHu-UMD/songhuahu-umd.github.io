---
layout: archive
title: "Sitemap"
title_zh: "站点地图"
permalink: /sitemap/
description: "All pages on the website of Songhua Hu."
author_profile: true
---

<ul>
  <li><a href="/"><span class="lang-en">Home</span><span class="lang-zh">首页</span></a></li>
  {% for link in site.data.navigation.main %}
  <li><a href="{{ link.url }}"><span class="lang-en">{{ link.title }}</span><span class="lang-zh">{{ link.title_zh | default: link.title }}</span></a></li>
  {% endfor %}
</ul>
