const catalog=[
  {id:'competitor-comparison',title:'Competitor Comparison',path:'skills/competitor-comparison/',zip:'downloads/competitor-comparison.zip',tag:'AMAZON RESEARCH',summary:'Compare your product rankings and market position with competitors using your Helium 10 and Keepa exports.'},
  {id:'full-ppc-audit',title:'Full PPC Audit',path:'skills/full-ppc-audit/',zip:'downloads/full-ppc-audit.zip',tag:'AMAZON PPC',summary:'Find wasted ad spend, duplicate keyword bids, and campaigns with room to scale.'},
  {id:'listing-optimization',title:'Listing Optimization',path:'skills/listing-optimization/',zip:'downloads/listing-optimization.zip',tag:'AMAZON LISTING',summary:'Analyze listing research and product context to plan improvements for images, A+ Content, or video.'}
];
function fixEncoding(s){
  const replacements=[
    [String.fromCharCode(0x00e2,0x20ac,0x201d),String.fromCharCode(0x2014)],
    [String.fromCharCode(0x00e2,0x20ac,0x201c),String.fromCharCode(0x2013)],
    [String.fromCharCode(0x00e2,0x20ac,0x0093),String.fromCharCode(0x201c)],
    [String.fromCharCode(0x00e2,0x20ac,0x0094),String.fromCharCode(0x201d)],
    [String.fromCharCode(0x00e2,0x20ac,0x009d),String.fromCharCode(0x201d)],
    [String.fromCharCode(0x00e2,0x20ac,0x0091),String.fromCharCode(0x2018)],
    [String.fromCharCode(0x00e2,0x20ac,0x02dc),String.fromCharCode(0x2018)],
    [String.fromCharCode(0x00e2,0x20ac,0x0153),String.fromCharCode(0x201c)],
    [String.fromCharCode(0x00e2,0x20ac,0x2019),String.fromCharCode(0x2019)],
    [String.fromCharCode(0x00e2,0x20ac,0x2122),String.fromCharCode(0x2019)],
    [String.fromCharCode(0x00e2,0x20ac,0x00a6),String.fromCharCode(0x2026)],
    [String.fromCharCode(0x00c2,0x00b7),String.fromCharCode(0x00b7)],
    [String.fromCharCode(0x00c2,0x00a9),String.fromCharCode(0x00a9)]
  ];
  for(const pair of replacements)s=s.split(pair[0]).join(pair[1]);
  return s;
}
async function read(path){
  const r=await fetch(path);
  if(!r.ok)throw Error('Could not load '+path);
  return fixEncoding(new TextDecoder('utf-8').decode(await r.arrayBuffer()));
}
function esc(s){return s.replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))}
function inline(s){
  return esc(s).replace(/\*\*(.+?)\*\*/g,'<strong>$1</strong>')
    .replace(/\*(.+?)\*/g,'<em>$1</em>')
    .replace(/\x60(.+?)\x60/g,'<code>$1</code>')
    .replace(/\[([^\]]+)\]\(([^)]+)\)/g,'<a href="$2">$1</a>');
}
function md(source){
  const lines=fixEncoding(source).split(/\r?\n/),fence=String.fromCharCode(96).repeat(3);
  let out='',list='',table=false,quote=false,para=[],code=null;
  const flushPara=()=>{if(para.length){out+='<p>'+inline(para.join(' '))+'</p>';para=[]}};
  const closeList=()=>{if(list){out+='</'+list+'>';list=''}};
  const closeTable=()=>{if(table){out+='</tbody></table>';table=false}};
  const closeQuote=()=>{if(quote){out+='</blockquote>';quote=false}};
  const closeBlocks=()=>{flushPara();closeList();closeTable();closeQuote()};
  const nextListType=line=>/^\s*\d+\.\s+/.test(line)?'ol':/^\s*[-*]\s+/.test(line)?'ul':'';
  for(let i=0;i<lines.length;i++){
    const raw=lines[i],line=raw.trim();
    if(code!==null){if(line.startsWith(fence)){out+='<pre><code>'+esc(code.join('\n'))+'</code></pre>';code=null}else code.push(raw);continue}
    if(line.startsWith(fence)){closeBlocks();code=[];continue}
    if(!line){
      flushPara();closeTable();closeQuote();
      if(list){let j=i+1;while(j<lines.length&&!lines[j].trim())j++;if(nextListType(lines[j]||'')===list)continue;closeList()}
      continue;
    }
    if(/^(?:-{3,}|_{3,}|\*{3,})$/.test(line)){closeBlocks();out+='<hr>';continue}
    let m=line.match(/^(#{1,4})\s+(.+)$/);
    if(m){closeBlocks();const n=m[1].length;out+='<h'+n+'>'+inline(m[2])+'</h'+n+'>';continue}
    if(line.startsWith('|')){
      flushPara();closeList();closeQuote();
      const cells=line.split('|').slice(1,-1).map(x=>x.trim());
      if(cells.every(x=>/^:?-{3,}:?$/.test(x)))continue;
      if(!table){out+='<table><tbody>';table=true}
      out+='<tr>'+cells.map(x=>'<td>'+inline(x)+'</td>').join('')+'</tr>';continue;
    }
    m=line.match(/^\s*\d+\.\s+(.+)$/);
    let type=m?'ol':'',value=m?m[1]:'';
    if(!m){m=line.match(/^\s*[-*]\s+(.+)$/);if(m){type='ul';value=m[1]}}
    if(type){flushPara();closeTable();closeQuote();if(list!==type){closeList();out+='<'+type+'>';list=type}out+='<li>'+inline(value)+'</li>';continue}
    if(line.startsWith('>')){flushPara();closeList();closeTable();if(!quote){out+='<blockquote>';quote=true}out+='<p>'+inline(line.replace(/^>\s?/,''))+'</p>';continue}
    closeList();closeTable();closeQuote();para.push(line);
  }
  closeBlocks();
  if(code!==null)out+='<pre><code>'+esc(code.join('\n'))+'</code></pre>';
  return out;
}
function skillMarkdown(src,s){
  return md(src.replace(/\]\(\.\.\/INSTALL\.md\)/gi,'](install.html)')
    .replace(/\]\(SKILL\.md\)/gi,'](skills/'+s.id+'/SKILL.md)')
    .replace(/\]\(sample-market-analysis\.html\)/gi,'](skills/'+s.id+'/sample-market-analysis.html)'));
}
async function renderHome(){
  try{
    const raw=await read('README.md'),intro=raw.split('## Skills')[0].replace(/^#.*\n/,'').trim();
    const items=raw.split('## Skills')[1]?.split('## Pages')[0]||'';
    for(const s of catalog){const row=items.split(/\r?\n/).find(x=>x.includes('skill.html?id='+s.id));if(row){const cells=row.split('|').map(x=>x.trim());if(cells[3])s.summary=cells[3]}}
    document.querySelector('#intro').innerHTML=md(intro);
    document.querySelector('#count').textContent=catalog.length+' SKILLS';
    document.querySelector('#skills').innerHTML=catalog.map(s=>'<a class="card" href="skill.html?id='+s.id+'"><span class="tag">'+esc(s.tag)+'</span><h3>'+esc(s.title)+'</h3><p>'+esc(s.summary)+'</p><span class="card-link">View skill <b>-&gt;</b></span></a>').join('');
  }catch(e){document.querySelector('#intro').textContent='Could not load README.md. Serve this folder through a static web server.'}
}
async function renderInstall(){
  try{document.querySelector('#instructions').innerHTML=md(await read('INSTALL.md'))}
  catch(e){document.querySelector('#instructions').textContent='Could not load INSTALL.md.'}
}
async function renderSkillPage(){
  const s=catalog.find(x=>x.id===new URLSearchParams(location.search).get('id'));
  if(!s){document.querySelector('#detail').innerHTML='<h1>Skill not found</h1><p><a href="index.html">Return to the collection</a></p>';return}
  try{
    const raw=await read(s.path+'README.md');
    document.title=s.title+' - Claude Skills Library';
    document.querySelector('#detail').innerHTML='<p class="eyebrow">'+esc(s.tag)+'</p>'+skillMarkdown(raw,s)+'<div class="download-panel"><div><strong>Ready to use?</strong><p>Download the skill package and add it to Claude.</p></div><a class="button" href="'+s.zip+'" download>Download skill ZIP -&gt;</a></div>';
  }catch(e){document.querySelector('#detail').textContent='Could not load this skill guide.'}
}
if(document.querySelector('#skills'))renderHome();
