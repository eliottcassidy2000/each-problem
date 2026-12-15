# Joint ramp schedules certify 633 tolerated misses at width 100,000

Take the unit windows from [Littlewood's eight-phase and greedy certificates](https://github.com/eliottcassidy2000/math/blob/2edf11e0d65e300e841bc7475a9c2179507a1e78/research/gilbreath-seven-prime-wheel-greedy-interior-ramp-packing.md) and the weighted windows from [Riemann's 539 certificate](https://github.com/eliottcassidy2000/math/blob/81b2c2d56e4070be36aace288108d1f823c1e638/research/gilbreath-seven-prime-wheel-weighted-ramp-539-defects.md). Greedily extend the bare schedules on (17,23),(13,29),(19,23). At q=100000, any omitted pair forces at least **634** distinct composite labels when the scale is coprime to 15 and all labels exceed 29. The limiting pair is (23,29). At budgets 634–659, the only pair not excluded by this certificate is (23,29), so at least five of the scale primes still divide s. This is about the selected wheel constraints, not the exact wheel minimum, a witnessed exception, or prime occurrence.

The following are the six weakest pair certificates after combining. All are counts across two disjoint ramps; no arithmetic conditions for distinct wheels are added together.

| Pair | Lower count |
|---|---:|
| 23,29 | 634 |
| 17,19 | 660 |
| 11,29 | 670 |
| 13,23 | 714 |
| 19,29 | 726 |
| 17,29 | 810 |

## Exact combination without double counting

Treat every certificate [l,r] with weight k as a quota requiring k marked positions in that inclusive interval. To find the exact minimum number of marked positions that obey all quotas, process the intervals by ascending right endpoint and, whenever one is short, add the rightmost unused positions in it. Exchange proof: take an optimum containing the marks already selected. If it lacks a newly selected position, replace one of its unused positions in the current interval by the new one. The new position is weakly farther right; every yet-unprocessed interval that contained the old position also contains the new one, and every earlier interval is certified by the already selected positions. Repeat until an optimum contains the entire greedy output; the output is itself feasible. Therefore the result is a lower bound on actual defects and is optimal given just the interval quotas. The greedy quota algorithm can improve disjoint packing in principle (two quota-2 intervals meeting at one site force three, not two). For the limiting six rows above, ordinary weighted disjoint packing of the combined candidates already gives the displayed values. The numeric improvement here is from merging and extending the candidate schedules, not from double counting or assigning an extra gain to overlaps.

## Reproduction

The routine bare is Littlewood's pinned recurrence. Its new intervals at the three listed pairs are checked below one by one, with the weighted input inherited from the separate Riemann replay. Repeating a phase modulo P keeps exactly the same transfer. The reflection rule and the use of the initial q positions on each physical ramp are as in the pinned certificates.
```js

function bare(ps,cap,start=0){
 const P=ps.reduce((a,b)=>a*b,1),N=BigInt(P),one=1n,mask=(one<<N)-one;
 let U=0n;for(let t=P-1;t>=0;t--)U=(U<<one)|BigInt(+ps.every(p=>t%p));
 const sh=Array.from({length:P},(_,v)=>BigInt(2*v%P)),rest=sh.map(x=>N-x);
 let A=Array(P).fill(U),G=Array(P).fill(0n);
 for(let q=1;q<=cap;q++){
  let alive=false,h=(start+q)%P;
  for(let v=0;v<P;v++){
   let a=v+h,b=v-h;if(a>=P)a-=P;if(b<0)b+=P;
   const z=A[a]|A[b],w=(((z<<sh[v])|(z>>rest[v]))&mask)&U;
   G[v]=w;if(w)alive=true;
  }
  if(!alive)return q;[A,G]=[G,A];
 }
 return null;
}

const base=[[7,11,37,48,46,38,35,48,50,37],[7,13,37,37,61,48,35,38,61,48],[7,17,37,38,61,48,35,37,61,48],[7,19,37,48,61,38,35,48,61,37],[7,23,37,48,61,37,35,48,61,38],[7,29,37,37,61,48,35,38,61,48],[11,13,82,62,70,60,82,70,54,70],[11,17,86,77,90,72,83,62,54,60],[11,19,97,72,54,77,83,60,90,62],[11,23,97,60,54,62,83,72,90,77],[11,29,97,62,90,60,83,77,54,72],[13,17,90,151,112,117,102,78,112,88],[13,19,127,126,112,151,102,88,138,78],[13,23,144,88,112,78,102,126,138,162],[13,29,144,78,138,88,102,162,112,126],[17,19,184,173,179,144,226,204,144,163],[17,23,178,191,212,217,237,242,226,153],[17,29,202,303,282,279,300,213,224,304],[19,23,232,259,247,264,229,249,265,242],[19,29,288,280,338,306,317,295,318,280],[23,29,349,338,420,365,377,402,333,468]];
const extra=[[23,29,0,349,428,612],[23,29,1250,338,440,557],[23,29,2501,420,527,649],[23,29,3751,365,471,663],[19,29,0,288,417,516],[19,29,1033,280,332,474],[17,29,0,202,345,427],[19,23,0,232,288,384]];

const dense=[[17,29,7395,[[0,202],[203,457],[458,681],[682,979],[980,1227],[1228,1464],[1465,1748],[1749,1992],[1993,2242],[2243,2548],[2549,2739],[2740,2952],[2953,3218],[3219,3454]]],[19,29,8265,[[0,288],[289,573],[574,840],[841,1102],[1103,1389],[1390,1687],[1688,1986],[1987,2283],[2284,2556],[2557,2850],[2851,3129],[3130,3412],[3413,3696],[3697,4016]]],[23,29,10005,[[0,349],[350,928],[929,1272],[1273,1602],[1603,1963],[1964,2368],[2369,2861],[2862,3280],[3281,3673],[3674,4017],[4018,4414],[4415,4759]]]];

function minimum(Q,W){
 const used=new Uint8Array(Q),T=new Int32Array(Q+1);let total=0;
 const pref=x=>{let n=0;for(;x>0;x-=x&-x)n+=T[x];return n;};
 for(const [l,r,k] of W.sort((x,y)=>x[1]-y[1]||y[0]-x[0])){
  let need=k-(pref(r+1)-pref(l));
  for(let t=r;need>0;t--)if(t<l)throw Error('infeasible');else if(!used[t]){
   used[t]=1;total++;need--;
   for(let u=t+1;u<=Q;u+=u&-u)T[u]++;
  }
 }
 return total;
}
function solve(Q){
 return base.map(([a,b,...L])=>{
  const P=15*a*b,W=[];
  const add=(l,r,k)=>W.push([l,r,k],[P-r-2,P-l-2,k]);
  L.forEach((ell,i)=>{const h=Math.floor(i*P/8);add(h,h+ell,1)});
  for(const [c,d,h,...v] of extra)if(a===c&&b===d)v.forEach((l,j)=>add(h,h+l,j+1));
  for(const [c,d,_,I] of dense)if(a===c&&b===d)for(const [l,r] of I)add(l,r,1);
  const Y=[];
  for(const [l,r,k] of W)for(let t=l>=0?0:P;t+r<Q;t+=P)Y.push([l+t,r+t,k]);
  return [a,b,2*minimum(Q,Y),minimum(P,W)];
 }).sort((a,b)=>a[2]-b[2]);
}

const fresh=[[17,23,5865,[[0,178],[179,353],[354,564],[565,724],[725,924],[925,1146],[1147,1346],[1347,1512],[1513,1714],[1715,1924],[1925,2130],[2131,2310],[2311,2484],[2485,2697]]],[13,29,5655,[[0,144],[145,258],[259,394],[395,534],[535,648],[649,784],[785,924],[925,1038],[1039,1174],[1175,1314],[1315,1428],[1429,1564],[1565,1704],[1705,1818],[1819,1954],[1955,2094],[2095,2208],[2209,2344],[2345,2484],[2485,2598],[2599,2734]]],[19,23,6555,[[0,232],[233,450],[451,690],[691,930],[931,1147],[1148,1420],[1421,1647],[1648,1885],[1886,2138],[2139,2394],[2395,2685],[2686,2929],[2930,3175]]]];
for(const [a,b,P,W] of fresh)for(const [h,e] of W)
 if(bare([3,5,a,b],e-h,h)!==e-h)throw Error([a,b,h,e]);
dense.push(...fresh);
if(String(solve(100000).slice(0,6).map(x=>x[2]))!=="634,660,670,714,726,810")
 throw Error("combined certificate mismatch");
```
