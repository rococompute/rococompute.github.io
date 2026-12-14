// "What is this?": the popover the info icon in every page's header opens
// (<button class="info-toggle" popovertarget="about">, in each page beside
// the octocat; styles.css styles both). On a project page with a short
// answer of its own (BLURBS, by the page's path), it shows that; elsewhere,
// the site's short, medium and long answers, as EVA-UI's
// Accordion: native <details> sharing a name, so one opens at a time. Load
// it after the header; it adds the popover to #content and places it under
// the icon, as wide as the content column, scrolling with the page.
(() => {
  const BLURBS = {
    "/agora.html": `<p>Agora provides a runtime and service for <a href="/kykeon.html">Kykeon</a> unikernels in <a href="/pantheon.html">Pantheon</a> markets.</p>`,
    "/browser.html": `<p>It's <a href="https://github.com/ungoogled-software/ungoogled-chromium">ungoogled-chromium</a> in a <a href="https://github.com/solo5/solo5">solo5</a> unikernel.</p>`,
    "/kykeon.html": `<p>Kykeon is a project for <a href="#coding-agents">coding agents</a> in <a href="#formally-verified">formally verified</a> <a href="#unikernels">unikernels</a>.</p>`,
    "/solo5-mac.html": `<p>To use <a href="https://mirage.io/">MirageOS</a> unikernels on an ARM-based Macbook, some changes were needed to <a href="https://github.com/Solo5/solo5">Solo5</a> (a secure environment for running unikernels). The rest of this page explains what and why unikernels as well as how it ties into the <a href="/">Rococompute</a> stack.</p>`,
    "/soma.html": `<p>Language with gradual dependent types</p>`,
  };
  const toggle = document.querySelector(".info-toggle");
  const content = document.getElementById("content");
  if (!toggle || !content) return;
  const about = document.createElement("div");
  about.className = "eu-accordion";
  about.id = "about";
  about.setAttribute("aria-label", "What is this?");
  about.setAttribute("popover", "");

  const own = BLURBS[location.pathname];
  const accordion = `
    <details class="eu-acc-item" name="length" open>
      <summary class="eu-acc-trigger"><span class="eu-acc-num">01</span><span class="eu-acc-title">Short</span><span class="eu-acc-chevron" aria-hidden="true">&#x25B8;</span></summary>
      <div class="eu-acc-panel">
        <p>We should be able to let agents <a href="https://en.wiktionary.org/wiki/go_brrr">go brrr</a> on our own computers without worrying about RAM or running out of disk space.</p>
    </div>
    </details>
    <details class="eu-acc-item" name="length">
      <summary class="eu-acc-trigger"><span class="eu-acc-num">02</span><span class="eu-acc-title">Medium</span><span class="eu-acc-chevron" aria-hidden="true">&#x25B8;</span></summary>
      <div class="eu-acc-panel">
        <p>This is a <a href="https://en.wikipedia.org/wiki/Unikernel">unikernel</a>-based stack that gives you isolated agents, browsers, or just about anything that can run on a computer; all open source, and all hostable on your own devices.</p>
        <p>If it helps, imagine a self-hosted version of <a href="https://www.meta.com/help/superintelligence/1047255454427887/">Muse with its cloud VM</a> or <a href="https://ampcode.com/what-are-orbs">orbs</a>.</p>
    </div>
    </details>
    <details class="eu-acc-item" name="length">
      <summary class="eu-acc-trigger"><span class="eu-acc-num">03</span><span class="eu-acc-title">Long</span><span class="eu-acc-chevron" aria-hidden="true">&#x25B8;</span></summary>
      <div class="eu-acc-panel">
        <p>Vibe coding is fundamentally different from trad coding. With trad coding, computers are dumb and you cannot expect a sentence, no matter how precise, to get back from the machine what you were looking for. With vibe coding, you can write what you want, hit enter, and get back what you were asking for.</p>
        <p>However, it would be silly to say every prompt is a once and done. After you hit enter, even if it completely fulfills the defined ask, there are many reasons you may return to that agent. Sure, there are still some problems that aren't acceptably one-shottable yet, but, we are surprised every 3-6 months when new progress arrives.</p>
        <p>Therefore, we can see a new bitter lesson: super intelligence should be expected to continue to improve and we should find new means of programming which let agentic software development be more self-driving.</p>
    </div>
    </details>
`;
  if (own) {
    // the page's own short answer, in one panel
    const panel = document.createElement("div");
    panel.className = "eu-acc-panel";
    panel.style.padding = "12px 14px 14px";
    panel.style.borderTop = "0";
    panel.innerHTML = own;
    about.append(panel);
  } else about.innerHTML = accordion;
  const header = toggle.closest("header");
  if (header) header.after(about);
  else content.prepend(about);


  const place = () => {
    const icon = toggle.getBoundingClientRect();
    const column = content.getBoundingClientRect();
    const style = getComputedStyle(content);
    const left = column.left + parseFloat(style.paddingLeft);
    about.style.top = `${icon.bottom + window.scrollY + 8}px`;
    about.style.left = `${left + window.scrollX}px`;
    about.style.width = `${column.right - parseFloat(style.paddingRight) - left}px`;
  };
  about.addEventListener("beforetoggle", (e) => {
    if (e.newState === "open") place();
  });
  about.addEventListener("toggle", (e) => toggle.setAttribute("aria-expanded", String(e.newState === "open")));
  // a link in it closes it as it's followed (to this page's sections too)
  about.addEventListener("click", (e) => {
    if (e.target instanceof Element && e.target.closest("a[href]") && about.matches(":popover-open")) about.hidePopover();
  });
  addEventListener("resize", () => {
    if (about.matches(":popover-open")) place();
  });
})();
