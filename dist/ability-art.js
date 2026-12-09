(() => {
  'use strict';
  // Editorial concept diagrams from the published review kit; positions and palettes
  // illustrate behavior and do not specify measurements, hitboxes or gameplay VFX.
  const palette={kika:'#ff747e',rig:'#ff9a55',fuse:'#caea65',tensile:'#ddeafa','protocol-support':'#68edcc','protocol-siege':'#ff9a42',saturn:'#ffc36b',hertz:'#cf9dff',rook:'#ff8379',bastion:'#ff85b5',grit:'#ffd099'};
  const escape = s => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const path=(d,c='trace')=>'<path class="'+c+'" d="'+d+'"/>';
  const ring=(x,y,rx,ry,c='trace')=>'<ellipse class="'+c+'" cx="'+x+'" cy="'+y+'" rx="'+rx+'" ry="'+ry+'"/>';
  const ray=(x1,y1,x2,y2,c='trace')=>path('M'+x1+' '+y1+' '+x2+' '+y2,c);
  const dot=(x,y,r=4,c='point')=>'<circle class="'+c+'" cx="'+x+'" cy="'+y+'" r="'+r+'"/>';
  const dots=(points,c)=>points.map(p=>dot(p[0],p[1],p[2],c)).join('');
  const pivot=(x,y,s,body)=>'<g transform="translate('+x+' '+y+') scale('+s+')">'+body+'</g>';
  const rotate=(x,y,angle,body)=>'<g transform="rotate('+angle+' '+x+' '+y+')">'+body+'</g>';
  const glow=(x,y,rx,ry)=>ring(x,y,rx,ry,'wash');
  const burst=(x,y,k=1)=>pivot(x,y,k,path('M-19 -13 -6 -7 -7 -26 -1 -9 10 -18 7 -4 22 0 6 4 15 16 2 10 -3 23 -5 6 -19 12 -10 0Z','flare')+dot(0,0,3));
  const plus=(x,y,k=1)=>pivot(x,y,k,path('M-7 0H7M0 -7V7','heavy'));
  const arrow=(x,y,k=1)=>pivot(x,y,k,path('M-8 -7 0 0 -8 7','heavy'));
  const arrows=(points)=>points.map(p=>rotate(p[0],p[1],p[2]??0,arrow(p[0],p[1],p[3]??1))).join('');
  const waves=(x,y,k=1)=>pivot(x,y,k,[0,16,33].map((dx,i)=>path('M'+dx+' '+(-13-i*7)+'q18 '+(13+i*7)+' 0 '+(26+i*14),i===2?'faint':'trace')).join(''));
  const field=(x,y,k=1)=>pivot(x,y,k,glow(0,0,86,28)+ring(0,0,84,27)+ring(0,0,69,22,'faint')+ring(0,0,52,17,'dash'));
  const shield=(x,y,k=1)=>pivot(x,y,k,path('M0 -45 30 -26V8Q27 31 0 44-27 31-30 8V-26Z','pane')+path('M0 -32 19 -19V6Q17 23 0 31-17 23-19 6V-19Z','faint')+path('M-13 -9 0 -17 13 -9 13 6 0 14-13 6Z','dash'));
  const drone=(x,y,k=1)=>pivot(x,y,k,path('M-20 2 -10 -8H10L20 2 10 9H-10Z','pane')+ray(-9,-1,9,-1,'heavy')+ray(-10,-7,-19,-12,'faint')+ray(10,-7,19,-12,'faint')+dot(0,4,2));
  const marker=(x,y,k=1,ally=false)=>pivot(x,y,k,'<g class="'+(ally?'ally':'subject')+'">'+ring(0,27,24,8,'dash')+path('M0 12V26','dash')+path(ally?'M0-12 12 0 0 12-12 0Z M-5 0H5M0-5V5':'M0-12 12 0 0 12-12 0Z M-4-4 4 4 M4-4-4 4','pane')+path('M-16-8v-8h8M8-16h8v8m0 16v8H8m-16 0h-8V8','faint')+'</g>');
  const brackets=(x,y,k=1)=>pivot(x,y,k,path('M-21 -13v-8h8m26 0h8v8m0 26v8h-8m-26 0h-8v-8','heavy'));
  const sta=(x,y)=>pivot(x,y,1,path('M-19 -9 0 -18 19 -9 19 12 0 22-19 12Z','pane')+path('M-19 -9 0 1 19 -9 M0 1V22','faint')+plus(0,-8,.52));
  const chevrons=(x,y)=>arrows([[x-15,y,0,.66],[x,y,0,.8],[x+16,y,0,1]]);
  const trail=(d)=>path(d,'faint')+path(d,'dash');
  const bolt=(dx,dy,tx,ty)=>ray(dx,dy,tx,ty,'faint')+ray(dx+18,dy,tx,ty,'heavy')+arrow(tx,ty,.65);
  const orbit=(x,y,rx,ry)=>glow(x,y,rx,ry)+ring(x,y,rx,ry)+ring(x,y,rx-7,ry-4,'faint');
  const pulse=(x,y)=>glow(x,y,30,25)+waves(x,y)+burst(x+48,y,.62);
  const tether=(x1,y1,x2,y2)=>ray(x1,y1,x2,y2,'dash')+dot(x1,y1,3)+dot(x2,y2,3);
  const med=(x,y)=>glow(x,y,50,49)+plus(x-18,y+7,.9)+plus(x+24,y-23,.65)+plus(x+10,y+13,.55);
  const slash=(x,y,k=1)=>pivot(x,y,k,path('M-49 25Q-20 -38 39 -32 16 -20 6 -5 -8 14-49 25Z','pane')+path('M-45 28Q-12 16 13 -5','trace'));
  const breaker=(x,y)=>pivot(x,y,1,path('M-31 -24 -16 -13 -20 1 -1 10-8 35M14 -26 1 -13 10 -1 0 11 16 17 23 32M-38 22 -26 15 -23 7','trace')+burst(0,-2,.6));
  const lift=(x,y)=>arrows([[x-26,y,-90,.8],[x+26,y-9,-90,1]]);
  const all=(...s)=>s.join('');
  // Each kit has explicitly composed scenes by slot, following the source array.
  // Allied and enemy positions are abstract tactical markers.
  const SCENES={
    kika:[
      ()=>all(marker(364,139),pulse(232,130),arrows([[338,139,0,.7],[399,140,0,.85]])),
      ()=>all(marker(328,132,1,true),marker(414,151,.78),tether(161,129,314,132),arrows([[291,109,-30,.7],[324,87,-30,.8],[432,129,180,.75]])),
      ()=>all(field(311,177,1.32),path('M156 190 341 147 454 177 277 219Z','pane'),arrows([[270,177,-12],[320,167,-12],[380,170,-12]]),marker(353,127,.82,true)),
      ()=>all(marker(371,147),field(372,186,.46),brackets(371,148,1.05),trail('M356 144Q297 79 188 125'),arrows([[260,104,180],[224,109,170]]),path('M355 182l-9 12m38-12 10 11','heavy')),
      ()=>all(field(294,181,1.53),field(298,181,1.19),arrows([[229,184,-15],[280,167,-15],[331,160,-15],[407,180,170,.8]]),marker(324,131,.86,true),med(321,131),marker(406,151,.73))
    ],
    rig:[
      ()=>all(marker(395,141),bolt(174,123,377,125),dots([[212,123,2],[234,122,2],[250,124,2]]),burst(377,125,.7)),
      ()=>all(marker(345,139,.91),marker(425,136,.84),ray(168,124,432,125,'faint'),ray(174,124,430,125,'heavy'),path('M184 113 409 120 436 125 412 130 184 136Z','pane'),burst(343,125,.8),burst(425,125,.7)),
      ()=>all(path('M181 171 310 157 342 173 183 207Z','pane'),trail('M180 190Q260 177 324 175'),arrows([[228,184,-7],[269,177,-7],[316,172,-7]]),burst(176,183,1.2)),
      ()=>all(shield(234,144,1.05),waves(265,144,1.13),bolt(426,125,271,125),burst(273,125,.9)),
      ()=>all(orbit(134,137,90,60),orbit(134,137,106,78),brackets(134,143,2.5),trail('M240 92h61l16 19h97 M243 147h116l15-14h39 M229 184h57l31 12h95'),path('M306 159h19l10-31 17 52 19-25h31','heavy')),
      ()=>all(orbit(315,145,107,54),chevrons(318,94),chevrons(308,194),shield(310,140,.52),burst(389,154,.68),arrow(242,149,1.12))
    ],
    fuse:[
      ()=>all(marker(296,133,1.16),slash(244,127,1.25),rotate(242,125,57,slash(242,125,.88)),burst(280,118,1.25)),
      ()=>all(trail('M173 187Q263 164 371 165'),path('M155 169 378 145 395 181 153 208Z','pane'),arrows([[239,175,-8],[279,168,-8],[317,162,-8]]),rotate(391,166,65,marker(391,166,.9)),burst(350,169,1.2)),
      ()=>all(field(280,173,1.07),slash(265,141,1.4),burst(268,157,1.3),rotate(350,133,38,marker(350,133,.8)),rotate(397,158,63,marker(397,158,.73)),arrows([[365,104,-34],[435,141,10]])),
      ()=>all(trail('M155 167Q218 28 324 160'),path('M294 104 323 163 319 177 307 161Z','pane'),arrows([[308,131,65],[319,153,66]]),field(325,178,1.03),breaker(324,163)),
      ()=>all(glow(136,130,115,95),orbit(136,150,103,69),orbit(136,150,120,82),trail('M226 119h44l31-26m-61 59h67l27 17m-104 12h22l51 21'),[0,1,2,3].map((i)=>pivot(324+i*26,131+(i%2)*12,1,'<circle cx="0" cy="0" r="8" fill="'+['#d7ec66','#db7850','#96dbf3','#bd82f6'][i]+'"/>')).join(''),burst(136,57,1.24))
    ],
    tensile:[
      ()=>all(marker(342,139,1.01),path('M152 119Q229 69 323 112L329 123Q230 98 156 132Z','pane'),path('M164 143Q251 171 325 147L329 158Q226 197 158 157Z','pane'),slash(326,139,.94),burst(337,146,1)),
      ()=>all(brackets(136,140,2.73),orbit(137,181,73,19),bolt(418,104,187,122),bolt(423,160,188,145),burst(188,123,.75),burst(191,146,.65)),
      ()=>all(marker(375,146,1),path('M145 125 351 112 370 127 352 144 145 141Z','pane'),ray(166,134,359,128,'heavy'),arrows([[230,129,-2],[284,127,-2],[410,127,-2]]),burst(372,126,1.1)),
      ()=>all(marker(243,152,.94,true),field(136,185,.8),brackets(137,139,2),path('M208 110h236m-236 24h236m-236 25h236','dash'),bolt(437,109,183,112),bolt(427,142,183,140),burst(197,113,.65),burst(188,140,.83),path('M218 173 305 166 263 205H191Z','pane')),
      ()=>all(orbit(133,172,102,28),orbit(133,172,126,39),ring(133,172,147,51,'dash'),arrows([[240,171,0,.8],[268,181,9],[258,148,-12]]),glow(137,146,77,75),breaker(187,178))
    ],
    'protocol-support':[
      ()=>all(marker(378,140),bolt(171,131,355,130),pulse(262,130),burst(359,130,.6)),
      ()=>all(marker(381,140),drone(292,80),tether(181,126,292,80),tether(293,83,374,120),brackets(381,139,1.7),path('M396 111V98a8 8 0 0 1 16 0v13m-20 0h24v17h-24Z','pane')),
      ()=>all(marker(366,148,1,true),drone(324,93),tether(325,100,358,133),med(367,130),field(363,181,.59)),
      ()=>all(marker(319,146,.92,true),drone(327,90),shield(365,135,.93),bolt(473,123,398,126),bolt(457,152,394,146),burst(396,127,.85)),
      ()=>all(marker(359,140,1,true),path('M157 122Q248 84 354 125 M158 144Q250 182 354 148','trace'),shield(360,143,1.18),med(361,122),dots([[421,99,3],[436,134,4],[423,166,3]])),
      ()=>all(field(324,151,1.6),tether(168,122,280,80),tether(280,80,405,138),tether(405,138,315,176),tether(315,176,168,122),drone(280,80),drone(405,138),drone(315,176),marker(410,108,.56,true))
    ],
    'protocol-siege':[
      ()=>all(marker(339,102,.77),marker(423,151,.82),bolt(171,116,323,101),bolt(171,145,405,142),brackets(339,102,1.45),brackets(422,146,1.45),burst(404,141,.65)),
      ()=>all(drone(288,90,1.24),drone(364,145,1.24),tether(171,118,288,84),tether(168,150,364,137),chevrons(321,112),chevrons(405,169)),
      ()=>all(marker(406,149),path('M156 88 402 136 425 153 397 159 156 119Z','pane'),ray(168,105,404,145,'heavy'),arrows([[259,122,9],[306,131,9],[352,138,9]]),burst(406,145,1.45)),
      ()=>all(shield(242,143,1.1),shield(272,143,1.1),shield(302,143,1.1),bolt(449,96,303,109),bolt(417,156,305,153),burst(310,110,.9),burst(310,152,.8)),
      ()=>all(marker(360,86,.72),marker(391,139,.82),marker(447,174,.75),[0,1,2].map(i=>all(ray(170,113+i*10,343,83+i*3,i===1?'heavy':'faint'),ray(172,117+i*10,373,133+i*3,i===1?'heavy':'faint'),ray(173,121+i*10,430,166+i*3,i===1?'heavy':'faint'))).join(''),brackets(360,82,1.15),brackets(393,137,1.15),brackets(446,170,1.15)),
      ()=>all(marker(301,114,.77),marker(381,149,.8),marker(435,104,.65),tether(170,129,301,114),tether(170,129,381,149),tether(170,129,435,104),brackets(301,114,1.55),brackets(381,149,1.55),brackets(435,104,1.55))
    ],
    saturn:[
      ()=>all(marker(286,135),slash(250,128,1.13),rotate(247,128,90,slash(247,128,.78)),orbit(157,144,58,22),burst(277,136,.9)),
      ()=>all(field(330,174,1.35),orbit(332,128,100,43),pivot(333,129,1,path('M-86 9Q-32 -17 30 0T87 -1 M-75 -6Q-20 -31 20 -16T77 -14 M-61 24Q-19 11 34 19','faint')),marker(350,135,.76),tether(164,126,247,134)),
      ()=>all(orbit(231,163,62,21),orbit(361,136,56,19),trail('M179 170Q239 116 357 135'),arrows([[229,143,-20],[260,136,-14],[300,133,-4]])),
      ()=>all(orbit(338,160,81,29),ring(338,160,60,23,'dash'),ring(338,160,36,14,'trace'),arrows([[262,161,0],[401,160,180],[379,142,158]]),burst(339,150,1.4),tether(309,155,181,135)),
      ()=>all(field(247,179,1.68),orbit(247,135,152,56),ring(247,135,139,47,'dash'),marker(345,142,1.1),brackets(345,139,1.4),ray(187,146,318,146,'dash'))
    ],
    hertz:[
      ()=>all(marker(381,140),pulse(255,129),bolt(168,130,352,130),ring(380,125,23,12,'dash')),
      ()=>all(marker(402,141),path('M169 130c18-3 21-38 42-38s24 76 45 76 22-76 44-76 23 76 45 76 26-36 48-38','trace'),waves(275,130,1.3),burst(390,125,.9)),
      ()=>all(marker(359,148,.92),field(352,162,1.28),ring(350,141,49,44),ring(350,141,61,54,'dash'),burst(351,141,.9),tether(172,139,299,139)),
      ()=>all(marker(364,141,.84),breaker(365,133),glow(365,133,58,49),bolt(173,128,326,129),burst(360,133,1.28)),
      ()=>all(path('M153 176 390 93 457 135 228 210Z','pane'),rotate(296,146,-20,waves(280,146,1.68)),arrows([[238,148,-20],[354,150,160],[371,130,160]]),marker(392,117,.73)),
      ()=>all(path('M163 130c18 0 32-37 57-37s28 74 53 74 31-74 58-74 29 74 50 74 28-37 54-37','trace'),path('M163 130c18 0 32 37 57 37s28-74 53-74 31 74 58 74 29-74 50-74 28 37 54 37','faint'),ray(174,130,430,130,'dash'),dots([[215,130,3],[270,130,3],[324,130,3],[380,130,3]]))
    ],
    rook:[
      ()=>all(marker(380,145),bolt(169,131,360,130),rotate(257,130,45,path('M242 115H272V145H242Z','pane')),burst(362,130,.75)),
      ()=>all(field(315,181,1.25),sta(312,156),plus(315,112,.9),marker(370,145,.79,true),glow(318,151,61,44)),
      ()=>all(marker(414,132,.73,true),marker(220,144,.87,true),trail('M411 145Q337 66 225 137'),arrows([[343,104,187],[306,103,176],[270,111,166]]),med(222,136)),
      ()=>all(marker(362,146,1.05,true),tether(164,129,337,137),shield(362,140,.95),med(363,126),plus(362,96,1.08)),
      ()=>all(field(311,175,1.32),sta(308,157),marker(382,129,.97,true),marker(252,128,.92,true),path('M254 172v-73m128 67V93','dash'),lift(355,105),med(307,132)),
      ()=>all(sta(304,158),field(308,182,1.4),field(308,182,1.12),plus(280,142,.63),plus(343,152,.92),plus(324,119,1.04),tether(168,137,277,145))
    ],
    bastion:[
      ()=>all(marker(325,146,1),shield(238,137,1.09),arrows([[271,144,0],[286,145,1],[348,145,1]]),burst(300,139,1.2)),
      ()=>all(marker(367,139,1,true),shield(365,140,1.06),shield(138,143,1.38),trail('M192 145Q266 77 342 132'),arrows([[242,114,-18],[273,107,0],[307,114,16]])),
      ()=>all(marker(359,142,1,true),shield(357,141,1.13),trail('M157 188Q245 148 322 155'),arrows([[220,164,-24],[254,156,-8],[290,153,0]]),shield(325,145,.62)),
      ()=>all(shield(266,140,1.23),shield(292,140,1.25),bolt(449,103,327,116),bolt(420,159,326,148),burst(322,117,.86),burst(324,147,.86)),
      ()=>all(marker(224,142,.93,true),marker(301,143,.93,true),field(222,178,1.8),path('M77 179Q76 97 156 81 245 61 299 88 361 109 365 173','pane'),ring(227,175,138,37,'dash'),arrows([[388,176,0],[409,176,0]])),
      ()=>all(shield(222,139,1.16),shield(250,141,1.16),shield(278,144,1.16),trail('M307 142Q359 90 392 123'),shield(400,135,.65),arrow(362,111,1))
    ],
    grit:[
      ()=>all(marker(322,143,1),slash(247,130,1.05),dots([[190,119,3],[215,135,4],[244,111,5]]),burst(295,128,1.21),arrows([[315,105,-90],[334,92,-90,.83]])),
      ()=>all(marker(235,137,1.11),brackets(217,137,2.07),path('M173 113Q227 92 255 132 M173 158Q230 177 254 147','heavy'),field(179,181,.92)),
      ()=>all(marker(351,113,.94),field(343,181,.76),trail('M157 186Q232 169 327 174'),chevrons(254,174),lift(347,113),burst(337,166,.9)),
      ()=>all(rotate(353,101,56,marker(353,101,1)),trail('M176 132Q253 36 365 108'),arrows([[246,79,-10],[313,81,15],[377,117,42]]),field(399,181,.74)),
      ()=>all(orbit(140,137,95,58),field(145,181,1.26),glow(139,130,75,71),path('M216 135h18l11-29 24 61 15-32h57l16 12h52','heavy'),path('M399 139 416 147 399 155','faint'),ray(357,147,431,147,'dash'))
    ]
  };
  const bg=all(
    path('M0 182 247 104 480 159 480 230H0Z','floor'),
    path('M0 194 245 109M27 230 274 118m-147 112 183-105m-75 105 117-96m-21 96 66-85m21 85 36-72M0 206h480M0 185h480M0 164h480M0 147h480','grid'),
    path('M16 58V21H61 M419 21h45v37 M16 199v15h24 M440 214h24v-15','frame'),
    ring(136,188,82,25,'base'),ring(136,188,65,21,'base-inner')
  );
  const svg=(layers,part)=>'<svg class="oa-art__'+part+'" viewBox="0 0 480 230" aria-hidden="true" focusable="false" preserveAspectRatio="none">'+layers+'</svg>';
  // Separate display glyphs, in the unchanged verified kit order.
  const ICONS={
    kika:[
      'M4 17h8m-4-5h7m-3-5h7l4 5-4 5M4 21h6',
      'M8 20V4m-4 5 4-5 4 5m4-5v16m-4-5 4 5 4-5',
      'M2 8h14l-3-3m3 3-3 3M7 16h15l-3-3m3 3-3 3',
      'M3 4h7v7H3zM6 11v6l-4 4m4-4 4 4m3-9h7m-3-3 3 3-3 3',
      'M2 13c3-6 17-6 20 0-3 6-17 6-20 0Zm5 0h10m-3-3 3 3-3 3'
    ],
    rig:[
      'M2 8h12v8H2zM14 10h5m-5 4h7m-13 2-2 5H3l2-5',
      'M2 8h10l4 3v5H2zM7 8V5h4m5 5 6-4m-6 8h6m-6 3 5 3',
      'M2 18h8l2-3h7l2 3v2H2zM3 13h7m-4-4h8m1-5 5 5-5 3',
      'M12 3 21 7v5c0 5-5 8-9 9-4-1-9-4-9-9V7Zm-5 8 5 5 5-5',
      'M12 4a8 8 0 1 1-6 2L3 9m5-5L3 9h6m3-1-2 5h4l-2 4',
      'M4 7h14l-3-3m3 3-3 3M20 17H6l3-3m-3 3 3 3'
    ],
    fuse:[
      'M5 15V8h3v3-5h3v5-6h3v6-4h3v5h3v4l-4 5H8z',
      'M3 10h7m-8 4h11m-8 4h9m0-13 7 7-7 7',
      'M12 3v11m-4-5 4 5 4-5M2 20l5-3 2 3 3-3 3 3 2-3 5 3',
      'M3 17Q8 1 15 9l5 7m-5-1 5 1 1-5m-4 10h5',
      'M3 14h4l2-5 3 11 3-15 2 9h4M3 5v4m18-4v4M3 18v2m18-2v2'
    ],
    tensile:[
      'M3 7h9q3 0 3 3t-3 3H8q-3 0-3 3t3 3h13m-3-3 3 3-3 3',
      'M3 12 8 4h8l5 8-5 8H8Zm6-2 3 3 4-4',
      'M2 12h13m-3-3 3 3-3 3m8-9v12m-3-9 3 3-3 3',
      'M4 20V5h5v15m6 0V5h5v15M2 20h20M9 9h6m-6 6h6',
      'M3 5l9 7L3 19m18-14-9 7 9 7M6 12h12'
    ],
    'protocol-support':[
      'M3 12h5m-3-3 3 3-3 3m6-9 6 6-6 6m6-12 5 6-5 6',
      'M2 9 7 5h10l5 4-5 4H7Zm7 5v6h6v-6m-5 3v-1a2 2 0 1 1 4 0v1',
      'M2 9 7 5h10l5 4-5 4H7Zm10 6v7m-3-4h6',
      'M2 7 7 4h10l5 3-5 4H7Zm10 5 5 2v3l-5 4-5-4v-3Z',
      'M3 12h4l2-5 3 10 3-8 2 3h4m-9-9v2m0 14v2',
      'M3 17h18M5 14a8 8 0 0 1 14 0m-11 0a5 5 0 0 1 8 0m-4-1v4'
    ],
    'protocol-siege':[
      'M3 7h10v4H3zM3 15h10v4H3zM13 9h3l5-4m-8 12h3l5 4',
      'M2 8 5 5h4l3 3-3 3H5Zm10 8 3-3h4l3 3-3 3h-4Z',
      'M3 9h7v9H3zm7 3 11-7m-11 9 11-2m-11 4 11 3',
      'M4 5h10v14H4zm5 0v14m-5-7h10m3-5h4m-4 5h5m-5 5h4',
      'M3 6h7l3 3 8-5M3 12h7l3 3 8-3M3 18h7l3 3 8-2',
      'M3 3h6v6H3zm12 12h6v6h-6zm-9-6v6h9m3-6v6m-3-12h6v6h-6z'
    ],
    saturn:[
      'M5 17 19 7m-17 7c0-3 20-9 20-4s-20 9-20 4Z',
      'M3 13c0-7 18-7 18 0s-18 7-18 0Zm5 0h8',
      'M2 16c0-3 8-3 8 0s-8 3-8 0Zm12-8c0-3 8-3 8 0s-8 3-8 0Zm-4 4 4-2',
      'M3 12a9 5 0 1 1 18 0 9 5 0 1 1-18 0Zm4 0a5 2 0 1 1 10 0 5 2 0 1 1-10 0Z',
      'M12 3 21 8v8l-9 5-9-5V8Zm-4 9h8m-8-2v4m8-4v4'
    ],
    hertz:[
      'M3 12h6m3-4a5 5 0 0 1 0 8m4-12a9 9 0 0 1 0 16',
      'M2 12h3l3-7 4 14 4-14 3 7h3',
      'M6 12a6 6 0 1 1 12 0 6 6 0 1 1-12 0ZM2 12a10 10 0 1 1 20 0 10 10 0 1 1-20 0Z',
      'M3 4h18v16H3zm9 0-4 7 7 2-3 7m3-7 6-4M8 11l-5 4',
      'M3 5v14m18-14v14M5 12c3 0 3-5 7-5s4 5 7 5M5 12c3 0 3 5 7 5s4-5 7-5',
      'M2 8h3l3-4 4 8 4-8 3 4h3M2 16h3l3 4 4-8 4 8 3-4h3'
    ],
    rook:[
      'M2 12h8m-6-4h5m-5 8h5m6-10 7 6-7 6-6-6Z',
      'M4 8h16v12H4zm5 0V5h6v3m-3 2v8m-4-4h8',
      'M21 4l-5-1v5M16 3l-5 6m-3 2-5 5 5 5 5-5Zm8 4h6m-3-3v6',
      'M12 3 21 7v7l-9 7-9-7V7Zm0 5v8m-4-4h8',
      'M5 19h14m-7-3V4m-4 4 4-4 4 4m-13 6h4m-2-2v4m12-2h4m-2-2v4',
      'M3 11h8v9H3zm13-6h5v7h-5zm-3 12h8m-4-4v8'
    ],
    bastion:[
      'M4 7 9 4l7 3v5l-7 6-5-6V7Zm10 9h8m-6 3h6',
      'M3 5 8 3l5 2v4l-5 5-5-5Zm9 9 5-2 5 2v3l-5 4-5-4Zm0-4 4 2',
      'M3 18h7m-6-4h7m0-6 5-3 5 3v5l-5 6-5-6Z',
      'M4 18V7l8-4 8 4v11m-16-6h16m-11-5 3 2 3-2v6l-3 2-3-2Z',
      'M2 18v-4a10 8 0 0 1 20 0v4Zm6 0v-3m4 3v-5m4 5v-3',
      'M4 7l8-4 8 4-8 4Zm0 5 8 4 8-4m-16 5 8 4 8-4'
    ],
    grit:[
      'M2 19h11m-10-4h7m-6-4h4m4 7 7-7m-5 0h5v5',
      'M9 5 4 10v5l5 4m6-14 5 5v5l-5 4m-6-9 6 5m-6 0 6-5',
      'M3 18h10m-9-4h7m-5-4h4m7 11V5m-4 4 4-4 4 4',
      'M4 18C5 7 15 3 21 9m-5 0h5V4m-7 12 5-3 3 5-5 3Z',
      'M3 17a9 9 0 1 1 18 0m-9-2 4-6m-8 11h8m-4-7v2'
    ]
  };
  window.OutliersAbilityIcon=(character,skill,index)=>{
    const id=String(character?.id??'');
    const icon=ICONS[id]?.[index], color=palette[id];
    if (typeof icon!=='string' || !skill || !color) return '';
    return '<span class="oa-ability-icon" style="--oa-accent:'+color+'" aria-hidden="true"><svg viewBox="0 0 24 24" focusable="false"><path d="'+icon+'"/></svg></span>';
  };
  window.OutliersAbilityArt=(character,skill,index)=>{
    const id=String(character?.id??'');
    const scene=SCENES[id]?.[index];
    const color=palette[id];
    if (!skill || !scene || !color || !/^[a-z-]+$/.test(id)) return '';
    const name=escape(skill.name), hero=escape(character.name);
    return '<div class="oa-art" style="--oa-accent:'+color+'" data-oa-character="'+id+'" data-oa-index="'+index+'" role="img" aria-label="'+hero+' · '+name+' · Concept illustration">'+
      svg(bg,'ground')+
      svg(scene(),'action')+'<span class="oa-art__caption" aria-hidden="true">FIELD STUDY <span> / </span> CONCEPT</span></div>';
  };
})();
