const ICON={
  plane:'<svg viewBox="0 0 24 24" fill="#16324F"><path d="M21 15.5v-2l-8-5V3.5a1.5 1.5 0 0 0-3 0V8.5l-8 5v2l8-2.5V18l-2 1.5V21l3.5-1 3.5 1v-1.5L13 18v-5z"/></svg>',
  car:'<svg viewBox="0 0 24 24" fill="#16324F"><path d="M5 11l1.5-4.5A2 2 0 0 1 8.4 5h7.2a2 2 0 0 1 1.9 1.5L19 11a2 2 0 0 1 2 2v4h-2v1.5a1.5 1.5 0 0 1-3 0V17H8v1.5a1.5 1.5 0 0 1-3 0V17H3v-4a2 2 0 0 1 2-2zm2.1 0h9.8l-1.1-3.4a.9.9 0 0 0-.8-.6H9a.9.9 0 0 0-.8.6zM7 15a1.3 1.3 0 1 0 0-2.6A1.3 1.3 0 0 0 7 15zm10 0a1.3 1.3 0 1 0 0-2.6 1.3 1.3 0 0 0 0 2.6z"/></svg>',
  heli:'<svg viewBox="0 0 24 24" fill="#16324F"><path d="M3 4h16v1.6h-7.2V7c3.4.3 6.2 2.6 6.2 5.6 0 1.3-.9 2.4-2.2 2.4H9.6L8 12.2H3.6L2 9h6.3c.8-1 2-1.7 2-1.7V5.6H3zM12 9v3.6h4.6c-.4-1.9-2.2-3.4-4.6-3.6zM9 17h9.5v1.6H9z"/></svg>',
  clock:'<svg viewBox="0 0 24 24" fill="none" stroke="#16324F" stroke-width="2.2" stroke-linecap="round"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>'
};
// stylized photo placeholders
function palm(x,b,h,col,s=1){const t=b-h;let fr='';for(const [dx,dy,c] of [[-26,4,-14],[-20,-6,-18],[22,-6,-18],[27,5,-12],[-8,-10,-22],[10,-10,-22]])fr+=`<path d="M${x} ${t} q${dx*.5*s} ${c*s} ${dx*s} ${dy*s+10*s} q${-dx*.35*s} ${-c*.4*s} ${-dx*s} ${-dy*s-10*s}z"/>`;
  return `<g fill="${col}"><path d="M${x-2} ${b} Q${x+5} ${b-h*.55} ${x} ${t} l3 1 Q${x+9} ${b-h*.55} ${x+3} ${b}z"/>${fr}</g>`}
const ART={
 beach:`<svg viewBox="0 0 400 104" preserveAspectRatio="xMidYMid slice"><defs><linearGradient id="a1" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#F6C27A"/><stop offset=".6" stop-color="#F59E7E"/><stop offset="1" stop-color="#EE8466"/></linearGradient></defs><rect width="400" height="104" fill="url(#a1)"/><circle cx="270" cy="62" r="20" fill="#FFE6A8"/><rect y="64" width="400" height="22" fill="#4C79A8"/><rect y="64" width="400" height="2.5" fill="#FFD7A0" opacity=".7"/><rect x="250" y="68" width="40" height="2" fill="#FFE6A8" opacity=".6"/><rect x="258" y="73" width="24" height="2" fill="#FFE6A8" opacity=".45"/><path d="M0 92 Q200 80 400 92V104H0z" fill="#EDCB9A"/>${palm(70,100,78,'#3A2E3F')}${palm(112,100,58,'#3A2E3F',.8)}${palm(352,100,70,'#3A2E3F',.9)}</svg>`,
 bh:`<svg viewBox="0 0 400 104" preserveAspectRatio="xMidYMid slice"><defs><linearGradient id="a2" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#B9A7D8"/><stop offset=".7" stop-color="#F3B9A2"/><stop offset="1" stop-color="#F7CFA8"/></linearGradient></defs><rect width="400" height="104" fill="url(#a2)"/><path d="M0 70 Q60 40 120 58 T260 50 T400 60V104H0z" fill="#8E7FA8" opacity=".7"/><path d="M0 84 Q90 66 200 78 T400 74V104H0z" fill="#6D5F86"/>${[30,90,150,210,270,330,390].map((x,i)=>palm(x,104,70+(i%2)*14,'#2E2440',.75)).join('')}</svg>`,
 lv:`<svg viewBox="0 0 400 104" preserveAspectRatio="xMidYMid slice"><defs><linearGradient id="a3" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1E1745"/><stop offset="1" stop-color="#5A2463"/></linearGradient></defs><rect width="400" height="104" fill="url(#a3)"/><g fill="#14102E"><rect x="10" y="50" width="34" height="54"/><rect x="50" y="30" width="30" height="74"/><rect x="86" y="58" width="40" height="46"/><rect x="132" y="22" width="26" height="82"/><rect x="164" y="40" width="46" height="64"/><rect x="216" y="12" width="20" height="92"/><rect x="224" y="2" width="4" height="12"/><rect x="242" y="44" width="36" height="60"/><rect x="284" y="28" width="30" height="76"/><rect x="320" y="54" width="38" height="50"/><rect x="362" y="36" width="34" height="68"/></g><g opacity=".9">${Array.from({length:60},(_,i)=>{const xs=[16,24,34,56,64,72,138,148,170,182,196,220,230,248,262,290,300,326,340,368,380];const x=xs[i%xs.length],y=34+((i*29)%62);const col=['#FFD36B','#FF6FB5','#6BE3FF','#FFD36B'][i%4];return `<rect x="${x}" y="${y}" width="3" height="3" fill="${col}"/>`}).join('')}</g><rect x="0" y="100" width="400" height="4" fill="#FF6FB5" opacity=".5"/></svg>`,
 gc:`<svg viewBox="0 0 400 104" preserveAspectRatio="xMidYMid slice"><defs><linearGradient id="a4" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8CC4E8"/><stop offset="1" stop-color="#F6D3A2"/></linearGradient></defs><rect width="400" height="104" fill="url(#a4)"/><path d="M0 46 L60 44 L70 52 L140 50 L150 40 L230 38 L240 48 L320 46 L330 40 L400 42 V104 H0z" fill="#C9744A"/><path d="M0 62 L50 60 L64 70 L150 68 L160 58 L250 56 L262 66 L340 64 L352 56 L400 58 V104 H0z" fill="#A9532F"/><path d="M0 80 L80 78 L96 88 L190 86 L204 76 L300 74 L316 84 L400 82 V104 H0z" fill="#7E3A20"/><path d="M120 104 Q170 92 200 96 T290 104z" fill="#4E7C8C"/><g transform="translate(300 22) scale(.9)" fill="#16324F"><rect x="-26" y="-2" width="52" height="2"/><ellipse cx="0" cy="8" rx="11" ry="6"/><rect x="8" y="6" width="22" height="3"/><rect x="-8" y="15" width="18" height="2"/></g></svg>`,
 tx:`<svg viewBox="0 0 400 104" preserveAspectRatio="xMidYMid slice"><defs><linearGradient id="a5" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#F7B864"/><stop offset=".7" stop-color="#E4783F"/><stop offset="1" stop-color="#C55A2E"/></linearGradient></defs><rect width="400" height="104" fill="url(#a5)"/><circle cx="110" cy="66" r="24" fill="#FFD98C" opacity=".9"/><path d="M0 76 H400 V104 H0z" fill="#4A2E1C"/><g fill="#2D1B12"><path d="M240 76 V48 L268 30 L296 48 V76z"/><rect x="300" y="56" width="40" height="20"/><rect x="352" y="34" width="4" height="42"/><rect x="344" y="26" width="20" height="12" rx="3"/></g><g stroke="#2D1B12" stroke-width="2.4">${Array.from({length:9},(_,i)=>`<line x1="${10+i*24}" y1="70" x2="${10+i*24}" y2="86"/>`).join('')}<line x1="6" y1="74" x2="210" y2="74"/><line x1="6" y1="81" x2="210" y2="81"/></g></svg>`
};
const photo=(k,t)=>`<div class="photo">${ART[k]}<em>${t}</em></div>`;
const NEXT={intro:'Voo para Los Angeles',sm:'Beverly Hills',bh:'Las Vegas',lv:'Grand Canyon',gc:'Texas',fw:'Resumo da viagem'};
const foot=k=>NEXT[k]?`<div class="cfoot"><button class="btn p" onclick="cont()">Continuar: ${NEXT[k]}</button></div><div class="cspace"></div>`:'<div class="cspace"></div>';
function cardHTML(key){
  switch(key){
    case 'intro':return `<div class="eye">16 a 28 de setembro</div><div class="ttl">🌴 Califórnia • Las Vegas • Texas 🤠</div>
      <p class="tx">Preparei esse roteiro pensando exatamente no que vocês me pediram: não simplesmente conhecer destinos, mas viver uma experiência completa pelos Estados Unidos, combinando hotéis de altíssimo padrão, regiões completamente diferentes entre si e alguns momentos que realmente têm tudo para ficar na memória.</p>
      <p class="tx">A ideia foi criar uma viagem que começa com o lifestyle da Califórnia, passa pelo luxo de Beverly Hills, ganha toda a intensidade de Las Vegas e termina mergulhando na verdadeira atmosfera texana de Fort Worth. 🇺🇸✨</p>
      <div class="meta"><span class="tag">2 voos diretos</span><span class="tag">4 hotéis</span><span class="tag">Grand Canyon de helicóptero</span><span class="tag ok">Seguro viagem incluído</span></div>${foot('intro')}`;
    case 'f1':return `<div class="eye">✈️ 16/09</div><div class="ttl">São Paulo → Los Angeles</div>
      <p class="tx">Escolhi conforme solicitado um voo direto de São Paulo para Los Angeles, já com bagagem incluída.</p>
      <p class="tx">Nada de conexões desnecessárias: embarcam no Brasil e desembarcam direto na Califórnia para começar a experiência!</p>
      <div class="meta"><span class="tag">Voo direto</span><span class="tag ok">Bagagem incluída</span><span class="tag">${fmtInt(G.f1.km)} km</span><span class="tag ap">cerca de 12h de voo</span></div>${foot('f1')}`;
    case 'sm':return `${photo('beach','Foto do hotel')}<div class="eye">🌊 17 a 20/09 · Santa Monica</div><div class="ttl">🏨 Shutters on the Beach</div>
      <p class="tx">Aqui a viagem já começa em grande estilo.</p>
      <p class="tx">O Shutters on the Beach é simplesmente um dos hotéis mais icônicos de Santa Monica. Ele fica literalmente em frente ao Pacífico, com aquela atmosfera sofisticada de uma grande casa de praia californiana.</p>
      <p class="tx">É um hotel que combina perfeitamente com os primeiros dias: elegante, extremamente confortável e com uma localização que permite realmente viver Santa Monica, e não apenas passar por ela.</p>
      <p class="tx">São piscina de frente para o oceano, spa, bicicletas, restaurantes dentro do próprio hotel e toda aquela atmosfera relaxada da costa da Califórnia.</p>
      <p class="tx">E a localização é fantástica: Santa Monica Pier, praia, Third Street Promenade, Venice, Abbot Kinney e diversos restaurantes e lojas estão na região.</p>
      <p class="tx">Esses três primeiros dias podem ter um ritmo delicioso: caminhar pela praia pela manhã, conhecer Venice e Abbot Kinney, almoçar olhando o Pacífico, passear por Malibu e terminar o dia vendo o famoso pôr do sol californiano. 🌅</p>
      <div class="hd">🛍️ E para compras, também estamos muito bem posicionados!</div>
      <p class="tx">Vale separar um período para conhecer o Camarillo Premium Outlets, um excelente outlet da região, principalmente para quem procura marcas americanas com preços interessantes.</p>
      <p class="tx">Além disso, durante a viagem vocês encontrarão facilmente as famosas lojas de departamento americanas, como Ross, Burlington e Macy’s, ótimas para garimpar roupas, acessórios, malas, cosméticos e produtos para casa.</p>${foot('sm')}`;
    case 'bh':return `${photo('bh','Foto do hotel')}<div class="eye">✨ 20 a 22/09 · Beverly Hills</div><div class="ttl">🏨 The Maybourne Beverly Hills</div>
      <p class="tx">E aqui acontece uma mudança proposital no estilo da viagem.</p>
      <p class="tx">Pode parecer que Santa Monica e Beverly Hills estão relativamente próximas e que poderíamos simplesmente ficar em um único hotel. Mas eu faria exatamente dessa maneira.</p>
      <p class="tx">No Shutters vocês vivem a Califórnia de frente para o mar.</p>
      <p class="tx">No The Maybourne Beverly Hills vocês passam a viver a Califórnia do luxo, da moda e de Beverly Hills.</p>
      <p class="tx">São duas experiências completamente diferentes.</p>
      <p class="tx">O Maybourne é um hotel excepcional, sofisticado e localizado no coração de Beverly Hills. A experiência já começa pelo próprio hotel, com serviço de altíssimo nível, spa, gastronomia e uma piscina rooftop com vista para as colinas de Hollywood.</p>
      <p class="tx">E ao sair do hotel vocês estarão próximos de alguns dos endereços mais famosos de Los Angeles.</p>
      <div class="li"><span>🛍️ Rodeo Drive</span><span>🌴 Beverly Hills</span><span>⭐ Hollywood</span><span>🎬 Sunset Boulevard</span><span>🍸 West Hollywood</span><span>🍽️ Restaurantes incríveis</span><span>🛍️ Boutiques das principais grifes internacionais</span></div>
      <p class="tx">É justamente essa combinação que deixa o roteiro especial: praia primeiro, Beverly Hills depois.</p>${foot('bh')}`;
    case 'lvd':return `<div class="eye">🚘 22/09 · Carro</div><div class="ttl">Los Angeles → Las Vegas</div>
      <p class="tx">Minha sugestão é utilizarmos carro especialmente para Los Angeles → Las Vegas, transformando o deslocamento em mais uma parte da experiência.</p>
      <p class="tx">Os carros podemos definir posteriormente.</p>
      <div class="meta"><span class="tag">Deserto de Mojave</span><span class="tag ap">cerca de 446 km</span><span class="tag ap">cerca de 5h10 sem trânsito</span></div>${foot('lvd')}`;
    case 'lv':return `${photo('lv','Foto do hotel')}<div class="eye">🎰 22 a 25/09 · Las Vegas</div><div class="ttl">🏨 ARIA Resort &amp; Casino</div>
      <p class="tx">Depois da Califórnia, a viagem muda completamente de cenário.</p>
      <p class="tx"><b>Bem-vindos a Las Vegas! 🎰✨</b></p>
      <p class="tx">O ARIA Resort &amp; Casino é uma escolha excelente para esse perfil de viagem: moderno, sofisticado, tecnológico e em uma localização estratégica da Strip.</p>
      <p class="tx">Aqui vocês terão toda a estrutura de um grande resort de Las Vegas, com restaurantes, entretenimento, piscinas, cassino e muita tecnologia.</p>
      <p class="tx">Outro diferencial é estar praticamente integrado à região do The Shops at Crystals, um dos centros de compras de luxo mais impressionantes de Las Vegas.</p>
      <p class="tx">E para quem gosta de compras, Vegas também é excelente para outlets. Vale reservar algumas horas para conhecer o Las Vegas North Premium Outlets ou o Las Vegas South Premium Outlets, com uma enorme variedade de marcas.</p>
      <p class="tx">🎰 E claro: nesses dias teremos tempo para aproveitar a Strip, conhecer os grandes hotéis, assistir a algum espetáculo, jantar muito bem e viver a noite de Vegas.</p>${foot('lv')}`;
    case 'gc':return `${photo('gc','Foto do passeio')}<div class="eye">🚁 24/09</div><div class="ttl">Grand Canyon de helicóptero</div>
      <p class="tx">E aqui coloquei um daqueles momentos que transformam uma viagem em uma memória para a vida inteira.</p>
      <p class="tx">Ao invés de simplesmente fazer um bate-volta convencional, a proposta é conhecer o Grand Canyon de helicóptero. 🚁🏜️</p>
      <p class="tx">Um passeio completo, sobrevoando algumas das paisagens mais impressionantes do oeste americano e vendo o Grand Canyon de uma perspectiva completamente diferente.</p>
      <p class="tx">É aquele tipo de experiência que, anos depois, vocês ainda vão lembrar como um dos grandes momentos da viagem.</p>${foot('gc')}`;
    case 'f2':return `<div class="eye">✈️ 25/09</div><div class="ttl">Las Vegas → Dallas</div>
      <p class="tx">Voo direto, também já com bagagem incluída.</p>
      <p class="tx">E daqui para frente começa praticamente uma segunda viagem dentro da mesma viagem.</p>
      <p class="tx">Sai o glamour de Vegas e entra o verdadeiro Texas. 🤠🇺🇸</p>
      <div class="meta"><span class="tag">Voo direto</span><span class="tag ok">Bagagem incluída</span><span class="tag ap">cerca de 3h de voo</span></div>${foot('f2')}`;
    case 'fw':return `${photo('tx','Foto do hotel')}<div class="eye">🤠 25 a 28/09 · Fort Worth Stockyards</div><div class="ttl">🏨 Hotel Drover, Autograph Collection</div>
      <p class="tx">Essa foi uma escolha que fiz pensando muito mais na experiência do que simplesmente em colocar vocês em um excelente hotel em Dallas.</p>
      <p class="tx">O Hotel Drover fica dentro da região histórica dos Fort Worth Stockyards, e consegue misturar perfeitamente o autêntico estilo western texano com uma hotelaria sofisticada.</p>
      <p class="tx">O próprio hotel já faz parte da viagem.</p>
      <p class="tx">Piscina estilo ranch, jacuzzi, cabanas, fogueiras, bar, áreas externas incríveis, decoração western extremamente elegante e todo o conforto de um hotel da Autograph Collection.</p>
      <p class="tx">E quando vocês saem do hotel… estão praticamente dentro da experiência texana.</p>
      <p class="tx">Mule Alley, restaurantes, bares, música ao vivo, lojas western, rodeios e toda a atmosfera histórica dos Stockyards ficam ao redor. O próprio hotel destaca a proximidade com os eventos do Cowtown Coliseum e com a programação musical da região.</p>
      <p class="tx">E escolhi propositalmente sexta, sábado e domingo para vocês viverem Fort Worth com a região acontecendo.</p>
      <div class="li"><span>🐂 Stockyards</span><span>🤠 Rodeio</span><span>🎸 Música country ao vivo</span><span>🍺 Bares texanos</span><span>🥩 Steakhouses</span><span>👢 Lojas de botas e chapéus</span><span>💃 Noites para conhecer a verdadeira cultura country</span></div>
      <p class="tx">E claro, não pode faltar uma noite no lendário Billy Bob’s Texas, conhecido pela combinação de música country, dança e atmosfera western.</p>
      <p class="tx">É um ritmo completamente diferente de Los Angeles e Las Vegas — e justamente por isso acredito que Fort Worth será uma das grandes surpresas dessa viagem.</p>
      <div class="hd">🚘 Dallas → Fort Worth de carro</div>
      <p class="tx">Minha sugestão é utilizarmos carro especialmente para Dallas → Fort Worth, dando liberdade para vocês durante os últimos dias no Texas.</p>${foot('fw')}`;
    case 'sum':return `<div class="eye">✨ A experiência completa</div><div class="ttl">Califórnia • Las Vegas • Texas</div>
      <p class="tx">Acho que, dentro de tudo o que vocês me pediram, chegamos a um roteiro realmente especial.</p>
      <p class="tx">Não quis montar simplesmente uma sequência de cidades e hotéis. A proposta foi criar quatro experiências completamente diferentes dentro da mesma viagem:</p>
      <div class="rows">
        <div class="row"><div>🌊 Santa Monica<span>o lifestyle sofisticado de frente para o Pacífico · Shutters on the Beach</span></div><div class="v">17 a 20/09</div></div>
        <div class="row"><div>✨ Beverly Hills<span>o luxo de Beverly Hills · The Maybourne Beverly Hills</span></div><div class="v">20 a 22/09</div></div>
        <div class="row"><div>🎰 Las Vegas<span>a intensidade e o entretenimento · ARIA Resort &amp; Casino</span></div><div class="v">22 a 25/09</div></div>
        <div class="row"><div>🤠 Fort Worth<span>uma verdadeira imersão no Texas · Hotel Drover</span></div><div class="v">25 a 28/09</div></div>
      </div>
      <p class="tx">E tudo isso com voos diretos sempre que possível, hotéis de altíssimo padrão e experiências escolhidas para que cada etapa tenha uma identidade própria.</p>
      <div class="hd">🛡️ Seguro viagem</div>
      <p class="tx">Também deixei incluído seguro viagem com cobertura de USD 60.000 durante todos os dias da viagem. Uma viagem desse nível merece ser vivida com tranquilidade e segurança do começo ao fim.</p>
      <div class="hd">🚘 Carros</div>
      <p class="tx">Os carros podemos definir posteriormente.</p><p class="tx">Podemos posteriormente escolher categorias de veículos que estejam à altura da proposta da viagem.</p>
      <p class="tx">É uma viagem para conhecer lugares incríveis, sim — mas principalmente para viver o extraordinário com muito conforto. ✨🇺🇸</p>
      <p class="tx">Para mim, ficou um roteiro daqueles em que o hotel, a localização, o caminho e cada experiência fazem tanta parte da viagem quanto o próprio destino.</p>
      <div class="btns"><button class="btn p" onclick="toast('Na versão real, este botão abre o WhatsApp da agência.')">Quero esta viagem</button><button class="btn s" onclick="jump(0)">Ver de novo</button></div>
      <div class="note">Mapa real: rotas de carro reais, tempos sem trânsito</div><div class="cspace"></div>`;
  }
}
let curCard=null;
function setCard(key){
  if(key===curCard)return;curCard=key;const el=$('#card');
  if(started){el.classList.add('out');setTimeout(()=>{el.innerHTML=cardHTML(key);el.scrollTop=0;el.classList.remove('out');measure()},200)}
  else{el.innerHTML=cardHTML(key);measure()}
}
