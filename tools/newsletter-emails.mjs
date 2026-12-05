// Cullinan marketing emails for Shopify Messaging ("Code your own"), version 3 (2026-12-05, owner: "they look bad
// ... i want like the big brand done them").
// The way jewellery houses build theirs: a thin service bar, the logo and a short menu, a full-width photograph,
// one headline, a few lines, one black button, products two to a row on the photo's own off-white, the shop's
// three promises in a band (the site's trust strip), a blush footer.
// Photos: product photos are read from the store at build time (tools/out/e.json, written by
//   shopify store execute --query-file tools/out/e.graphql --json > tools/out/e.json
// with { products(first: 120) { nodes { handle featuredImage { url } } } }), so a re-made photo never breaks a link
// (v2 had fixed file names and Луна's photos stopped loading). Scene photos are the homepage's own files.
// Output: docs/email/newsletter/<name>.html (readable) and tools/out/newsletter.json (one line each, for the
// Messaging code editor, which auto-indents typed new lines). Messaging needs {{ unsubscribe_link }} and
// {{ open_tracking_block }}; the visible link uses {{ unsubscribe_url }} so it can read „Отпишете се“.
// Facts only from CLAUDE.md "Facts the site may state"; no prices (the -10% ends 6 January and emails outlive it),
// no delivery times.
// Run: node tools/newsletter-emails.mjs
import { writeFileSync, mkdirSync, readFileSync } from 'node:fs';

const F = "font-family:'Jost','Helvetica Neue',Helvetica,Arial,sans-serif;";
const INK = '#2A1E1A', MUTE = '#7A6A64', ROSE = '#B76E79', BODY = '#4A3C37', PAPER = '#FCFBFC', SAND = '#F5F3EF';
const IG = 'https://www.instagram.com/cullinan_jewellery.bg/';
const FB = 'https://www.facebook.com/profile.php?id=61573474292352';
const CDN = 'https://cdn.shopify.com/s/files/1/1071/8553/7364/files/';
const W = 600;

// Current product photos from the store.
const raw = readFileSync('tools/out/e.json', 'utf8');
const data = JSON.parse(raw.slice(raw.indexOf('{')));
const nodes = (data.data || data).products.nodes;
const photo = {};
for (const p of nodes) if (p.featuredImage) photo[p.handle] = p.featuredImage.url.split('?')[0];

const sized = (url, w, h) => `${url}?width=${w}${h ? `&height=${h}&crop=center` : ''}`;
const scene = (file, w, h) => sized(CDN + file, w, h);
const product = (handle) => `{{ shop.url }}/products/${encodeURI(handle)}`;
const collection = (handle) => `{{ shop.url }}/collections/${encodeURI(handle)}`;

const P = (h, t, k) => {
  if (!photo[h]) throw new Error('No photo for ' + h);
  return { h, t, k, img: photo[h], url: product(h) };
};
const dantela = P('dantela-grivna', 'Дантела', 'Гривна');
const sofia = P('кръст-две-лица', 'София', 'Кръст');
const lunaV = P('luna-visulka', 'Луна', 'Висулка');
const lunaO = P('luna-obetsi', 'Луна', 'Обеци');
const lunaP = P('luna-prasten', 'Луна', 'Пръстен');
const zvezdaV = P('koledna-zvezda-visulka', 'Коледна звезда', 'Висулка');
const zvezdaO = P('koledna-zvezda-obetsi', 'Коледна звезда', 'Обеци');
const orbita = P('orbita-visulka', 'Орбита', 'Висулка');
const bliznatsi = P('близнаци-ажурен', 'Близнаци', 'Висулка');
const zhar = P('zhar-prasten', 'Жар', 'Пръстен');

const SC = {
  christmas: 'hero-koleda-model-kompyutar-2.jpg',
  pendants: 'home-tile-pendants_1e2d17b8-4a07-45af-9e5c-a368800d6cff.jpg',
  rings: 'home-tile-rings.jpg',
  earrings: 'home-tile-earrings_3305754a-7451-40b7-bccf-763e4c790344.jpg',
  bracelets: 'home-tile-bracelets_265fde56-0954-45f5-b813-271ddaae3c58.jpg',
  sets: 'home-tile-sets_10ae7d8c-507c-4234-8784-9f90c77adcc0.jpg',
  atelier: 'kak-se-razhda-03-finishing.jpg',
  silver: 'home-silver-band.jpg',
};

const shell = (preheader, inner) => `<!DOCTYPE html>
<html lang="bg">
<head>
<meta http-equiv="Content-Type" content="text/html; charset=utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="x-apple-disable-message-reformatting">
<link href="https://fonts.googleapis.com/css2?family=Jost:wght@400;500&display=swap" rel="stylesheet">
<style>
body { margin: 0; padding: 0; background: ${SAND}; -webkit-text-size-adjust: 100%; }
a { color: ${INK}; }
img { border: 0; outline: none; text-decoration: none; }
@media (max-width: 620px) {
  .cj-pad { padding-left: 24px !important; padding-right: 24px !important; }
  .cj-title { font-size: 26px !important; }
  .cj-nav a { margin: 0 6px !important; }
  .cj-promise { display: block !important; width: 100% !important; box-sizing: border-box !important; border-left: 0 !important; border-top: 1px solid #FFFFFF !important; }
  .cj-promise-first { border-top: 0 !important; }
}
</style>
</head>
<body style="margin:0;padding:0;background:${SAND};">
<div style="display:none;max-height:0;overflow:hidden;opacity:0;">${preheader}&#8199;&#847;&#8199;&#847;&#8199;&#847;&#8199;&#847;</div>
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="background:${SAND};border-collapse:collapse;">
<tr><td align="center" style="padding:24px 0;">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="max-width:${W}px;background:#FFFFFF;border-collapse:collapse;">
<tr><td align="center" bgcolor="#000000" style="background:#000000;padding:10px 16px;${F}font-size:11px;letter-spacing:0.16em;text-transform:uppercase;color:#FFFFFF;">Безплатна доставка при поръчка над €500</td></tr>
<tr><td align="center" style="padding:30px 24px 0;"><a href="{{ shop.url }}"><img src="{{ shop.email_logo_url }}" alt="{{ shop.name }}" width="150" style="display:block;width:150px;max-width:100%;height:auto;"></a></td></tr>
<tr><td align="center" class="cj-nav" style="padding:20px 16px 22px;${F}font-size:11px;letter-spacing:0.18em;text-transform:uppercase;">
<a href="${collection('пръстени')}" style="margin:0 10px;color:${INK};text-decoration:none;">Пръстени</a>
<a href="${collection('обеци')}" style="margin:0 10px;color:${INK};text-decoration:none;">Обеци</a>
<a href="${collection('висулки')}" style="margin:0 10px;color:${INK};text-decoration:none;">Висулки</a>
<a href="${collection('подаръци-за-нея')}" style="margin:0 10px;color:${INK};text-decoration:none;">Подаръци</a>
</td></tr>
${inner}
${promises()}
<tr><td align="center" bgcolor="#E3CAC2" class="cj-pad" style="background:#E3CAC2;padding:30px 40px 32px;${F}color:${INK};">
<p style="margin:0;font-size:12px;letter-spacing:0.18em;text-transform:uppercase;color:${INK};">Ръчна изработка от 1991</p>
<p style="margin:8px 0 0;font-size:13px;color:#5A4A44;">Ателие във Велико Търново</p>
<p style="margin:16px 0 0;font-size:12px;letter-spacing:0.14em;"><a href="${IG}" style="color:${INK};text-decoration:none;">INSTAGRAM</a>&nbsp;&nbsp;·&nbsp;&nbsp;<a href="${FB}" style="color:${INK};text-decoration:none;">FACEBOOK</a></p>
<p style="margin:20px 0 0;font-size:12px;line-height:1.6;color:#5A4A44;">Получавате този имейл, защото сте се абонирали за новините на {{ shop.name }}.<br><a href="{{ unsubscribe_url }}" style="color:#5A4A44;">Отпишете се</a></p>
<div style="display:none;max-height:0;overflow:hidden;">{{ unsubscribe_link }}</div>
</td></tr>
</table>
</td></tr>
</table>
{{ open_tracking_block }}
</body>
</html>`;

// The site's trust strip: three promises on sand, white dividers.
function promises() {
  const cell = (a, b, first) => `<td class="cj-promise${first ? ' cj-promise-first' : ''}" width="33.33%" align="center" valign="top" style="width:33.33%;padding:20px 8px;${first ? '' : 'border-left:1px solid #FFFFFF;'}${F}font-size:11px;line-height:1.5;letter-spacing:0.1em;text-transform:uppercase;color:${INK};"><strong style="font-weight:600;">${a}</strong><br>${b}</td>`;
  return `
<tr><td style="padding:44px 0 0;"><table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="border-collapse:collapse;background:${SAND};"><tr>
${cell('Безплатна доставка', 'при поръчка над €500', true)}${cell('Ръчна изработка', 'в нашето ателие от 1991')}${cell('Сертификат', 'за всяко бижу')}
</tr></table></td></tr>`;
}

// A full-width photograph (edge to edge of the card).
const heroImage = (src, alt, url, h) => `
<tr><td style="padding:0;"><a href="${url}"><img src="${src}" alt="${alt}" width="${W}" style="display:block;width:100%;max-width:${W}px;height:auto;"></a></td></tr>`;

const headline = ({ label, title, intro, cta, top = 40 }) => `
<tr><td align="center" class="cj-pad" style="padding:${top}px 56px 0;${F}">
${label ? `<p style="margin:0;font-size:11px;letter-spacing:0.24em;text-transform:uppercase;color:${ROSE};">${label}</p>` : ''}
<h1 class="cj-title" style="margin:${label ? '14px' : '0'} 0 0;font-size:30px;line-height:1.2;font-weight:500;color:${INK};${F}">${title}</h1>
${intro ? `<p style="margin:16px auto 0;max-width:440px;font-size:15px;line-height:1.7;color:${BODY};">${intro}</p>` : ''}
${cta ? button(cta[0], cta[1]) : ''}
</td></tr>`;

const button = (url, label, top = 28) => `<table role="presentation" cellpadding="0" cellspacing="0" border="0" align="center" style="margin:${top}px auto 0;border-collapse:collapse;"><tr><td align="center" bgcolor="#000000" style="background:#000000;"><a href="${url}" style="display:inline-block;padding:16px 38px;${F}font-size:12px;letter-spacing:0.2em;text-transform:uppercase;color:#FFFFFF;text-decoration:none;">${label}</a></td></tr></table>`;

const sectionTitle = (t, top = 48) => `
<tr><td align="center" class="cj-pad" style="padding:${top}px 40px 0;${F}"><p style="margin:0;font-size:12px;letter-spacing:0.24em;text-transform:uppercase;color:${INK};">${t}</p></td></tr>`;

// Products two to a row (also on phones, like the shop's own grid): photo on its off-white, kind, name.
const grid = (list) => {
  const rows = [];
  for (let i = 0; i < list.length; i += 2) rows.push(list.slice(i, i + 2));
  const cell = (p, left) => `<td width="50%" valign="top" style="width:50%;padding:0 ${left ? '6px' : '0'} 26px ${left ? '0' : '6px'};">
<a href="${p.url}"><img src="${sized(p.img, 560)}" alt="${p.k} ${p.t}" width="264" style="display:block;width:100%;height:auto;background:${PAPER};"></a>
<p style="margin:12px 0 0;${F}font-size:11px;letter-spacing:0.16em;text-transform:uppercase;color:${MUTE};">${p.k}</p>
<p style="margin:4px 0 0;${F}font-size:15px;font-weight:500;color:${INK};"><a href="${p.url}" style="color:${INK};text-decoration:none;">${p.t}</a></p>
</td>`;
  return `
<tr><td class="cj-pad" style="padding:26px 36px 0;"><table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="border-collapse:collapse;">
${rows.map((r) => `<tr>${cell(r[0], true)}${r[1] ? cell(r[1], false) : '<td width="50%"></td>'}</tr>`).join('\n')}
</table></td></tr>`;
};

// Category tiles: square scene photographs with a label under each, two to a row.
const categories = (list) => {
  const rows = [];
  for (let i = 0; i < list.length; i += 2) rows.push(list.slice(i, i + 2));
  const cell = (c, left) => `<td width="50%" valign="top" style="width:50%;padding:0 ${left ? '6px' : '0'} 22px ${left ? '0' : '6px'};">
<a href="${c.url}"><img src="${scene(c.file, 560, 560)}" alt="${c.t}" width="264" style="display:block;width:100%;height:auto;"></a>
<p style="margin:12px 0 0;${F}font-size:12px;letter-spacing:0.18em;text-transform:uppercase;"><a href="${c.url}" style="color:${INK};text-decoration:none;">${c.t}&nbsp;&rarr;</a></p>
</td>`;
  return `
<tr><td class="cj-pad" style="padding:26px 36px 0;"><table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="border-collapse:collapse;">
${rows.map((r) => `<tr>${cell(r[0], true)}${cell(r[1], false)}</tr>`).join('\n')}
</table></td></tr>`;
};

// A photograph beside a few lines (stacks on phones because each half is a block).
const story = ({ file, alt, label, title, textHtml, cta }) => `
<tr><td style="padding:48px 0 0;"><table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="border-collapse:collapse;background:${SAND};"><tr>
<td class="cj-promise cj-promise-first" width="50%" valign="middle" style="width:50%;padding:0;"><img src="${scene(file, 600, 600)}" alt="${alt}" width="300" style="display:block;width:100%;height:auto;"></td>
<td class="cj-promise cj-promise-first" width="50%" valign="middle" style="width:50%;padding:28px 30px;${F}">
<p style="margin:0;font-size:11px;letter-spacing:0.24em;text-transform:uppercase;color:${ROSE};">${label}</p>
<p style="margin:12px 0 0;font-size:21px;line-height:1.3;font-weight:500;color:${INK};">${title}</p>
<p style="margin:12px 0 0;font-size:14px;line-height:1.7;color:${BODY};">${textHtml}</p>
${cta ? `<p style="margin:18px 0 0;font-size:12px;letter-spacing:0.18em;text-transform:uppercase;"><a href="${cta[0]}" style="color:${INK};">${cta[1]}</a></p>` : ''}
</td></tr></table></td></tr>`;

const hi = '{% if customer.first_name != blank %}Здравейте, {{ customer.first_name }}{% else %}Здравейте{% endif %}';

const E = {};

E.welcome = {
  subject: 'Добре дошли в {{ shop.name }}',
  preview: 'Бижута, изработени на ръка във Велико Търново от 1991 година.',
  html: shell('Бижута, изработени на ръка във Велико Търново от 1991 година.',
    heroImage(scene(SC.pendants, 1200, 760), 'Висулки от злато', collection('висулки'))
    + headline({ label: 'Добре дошли', title: hi, intro: 'Благодарим ви, че се абонирахте. От 1991 година създаваме бижута в нашето ателие във Велико Търново: всяко започва като наш собствен 3D модел и се довършва на ръка.', cta: ['{{ shop.url }}', 'Разгледайте бижутата'] })
    + sectionTitle('Изберете своето')
    + categories([
      { t: 'Пръстени', file: SC.rings, url: collection('пръстени') },
      { t: 'Обеци', file: SC.earrings, url: collection('обеци') },
      { t: 'Висулки', file: SC.pendants, url: collection('висулки') },
      { t: 'Гривни', file: SC.bracelets, url: collection('гривни') },
    ])
    + story({ file: SC.atelier, alt: 'Ръцете на бижутер в ателието', label: 'Ателието', title: 'Направено за вас', textHtml: 'По желание гравираме име, дата или послание. Избран модел може да бъде изработен с друг камък, метал или размер.', cta: ['{{ shop.url }}/pages/contact', 'Пишете ни'] })),
};

E.new_jewellery = {
  subject: 'Ново от ателието: Луна',
  preview: 'Висулка, обеци и пръстен с перла, които се носят заедно или поотделно.',
  html: shell('Висулка, обеци и пръстен с перла, които се носят заедно или поотделно.',
    heroImage(sized(lunaV.img, 1200), 'Висулка Луна', lunaV.url)
    + headline({ label: 'Ново от ателието', title: 'Луна', intro: 'Висулка, обеци и пръстен с перла, които се носят заедно или поотделно. Злато 14 карата, в жълто, бяло или розово.', cta: [collection('комплект-луна'), 'Вижте комплекта'] })
    + sectionTitle('От същия комплект')
    + grid([lunaO, lunaP])
    + story({ file: SC.atelier, alt: 'Ръцете на бижутер в ателието', label: 'Ръчна изработка', title: 'От нашето ателие', textHtml: 'Всяко бижу се изработва на ръка във Велико Търново и пристига в кутия, с индивидуален сертификат.' })),
};

E.gifts_christmas = {
  subject: 'Идеи за коледен подарък',
  preview: 'Бижута, изработени на ръка, в кутия и със сертификат.',
  html: shell('Бижута, изработени на ръка, в кутия и със сертификат.',
    heroImage(scene(SC.christmas, 1200), 'Коледа в Cullinan', '{{ shop.url }}')
    + headline({ label: 'Коледа', title: 'Подарък, който остава', intro: 'Избрахме няколко бижута от нашето ателие за хората, които обичате. Всяко пристига в кутия, с индивидуален сертификат.', cta: [collection('подаръци-за-нея'), 'Подаръци за нея'] })
    + sectionTitle('Нашият избор')
    + grid([zvezdaV, zvezdaO, sofia, dantela, orbita, bliznatsi])
    + `
<tr><td align="center" class="cj-pad" style="padding:4px 40px 0;">${button(collection('подаръци-за-него'), 'Подаръци за него', 6)}</td></tr>`
    + story({ file: SC.sets, alt: 'Бижута от злато с перли и камъни', label: 'С лично послание', title: 'Подарък само за нея', textHtml: 'По желание гравираме име, дата или послание. Избран модел може да бъде изработен с друг камък, метал или размер.', cta: ['{{ shop.url }}/pages/contact', 'Пишете ни'] })),
};

E.thank_you = {
  subject: 'Благодарим ви, че избрахте {{ shop.name }}',
  preview: 'Радваме се, че избрахте бижу от нашето ателие.',
  html: shell('Радваме се, че избрахте бижу от нашето ателие.',
    heroImage(scene(SC.atelier, 1200, 700), 'Ръцете на бижутер в ателието', '{{ shop.url }}')
    + headline({ label: 'Благодарим ви', title: hi, intro: 'Радваме се, че избрахте бижу от нашето ателие. Надяваме се да ви носи радост дълги години.' })
    + story({ file: SC.bracelets, alt: 'Гривни от злато на ръка', label: 'След покупката', title: 'Почистване и ремонт', textHtml: 'Ателието почиства и ремонтира бижутата, които сте купили от нас. Пишете ни, когато имате нужда. Просто отговорете на този имейл.' })
    + sectionTitle('Може да ви хареса')
    + grid([sofia, dantela])),
};

mkdirSync('docs/email/newsletter', { recursive: true });
const out = {};
for (const [k, e] of Object.entries(E)) {
  writeFileSync(`docs/email/newsletter/${k.replace(/_/g, '-')}.html`, e.html);
  out[k] = { ...e, html: e.html.replace(/\n\s*/g, '') };
  console.log(k, out[k].html.length);
}
writeFileSync('tools/out/newsletter.json', JSON.stringify(out));

// Automations (two abandoned-checkout reminders) use Messaging's section editor, which has no code view.
// Their Custom Liquid sections get these pieces: a header in the campaigns' look (it replaces the
// stock logo and bold heading) and the trust band above Shopify's own footer. Shopify's dynamic
// block (the customer's pieces and the link back) stays between them.
const autoHeader = ({ label, title, intro }) => `<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="border-collapse:collapse;background:#FFFFFF;">
<tr><td align="center" bgcolor="#000000" style="text-align:center;background:#000000;padding:10px 16px;${F}font-size:11px;letter-spacing:0.16em;text-transform:uppercase;color:#FFFFFF;">Безплатна доставка при поръчка над €500</td></tr>
<tr><td align="center" style="text-align:center;padding:30px 24px 0;"><a href="{{ shop.url }}"><img src="{{ shop.email_logo_url }}" alt="{{ shop.name }}" width="150" style="display:block;margin:0 auto;width:150px;max-width:100%;height:auto;"></a></td></tr>
<tr><td align="center" style="text-align:center;padding:20px 12px 8px;${F}font-size:11px;letter-spacing:0.18em;text-transform:uppercase;">
<a href="${collection('пръстени')}" style="margin:0 8px;color:${INK};text-decoration:none;">Пръстени</a>
<a href="${collection('обеци')}" style="margin:0 8px;color:${INK};text-decoration:none;">Обеци</a>
<a href="${collection('висулки')}" style="margin:0 8px;color:${INK};text-decoration:none;">Висулки</a>
<a href="${collection('подаръци-за-нея')}" style="margin:0 8px;color:${INK};text-decoration:none;">Подаръци</a>
</td></tr>
<tr><td align="center" style="text-align:center;padding:34px 28px 8px;${F}">
<p style="margin:0;font-size:11px;letter-spacing:0.24em;text-transform:uppercase;color:${ROSE};">${label}</p>
<h1 style="margin:14px 0 0;font-size:28px;line-height:1.25;font-weight:500;color:${INK};${F}">${title}</h1>
<p style="margin:16px auto 0;max-width:440px;font-size:15px;line-height:1.7;color:${BODY};">${intro}</p>
</td></tr>
</table>`;
const autoPromises = `<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="border-collapse:collapse;background:${SAND};">
${[['Безплатна доставка', 'при поръчка над €500'], ['Ръчна изработка', 'в нашето ателие от 1991'], ['Сертификат', 'за всяко бижу']].map(([a, b], i) => `<tr><td align="center" style="text-align:center;padding:16px 12px;${i ? 'border-top:1px solid #FFFFFF;' : ''}${F}font-size:11px;line-height:1.5;letter-spacing:0.1em;text-transform:uppercase;color:${INK};"><strong style="font-weight:600;">${a}</strong><br>${b}</td></tr>`).join('')}
</table>`;
const auto = {
  checkout_header: autoHeader({ label: 'Вашата поръчка', title: 'Избраните бижута ви очакват', intro: 'Запазихме поръчката ви. Можете да я завършите, когато пожелаете.' }),
  reminder_header: autoHeader({ label: 'Вашият избор', title: 'Бижутата ви още ви чакат', intro: 'Запазихме избраното от вас. Всяко бижу се изработва на ръка в нашето ателие и пристига в кутия, с индивидуален сертификат.' }),
  promises: autoPromises,
};
for (const [k, v] of Object.entries(auto)) writeFileSync(`docs/email/newsletter/automation-${k.replace(/_/g, '-')}.html`, v);
writeFileSync('tools/out/automations.json', JSON.stringify(Object.fromEntries(Object.entries(auto).map(([k, v]) => [k, v.replace(/\n\s*/g, '')]))));
