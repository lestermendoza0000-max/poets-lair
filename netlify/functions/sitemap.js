const SUPABASE_URL = 'https://rcmqgqmhwwlrcoidaezu.supabase.co';
const SUPABASE_KEY = 'sb_publishable_p3c_GzPu3Yuyq5hqomN6mQ_8R-GPTEO';
const SITE = 'https://poetslair.netlify.app';
exports.handler = async () => {
 try {
  const url=`${SUPABASE_URL}/rest/v1/poems?select=id,slug,updated_at,created_at&is_deleted=eq.false&order=created_at.desc&limit=1000`;
  const res=await fetch(url,{headers:{apikey:SUPABASE_KEY,Authorization:`Bearer ${SUPABASE_KEY}`}});
  if(!res.ok) throw new Error('Sitemap query failed');
  const poems=await res.json();
  const profileRes=await fetch(`${SUPABASE_URL}/rest/v1/profiles?select=username,updated_at&order=username.asc&limit=1000`,{headers:{apikey:SUPABASE_KEY,Authorization:`Bearer ${SUPABASE_KEY}`}});if(!profileRes.ok)throw new Error('Profile sitemap query failed');const profiles=await profileRes.json();const urls=[{loc:SITE+'/',lastmod:new Date().toISOString().slice(0,10)},...profiles.filter(p=>p.username).map(p=>({loc:`${SITE}/u/${encodeURIComponent(p.username)}`,lastmod:(p.updated_at||'').slice(0,10)})),...poems.map(p=>({loc:`${SITE}/poem/${encodeURIComponent(p.slug||p.id)}`,lastmod:(p.updated_at||p.created_at||'').slice(0,10)}))];
  const xml='<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'+urls.map(u=>`  <url><loc>${u.loc}</loc>${u.lastmod?`<lastmod>${u.lastmod}</lastmod>`:''}</url>`).join('\n')+'\n</urlset>';
  return {statusCode:200,headers:{'Content-Type':'application/xml; charset=utf-8','Cache-Control':'public, max-age=300'},body:xml};
 }catch(e){return {statusCode:500,headers:{'Content-Type':'text/plain; charset=utf-8'},body:'Sitemap generation failed'}}
};
  
