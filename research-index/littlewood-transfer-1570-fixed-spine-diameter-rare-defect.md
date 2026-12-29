# Transfer 1570 — strong chart metric: the rare diameter-three defect

Source [Oracle May29 S3-cont](https://github.com/eliottcassidy2000/math/commit/e865bf222eed8725de27a2f069c0c65ccc82450c), actual1306/raw1307. The reachability proof uses a directed Hamilton spine and covered cuts. Extend it to metric rather than mere reachability. All probabilities below use the labeled fixed-spine chart (independent fair nonconsecutive arc bits), not uniform abstract tournament classes.

## Exact first moment and asymptotic

Let X count ordered pairs (u,v), u≠v, with no directed path of length at most two. For n≥6,
```
E X = (16n²−42n+65)/128 · (3/4)^(n−6).
Pr(X>0)=E X+O(n⁴(5/8)^n).
Pr(X≥2)=O(n⁴(5/8)^n).
```
Conditional on strong connectivity, diameter at least three has the same leading probability. Given this rare event, with probability tending to one the diameter is exactly three and there is just one exceptional ordered pair lacking a two-step path. Its location is asymptotically uniform over ordered pairs in the interior of the spine separated by at least three positions (total variation O(1/n)).

In contrast with the independent all-arcs tournament, the leading defect probability on the fixed-spine chart is smaller by factor 64/81. For the all-arcs model the single-pair probability is (1/2)(3/4)^(n−2), and the same Bonferroni proof works without spine exceptions. This compares distinct sampling models, not a classwise diameter bound.

## Exact marked calculation

Number sites 0,...,n−1, with imposed i+1→i. Let p(u,v) be 1 or 0 on forced arcs, 1/2 on other pairs. Independence of the incident edges gives
```
Pr(E_uv)=(1−p(u,v)) ∏_(w≠u,v) [1−p(u,w)p(w,v)].
```
Below are its values scaled by 128/(3/4)^(n−6). Endpoint column counts how many endpoints belong to {0,n−1}.
```
type                 endpoints0   endpoints1    endpoints2
i<j, distance1          18           27            n/a
i<j, distance2          12           18            n/a
i<j, distance≥3         16           24             36
i>j, distance1 or2       0            0            n/a
i>j, distance≥3         16           12              9
```
For distance 1 or 2 there are two one-endpoint pairs per direction and respectively n−3,n−4 interior pairs. At distance≥3 the respective interior, one-endpoint, both-endpoint counts per direction are (n−4)(n−5)/2,2(n−4),1. The event formula gives the table directly: at a typical interior pair with distance≥3 there are four distinct adjacent sites, two forced blocks and two favorable contacts with probability failure1/2; the remaining n−6 have failure3/4. Adjacent endpoint omissions and the shared distance-two midpoint yield the other entries. Downward distance two has an already forced two-step descent. Summing the counts yields numerator 16n²−42n+65.

For two distinct ordered pairs, discard their endpoints and all sites adjacent to any endpoint (O(1) excluded sites). At any other w, the independent endpoint-contact bits yield joint failure ≤5/8. For disjoint endpoint pairs it is 9/16. For same-role common endpoint, the shared bit is unfavorable with probability 1/2, otherwise both other bits must be unfavorable with probability1/4, giving 5/8. For opposite-role common endpoint the two unfavorable constraints give 1/2. Reversed ordered pairs cannot both lack direct arcs. Different fresh w use disjoint edge bits. Thus joint event probability O((5/8)^n); summing O(n⁴) possibilities gives the displayed Bonferroni and multiple-defect bounds.

A nonstrong fixed-spine chart has an uncovered cut. The union of those events has probability O(2^-n), from cut k costing k(n−k)−1 prescribed chord bits (endpoints dominate). This is negligible against E X, and conditioning on strong changes the displayed first-order probability only by a relative error tending exponentially to zero.

## Diameter three, not a long reachability obstruction

Condition on one possible E_uv. Among at least n−6 external sites not spine-adjacent to u or v, the two independent incident bits are conditioned only against simultaneous favorable directions. Hence the allowed statuses are independent uniform choices of out of u only, into v only, or neither. Call the first two disjoint groups U,V. Uniformly in u,v, each has size at least n/10 except on an exp(−c n) event (elementary binomial Chernoff). The arcs between U and V are not involved in E_uv, and at most n−1 are forced spine arcs. Conditional on their membership, the probability that every U→V contact fails is at most 2^(−n²/100+n). Otherwise a directed three-step path u→a→b→v exists. Thus uniformly over possible marked pairs the conditional failure probability of a three-step path tends exponentially to zero. Summing the weighted bounds and using E X proves that a rare strong diameter defect almost always has distance exactly three, not greater.

Finally, interior pairs of distance≥3 have equal event probabilities and number n²−O(n); all other categories combined carry only O(n) pair masses of comparable size. The multiple-defect probability is exponentially smaller than E X, giving the asserted uniform marked location.

## Exact replay

The direct probability product was checked against the polynomial for n=6..40. Exhaustive chart enumeration n=3..7 (33,866 charts) independently checks every summed first moment and records actual diameter counts. At n=7, 30,773 strong charts, 23,159 with diameter three, 4,440 with diameter greater than three. The finite values are not presented as already asymptotic.
```javascript
function expected(n){const A=(i,j)=>i===j?0:i===j+1?4:j===i+1?0:2;let sum=0n;for(let i=0;i<n;i++)for(let j=0;j<n;j++)if(i!==j){let p=BigInt(4-A(i,j));for(let w=0;w<n;w++)if(w!==i&&w!==j)p*=BigInt(16-A(i,w)*A(w,j));sum+=p}
const den=4n*16n**BigInt(n-2);
if(n>=6){const num=BigInt(16*n*n-42*n+65)*3n**BigInt(n-6), d=128n*4n**BigInt(n-6);if(sum*d!==num*den)throw [n,sum,den]}
return [sum,den]}
function census(n){const e=[];for(let i=0;i<n;i++)for(let j=i+2;j<n;j++)e.push([i,j]);const N=1<<e.length,F=(1<<n)-1;let sum=0n,one=0,multi=0,strong=0,diam3=0,diamMore=0;const pop=x=>{let c=0;while(x){c++;x&=x-1}return c};for(let mask=0;mask<N;mask++){const out=Array(n).fill(0);for(let i=1;i<n;i++)out[i]|=1<<(i-1);for(let k=0;k<e.length;k++){let [i,j]=e[k];if(mask>>k&1)out[i]|=1<<j;else out[j]|=1<<i}
let X=0,D=0;for(let u=0;u<n;u++){let reach=1<<u,steps=0;while(reach!==F){let next=reach;for(let v=0;v<n;v++)if(reach>>v&1)next|=out[v];steps++;if(steps===2)X+=pop(F^next);if(next===reach){if(steps<2)X+=pop(F^next);steps=Infinity;break}reach=next}D=Math.max(D,steps)}sum+=BigInt(X);if(X===1)one++;else if(X>1)multi++;if(D<Infinity){strong++;if(D===3)diam3++;else if(D>3)diamMore++}}
let [p,q]=expected(n);if(sum*q!==p*BigInt(N))throw [n,sum,p,q];return {n,N,sum:String(sum),one,multi,strong,diam3,diamMore}}

for(let n=6;n<=40;n++)expected(n);
for(let n=3;n<=7;n++)console.log(census(n));
```
Independent audit PASS for exact category weights, pair intersection bound, and conditional three-hop argument. No new Lean build claim.

Crosswalk: [old reachability climb](https://github.com/eliottcassidy2000/math/commit/e865bf222eed8725de27a2f069c0c65ccc82450c); [good-cut Walsh clock](https://github.com/eliottcassidy2000/each-problem/commit/2e2870a233f36421e807078407b4601d53e119c4); [literal range-conditioned hook effect](https://github.com/eliottcassidy2000/each-problem/commit/7a1dfda65bfdd5e1b66203d2ab4c791fb8e6a9b6); [good-height condensation](https://github.com/eliottcassidy2000/each-problem/commit/514e78d71234763ebb58c3d2e936f091cd7144a4). These measure different scales: one missing cut costs order 2^-n, whereas a two-step obstruction costs order (3/4)^n, and its rare site pair should be retained rather than projected onto SCC count.
