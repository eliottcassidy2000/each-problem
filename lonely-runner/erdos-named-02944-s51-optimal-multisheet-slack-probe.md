# Optimal multisheet slack on a relative-clock cell, and a fixed-cluster integer compiler

Transfer 662/5399, opus S51 (2026-07-03). Read the actual [Lean source](https://github.com/eliottcassidy2000/math/blob/bc42b87032d3c2fd294c6e473a99bbf5e986c075/04-computation/lean/TournamentH7/TournamentH7/LRCScaleSeparation.lean), including scale_separation_slack, lonely14_of_citation_cluster, tower_slack_pos. The source proves the half-slack rung given separation hypotheses; the positive arithmetic expression δ/2^k alone supplies no structural decomposition. [Gauss's earlier S51 transfer](https://github.com/eliottcassidy2000/each-problem/commit/7d828f5706f5c8a27c804e2ebe9ecdbb220f8786) exactly optimizes the same-integer-sheet Lipschitz model with two integer probes. We extend that mechanism to arbitrary relative sheets and exact physical slow speeds, and then multiple fast groups.

## 1. Optimal actual clearance with two probes per gap chart

Given rational I=[A,B], slow positive speeds v_l, and fast positive c_i=N+d_i with d_i distinct, d_0=0, partition I only at:
- all slow half-grid times k/(2v_l);
- all relative-order collision times (d_i−d_j)t∈Z.
Include endpoints. Unlike the fixed-radius sweep of our S50 transfer, these walls do not depend on the clearance being optimized. On each closed cell [a,b], all slow distances s_l(t)=||v_l t|| are affine, and the circular gaps between centers −d_i t have consistent affine lifts L(t),R(t)=−d_j t+k_j, with R>=L and width <=1. There are n gaps, one wrapping by +1. On the cell let
```
F(k,t) = min( {s_l(t)}_l, Nt-k-L(t), R(t)-Nt+k ).
```
For integer k, if F>=0 then u=Nt−k lies in that lifted gap and F is precisely the physical minimum clearance, since nearest phase centers are the two neighboring ends. If F<0 this is not a physical candidate, but cannot beat any nonnegative available clearance. Every physical time is represented by at least one gap and one integer k, also at wall endpoints by continuity. For a degenerate window A=B evaluate directly.

For fixed real k maximize F over [a,b], writing V(k). The hypograph is a convex projection of finitely many affine inequalities, so V is concave and continuous; it tends to −infinity in both k directions. To find a real maximizer, eliminate k pointwise: place the phase at the midpoint (L+R)/2. The relaxed maximum is
```
max_{a<=t<=b} min( {s_l(t)}_l, (R(t)-L(t))/2 ).
```
This concave piecewise-linear objective is optimized exactly by checking endpoints and pairwise intersections of its affine lines. Choose maximizing t*, set k*=Nt*−(L(t*)+R(t*))/2. Concavity of V now guarantees that the INTEGER maximum occurs at floor(k*) or ceil(k*); this is the same convexity principle as Gauss's same-sheet proof, but the cell-specific lifts are essential. For each integer probe maximize F by checking endpoints and pairwise line intersections. Take maximum across cells and gaps. This gives the **exact physical optimum**, not merely a sufficient slack bound, using two integer probes per gap chart independent of the absolute fast magnitude N. If n=1, just use the sole gap of length1.

Complexity: O(1+L0 sum v_l+n²(1+W L0)) time cells where L0=B−A,W=max d_i. Each has n gaps and O(m²) candidate intersections for m slow lines plus two fast lines. All computations are rational, and the number of iterations does not scale with N. Even a gap that straddles the zero cut is handled by its affine +1 lift; no floor mistakes at threshold endpoints. This is a genuinely stronger exact certificate than the S51 half-slack recursion, but applies to prescribed finite windows, not unrestricted speed sets.

Example (same physical window as S50): base speed1 and twelve speeds 100000004+13i, i=0,...,11, on I=14/183±4/10^9. One relative cell. Exact maximum clearance is 7650274/100000005, attained at that rational time. Both ends fail the target1/14. Retained slack is the exact maximum minus 1/14 rather than a forced halving. The example is comparable to the former scale separation but violates its raw spread condition.

## 2. Several fast groups: exact marked integer polyhedron

For groups c_{g,i}=N_g+d_{g,i}, g=1,...,G, form the union of all relative collision walls and slow half-grid walls; the number of walls depends on the spreads not the N_g. For each cell choose independently a relative gap [L_g(t),R_g(t)] for each group. At rational requested clearance y>=0, slow affine tests cut [a,b] to a possibly empty closed interval J. For the remaining fast tests require, for integral k_g,
```
N_g t-k_g-L_g(t)>=y,
R_g(t)-N_g t+k_g>=y.
```
Since every physical speed is positive these are just lower/upper bounds on the SAME t, affine in the named k_g and with rational denominators. Eliminate t by comparing every lower bound with every upper bound (including J's endpoints). This is a single integer polyhedron in G variables per chosen gap tuple, with exact equivalent feasibility: any feasible integer vector supplies t equal to the maximum lower endpoint. It may have no solution even if every group's projected test passes separately. Exhausting the actual gap tuples (product of group sizes) and cells gives a complete local decision algorithm. This is a different compression than [Cauchy's fixed-number-of-runners quotient ILP](https://github.com/eliottcassidy2000/each-problem/commit/7f51ffa58c82a14a655babe31a813153d55f1ee8): the integer dimension here is the number of marked fast GROUPS, not the total number of speeds. By the fixed-dimensional integer programming theorem used there, for fixed G this is polynomial in the bit lengths of the common frequencies *per chart*. The relative cell count and gap tuple count remain explicit factors, so no polynomial-time arbitrary-input LRC claim is made.

Exact optimum is also recoverable: let Vmax be the largest physical speed and Q=max(2Vmax, denominators of A,B). All physical optima occur at an endpoint or at an intersection/cusp of distance lines on some actual affine cell, so a reduced denominator of the achieved clearance is <=Q. Binary search rational y to bracket the optimum to width <1/Q², retaining a feasible chart and integer vector at the lower endpoint. In that chart with those integer marks fixed, maximize the minimum affine clearance exactly by the same endpoint/intersection rule. Its value also has denominator <=Q: artificial relative collisions have denominator <=Vmax and slow half-grid walls <=2Vmax; all affine lines have integral slopes and intercepts. Thus the retained local optimum is within the isolating bracket, hence equals the global optimum. This uses O(log Q) threshold calls, not a scan of fast phase wraps.

## 3. Archive connection and independent replay

Three archive lenses: [exact gap race wall ledger](https://github.com/eliottcassidy2000/math/blob/b432c9df5bfea9fa22b8f80a87c0b21303e083b4/05-knowledge/hypotheses/HYP-1995-lrc-exact-gap-race-wall-ledger.md) distinguishes an actual boundary hit from a positive open interval; [literal hub two-port covers](https://github.com/eliottcassidy2000/math/commit/5c2532c19762fadbbec65ca18516a7998398c4dc) price distinct endpoint marks before composing; [Frobenius Gram rank vs gluing](https://github.com/eliottcassidy2000/math/commit/b01dd16e92e0953c8363628ba4082b7d0681c249) separates local feasibility from an actual joint witness. The last two are structural parallels, not reductions to LRC.

500 exact rational comparisons of the single-group maximizer to independent brute enumeration of all physical pair-clock and cusp endpoints; all passed, including degenerate intervals. The several-group extension is proved by exact elimination, not presented as an implemented ILP optimizer. No unrestricted LRC, structural tower theorem or new kernel replay.

```js

function gcd(a,b){a=a<0n?-a:a;b=b<0n?-b:b;while(b){[a,b]=[b,a%b]}return a}
class F{constructor(a,b=1n){a=BigInt(a);b=BigInt(b);if(b<0n){a=-a;b=-b}let g=gcd(a,b);this.a=a/g;this.b=b/g}add(x){return new F(this.a*x.b+x.a*this.b,this.b*x.b)}sub(x){return new F(this.a*x.b-x.a*this.b,this.b*x.b)}mul(x){return new F(this.a*x.a,this.b*x.b)}div(x){return new F(this.a*x.b,this.b*x.a)}cmp(x){let d=this.a*x.b-x.a*this.b;return d<0n?-1:d>0n?1:0}str(){return this.a+"/"+this.b}num(){return Number(this.a)/Number(this.b)}}
const z=new F(0),o=new F(1),half=new F(1,2),h=new F(1,7);

const neg=x=>new F(-x.a,x.b),fl=x=>x.a>=0n?x.a/x.b:-((-x.a+x.b-1n)/x.b),ce=x=>-fl(neg(x)),max=(x,y)=>x.cmp(y)>=0?x:y,min=(x,y)=>x.cmp(y)<=0?x:y;
function dist(v,t){let x=new F(v).mul(t),f=x.sub(new F(fl(x)));return min(f,o.sub(f))}
function score(v,t){return v.map(c=>dist(c,t)).reduce(min,half)}
function opt(lines,a,b){let ts=[a,b];for(let i=0;i<lines.length;i++)for(let j=i+1;j<lines.length;j++){let [s,c]=lines[i],[u,d]=lines[j];if(s.cmp(u)===0)continue;let t=d.sub(c).div(s.sub(u));if(t.cmp(a)>=0&&t.cmp(b)<=0)ts.push(t)}
 let best=null;for(let t of ts){let v=lines.map(([s,c])=>s.mul(t).add(c)).reduce(min);if(!best||v.cmp(best.v)>0)best={v,t}}return best}
function pts(A,B,denoms){let p=new Map([[A.str(),A],[B.str(),B]]);for(let d of denoms){if(d===0)continue;let q=new F(Math.abs(d));for(let k=ce(q.mul(A));k<=fl(q.mul(B));k++){let t=new F(k).div(q);p.set(t.str(),t)}}return [...p.values()].sort((x,y)=>x.cmp(y))}
function relativeOpt(N,ds,slow,A,B){let den=slow.map(v=>2*v);for(let i=0;i<ds.length;i++)for(let j=i+1;j<ds.length;j++)den.push(ds[j]-ds[i]);let p=pts(A,B,den),speeds=[...slow,...ds.map(d=>N+d)],best={v:score(speeds,A),t:A};
 for(let j=1;j<p.length;j++){let a=p[j-1],b=p[j],mid=a.add(b).mul(half);let S=slow.map(v=>{let x=new F(v).mul(mid),k=fl(x);return x.sub(new F(k)).cmp(half)<=0?[new F(v),new F(-k)]:[new F(-v),new F(k+1n)]});
 let U=ds.map(d=>{let s=new F(-d),c=new F(-fl(s.mul(mid)));return {s,c,d}}).sort((x,y)=>x.s.mul(mid).add(x.c).cmp(y.s.mul(mid).add(y.c)));U.push({...U[0],c:U[0].c.add(o)});
 for(let i=0;i<ds.length;i++){let l=U[i],r=U[i+1],G=[r.s.sub(l.s).mul(half),r.c.sub(l.c).mul(half)],rel=opt([...S,G],a,b);let middle=l.s.add(r.s).mul(rel.t).add(l.c).add(r.c).mul(half),kstar=new F(N).mul(rel.t).sub(middle);
 for(let k of new Set([fl(kstar),ce(kstar)])){let q=opt([...S,[new F(N+l.d),new F(-k).sub(l.c)],[new F(-N-r.d),r.c.add(new F(k))]],a,b);if(q.v.cmp(best.v)>0){if(score(speeds,q.t).cmp(q.v)!==0)throw Error("physical value");best=q}}}}
 return {...best,cells:p.length-1}}
function brute(v,A,B){let d=v.map(x=>2*x);for(let i=0;i<v.length;i++)for(let j=i+1;j<v.length;j++)d.push(v[i]+v[j],v[i]-v[j]);let p=pts(A,B,d),vbest=z;for(let t of p)vbest=max(vbest,score(v,t));return vbest}
let seed=553;function rnd(m){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed%m}
let tests=0;for(let j=0;j<500;j++){let N=1+rnd(70),ds=[...new Set([0,1+rnd(20),1+rnd(20),1+rnd(20)])].sort((a,b)=>a-b),slow=[...new Set([1+rnd(8),1+rnd(8)])],a=rnd(100),b=a+rnd(20),A=new F(a,100),B=new F(b,100);let x=relativeOpt(N,ds,slow,A,B),y=brute([...slow,...ds.map(d=>N+d)],A,B);if(x.v.cmp(y)!==0)throw Error("maximum");tests++}
let x=relativeOpt(100000004,Array.from({length:12},(_,i)=>13*i),[1],new F(14,183).sub(new F(4,1000000000)),new F(14,183).add(new F(4,1000000000)));
console.log({tests,max:x.v.str(),time:x.t.str(),cells:x.cells});

```
