src=open('/home/user/mapbuild/index.html').read().split('\n')
L=lambda a,b:'\n'.join(src[a-1:b])
P='/home/user/real/parts/'
r=lambda f:open(P+f).read()
head=L(1,7).replace('Proposta de viagem: mapa animado','Proposta: Califórnia, Las Vegas e Texas').replace('Protótipo de proposta de viagem com mapa animado: avião voando de Curitiba a Nova York, carro do JFK ao hotel com relógio acelerado, passeio a pé e resumo de preços de exemplo.','Proposta de viagem animada: voo direto São Paulo → Los Angeles, Santa Monica, Beverly Hills, estrada até Las Vegas, Grand Canyon de helicóptero, voo para Dallas e Fort Worth.')
style='<link rel="stylesheet" href="vendor/maplibre-gl.css">\n<script src="vendor/maplibre-gl.js"></script>\n'+L(8,114)+'\n'+r('css_extra.css')+'</style>'
js=[L(155,186),  # helpers, canvas
 "let D=null,G={};\nconst P={GRU:W2(-46.4731,-23.4356),LAX:W2(-118.4085,33.9416),LAS:W2(-115.1537,36.0840),DFW:W2(-97.0403,32.8998)};",
 L(191,224), r('geo.js'), r('build.js'),
 "// ---------- camera ----------", L(257,277), r('scenes.js'),
 "// ---------- drawing ----------", L(398,428), L(470,470), r('draw.js'), r('labels.js'),
 L(489,519), L(520,606), r('cards.js'), r('ui.js'), r('base.js'), r('loop.js')]
js='\n'.join(js)
js=js.replace("c.strokeStyle=style==='car'?'#1F4A73':'#E8743B';c.lineWidth=4;strokePts(c,s);","c.strokeStyle=style==='car'?'#1F4A73':'#E8743B';c.lineWidth=4;if(style==='heli')c.setLineDash([9,7]);strokePts(c,s);c.setLineDash([]);")
js=js.replace("function pinAirport(code,pt,a=1){","function pinAirport(code,pt,a=1,lb=1){")
js=js.replace("c.beginPath();c.arc(p.x,p.y,4,0,7);c.fillStyle='#16324F';c.fill();\n  c.font","c.beginPath();c.arc(p.x,p.y,4,0,7);c.fillStyle='#16324F';c.fill();\n  if(lb<=0){c.globalAlpha=1;return}c.globalAlpha=a*lb;\n  c.font")
assert "lb<=0" in js and "setLineDash([9,7])" in js
# drop NYC-specific
assert 'scenes' and 'walkF' not in js
out=head.replace('<head>','<head>\n<meta name="robots" content="noindex">',1)+'\n'+style+'\n'+r('body.html')+js+'\n</script>\n</body>\n</html>\n'
open('/home/user/real/site/index.html','w').write(out)
print(len(out))
