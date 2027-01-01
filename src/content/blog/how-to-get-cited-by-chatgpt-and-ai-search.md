---
title: "How to get your business cited by ChatGPT and AI search"
description: "A practical checklist to get cited by ChatGPT, Google AI Overviews, Perplexity, Copilot and Claude: let the right crawlers in, write quotable pages, earn mentions and measure citations."
published: 2027-01-01
service: digital-marketing
faq:
  - q: "How do I get my website cited by ChatGPT?"
    a: "Make sure OpenAI's search crawler, OAI-SearchBot, is allowed in robots.txt and not blocked by your firewall or CDN, keep your pages indexable by the major search engines, and publish pages that answer specific buyer questions directly with evidence. ChatGPT search uses third-party search providers as well as its own crawler, so classic SEO still matters."
  - q: "Does blocking GPTBot remove my site from ChatGPT search?"
    a: "No. OpenAI documents GPTBot as the crawler for model training and OAI-SearchBot as the crawler for ChatGPT search. You can block training and still allow search, or the reverse. The same split exists at Anthropic (ClaudeBot for training, Claude-SearchBot for search) and Google (Google-Extended for some AI training, Googlebot for Search and AI Overviews)."
  - q: "Do I need llms.txt or special schema to appear in AI answers?"
    a: "Google says no special files or schema.org markup are needed for AI Overviews or AI Mode; pages must simply be indexed and eligible to show a snippet. Structured data still helps search engines understand a page, as long as it matches the visible content."
  - q: "How can I see if AI tools cite my site?"
    a: "Google includes AI Overviews and AI Mode traffic in the Search Console Performance report under Web. Bing Webmaster Tools has an AI Performance report showing citations in Microsoft Copilot and Bing's AI summaries. In analytics, look for referrals from chatgpt.com, perplexity.ai, copilot.microsoft.com and claude.ai, and check a fixed list of buyer questions in each assistant every month."
---

**To get cited by ChatGPT and other AI search tools, you need three things: their search crawlers must be able to reach your site, your pages must answer specific questions clearly enough to quote, and other trusted sites must confirm what you say about yourself.** Nobody can guarantee a citation, because each assistant chooses sources per question. But most businesses that never appear are failing on the first two points, and both are fixable in days. This checklist covers each major assistant, what to check, what to write and how to measure it.

If you are new to the idea, start with our short explainer, [what is AEO](/blog/what-is-aeo/). This guide is the hands-on version.

## Step 1: Let the right crawlers in

Every major AI company now separates the bot that collects training data from the bot that powers search answers. Businesses often block the wrong one, or block all of them through a CDN setting they forgot about.

| Assistant | Crawler for search and citations | Crawler for model training | Fetches when a user asks |
|---|---|---|---|
| ChatGPT (OpenAI) | OAI-SearchBot | GPTBot | ChatGPT-User |
| Claude (Anthropic) | Claude-SearchBot | ClaudeBot | Claude-User |
| Perplexity | PerplexityBot | (none declared) | Perplexity-User |
| Google AI Overviews and AI Mode | Googlebot (normal Search) | Google-Extended token controls some other AI uses | n/a |
| Microsoft Copilot | Bingbot (Bing's index) | n/a | n/a |

What the vendors say:

- **OpenAI** says sites that opt out of OAI-SearchBot will not appear in ChatGPT search answers, and recommends allowing it in robots.txt and from its published IP ranges. GPTBot is for training only. See [OpenAI's crawler overview](https://developers.openai.com/api/docs/bots).
- **Anthropic** says blocking Claude-SearchBot means your content is not indexed for Claude's search results; blocking ClaudeBot only excludes future content from training.
- **Perplexity** recommends allowing PerplexityBot so your site can appear in its results, and says it is not used to train foundation models.
- **Google** says the Google-Extended token does not affect Search. AI Overviews and AI Mode draw on pages indexed by normal Googlebot, as [Google's AI features guide](https://developers.google.com/search/docs/appearance/ai-features) explains.

**A reasonable default for a B2B company that wants leads:** allow the search crawlers (OAI-SearchBot, Claude-SearchBot, PerplexityBot, Googlebot, Bingbot). Decide on training crawlers separately, based on how you feel about your content training models. Blocking training bots does not hurt citations.

**Check beyond robots.txt.** CDNs and security tools increasingly block AI bots at the network level, regardless of robots.txt. When we launched this site on Cloudflare we checked both: robots.txt allows all crawlers, and the zone's AI bot blocking, AI crawl controls and managed robots.txt are all switched off. If you use Cloudflare, Akamai, a WAF or a hosting firewall, look for settings named "block AI bots", "AI crawl control" or similar, and confirm they allow the search crawlers you want.

**Serve real HTML.** Several AI crawlers fetch the raw page rather than running JavaScript like a browser. If your content only appears after client-side scripts run, some assistants may see an empty page. Static or server-rendered HTML is the safe choice. Our own site ships plain HTML for every page for this reason.

## Step 2: Get indexed in Google and Bing first

AI search mostly sits on top of classic search indexes. Google's AI features use Google's index. Copilot uses Bing. OpenAI says ChatGPT search uses third-party search providers as well as content from its own crawler and partners. So the basics still decide whether you are a candidate at all:

- Submit an XML sitemap in [Google Search Console](https://search.google.com/search-console) and Bing Webmaster Tools.
- Use **IndexNow** to tell Bing (and other participating engines) the moment a page is published or updated. Bing specifically recommends it so AI answers reference current versions of your pages. We ping IndexNow on every publish for this site.
- Fix pages marked "Crawled, currently not indexed" or "Discovered, currently not indexed"; a page that is not indexed cannot be cited.
- Keep pages eligible for snippets: `nosnippet` or a very low `max-snippet` also limits what Google's AI features can show.

## Step 3: Write pages that are easy to quote

AI answers are assembled from passages. Pages that state a clear answer near the top, with the evidence beside it, are easier to retrieve and cite than pages that warm up for five paragraphs.

**Patterns that work:**

1. **Answer first.** Open each page with two or three sentences that fully answer the question in the title. Then explain.
2. **One question per page.** "How much does an MVP cost?" and "How long does an MVP take?" are separate searches; give each its own clear section or page.
3. **Headings that match how people ask.** Use the words buyers use: "Is X worth it?", "X vs Y", "How much does X cost?"
4. **Tables for comparisons and criteria.** Bing's own guidance for being cited lists clear headings, tables and FAQ sections.
5. **Specifics over adjectives.** Name the tools, steps, limits and trade-offs. A sentence such as "GPS is not required; CMS treats phone check-in as a valid alternative" is quotable. "We offer best-in-class solutions" is not.
6. **Evidence and sources.** Link to official documentation and primary sources. Show real examples from your own work, such as [case studies](/work/), where you can.
7. **Fresh dates.** Update pages when facts change and show the updated date. AI tools prefer current sources for anything that changes.

**Which pages to build first:** the same ones that convert in classic search. Comparisons ("X vs Y"), alternatives, cost guides, use cases and clear service pages. For a full page plan, see our [B2B SaaS SEO strategy](/blog/b2b-saas-seo-strategy/) guide.

## Step 4: Make your facts consistent everywhere

When an assistant answers "which agencies build X?", it is combining what your site says with what other sites say about you. Inconsistent or missing facts make you a weaker candidate.

- **Describe your business the same way everywhere:** your site's About page, LinkedIn company page, Google Business Profile if you have one, directories and review sites. Same name, same services, same markets.
- **Use Organization structured data** on your site with your name, logo, URL and official profiles (`sameAs`). Keep it identical to what visitors see.
- **Earn mentions on sites assistants trust:** industry directories, partner listings, review platforms, podcasts, guest articles, conference pages and relevant community discussions. You cannot buy your way into AI answers, but being named in credible third-party content is one of the strongest signals you control.
- **Publish clear service and industry pages** so assistants can match you to specific needs, not just to your brand name.

## Step 5: Measure citations, not just rankings

You cannot see every AI citation, but you can see enough to steer.

| Source | What it tells you |
|---|---|
| Google Search Console (Performance, Web) | Includes clicks and impressions from AI Overviews and AI Mode alongside classic results |
| Bing Webmaster Tools, AI Performance | Citations in Microsoft Copilot and Bing AI summaries, cited pages and sample grounding queries |
| Analytics referrals | Visits from chatgpt.com, perplexity.ai, copilot.microsoft.com, claude.ai and gemini.google.com |
| Manual question checks | A fixed list of 20 to 30 buyer questions asked in each assistant monthly, noting who is cited |
| CRM "how did you hear about us?" | Add AI assistants as an answer option so buyers who found you that way are recorded |

Keep the manual check honest: use the same questions each month, note the date, and remember answers vary between runs and users. Look for trends, not single screenshots.

## What not to do

- **Don't block all AI bots by default** unless you really want to be invisible in AI search.
- **Don't mass-produce thin pages** to "feed" AI. Google's spam policies treat scaled low-value content as abuse, whether written by people or AI, and assistants have little reason to quote it.
- **Don't add hidden text or prompts for AI** in your pages. It is manipulation, it can breach search spam policies, and it damages trust if found.
- **Don't rely on llms.txt.** It is an optional proposal with no confirmed effect on Google; it is harmless but not a substitute for crawlable, useful pages.
- **Don't promise or buy guaranteed AI placements.** No one controls which sources an assistant chooses.

## A 30-day plan

| Week | Actions |
|---|---|
| 1 | Audit robots.txt and CDN/firewall bot settings; confirm search crawlers are allowed; check pages render as HTML |
| 2 | Submit sitemaps to Google and Bing; set up IndexNow; fix unindexed key pages |
| 3 | Rewrite the openings of your top 10 service and comparison pages to answer first; add tables and FAQs |
| 4 | Align your company description across profiles; add Organization schema; set up AI referral tracking and the monthly question check |

## Getting help

We run SEO and AEO this way for B2B companies worldwide: technical access first, then pages built to answer real buyer questions, then measurement tied to leads. See our [AEO and AI search optimization](/services/digital-marketing/aeo/) service, or request a free call and we will check whether AI search tools can reach and read your site today.
