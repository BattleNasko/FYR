// Original, deterministic vector landscape. Draw once, with no animation loop.
function panorama(){
 let seed=79;
 const random=()=>((seed=seed*16807%2147483647)/2147483647), N=Math.round;
 const path=(d,c,o=1)=>'<path d="'+d+'" fill="'+c+'" opacity="'+o+'"/>',repeat=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join('');
 let svg='<svg aria-hidden="true" viewBox="0 0 1500 440" preserveAspectRatio="xMidYMin slice" xmlns="http://www.w3.org/2000/svg"><defs>'+
 '<radialGradient id="sky" cx="70%" cy="57%" r="62%"><stop stop-color="#ffe4a0"/><stop offset=".18" stop-color="#bb885c"/><stop offset=".36" stop-color="#62525a"/><stop offset=".63" stop-color="#293040"/><stop offset="1" stop-color="#10141e"/></radialGradient>'+
 '<linearGradient id="stone"><stop stop-color="#9d7452"/><stop offset=".22" stop-color="#604847"/><stop offset=".38" stop-color="#4f3d3f"/><stop offset=".39" stop-color="#272631"/><stop offset="1" stop-color="#151a25"/></linearGradient>'+
 '<linearGradient id="hill" x2="0" y2="1"><stop stop-color="#403039"/><stop offset="1" stop-color="#141821"/></linearGradient>'+
 '<linearGradient id="haze" x2="0" y2="1"><stop stop-color="#f2bc77" stop-opacity="0"/><stop offset="1" stop-color="#ffbc72" stop-opacity=".44"/></linearGradient>'+
 '<filter id="grain"><feTurbulence baseFrequency=".7" numOctaves="3" stitchTiles="stitch"/></filter>'+
 '<path id="fir" d="M0 0l-2 10 1-1 -3 8 2-1 -3 8 3-2 -5 10 5-2 -7 11 5-1 -7 10 9-2 2 6 1-6 10 2 -7-11 5 2 -6-11 4 2 -5-10 3 2 -3-9 2 2 -3-8 1 1z"/>'+
 '</defs><rect width="1500" height="440" fill="url(#sky)"/>';
 svg+=repeat(160,()=>'<circle cx="'+N(random()*1500)+'" cy="'+N(random()*191)+'" r="'+(random()*.95).toFixed(2)+'" fill="#ffda91" opacity=".64"/>');
 svg+='<circle cx="1056" cy="181" r="95" fill="#ffe5ab" opacity=".95"/><circle cx="1056" cy="181" r="101" fill="none" stroke="#ffe0a6" opacity=".6"/>';
 svg+=repeat(90,()=>{let x=N(475+random()*1020),y=N(random()*245),w=N(210*random()+30);return path('M'+x+' '+y+'q'+w/3+' -7 '+N(w*.45)+' -3l'+N(w*.3)+' -1 '+w+' 5z',random()<.52?'#ffcd88':'#272537',Number((random()*.15).toFixed(2)))});
 function ridge(pts,color,rough,snow=false,trees=0){
  let outline=[],tree='',ice='';
  for(let i=1;i<pts.length;i++){
   let [x,y]=pts[i-1],[X,Y]=pts[i];
   for(let j=x;j<X;j+=4){
    let h=N(y+(Y-y)*(j-x)/(X-x)+rough*(random()-.5+Math.sin(j*.085)*.42+Math.sin(j*.19)*.36));
    outline.push(j+' '+h);
    if(trees&&random()<.77)tree+='<use href="#fir" transform="translate('+j+' '+(h+5)+') scale('+(trees*(.14+random()*.82)).toFixed(2)+')" y="-50" fill="'+color+'"/>';
    if(snow&&Y<y&&random()<.55){let len=N(random()*56);ice+=path('M'+j+' '+h+'l-'+len+' '+N(len*.94)+' 15 -7 -12 18 '+N(len*.9)+' -'+N(len+12)+'z','#ffc88a',Number((random()*.17).toFixed(2)))}
   }
  }
  return path('M'+outline.join('L')+' L1500 460H0Z',color)+ice+tree
 }
 svg+=ridge([[0,240],[630,203],[745,131],[796,189],[833,157],[909,236],[977,189],[1039,248],[1172,150],[1225,176],[1326,85],[1368,122],[1457,44],[1500,87]],'#76595a',13,true);
 svg+=ridge([[0,284],[600,232],[736,254],[850,198],[971,291],[1056,251],[1141,272],[1324,143],[1395,199],[1463,129],[1500,162]],'#544753',11,true);
 svg+='<rect y="182" width="1500" height="158" fill="url(#haze)"/>';
 svg+=ridge([[0,260],[672,316],[838,261],[902,309],[995,295],[1120,327],[1409,178],[1500,167]],'#453d47',7,false,.23);
 svg+=ridge([[0,291],[687,381],[866,323],[935,333],[1022,305],[1150,201],[1320,298],[1500,219]],'#292937',9,false,.38);
 function tower(x,y,w,bottom,roof,flag=0){
  let height=bottom-y;
  let t='<g transform="translate('+x+' '+y+')"><rect width="'+w+'" height="'+height+'" fill="url(#stone)"/>';
  t+=path('M0 0v'+height+'h2V0z','#edb570',.55);
  t+=path('M-3 -8H'+(w+3)+'v9l-3 5H0l-3 -5Z','url(#stone)');
  t+=path('M-3 0h'+(w+6)+'v2H-3z','#181720');
  let cx=N(w/2);
  if(roof){
   t+=path('M-6 -7L0 -16 '+cx+' -'+roof+' '+w+' -16l5 9Z','#191a26');
   t+=path('M-5 -8L0 -16 '+cx+' -'+roof+' '+N(w*.29)+' -15l-1 6z','#855846');
   t+=path('M'+cx+' -'+(roof+10)+'v20h1v-20z','#191a26');
  }else t+=repeat(Math.floor(w/6)+1,i=>path('M'+(i*6-3)+' -8v-5h4v5z','#282431'));
  if(flag)t+='<g transform="translate('+cx+' -'+(roof+4)+')"><path d="M0 0v-30" stroke="#1b1720" stroke-width="1.7"/><path d="M1 -29q10 3 16 -1t28 -2q-10 5 -11 8l12 3q-10 -2 -22 5T1 -14Z" fill="#8f3026" stroke="#da7946" stroke-width=".8"/></g>';
  for(let v=13;v<height-5;v+=17) for(let u=4;u<w-3;u+=7)t+=path('M'+u+' '+v+'q1 -5 2 0v5h-2Z',random()<.34?'#f8bc6f':'#100f18');
  return t+'</g>'
 }
 svg+=tower(1149,149,18,249,50)+tower(1202,161,13,258,37)+tower(1169,117,30,253,66,1)+tower(1189,176,35,255,36)+tower(1134,181,38,243,29)+tower(1230,172,18,250,59)+tower(1103,190,22,279,53,1)+tower(1176,164,22,228,0)+tower(1143,199,90,255,0)+tower(1123,184,19,262,47)+tower(1198,198,23,251,54)+tower(1242,209,25,281,37)+tower(1073,222,21,278,41)+tower(1091,235,48,279,0)+tower(1039,257,22,297,0)+tower(1260,229,64,302,0)+tower(1284,214,21,299,45);
 svg+=path('M1052 303l38 -33 28 -14 14 -14 37 -4 5 -10 38 6 21 24 61 6 21 40 56 -2 81 128H816Z','url(#hill)');
 svg+=repeat(110,()=>{let x=N(random()*172+1010),y=N(244+(1182-x)*.47+random()*60);return path('M'+x+' '+y+'l-23 27 9 -3 -12 28 45 -53z','#b4774c',Number((random()*.18).toFixed(2)))});
 svg+=ridge([[0,300],[710,340],[817,379],[1021,337],[1110,286],[1185,317],[1314,252],[1399,280],[1500,235]],'#1b1c28',7,false,.48);
 svg+=ridge([[0,300],[627,322],[766,359],[875,393],[1063,350],[1180,365],[1394,292],[1500,271]],'#111620',8,false,.95);
 svg+=repeat(12,i=>{let x=860+N(random()*158),y=100+N(random()*66);return '<path d="M'+x+' '+y+'q6 0 9 5q2 -6 9 -7q-8 4 -9 10z" fill="#332633"/>'});
 return svg+'<rect width="1500" height="440" filter="url(#grain)" opacity=".15" style="mix-blend-mode:overlay"/></svg>'
}
