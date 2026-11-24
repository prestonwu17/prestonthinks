---
layout: home
---

<div class="hero">
  <p class="hero-heading">I explain math problems and share things I'm building.</p>
</div>

<div class="cards">
  {% assign mid = site.data.videos.size | plus: 1 | divided_by: 2 %}
  <a href="{{ '/math/' | append: mid | relative_url }}" class="card card--blue">
    <h3>Math Videos</h3>
    <p>Step-by-step explainers where I draw out solutions and walk through my thinking.</p>
    <span class="card-count">{{ site.data.videos.size }} videos</span>
  </a>
  <a href="{{ '/game/' | relative_url }}" class="card card--orange">
    <h3>Math Battle</h3>
    <p>Answer math questions and battle bosses.</p>
  </a>
  <a href="{{ '/adventure/' | relative_url }}" class="card card--teal">
    <h3>Adventure</h3>
    <p>Explore, solve puzzles, and fight your way through.</p>
  </a>
</div>
