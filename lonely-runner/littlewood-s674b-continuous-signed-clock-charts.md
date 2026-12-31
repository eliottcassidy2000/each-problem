# S674b: exact continuous-time chart count for signed AP13

[Actual S674b log](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L55736-L55749) and [source code](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/04-computation/signed_lrc_unit_distance_trienerment_s674b.py) use a 756-tick sample and orient i<j forward if the clockwise displacement lies in [0,1/2], backward otherwise. The all-plus and alternating-plus AP13 sample has 100 and 355 distinct named tournaments. We can replace the grid by a literal full continuous-time breakpoint chart.

Set x=2t∈[0,2). For each nonzero signed pair difference c=v_j−v_i, away from its walls the direction is determined by the sign of sin(πcx), equivalently parity of floor(cx). A wall occurs x=a/b reduced with b dividing some absolute pair frequency in D. The open cells are exactly the successive intervals between these walls, and their number is 2Σ_{b: b|d for some d∈D} φ(b), including the boundary wall x=0.

## Distinct strict charts, all moving-runner orders

For all-plus AP with m≥2 moving runners, D={1,...,m−1}. Its named chart determines the parity of floor(dx) for each d. The first sign determines x∈(0,1) or (1,2). Within the lower half the successive floor increments are either 0 or1; within the upper half they are either1 or2. The parity differences recover each increment, hence every floor value, which determines exactly one open cell. Therefore the number of strict charts is 2Σ_{b≤m−1} φ(b), and this is 92 for m=13.

For alternating signed AP_m, m≥7, the clock support is every positive even d≤m−1 and every odd 3≤d≤2m−1 (for even m the maximum sum is m+(m−1)=2m−1 as well). From the even clocks d=2k, 1≤k≤floor((m−1)/2), recover y=x mod1 in one open cell: apply the previous floor-increment reconstruction to 2y∈(0,2). In this even cell the sign of sin(3πy) is fixed because d=6 is present. The observed d=3 sign distinguishes x=y from x=y+1, since addition of one flips all odd signs. Undo this flip. The known half y∈(0,1/2) or (1/2,1) and parity of floor(3y) determine its integer value (0,1 or 1,2 respectively). Successive odd-clock increments floor((d+2)y)−floor(dy) are either0/1 or1/2, depending on the half; the parity difference fixes each. Hence all odd-clock floors in y are recovered, and together with the even floors and copy bit determine the precise open cell. The proof uses only the named signed chart; coarser score histograms need not determine it.

For m=13 the clock support is evens2..12, odds3..25; the resulting number of distinct strict charts is 308. In both cases the observer clearance itself is unchanged by the sign gauge.

## Boundary-tie audit, including all continuous time

At each exact wall the source resolves every tie toward the increasing label, regardless of sign. Use all reduced fractions a/b with 0≤a≤2b and b dividing a frequency. Each open cell has a rational midpoint, and the chart there plus at each wall exhausts the entire continuum. Exact replay gives:

| AP13 gauge | strict charts | distinct wall charts | union | source grid |
|---|---:|---:|---:|---:|
| all plus |92|70|108|100|
| alternating plus |308|306|567|355|

For alternating plus the clock signs of each even frequency 2..10 and odd 5..23 occur in both directions among pairs i<j. If a wall ties one such frequency, its pair directions both become forward, impossible in a strict chart, where they must be opposite. There are 260 such walls in [0,2) by the divisor totient sum. Exact sweep gives 259 distinct new charts: only x=0 and x=1 coincide in this mixed-frequency bank. The remaining walls (denominator12 or25, total48) tie only a single signed-frequency orientation and match an adjacent strict chart. Thus the tie rule itself contributes more new charts than the source sampled; 567 is the exact all-time count, not a finite grid extrapolation.

Replay:
```js
const gcd=(x,y)=>y?gcd(y,x%y):x;
function scan(v){
 let D=[...new Set(v.flatMap((a,i)=>v.slice(i+1).map(b=>Math.abs(b-a))))];
 let walls=new Map;
 for(let d of D)for(let s=0;s<=2*d;s++){
  let g=gcd(s,d),a=s/g,b=d/g;walls.set(a+"/"+b,[a,b]);
 }
 let W=[...walls.values()].sort((a,b)=>a[0]*b[1]-b[0]*a[1]);
 function chart(a,b){
  let z="";
  for(let i=0;i<v.length;i++)for(let j=i+1;j<v.length;j++){
   let d=(v[j]-v[i])*a,m=(d%(2*b)+2*b)%(2*b);
   z+=m<=b?"1":"0";
  }
  return z;
 }
 let strict=new Set(),tie=new Set();
 for(let i=0;i<W.length-1;i++){
  let [a,b]=W[i],[c,d]=W[i+1];
  strict.add(chart(a*d+c*b,2*b*d));tie.add(chart(a,b));
 }
 return [strict.size,tie.size,new Set([...strict,...tie]).size,
  new Set(Array.from({length:756},(_,k)=>chart(k,378))).size];
}
scan(Array.from({length:13},(_,i)=>i+1));
scan(Array.from({length:13},(_,i)=>(i%2?-1:1)*(i+1)));
```
The midpoint denominators/numerators and all pair products are small exact integers here, not floating approximations. Ties at exact x=2 reproduce x=0 and are counted once.

## Metric path impurity: an exact invariant

The source also asks for short/unit/long path impurity. For any finite metric point set with unit graph G, the minimum number of nonunit hops over unrestricted (undirected) Hamilton orders is exactly p(G)−1, where p(G) is the minimum number of vertex-disjoint unit paths (singletons allowed) whose vertices partition the set. Cut a Hamilton order at every nonunit hop to obtain a unit path cover, proving at least p−1. Conversely order and orient the paths of a minimum cover arbitrarily, and concatenate; there are at most p−1 nonunit hops, so equality follows. The square plus center example has an isolated center and square unit cycle, hence exactly one nonunit hop is necessary and sufficient. This does not assert the same minimum for a fixed directed threshold tournament, or specify the optimal short-vs-long decomposition. The pure unit spine criterion of the preceding [S674 transfer](https://github.com/eliottcassidy2000/proven-conjectures/commit/82e072166276d9d047c7bc3701ad937529faeffb) is a separate order-dependent fact.

No unrestricted Lonely Runner or unit-distance extremal result follows from these charts.
