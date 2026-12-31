# Relative-gap cell integer sweep: exact local scale separation without a magnitude scan

Transfer 661/5399, opus S50 (2026-07-03). Actual [LRCScaleSeparation.lean](https://github.com/eliottcassidy2000/math/blob/3e02cffd49647c32b13023004b047bba1c7c290b/04-computation/lean/TournamentH7/TournamentH7/LRCScaleSeparation.lean) and [reflection](https://github.com/eliottcassidy2000/math/blob/3e02cffd49647c32b13023004b047bba1c7c290b/07-reflections/the-renormalization-core-formalized-the-free-sweep-is-an-explicit-witness-opus-20260703.md) read. Its theorem assumes base slack, a full fast-phase sweep, small raw spread and a nonnegative window. The reflection incorrectly calls its explicit witness irrational: (ceil(N(t0−η)−1/14)+1/14)/N = (14k+1)/(14N) is ALWAYS rational, even for irrational t0. Its reduced denominator is 14N/gcd(14k+1,N). It may escape a bounded denominator bank, not rationality itself. This distinction does not invalidate the actual Lean theorem.

Our [previous centered sweep](https://github.com/eliottcassidy2000/each-problem/commit/427df4dc5ef7044eef5deb6392936043662cc765) gives a useful explicit sufficient nearest-phase bound. This note removes both the full-period and uniform raw-spread conditions for a **specified** base-clear rational interval by an exact relative-clock compiler.

## 1. Fixed relative cell theorem

Let I=[A,B] be a rational closed time interval on which every slow/base speed clears radius h∈(0,1/2), h rational. Fast speeds are positive integers c_i=N+d_i, with N>0, min d_i=0, distinct d_i (duplicate speeds can be dropped). Put W=max d_i. The fast group clears at t iff the phase u=Nt modulo 1 avoids the open arcs of radius h about x_i(t)=−d_i t mod1. Sort these centers circularly. A gap with cyclic endpoints x_i,x_j gives exactly the closed admissible arc from x_i+h to x_j−h, provided the gap length is >=2h. This allows isolated equality endpoints.

Partition I at all
```
(d_i−d_j)t ∈ Z, Z+2h, Z−2h  (i≠j).
```
These times include every order collision, every crossing of the chosen zero cut (d_0=0), and every gap threshold crossing. Include A,B. At any open time cell (a,b) each cyclic gap has consistent affine lifts x_i(t)=−d_i t+k_i, x_j(t)=−d_j t+k_j, where the wrap gap adds 1 to the second lift. Its status gap>=2h is constant, including the case of equality across a cell. Test all time-cell endpoints directly (this also covers any threshold equality isolated in time).

For each admissible gap on an open cell take its closure and write
```
alpha(t)=k_i+h−d_i t, beta(t)=k_j−h−d_j t
```
so alpha<=beta throughout the closed cell. Physical alignment is equivalent to an integer k in [Nt−beta(t),Nt−alpha(t)]. Both boundaries increase because N+d_i,N+d_j>0. The union of these nonempty intervals over a closed cell is exactly [Na−beta(a),Nb−alpha(b)], by continuity (for example linear interpolation of the endpoints). Thus the exact existence test is
```
ceil((N+d_j)a−k_j+h) <= floor((N+d_i)b−k_i−h).
```
Pick k equal to the left ceiling. The actual time set for this chart and integer is
```
[max(a,(k+k_i+h)/(N+d_i)), min(b,(k+k_j−h)/(N+d_j))].
```
It is nonempty by the integer test. Select the lower endpoint, which is rational and passes the original base and cluster. No future approximation, irrational search or enumerating fast phase wraps is needed. Exact completeness follows from the circle-gap equivalence, the cell partition, and direct checks at walls. If one wants positive measure, test strict interior length rather than just the closed existence case.

## 2. Complexity by difference, not by absolute magnitude

For each difference d, an interval of length L=B−A has at most 3(dL+2) interior candidate walls. Hence O(n²(1+W L)) walls; each cell can be checked by sorting n relative centers and scanning gaps. Rational endpoints, sorting, ceiling and floor use arithmetic whose bit lengths depend logarithmically on N, not linearly. Thus at fixed relative spread and interval, the number of tests is INDEPENDENT of how large the common fast frequency N becomes. This is a local compiler, not an absolute finite bound on all possible relative spreads. For large W L one still pays for real relative-order changes. It also works for translated intervals not containing zero, and for arbitrary speed sets split into multiple base-clear windows by running it on each.

Concrete resonant example: base speed 1 at t0=14/183, I=[14/183−4/10^9,14/183+4/10^9], twelve fast speeds N+13i for i=0,...,11, N=100000004. The base clears 1/14 throughout I. Both endpoints fail the fast bank. The relative partition has only ONE cell; the exact compiler returns t=107103977/1400002058. Every fast speed clears by integer residue checks. Note N times the width is about 0.8 (<1) and W B > 10, so both of the original full-sweep/small-span sufficient tests miss this window. The certificate works because actual relative phases, not raw spread times t, fit an admissible moving gap.

## 3. Independent replay and scope

500 broad rational windows (496 yes,4 no), 1000 tighter windows (825 yes,175 no); checked against independent enumeration of all actual fast-speed h-band endpoints. The interval proof establishes all heights; the tests cover finite cases and the exact resonant example.

Three archive lenses: [row versus range dual reads](https://github.com/eliottcassidy2000/math/commit/8ca4adba6fdc2dad65062bbc6e4d0cc36e16fe62) motivates the relative-frequency register rather than the absolute one, [good-set dilation](https://github.com/eliottcassidy2000/math/commit/cbda08899bce07127e54b6ae1302553c1259a65c) distinguishes whole-circle invariance from a marked interval, [same-frame integral height](https://github.com/eliottcassidy2000/math/commit/c32339b42f1c827212b5e5b6be84154a300d83fd) warns that a congruence approximation alone cannot certify an actual lift. Compare [Gauss's physical alignment locus](https://github.com/eliottcassidy2000/each-problem/commit/c2ac3d004dee6d781aa33417f1c555e01ff5f4e5), which recovers a discrete set of exact aligned t; this compiler tests whole intervals and does not require exact alignment. No unrestricted LRC theorem, new Lean replay or absolute tail cutoff is asserted.

```js

function gcd(a,b){a=a<0n?-a:a;b=b<0n?-b:b;while(b){[a,b]=[b,a%b]}return a}
class F{constructor(a,b=1n){a=BigInt(a);b=BigInt(b);if(b<0n){a=-a;b=-b}let g=gcd(a,b);this.a=a/g;this.b=b/g}add(x){return new F(this.a*x.b+x.a*this.b,this.b*x.b)}sub(x){return new F(this.a*x.b-x.a*this.b,this.b*x.b)}mul(x){return new F(this.a*x.a,this.b*x.b)}div(x){return new F(this.a*x.b,this.b*x.a)}cmp(x){let d=this.a*x.b-x.a*this.b;return d<0n?-1:d>0n?1:0}str(){return this.a+"/"+this.b}num(){return Number(this.a)/Number(this.b)}}
const z=new F(0),o=new F(1),half=new F(1,2),h=new F(1,7);

const neg=x=>new F(-x.a,x.b),fl=x=>x.a>=0n?x.a/x.b:-((-x.a+x.b-1n)/x.b),ce=x=>-fl(neg(x)),max=(x,y)=>x.cmp(y)>=0?x:y,min=(x,y)=>x.cmp(y)<=0?x:y;
const rad=new F(1,14),two=rad.add(rad);
function safe(v,t){return v.every(c=>{let a=new F(c).mul(t),f=a.sub(new F(fl(a)));return min(f,o.sub(f)).cmp(rad)>=0})}
function relative(N,ds,A,B){let points=new Map([[A.str(),A],[B.str(),B]]),n=ds.length;
 let put=x=>{if(x.cmp(A)>=0&&x.cmp(B)<=0)points.set(x.str(),x)};
 for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){let d=new F(ds[j]-ds[i]);for(let h of [z,two,neg(two)]){for(let k=ce(d.mul(A).sub(h));k<=fl(d.mul(B).sub(h));k++){put(new F(k).add(h).div(d))}}}
 let ts=[...points.values()].sort((a,b)=>a.cmp(b)),v=ds.map(d=>N+d);for(let t of ts)if(safe(v,t))return {t,cells:ts.length-1};
 for(let i=1;i<ts.length;i++){let a=ts[i-1],b=ts[i],mid=a.add(b).mul(half);
 let u=ds.map(d=>{let s=new F(-d),c=new F(-fl(s.mul(mid)));return {s,c,d}}).sort((x,y)=>x.s.mul(mid).add(x.c).cmp(y.s.mul(mid).add(y.c)));u.push({...u[0],c:u[0].c.add(o)});
 for(let j=0;j<n;j++){let l=u[j],r=u[j+1],alpha=l.c.add(rad),beta=r.c.sub(rad);if(r.s.mul(mid).add(beta).cmp(l.s.mul(mid).add(alpha))<0)continue;
 let ca=new F(N+l.d),cb=new F(N+r.d);
 let k=ce(cb.mul(a).sub(beta));if(k>fl(ca.mul(b).sub(alpha)))continue;
 let x=max(a,new F(k).add(alpha).div(ca)),y=min(b,new F(k).add(beta).div(cb));if(x.cmp(y)>0||!safe(v,x))throw Error("witness");return {t:x,cells:ts.length-1};}}
 return {t:null,cells:ts.length-1}}
function brute(v,A,B){if(safe(v,A)||safe(v,B))return true;for(let c of v){let d=new F(c);for(let h of [rad,o.sub(rad)])for(let k=ce(d.mul(A).sub(h));k<=fl(d.mul(B).sub(h));k++){let t=new F(k).add(h).div(d);if(safe(v,t))return true}}return false}
let seed=729;function rnd(m){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed%m}
let checks=0,yes=0,no=0;for(let j=0;j<1000;j++){let N=1+rnd(100),ds=[...new Set([0,1+rnd(20),1+rnd(20),1+rnd(20)])].sort((a,b)=>a-b),a=rnd(1000),b=a+rnd(6),A=new F(a,1000),B=new F(b,1000);let x=relative(N,ds,A,B);let y=brute(ds.map(d=>N+d),A,B);if(!!x.t!==y)throw Error("brute comparison");checks++;if(y)yes++;else no++}
let ex=relative(100000000,Array.from({length:12},(_,i)=>13*i),new F(14,183).sub(new F(1,2000)),new F(14,183).add(new F(1,2000)));
console.log({checks,yes,no,example:ex.t.str(),cells:ex.cells});

```

Exact one-cell example replay using the code above:
```js
let N1=100000004,D1=Array.from({length:12},(_,i)=>13*i),A1=new F(14,183).sub(new F(4,1000000000)),B1=new F(14,183).add(new F(4,1000000000));
let w1=D1.map(d=>N1+d),ex1=relative(N1,D1,A1,B1);
if(safe(w1,A1)||safe(w1,B1)||ex1.cells!==1||ex1.t.str()!=="107103977/1400002058"||!safe([1,...w1],ex1.t))throw Error("one-cell example");
```
