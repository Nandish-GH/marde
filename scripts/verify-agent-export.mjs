import assert from 'node:assert/strict';
import { readFile, access } from 'node:fs/promises';
import { load } from 'cheerio';
import { publicRoutes } from '../lib/public-routes.mjs';
const pages = JSON.parse(await readFile('worker/generated/pages.json', 'utf8'));
const sitemap = load(await readFile('out/sitemap.xml', 'utf8'), { xmlMode: true });
const entries = sitemap('url loc').map((_, el) => sitemap(el).text()).get();
const indexable = publicRoutes.filter(route => route.index !== false);
assert.deepEqual(entries.slice().sort(), indexable.map(route => 'https://mardeinc.com' + route.path).sort());
assert.equal(new Set(entries).size, entries.length, 'Duplicate sitemap URL');
const productParagraphs = new Set();
const titles = new Set();
const descriptions = new Set();
const fonts = new Set();
assert.ok(!entries.some(url => /thank-you|contacts|nandish/.test(url)));
const registry = new Set(publicRoutes.map(route => route.path));
for (const route of publicRoutes) {
  const html = await readFile(`out${route.path}index.html`, 'utf8');
  assert.match(html, /<body\b[^>]*><!--email_off-->/i, `${route.path}: missing CDN email exclusion`);
  assert.match(html, /<!--\/email_off--><\/body>/i, `${route.path}: unclosed CDN email exclusion`);
  const $ = load(html);
  for (const image of $('img').toArray()) {
    assert.ok($(image).attr('alt') !== undefined, `${route.path}: image missing alt attribute`);
  }
  if (route.index !== false) {
    for (const meta of $('meta[name="robots"],meta[name="googlebot"]').toArray()) {
      assert.doesNotMatch($(meta).attr('content') || '', /\b(noindex|none)\b/i, route.path);
    }
    const title = $('title').text().trim();
    const description = $('meta[name="description"]').attr('content')?.trim();
    assert.ok(title && !titles.has(title), 'Missing or duplicate title on ' + route.path);
    assert.ok(description && !descriptions.has(description), 'Missing or duplicate description on ' + route.path);
    titles.add(title);
    descriptions.add(description);
  }
  for (const link of $('link[as="font"][href]').toArray()) {
    const url = new URL($(link).attr('href'), 'https://mardeinc.com' + route.path);
    if (url.origin === 'https://mardeinc.com') fonts.add(url.pathname);
  }
  const prose = pages[route.path].body;
  assert.doesNotMatch(prose, /INTERFACENOT|stagingGround|01Build|\*\*Air\*\*\w|\]\(.*?\)\[/);
  if (route.path === '/') {
    assert.equal(prose.match(/handoff-1200.webp/g)?.length, 1);
    assert.match(prose, /6\.4 min/);
    assert.match(prose, /01 Build/);
  }
  if (route.path === '/technology/') {
    assert.equal(prose.match(/An authorized operator starts/g)?.length, 1);
    assert.match(prose, /Air staging Ground access EMS handoff/);
    assert.match(prose, /V1 CONCEPT INTERFACE NOT LIVE/);
  }
  if (route.path === '/' || route.path === '/faq/') {
    const faq = $('script[type="application/ld+json"]').toArray()
      .map(node => JSON.parse($(node).text())).find(item => item['@type'] === 'FAQPage');
    assert.equal(faq.mainEntity.length, route.path === '/' ? 4 : 20);
    for (const question of faq.mainEntity) {
      assert.equal(prose.split(question.name).length, 2, question.name);
      assert.ok(prose.includes(question.acceptedAnswer.text), question.name);
    }
  }
  const mainText = $('main').text();
  if (['/drone-aed-delivery-new-jersey/', '/teleoperated-ground-robot-emergency-response/', '/aed-delivery-before-ems-arrival/', '/for-ems-agencies/'].includes(route.path)) {
    const schemas = $('script[type="application/ld+json"]').toArray().map(el => JSON.parse($(el).text()));
    assert.deepEqual(schemas.map(item => item['@type']), ['WebPage', 'BreadcrumbList']);
    assert.equal(schemas[0].url, `https://mardeinc.com${route.path}`);
    assert.equal(schemas[1].itemListElement.at(-1).item, schemas[0].url);
    assert.ok($('meta[name="description"]').attr('content').length <= 155);
    assert.ok($('title').text().length < 60);
    assert.match($('article').text().slice(0, 1100), /New Jersey/);
    assert.match($('article').text().slice(0, 1100), /pre-prototype/);
    assert.ok(pages[route.path].body.includes('pre-prototype'));
    const library = load(await readFile('out/research/index.html', 'utf8'));
    assert.ok(library(`main a[href="${route.path}"]`).length, `Research must expose ${route.path}`);
  }
  if (route.path === '/') {
    assert.match(mainText, /final outdoor approach/);
    assert.match(mainText, /Training AED and tourniquet/);
  }
  if (route.path === '/technology/') {
    assert.match(mainText, /lower it from hover/);
    assert.match(mainText, /indoor access and stair climbing are deferred/);
    assert.match(mainText, /No robotic application of AED electrodes, tourniquets or CPR is included in V1/);
    assert.match(mainText, /Aircraft configuration and performance remain open engineering questions/);
    assert.equal($("#air figure ol li").length, 3);
    assert.ok(!mainText.includes('secure-response functions'));
  }
  if (route.path === '/updates/') {
    assert.match(mainText, /15 October 2026: a narrower first demonstration/);
    assert.match(mainText, /No named EMS agency or hospital is announced as a formal partner/);
  }
  if (route.path === '/technology/ground/') {
    assert.match(mainText, /Indoor access, stair climbing and direct patient contact are deferred/);
    assert.match(mainText, /training equipment and simulated incidents/);
  }
  if (route.path === '/technology/air/') assert.match(mainText, /land at an open rendezvous for pickup/);
  if (route.path === '/technology/modules/') assert.match(mainText, /outside V1/);
  assert.equal($('h1').length, 1, route.path);
  assert.equal($('link[rel=canonical]').attr('href'), `https://mardeinc.com${route.path}`, route.path);
  assert.ok(pages[route.path]?.body.length > 100);
  assert.equal(await readFile(`out${route.path}index.md`, 'utf8'), pages[route.path].body);
  for (const script of $('script[type="application/ld+json"]').toArray()) JSON.parse($(script).text());
  for (const link of $('a[href]').toArray()) {
    const href = $(link).attr('href');
    const url = new URL(href, `https://mardeinc.com${route.path}`);
    if (url.origin !== 'https://mardeinc.com') continue;
    const path = url.pathname.endsWith('/') ? url.pathname : `${url.pathname}/`;
    if (/\.[^/]+$/.test(url.pathname)) await access(`out${url.pathname}`);
    else assert.ok(registry.has(path) || path === '/thank-you/', `${route.path}: broken ${href}`);
    if (url.hash && registry.has(path)) { const target = path === route.path ? $ : load(await readFile(`out${path}index.html`, 'utf8')); assert.ok(target(`[id="${decodeURIComponent(url.hash.slice(1))}"]`).length, `Missing anchor ${href}`); }
  }
  if (['/about/', '/contact/', '/privacy/'].includes(route.path)) assert.ok($('main').text().replace(/\s+/g, ' ').length >= 500, route.path);
  if (route.path === '/faq/') {
    const schema = $('script[type="application/ld+json"]').toArray().map(el => JSON.parse($(el).text())).find(data => data['@type'] === 'FAQPage');
    assert.equal(schema.mainEntity.length, 20);
    for (const item of schema.mainEntity) { assert.ok($('main').text().includes(item.acceptedAnswer.text)); const words = item.acceptedAnswer.text.split(/\s+/).length; assert.ok(words >= 40 && words <= 60, `${item.name}: ${words} words`); }
  }
  if (route.path === '/') {
    const graph = $('script[type="application/ld+json"]').toArray().map(el => JSON.parse($(el).text()));
    const org = graph.find(item => item['@type'] === 'Organization');
    const website = graph.find(item => item['@type'] === 'WebSite');
    assert.equal(org.name, 'MARDE Inc.'); assert.equal(org.legalName, 'MARDE Inc.'); assert.equal(org.alternateName, 'MARDE');
    assert.equal(website.name, 'MARDE'); assert.equal(website.alternateName, org.name);
    assert.equal(website.url, 'https://mardeinc.com/'); assert.equal(org.url, website.url);
    assert.equal(website.publisher['@id'], org['@id']);
    assert.equal(org.contactPoint.email, 'team@mardeinc.com'); assert.equal(org.address.addressRegion, 'NJ');
    assert.equal($('meta[name="description"]').attr('content'), org.description);
    assert.ok(org.description.length <= 160, 'Homepage description exceeds snippet target');
    assert.equal($('footer a[href="https://www.google.com/preferences/source?q=mardeinc.com"]').length, 1);
    for (const slug of ['air', 'ground', 'nexus', 'modules']) assert.ok($(`main a[href="/technology/${slug}/"]`).length);
    assert.ok($('[aria-labelledby="hero-heading"]').text().includes(org.description));
    assert.match(org.description, /New Jersey/); assert.match(org.description, /Pre-prototype; no deployed systems/);
    assert.deepEqual(org.sameAs, ['https://www.instagram.com/marde.inc', 'https://www.tiktok.com/@marde.inc', 'https://www.crunchbase.com/organization/marde', 'https://www.linkedin.com/company/mardeinc/', 'https://wellfound.com/company/marde']);
    assert.ok($('footer').text().includes(org.name)); assert.ok($('footer').text().includes(org.contactPoint.email));
    assert.deepEqual(graph.map(item => item['@type']), ['Organization', 'WebSite', 'FAQPage']);
    for (const path of ['/research/', '/team/', '/updates/', '/technology/#workflow', '/faq/', '/contact/']) assert.ok($(`main a[href="${path}"]`).length);
  }
  if (route.index === false) assert.match($('meta[name="robots"]').attr('content'), /noindex/);
  if (route.index === false) {
    const person = $('script[type="application/ld+json"]').toArray().map(el => JSON.parse($(el).text())).find(item => item['@type'] === 'Person');
    assert.ok(person?.name && person?.jobTitle);
    assert.equal(person.worksFor['@id'], 'https://mardeinc.com/#organization');
    assert.equal(person.url, `https://mardeinc.com${route.path}`);
  }
  if (/^\/technology\/(air|ground|nexus|modules)\/$/.test(route.path)) {
    const count = $('article').first().text().split(/\s+/).length;
    assert.ok(count >= 300 && count <= 600, `${route.path}: ${count} words`);
    assert.doesNotMatch($('h1').text(), /\|/);
    assert.equal($('article ol li').length, 3);
    assert.ok($('article a[href^="/technology/"]').filter((_,el) => $(el).attr('href') !== '/technology/').length);
    for (const p of $('article section p').toArray()) {
      const paragraph = $(p).text();
      if (paragraph.length < 180) continue;
      assert.ok(!productParagraphs.has(paragraph), 'Repeated product explanation: ' + paragraph);
      productParagraphs.add(paragraph);
    }
  }
  if (/^\/research\/.+\/$/.test(route.path)) {
    const article = $('article').first();
    const count = article.text().split(/\s+/).length;
    assert.ok(count >= 1200 && count <= 2000, `${route.path}: ${count} words`);
    assert.ok(article.find('time[datetime="2026-10-01"]').length);
    assert.ok(article.find('time[datetime="2026-10-15"]').length);
    assert.equal(article.find('h2').first().text(), 'Key answer');
    assert.match(article.text(), /editorial synthesis/);
    assert.equal(article.find('nav[aria-label="Related research and platform pages"] a').length, 2);
    const articleSchema = $('script[type="application/ld+json"]').toArray().map(el => JSON.parse($(el).text())).find(item => item['@type'] === 'Article');
    assert.equal(articleSchema.datePublished, '2026-10-01');
    assert.equal(articleSchema.dateModified, '2026-10-15');
    assert.ok(article.find('a[href^="https://"]').length);
  }
}
for (const font of fonts) await access(`out${font}`);
const llms = await readFile('out/llms.txt', 'utf8');
assert.match(llms, /^# MARDE Inc\.\n\n> /); assert.match(llms, /When to use MARDE/); assert.match(llms, /no public mission API/i);
for (const match of llms.matchAll(/\]\((https:\/\/mardeinc.com[^)]*)\)/g)) assert.ok(registry.has(new URL(match[1]).pathname.replace(/index\.md$/, "")));
assert.match(await readFile('out/robots.txt', 'utf8'), /Sitemap: https:\/\/mardeinc.com\/sitemap.xml/);
assert.deepEqual(Object.keys(pages).sort(), [...registry].sort());
console.log(`PASS: ${registry.size} exported routes, schema, internal links, anchors, FAQ, trust pages, Markdown, sitemap and llms.txt.`);
