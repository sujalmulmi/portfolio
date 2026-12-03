<?xml version="1.0" encoding="UTF-8"?>
<xsl:stylesheet version="1.0"
  xmlns:xsl="http://www.w3.org/1999/XSL/Transform"
  xmlns:sm="http://www.sitemaps.org/schemas/sitemap/0.9"
  exclude-result-prefixes="sm">
  <xsl:output method="html" encoding="UTF-8" doctype-system="about:legacy-compat" />

  <xsl:template match="/">
    <html lang="en" data-theme="light">
      <head>
        <meta charset="UTF-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        <title>Site map — Sujal Mulmi</title>
        <meta name="description" content="A visual guide to the pages on Sujal Mulmi's website." />
        <meta name="theme-color" content="#eef2ea" />
        <link rel="icon" href="/favicon.ico" sizes="any" />
        <link rel="apple-touch-icon" href="/assets/apple-touch-icon.png" />

        <script>
          try {
            if (localStorage.getItem("theme-pref") === "dark") {
              document.documentElement.setAttribute("data-theme", "dark");
              document.querySelector('meta[name="theme-color"]').setAttribute("content", "#0f1715");
            }
          } catch {}
        </script>

        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin="crossorigin" />
        <link href="https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,400..800&amp;family=Caveat:wght@400;500;600&amp;family=Instrument+Sans:wght@400;500;600;700&amp;family=Space+Mono:wght@400;700&amp;display=swap" rel="stylesheet" />

        <link rel="stylesheet" href="/css/base.css" />
        <link rel="stylesheet" href="/css/components.css" />
        <link rel="stylesheet" href="/css/sections.css" />
        <link rel="stylesheet" href="/css/responsive.css" />
        <link rel="stylesheet" href="/css/sitemap.css" />
      </head>
      <body>
        <a class="skip-link" href="#directory">Skip to directory</a>

        <div class="site">
          <nav class="navbar" aria-label="Primary">
            <div class="wrap nav-inner">
              <a href="/" class="brand">
                <span class="brand-mark">SM</span>
                <span class="brand-copy">
                  <strong>sujal mulmi</strong>
                  <small>business, ideas &amp; detours</small>
                </span>
              </a>

              <ul class="nav-links" id="navLinks">
                <li><a class="nav-item" href="/#top">Home</a></li>
                <li><a class="nav-item" href="/#business">Business</a></li>
                <li><a class="nav-item" href="/#creative">Creative</a></li>
                <li><a class="nav-item" href="/#exploring">Exploring</a></li>
                <li><a class="nav-item" href="/#contact">Say hi</a></li>
              </ul>

              <div class="nav-actions">
                <button class="icon-btn" id="themeToggle" type="button" aria-label="Switch to dark theme" aria-pressed="false">
                  <svg class="theme-icon theme-icon-sun" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.6" viewBox="0 0 24 24" aria-hidden="true">
                    <circle cx="12" cy="12" r="4"></circle>
                    <path d="M12 2v2M12 20v2M4.93 4.93l1.42 1.42M17.65 17.65l1.42 1.42M2 12h2M20 12h2M4.93 19.07l1.42-1.42M17.65 6.35l1.42-1.42"></path>
                  </svg>
                  <svg class="theme-icon theme-icon-moon" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.6" viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M21 12.8A8.5 8.5 0 1111.2 3a7 7 0 009.8 9.8z"></path>
                  </svg>
                </button>
                <button class="icon-btn menu-btn" id="menuBtn" type="button" aria-label="Open menu" aria-expanded="false" aria-controls="navLinks">
                  <svg width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.7" viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M3 7h18M3 12h18M3 17h18"></path>
                  </svg>
                </button>
              </div>
            </div>
          </nav>

          <main id="directory">
            <header class="map-hero">
              <div class="wrap map-hero-inner">
                <div class="map-heading">
                  <p class="mono map-eyebrow"><a href="/">Home</a><span aria-hidden="true"> / </span>Site map</p>
                  <h1>A little map<br />for <em>getting around.</em></h1>
                  <p class="map-intro">A quick guide to the pages on this site. Start at the front door, then follow whatever catches your eye.</p>
                </div>
                <div class="map-stamp" aria-label="Number of pages listed">
                  <span class="mono">pages on<br />this site</span>
                  <strong><xsl:value-of select="count(sm:urlset/sm:url)" /></strong>
                  <span class="mono">to explore</span>
                </div>
                <p class="hand map-margin-note">no compass needed →</p>
              </div>
            </header>

            <section class="map-directory" aria-labelledby="directory-title">
              <div class="wrap">
                <div class="map-section-head">
                  <h2 id="directory-title" class="mono">The notebook, page by page</h2>
                  <span class="mono map-count">URLS / <xsl:value-of select="format-number(count(sm:urlset/sm:url), '00')" /></span>
                </div>

                <div class="map-grid map-record-list" aria-label="Pages in this sitemap">
                  <xsl:for-each select="sm:urlset/sm:url">
                    <article class="map-card map-card-home">
                      <div class="map-card-top">
                        <span class="mono">PAGE / <xsl:value-of select="format-number(position(), '00')" /></span>
                        <span class="map-arrow" aria-hidden="true">↗</span>
                      </div>
                      <h3>
                        <xsl:choose>
                          <xsl:when test="sm:loc = 'https://www.sujalmulmi.com.np/'">The front cover</xsl:when>
                          <xsl:otherwise>Another place to visit</xsl:otherwise>
                        </xsl:choose>
                      </h3>
                      <p>A small corner of the internet for business, ideas, creative pursuits, and the occasional detour.</p>
                      <a class="map-entry-url" href="{sm:loc}"><xsl:value-of select="sm:loc" /></a>
                      <div class="map-entry-meta">
                        <xsl:if test="sm:lastmod">
                          <span><span class="mono">Last updated</span><strong><xsl:value-of select="sm:lastmod" /></strong></span>
                        </xsl:if>
                        <xsl:if test="sm:changefreq">
                          <span><span class="mono">Updates</span><strong><xsl:value-of select="sm:changefreq" /></strong></span>
                        </xsl:if>
                        <xsl:if test="sm:priority">
                          <span><span class="mono">Priority</span><strong><xsl:value-of select="sm:priority" /></strong></span>
                        </xsl:if>
                      </div>
                    </article>
                  </xsl:for-each>
                </div>

                <div class="map-bottom">
                  <div class="map-contact">
                    <span class="mono">A few ways in</span>
                    <div>
                      <h3>One page. Plenty to wander into.</h3>
                      <p>Business, creative pursuits, exploring, or just saying hello.</p>
                    </div>
                    <a class="btn btn-primary" href="/#top">Visit the notebook <span aria-hidden="true">↗</span></a>
                  </div>

                  <a class="xml-link" href="/#contact">
                    <span class="xml-icon mono" aria-hidden="true">SM</span>
                    <span>
                      <strong>Have a question or an idea?</strong>
                      <small>Say hi to Sujal</small>
                    </span>
                    <span class="map-arrow" aria-hidden="true">↗</span>
                  </a>
                </div>
              </div>
            </section>
          </main>

          <footer>
            <div class="wrap footer-inner">
              <span>© <span id="year"></span> Sujal Mulmi</span>
              <span>made with curiosity, too many tabs, and a few wrong turns.</span>
              <a href="/">back to the notebook ↑</a>
            </div>
          </footer>
        </div>

        <script src="/js/effects.js"></script>
        <script src="/js/app.js"></script>
      </body>
    </html>
  </xsl:template>
</xsl:stylesheet>
