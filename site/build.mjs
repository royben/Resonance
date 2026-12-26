import { readFileSync as read, writeFileSync as write, mkdirSync, copyFileSync } from 'node:fs';
import hljs from 'highlight.js/lib/core';
import csharp from 'highlight.js/lib/languages/csharp';
import { guides, packages } from './content.mjs';
hljs.registerLanguage('csharp', csharp);
const out = '../docs/', root = '/Resonance/', base = 'https://royben.github.io' + root;
const repo = 'https://github.com/royben/Resonance';
const esc = x => x.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
const url = slug => root + (slug ? slug + '/' : '');
const search = [];
const pageList = [['','Overview'], ...guides, ['packages','NuGet packages']];
const icon = '<svg viewBox="0 0 40 40" width="34" height="34" aria-hidden="true"><path d="M20 1 39 20 20 39 1 20Z" fill="none" stroke="currentColor" stroke-width="2"/><path d="M15 29V12H21a5 5 0 0 1 0 10H15m6 0 5 7" fill="none" stroke="var(--red)" stroke-width="3.5"/></svg>';
function code(text, label='Program.cs', sharp=true) {
  return `<div class="code"><div><span>${label}</span><button class="copy" type="button" aria-label="Copy ${label}">Copy</button></div><pre><code>${sharp ? hljs.highlight(text,{language:'csharp'}).value : esc(text)}</code></pre></div>`;
}
function nav(current) {
  return pageList.map(([slug,label],i) =>
    ({0:'<h2>Start here</h2>',2:'<h2>Network &amp; IPC</h2>',6:'<h2>Services &amp; devices</h2>',11:'<h2>Reference</h2>'}[i]||'')+
    `<a ${slug===current?'aria-current="page"':''} href="${url(slug)}">${label}</a>`).join('');
}
function page(slug,title,heading,description,body,outline,keywords='') {
 const folder=out+(slug?slug+'/':'');
 mkdirSync(folder,{recursive:true});
 const canonical=base+(slug?slug+'/':'');
 search.push({title:heading,description,href:url(slug),keywords});
 const json = {'@context':'https://schema.org','@type':slug?'TechArticle':'SoftwareSourceCode',name:heading,description,url:canonical,
   ...(slug?{isPartOf:{'@type':'WebSite',name:'Resonance',url:base}}:{codeRepository:repo,programmingLanguage:'C#',license:repo+'/blob/main/LICENSE'})};
 write(folder+'index.html',`<!doctype html>
<html lang="en"><head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
${slug?'':'<meta name="google-site-verification" content="uCul_AuvasI3BcRh6xTl-nHSfQP1DBDOsoHGM6-dWfI">'}
<title>${esc(title)}</title><meta name="description" content="${esc(description)}">
<link rel="canonical" href="${canonical}"><link rel="icon" href="${root}icon.png">
<meta property="og:title" content="${esc(title)}"><meta property="og:type" content="${slug?'article':'website'}">
<meta property="og:description" content="${esc(description)}"><meta property="og:url" content="${canonical}">
<meta property="og:image" content="${base}social.png"><meta name="twitter:card" content="summary_large_image">
<script type="application/ld+json">${JSON.stringify(json)}</script>
<link rel="stylesheet" href="${root}style.css"><script defer src="${root}app.js"></script>
</head><body>
<a class="skip" href="#content">Skip to content</a>
<header><div class="top"><a class="brand" href="${root}">${icon}Resonance</a>
<span class="version">v2.0.1</span>
<button id="find" aria-label="Search documentation"><svg width="17" height="17" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="8" cy="8" r="5.6"/><path d="m12 12 5 5"/></svg><span>Search docs</span><kbd>Ctrl K</kbd></button>
<a class="git" href="${repo}">GitHub ↗</a><button id="menu" aria-expanded="false" aria-controls="nav">Menu</button></div></header>
<div class="layout"><nav id="nav" aria-label="Documentation">${nav(slug)}</nav>
<main id="content"><div class="eyebrow">${slug?'Documentation &nbsp; / &nbsp; '+pageList.find(a=>a[0]===slug)[1]:'C# &nbsp; / &nbsp; .NET 9 &nbsp; / &nbsp; MIT'}</div>
<h1>${heading}</h1><p class="lead">${esc(description)}</p>${body}
<footer><a href="${repo}/issues">Report an issue ↗</a><a href="${repo}/blob/main/LICENSE">MIT license</a></footer></main>
<aside><h2>On this page</h2>${outline.map(([id,text])=>`<a href="#${id}">${text}</a>`).join('')}</aside></div>
<dialog aria-label="Search documentation"><div class="searchbox"><input aria-label="Search" placeholder="Search guides, APIs and packages…" type="search"><button id="close">Esc</button></div><div id="results" aria-live="polite"></div></dialog>
</body></html>\n`);
}
const cards=guides.slice(1,10).map(([slug,label,,,id],i)=>`<a class="card" href="${url(slug)}"><b>${label} ↗</b><span>${['Connect a client to a local listener.','Send a one-way sensor reading.','Talk to a Windows worker process.','Share a named local channel.','Call a typed service through a proxy.','Route requests through a hub.','Negotiate a peer connection.','Connect a tablet to a desktop.','Set a serial port and baud rate.'][i]}</span></a>`).join('');
const home='Resonance is an open-source C# communication library for .NET 9. Send typed messages, match requests with replies and call remote services over TCP, UDP, named pipes, SignalR and WebRTC.';
page('','Resonance | C# Communication Library for .NET and RPC','Real-time communication for .NET',home,`
<div class="actions"><a class="primary" href="${url('getting-started')}">Run the quickstart →</a><a href="${url('packages')}">Browse packages</a></div>
<h2 id="install">Install Resonance</h2>
${code('dotnet add package Resonance --version 2.0.1','Terminal',false)}
<h2 id="model">How a request travels</h2>
<p>A transporter connects your C# code to an adapter. The encoder turns your request into bytes. The adapter carries the bytes to a peer, where the decoder restores the message for a handler.</p>
<div class="flow" aria-label="A client sends Add(19, 23) and the server returns Sum(42)">
<div><b>Client</b><small>SendRequestAsync</small></div><div class="wire"><span>Add(19, 23) →</span><span>← Sum(42)</span></div><div><b>Server</b><small>Request handler</small></div></div>
${code('server.RegisterRequestHandler<Add, Sum>(q => new Sum(q.A + q.B));\n\nvar reply = await client.SendRequestAsync<Add, Sum>(new Add(19, 23));\nConsole.WriteLine(reply.Value); // 42','C# · connected endpoints')}
<p>Start with the <a href="${url('getting-started')}">complete in-memory example</a>. Once the handler works, replace the adapter to change how the two peers connect.</p>
<h2 id="guides">Choose a connection</h2><div class="cards">${cards}</div>
<h2 id="formats">Choose a message format</h2><p>JSON is built in. Compare <a href="${url('serialization')}">MessagePack, Protocol Buffers and LZ4 compression</a> for your application.</p>
<h2 id="trust">Before connecting real devices</h2><p>Use these examples only between trusted peers. The default JSON decoder uses type metadata from the incoming message. Keep endpoints private, authenticate peers and validate the types your application accepts before handling external traffic.</p>
`,[['install','Install'],['model','Request flow'],['guides','Connections'],['formats','Message formats'],['trust','Trusted peers']],'networking adapters architecture');
for (const [slug,label,heading,description,id,output,demo,setup,how,debug] of guides) {
 const source=read('examples/'+id+'.cs','utf8').trim().replaceAll('\r','');
 const deps=packages.filter(p=>p[3]===slug).map(p=>p[0]);
 if(!deps.length)deps.push('Resonance');
 const commands=['dotnet new '+(output?'console':'classlib')+' -n ResonanceDemo -f net9.0','cd ResonanceDemo',...deps.map(p=>'dotnet add package '+p+' --version 2.0.1')].join('\n');
 const next=pageList[pageList.findIndex(p=>p[0]===slug)+1];
 page(slug,heading+' | Resonance',heading,description,`
<h2 id="setup">Set up the project</h2><p>${esc(setup)}</p>${code(commands,'Terminal',false)}
<h2 id="example">${output?'Run the example':'Configure the transporter'}</h2>
<p>${output?'Replace Program.cs with this complete example.':'Replace Class1.cs with this factory and run <code>dotnet build</code>. The factory configures a transporter. Your application supplies the connection details and starts it.'}</p>
${code(source,output?'Program.cs':'Class1.cs')}
${output?code('dotnet run','Terminal',false)+'<p>Expected output: <code>'+esc(output)+'</code></p>':''}
<h2 id="how">How it works</h2><p>${esc(how)}</p>
<h2 id="check">Troubleshooting</h2><p>${esc(debug)}</p>
<p class="note">Use trusted peers only. Read the <a href="${root}#trust">connection safety notes</a> before moving beyond a local test.</p>
<div class="more"><a href="${repo}/blob/main/site/examples/${id}.cs">View source ↗</a>${demo?`<a href="${repo}/tree/main/source/Examples/${demo}">Full ${label} project ↗</a>`:''}</div>
<a class="next" href="${url(next[0])}">Next &nbsp; · &nbsp; ${next[1]} →</a>`,[['setup','Setup'],['example','C# example'],['how','How it works'],['check','Troubleshooting']],label+' '+deps.join(' ')+' '+source.match(/[A-Za-z]{4,}/g).join(' '));
}
page('packages','Resonance NuGet Packages for .NET 9','NuGet packages','Install the core library or add a transport, serializer or compressor. All eight packages below target .NET 9 and are available from NuGet.',packages.map(([id,desc,,slug])=>`
<section><h2 id="${id.toLowerCase()}">${id}</h2><p>${esc(desc)}</p>${code('dotnet add package '+id+' --version 2.0.1','Terminal',false)}
<div class="more"><a href="${url(slug)}">Read the guide →</a><a href="https://www.nuget.org/packages/${id}/">NuGet ↗</a></div></section>`).join(''),packages.map(([id])=>[id.toLowerCase(),id]),packages.map(p=>p[0]).join(' '));
write(out+'search.json',JSON.stringify(search));
write(out+'sitemap.xml','<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'+search.map(p=>'  <url><loc>'+new URL(p.href,base).href+'</loc></url>').join('\n')+'\n</urlset>\n');
for(const file of ['style.css','app.js'])copyFileSync(file,out+file);
copyFileSync('../visuals/icon.png',out+'icon.png');
copyFileSync('../visuals/Logo_social.png',out+'social.png');
write(out+'.nojekyll','');
console.log('Built '+search.length+' documentation pages.');
write(out+'sitemap.txt',search.map(p=>new URL(p.href,base).href).join('\n')+'\n');
