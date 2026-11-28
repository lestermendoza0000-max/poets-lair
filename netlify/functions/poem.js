const SUPABASE_URL = 'https://rcmqgqmhwwlrcoidaezu.supabase.co';
const SUPABASE_KEY = 'sb_publishable_p3c_GzPu3Yuyq5hqomN6mQ_8R-GPTEO';
const SITE = 'https://poetslair.netlify.app';
const esc = (s='') => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
exports.handler = async (event) => {
  const id = (event.path || '').split('/').filter(Boolean).pop();
  if (!id || !/^[0-9a-f-]{20,}$/i.test(id)) return {statusCode:404,headers:{'Content-Type':'text/html; charset=utf-8'},body:'<h1>Poem not found</h1>'};
  try {
    const url = `${SUPABASE_URL}/rest/v1/poems?select=id,title,author_name,language,classification,body,tags,created_at& id=eq.${encodeURIComponent(id)}&is_deleted=eq.false`.replace('& id=','&id=');
    const response = await fetch(url,{headers:{apikey:SUPABASE_KEY,Authorization:`Bearer ${SUPABASE_KEY}`}});
    if(!response.ok) throw new Error(`Database response ${response.status}`);
    const rows=await response.json(); const p=rows?.[0];
    if(!p) return {statusCode:404,headers:{'Content-Type':'text/html; charset=utf-8'},body:'<!doctype html><title>Poem not found | Poet\'s Lair</title><h1>Poem not found</h1><p>This poem may have been removed or is unavailable.</p><a href="/">Return to Poet\'s Lair</a>'};
    const title=p.title||'Untitled poem', author=p.author_name||'Anonymous poet', canonical=`${SITE}/poem/${p.id}`, desc=(p.body||'').replace(/\s+/g,' ').slice(0,240);
    const poemBody=esc(p.body||'').replace(/\r?\n/g,'<br>');
    const html=`<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${esc(title)} — ${esc(author)} | Poet's Lair</title><meta name="description" content="${esc(desc)}"><link rel="canonical" href="${canonical}"><meta property="og:type" content="article"><meta property="og:title" content="${esc(title)} — ${esc(author)}"><meta property="og:description" content="${esc(desc)}"><meta property="og:url" content="${canonical}"><meta name="twitter:card" content="summary"><script type="application/ld+json">${JSON.stringify({"@context":"https://schema.org","@type":"CreativeWork","name":title,"text":p.body||'',"inLanguage":p.language||undefined,"author":{"@type":"Person","name":author},"datePublished":p.created_at,"url":canonical}).replace(/</g,'\\u003c')}</script><style>body{margin:0;background:#101010;color:#e9e5dc;font:17px/1.9 Georgia,serif}.wrap{max-width:760px;margin:auto;padding:28px 20px 60px}.brand{font:600 14px/1.4 system-ui;letter-spacing:.14em;text-transform:uppercase;color:#bca782}.title{font-size:clamp(28px,5vw,44px);line-height:1.2;margin:34px 0 12px}.meta{font:14px/1.6 system-ui;color:#aaa;margin-bottom:28px}.poem{white-space:normal;line-height:1.95;font-size:20px}.tags{font:13px system-ui;color:#bca782;margin-top:28px}.back{display:inline-block;margin-top:36px;padding:10px 15px;border:1px solid #4a4339;border-radius:8px;color:#dfc89c;text-decoration:none;font:14px system-ui}a{color:inherit}</style></head><body><main class="wrap"><div class="brand">Poet's Lair</div><h1 class="title">${esc(title)}</h1><div class="meta">By ${esc(author)} · ${esc(p.language||'Language not specified')} · ${esc(p.classification||'Poem')}</div><article class="poem">${poemBody}</article>${(p.tags||[]).length?`<div class="tags">${p.tags.map(t=>'#'+esc(t)).join(' · ')}</div>`:''}<a class="back" href="/">← Return to Poet's Lair</a></main></body></html>`;
    return {statusCode:200,headers:{'Content-Type':'text/html; charset=utf-8','Cache-Control':'public, max-age=300'},body:html};
  } catch(err){ return {statusCode:500,headers:{'Content-Type':'text/html; charset=utf-8'},body:`<!doctype html><title>Poet's Lair</title><h1>Could not load poem</h1><p>Please try again later.</p>`}; }
};
  
