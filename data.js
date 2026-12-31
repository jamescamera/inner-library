const guides = {};
function makeGuide(rows,paths,sources){
 const entries=rows.map(([title,sub,idea,example,closing,prompt,refs,a,b],i)=>({
  id:i+1,title,sub,idea,example,closing,prompt,refs:refs.split(' '),related:[a,b],
  theme:paths.find(p=>p[2].includes(i+1))[0],
  slug:title.toLowerCase().replace(/’/g,'').replace(/[^a-z0-9]+/g,'-')
 }));
 return {entries,paths,sources}
}
