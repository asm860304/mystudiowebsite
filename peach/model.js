(function(root,factory){const m=factory(); if(typeof module!=='undefined')module.exports=m;else root.Model=m})(typeof globalThis!=='undefined'?globalThis:this,function(){
 const airports=[{group:'台灣',code:'TPE',city:'台北',name:'桃園國際機場'},{group:'台灣',code:'KHH',city:'高雄',name:'高雄國際機場'},{group:'日本',code:'KIX',city:'大阪',name:'關西國際機場'},{group:'日本',code:'NRT',city:'東京',name:'成田國際機場'},{group:'日本',code:'OKA',city:'沖繩',name:'那霸機場'},{group:'日本',code:'CTS',city:'札幌',name:'新千歲機場'}];
 const fares=[{id:'minimum',name:'Minimum',add:0,features:['無托運','另付','依示意票規']},{id:'standard',name:'Standard',add:1000,features:['含托運','部分含','依示意票規']},{id:'plus',name:'Standard Plus',add:2000,features:['含托運','含選位','較彈性']}];
 const flights={out:[{id:'o1',dep:'09:10',arr:'12:45',base:3000},{id:'o2',dep:'13:45',arr:'17:20',base:3400},{id:'o3',dep:'17:00',arr:'20:35',base:3900}],back:[{id:'r1',dep:'10:30',arr:'12:45',base:3600},{id:'r2',dep:'18:20',arr:'20:35',base:3200},{id:'r3',dep:'20:10',arr:'22:25',base:3900}]};
 const extras=[{id:'seat',name:'預選座位',price:600,detail:'靠窗／走道座位（示意）'},{id:'bag',name:'托運行李',price:1000,detail:'額外行李（示意）'},{id:'meal',name:'餐點',price:300,detail:'可選餐點（示意）'}];
 const iso=(y,m,d)=>[y,String(m).padStart(2,'0'),String(d).padStart(2,'0')].join('-');
 const nights=(a,b)=>Math.round((Date.parse(b+'T00:00:00Z')-Date.parse(a+'T00:00:00Z'))/86400000);
 const validDates=(mode,a,b)=>!!a&&(mode==='one'||(!!b&&b>=a));
 const flight=(leg,id)=>flights[leg].find(x=>x.id===id);
 const fare=id=>fares.find(x=>x.id===id);
 const airport=code=>airports.find(x=>x.code===code);
 const routes=mode=>mode==='one'?['out']:['out','back'];
 const amount=s=>{let base=0;for(let l of routes(s.mode)){let a=s.selected[l];if(a){base+=(flight(l,a.flight).base+fare(a.fare).add)*s.count}}let tax=routes(s.mode).filter(l=>s.selected[l]).length*450*s.count,add=0;for(let k of Object.keys(s.addons)){let [l,p,id]=k.split(':');if(s.addons[k]&&routes(s.mode).includes(l)&&Number(p)<s.count)add+=extras.find(e=>e.id===id).price;}return {base,tax,add,total:base+tax+add}};
 const dateOffset=(n=0)=>{const d=new Date(); d.setDate(d.getDate()+n);return iso(d.getFullYear(),d.getMonth()+1,d.getDate())};
 const today=()=>dateOffset(0);
 function fresh(){return {mode:'round',origin:'TPE',dest:'KIX',out:dateOffset(13),back:dateOffset(19),count:2,selected:{out:null,back:null},addons:{},people:[],contact:{email:'',phone:''},privacy:false,pay:'credit',terms:false,step:0,leg:'out',activePerson:0,activeAddonLeg:'out',completed:false}}
 return {airports,fares,flights,extras,iso,today,nights,validDates,flight,fare,airport,routes,amount,fresh};
});
