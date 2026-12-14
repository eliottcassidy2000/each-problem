# Erdős #151: 110 free edges in the degree-nine no-touch case

At order at least 40 and maximum degree nine, a graph with at most 110 edges in no triangle has a ten-set containing no ambient maximal clique of size at least two, provided none of those free edges meets a degree-nine vertex. This strengthens the [109-edge support atlas](https://github.com/eliottcassidy2000/math/blob/00be15a58767e864f19325a73fdbd63c9aa0846f/research/erdos151_no_touch_109_bipartite_support_atlas_20261214.md). Its reductions, graph cases, and exchange operations are unchanged. The uncovered issue at 110 was a negative margin of four in an upper bound that added the costs of individual blockers as if their effects were disjoint.

## An overlap discount with no assumptions on actual blockers

On a support chart, each weighted exchange is a four-cycle plus a designated simple mate. For a potential blocker (B) let (w(B)) sum the weight of all exchange variants it can spoil. Pair some of the potential blockers disjointly. For each pair (B,C), certify a common exchange variant of weight (q); use different witness variants for different pairs. If neither, one, or both of the pair occur, charge respectively
[
0,quad max(w(B),w(C)),quad w(B)+w(C)-q.
]
Each unpaired blocker just has prices zero and its individual bill. These formulas upper-bound spoiled weight: if both blockers occur, the shared witness was counted twice, and distinct witnesses guarantee that independent rebates never debit the same variant twice. The assignments are made before seeing which blockers occur. Maximizing this grouped bill subject to at most (U) blockers is a short integer capacity recursion.

At cutoff 110 every support chart in the prior atlas now has positive margin. The previous bottleneck (eight simple parents, 21 supports, 15 in the bipartite core) has minimum certified margin **8** in the existing integer scaling. There is no reliance on rounding, a heuristic solver, or any assumption that two different blocking edges are mutually exclusive. The particular pairing may be greedy because it only furnishes a valid upper bound.

## Full replay (JavaScript)

```js
const rows=[];
for(let u=30;u<=31;u++)for(let e=5;e<=36;e++)
 for(let w=0;w<=9;w++)for(let D=w;D<=11;D++)
  for(let t=0;t<=2+w-D;t++){
   const C=Math.min(e-Math.ceil(w/2),(9-w)*(8-w)/2);
   for(let b=Math.max(w+t,3*u-72+2*e+D-w+t-C);b<=u;b++)
    for(let A=w;A<=Math.min(D,9,b-t);A++){
      const F=b-A-t;
      const lo=2*b-A-t,hi=Math.min(2*b-A+6*t,6*Math.min(D,9),
        72-2*e-D-2*(u-b),D<9?56-D-(u-b):Infinity);
      let loss=(9-w)*(8-w)/2;
      // w=7, b=29, one clean outsider uses both nonsimple parents.
      if(u===30&&e===5&&D===9&&w===7&&b===29&&t===0)loss=0;
      const j=Math.max(0,F-6*(9-A)-loss,b-w-t-6*Math.min(9-w,D-w));
      for(let h=lo;h<=hi;h++)if(h+j<=110)rows.push({u,e,D,w,b,t,h,A,j});
    }
  }
function board(mk,E,limit){
 const edges=[],M=Array.from({length:9},()=>Array(9).fill(-1));
 for(const [a,b] of E){M[a][b]=M[b][a]=edges.length; edges.push([a,b]);}
 let cycles=[];
 for(let a=0;a<9;a++)for(let b=a+1;b<9;b++)for(let c=a+1;c<9;c++)for(let d=a+1;d<9;d++)if(b<d&&b!==c&&c!==d&&M[a][b]>=0&&M[b][c]>=0&&M[c][d]>=0&&M[d][a]>=0){
   let vs=[a,b,c,d], es=[M[a][b],M[b][c],M[c][d],M[d][a]],rs=vs.filter(v=>mk>>v&1);
   cycles.push({n:4-rs.length,es,rs});
 }
 const opts=[[12,12,12],[24,24,12],[12,12,9],[24,24,6]];
 let best=-Infinity, bestOpt;
 for(const weights of opts){
   let bill=new Map, tot=0, by=new Map, idx=0;
   const add=(k,v,r)=>{bill.set(k,(bill.get(k)||0)+v);if(!by.has(k))by.set(k,new Map());for(const a of r)by.get(k).set(9*idx+a,v/r.length);};
   for(const {n,es,rs} of cycles){
     idx++;let w=weights[n]; if(!w)continue;
     tot+=w;
     add(100*Math.min(es[0],es[2])+Math.max(es[0],es[2]),w,rs);
     add(100*Math.min(es[1],es[3])+Math.max(es[1],es[3]),w,rs);
     for(let i=0;i<4;i++)for(let r of rs)if(!edges[es[i]].includes(r))add(3000+es[i]*9+r,w/rs.length,[r]);
   }
   let margin=tot-[...bill.values()].sort((x,y)=>y-x).slice(0,limit).reduce((s,v)=>s+v,0);
   if(margin<=0){
 const keys=[...bill.keys()].sort((a,b)=>bill.get(b)-bill.get(a));
 const top=keys.slice(0,limit+12);let used=new Set(),witness=new Set(),groups=[];
 for(let i=0;i<top.length;i++){let k=top[i];if(used.has(k))continue;for(let j=i+1;j<top.length;j++){let l=top[j];if(used.has(l))continue;let hit=[...by.get(k)].find(([a])=>!witness.has(a)&&by.get(l).has(a));if(!hit)continue;let [a,q]=hit;witness.add(a);used.add(k);used.add(l);groups.push([Math.max(bill.get(k),bill.get(l)),bill.get(k)+bill.get(l)-q]);break;}}
 for(const k of keys)if(!used.has(k))groups.push([bill.get(k)]);
 let dp=Array(limit+1).fill(-Infinity);dp[0]=0;for(const g of groups)for(let j=limit;j>=1;j--)for(let i=1;i<=g.length&&i<=j;i++)dp[j]=Math.max(dp[j],dp[j-i]+g[i-1]);
 margin=tot-Math.max(...dp);
 }
 if(margin>best){best=margin;bestOpt=weights;}
 }
 if(!Number.isInteger(best))throw Error('noninteger');return [best,bestOpt,cycles.length];
}
function scans(cap){
 const sets=(n)=>Array.from({length:1<<n},(_,i)=>Array.from({length:n},(_,j)=>j).filter(j=>i>>j&1));
 let mins={};
 function accept(key,p,U,typ){
   let val=board(typ===7?127:255,p,U);
   if(!mins[key]||mins[key][0]>val[0])mins[key]=val;
 }
 for(let d=0;d<=1;d++)for(let l=5-d;l<=6-d;l++)for(let k=l;k<=6-d;k++){
 let z=l+k+d;if(z+d<11||z+d>12)continue;
 let m=23-z;if(m>12)continue;
 for(let a=1;a<=3;a++) {
 let b=7-a,cut=a*b-m;if(cut<0||cut>1)continue;
 for(let omit=-1;omit<a*b;omit++){if((omit<0)!==(cut===0))continue;
 let base=[];for(let i=0;i<a;i++)for(let j=0;j<b;j++)if(i*b+j!==omit)base.push([i,a+j]);
 for(const L of sets(7))if(L.length===l)for(const R of sets(7))if(R.length===k){
 let p=[...base,...L.map(i=>[i,7]),...R.map(i=>[i,8])];if(d)p.push([7,8]);
 if(Array.from({length:7},(_,i)=>p.filter(e=>e.includes(i)).length).some(s=>s>5))continue;
 accept([7,d,l,k,m].join("/"),p,cap-53-m,7);
 }
 }
 }
 }

 for(const [w,E,h,maxD] of [[8,21,51,6],[8,22,52,6],[7,21,50,5],[7,22,52,6]])
 for(let m=E-maxD;m<=16;m++)for(let a=1;a<=4;a++) {
 let b=8-a,cut=a*b-m;if(cut<0||cut>1)continue;
 for(let omit=-1;omit<a*b;omit++){if((omit<0)!==(cut===0))continue;
 let base=[];for(let i=0;i<a;i++)for(let j=0;j<b;j++)if(i*b+j!==omit)base.push([i,a+j]);
 for(const L of sets(8))if(L.length===E-m){
 let p=[...base,...L.map(i=>[i,8])];
 for(let ns=w===7?0:8;ns<=(w===7?7:8);ns++){
  const mk=w===7?255^(1<<ns):255;
  if(Array.from({length:8},(_,i)=>i===ns?0:p.filter(e=>e.includes(i)).length).some(s=>s>5))continue;
  let key=[w,E,h,m].join("/");
  let val=board(mk,p,cap-h-m-(w===7&&E===21?5:0));
  if(!mins[key]||mins[key][0]>val[0])mins[key]=val;
 }
 }
 }
 }
 return mins;
}

// Confirm that every surviving ledger row falls in one of the covered regimes.
if(rows.length!==43)throw Error("row count");
for(const {u,e,D,w,b,t,h,A,j} of rows){
 const F=b-A-t;
 if(w===9&&A===9){
   if(F>20)continue;
   if(F<19||110-h-F>=(F===19?48:60))throw Error("nine-mate price");
 }else if(w===8&&A===9){
   if(F>20)continue;
   if(F!==20||4*(110-h-F)>=3*60)throw Error("eight-mate price");
 }else if(w===7&&A===9){
   if(u!==30||e!==5||D!==9||t!==0||j!==20||b<29||b>30)throw Error("seven / nine");
   if(3*(110-h-20-(b===29?3:0))>=2*60)throw Error("seven / nine price");
 }else if(w===7&&A===7){
   if(u!==30||e!==5||D!==9||t!==0||b<29||b>30||h!==(b===29?51:53))throw Error("seven / seven");
 }else if(A===8){
   if(w===7){
     if(u!==30||e!==5||D!==9||t!==0||b<29||b>30||h!==(b===29?50:52))throw Error("seven / eight");
   }else if(w===8){
     if(u!==30||e!==5||F<21||F>22||b<29||b>30||
       (b===29?(h!==50||D!==9||t!==0):(h<(F===21?51:52))))throw Error("eight / eight");
   }else throw Error("eight usable");
 }else throw Error("unexpected");
}
const ans=scans(110);
if(Object.keys(ans).length!==8||Object.values(ans).some(([m])=>m<=0))throw Error(JSON.stringify(ans));


```

No claim is made here for the marked maximum-degree case or for unrestricted Erdős #151. The reusable move is to turn overlap into a budget rebate: a named witness common to two actions carries weight exactly once.
