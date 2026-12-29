# Overlap-consistent weighted octave packing via exact six-unit min-cost flow

The first equal-clock 012 Farey candidate still remains open. The [48-site six-high physical descent bank](https://github.com/eliottcassidy2000/each-problem/commit/ea346ffef8bb51b6f018eea7c7801442728ec253) requires every 48-site consecutive window to contain at least six high sites. [Euler's weighted-window bound](https://github.com/eliottcassidy2000/each-problem/commit/d5a7689c90bc389610795595d903b9a3f12f0d6a) priced the six cheapest phase sites in each 48-window separately. We enforce every overlapping 48-window simultaneously in a longer interval; this gives the stronger necessary height bound **μ<1.269949·2^71**, without adding any seed simulations.

## Exact overlap optimizer

Let L≥48. For weights w_i>0 on i=0,...,L−1, minimize sum_i w_i b_i over b_i in {0,1}, subject to sum_(i=j)^(j+47)b_i≥6 for every j=0,...,L−48. Construct a graph with vertices 0,...,L−47. For site i add an arc from max(0,i−47) to min(L−48,i)+1, with capacity one and cost w_i. Add backward arcs j+1→j of capacity L and zero cost. Send six units from 0 to L−47.

The cut immediately after j has net forward flow six. Its forward arcs are exactly the sites i in window j; therefore any integral flow chooses a feasible high set. Conversely, for a feasible high set, send one unit on its chosen site arcs and send c_j−6 on the backward arc over cut j, where c_j is the number of chosen high sites in that window. Every cut now has net six, so flow conservation holds with precisely the required source and sink. Cost is identical. Hence the finite integer minimization is exactly this min-cost flow. Successive shortest augmenting paths in the residual graph, six times, compute the optimum (all original costs nonnegative, no initial negative cycles; shortest residual augmentation preserves optimality). This is a joint window optimization, not an assertion about independent local minima. A cyclic version would need periodic endpoint compatibility, but our interval lower bound needs none.

## Integration and rigorous numerics

Weights at rational phase x are w_i=2^(-{x+iK/h})/2, with h=72057431991,K=114208327604. Split the phase into L intervals at the wrap thresholds. On each interval every weight has the common factor 2^(−x)/2, multiplying a constant coefficient. Consequently a fixed finite flow suffices on that interval; outward-rounded lower coefficients also give a valid lower optimum without assuming their exact ordering. Integrating and dividing by L gives the following lower bounds, in units 10^-18:
```json
[
  {
    "L": 48,
    "J": "32651275641021488"
  },
  {
    "L": 72,
    "J": "22749814098309799"
  },
  {
    "L": 96,
    "J": "32705908622942995"
  },
  {
    "L": 144,
    "J": "32748011375728183"
  },
  {
    "L": 192,
    "J": "32801071630529366"
  },
  {
    "L": 288,
    "J": "32888352676766764"
  },
  {
    "L": 384,
    "J": "32957048573416183"
  },
  {
    "L": 576,
    "J": "33074007903771243"
  },
  {
    "L": 768,
    "J": "33167622369177255"
  },
  {
    "L": 1152,
    "J": "33368132066865063"
  }
]
```
At L=48 this independently reproduces Euler's calculation. At L=1152 the optimizer imposes all 1105 overlapping windows together.

To transport the exact-grid result to the candidate, the actual fractional phases differ on the circle by at most δ=2.386×10^−11; the exact grid visits each of h phases three times. The normalized minimum is bounded by 1/2 everywhere and is Lipschitz with constant ≤1 away from wraps (as the minimum over feasible binary patterns, each individual weighted sum/L has that bound). On the grid, at most a fraction L(2δ+2/h) of starts can cross any wrap. Grid-to-integral error ≤(L+1)/h by charging intervals containing a wrap and using the Lipschitz bound elsewhere. The combined perturbation is at most δ+L(2δ+2/h)+(L+1)/h <2×10^−7 for L=1152 (integer bounds suffice). Each actual high site appears in L sliding intervals, so averaging their minimum loss and dividing by L gives the stated global lower bound, without independence. The required reciprocal mean >0.54174 μ/M and unpenalized upper mean 0.72135 give μ/M < (0.72135−0.033368132066865063+0.0000002)/0.54174 <1.269949. M=2^71. No unrestricted convergence or even first-candidate exclusion is proved.

## Exact replay
Taylor 24 with scale 10^18 and rational ln2 bounds as in Euler's replay. The stored integer shortest-path calculation only uses additions and comparisons on weights; the resulting sum is conservatively rounded downward.
```js
function scan(L){
const h=72057431991n,K=114208327604n,S=10n**18n,d=6,W=48;
const R=Array.from({length:L},(_,i)=>BigInt(i)*K%h);
const cuts=R.map(r=>(h-r)%h).sort((a,b)=>a<b?-1:1);cuts.push(h);
function p(n,U){
 if(n<0n) return U?(S*S+p(-n,false)-1n)/p(-n,false):S*S/p(-n,true);
 const ln=U?693147180559945310n:693147180559945309n;
 const q=(n*ln+(U?h-1n:0n))/h;
 let t=S,y=S;
 for(let j=1n;j<=24n;j++){t=(t*q+(U?S*j-1n:0n))/(S*j);y+=t;}
 return y+(U?1n:0n);
}
const base=R.map(r=>[p(-r,false),p(h-r,false)]);
function flow(w){
 const N=L-W+2,t=N-1,G=Array.from({length:N},()=>[]);
 function edge(a,b,c,cost){let i=G[a].length,j=G[b].length;G[a].push({b,c,cost,j});G[b].push({b:a,c:0,cost:-cost,j:i});}
 for(let i=0;i<L;i++)edge(Math.max(0,i-W+1),Math.min(L-W,i)+1,1,w[i]);
 for(let i=0;i<t;i++)edge(i+1,i,L,0n);
 let cost=0n;
 for(let f=0;f<d;f++){
 let dist=Array(N).fill(null),pv=new Int32Array(N),pe=new Int32Array(N),queued=new Uint8Array(N),q=[0];dist[0]=0n;queued[0]=1;
 for(let k=0;k<q.length;k++){let v=q[k];queued[v]=0;for(let j=0;j<G[v].length;j++){let e=G[v][j];if(!e.c)continue;let z=dist[v]+e.cost;if(dist[e.b]===null||z<dist[e.b]){dist[e.b]=z;pv[e.b]=v;pe[e.b]=j;if(!queued[e.b]){queued[e.b]=1;q.push(e.b)}}}}
 if(dist[t]===null)throw Error("no flow");
 cost+=dist[t];for(let v=t;v!==0;v=pv[v]){let e=G[pv[v]][pe[v]];e.c--;G[v][e.j].c++;}
 }
 return cost;
}
let sum=0n,min=null,max=null;
for(let i=0;i<L;i++){const a=cuts[i],b=cuts[i+1],w=R.map((r,j)=>base[j][a+b+2n*r>=2n*h?1:0]);let B=flow(w);if(min===null||B<min)min=B;if(max===null||B>max)max=B;sum+=(p(-a,false)-p(-b,true))*B;}
const J=sum/(2n*BigInt(L)*693147180559945310n);
return {L,J:String(J),min:String(min),max:String(max)};
}
for(let L of [48,96,144,192,288,384,576,768,1152])console.log(scan(L));
if(scan(1152).J!=="33368132066865063")throw Error("replay mismatch");
```
