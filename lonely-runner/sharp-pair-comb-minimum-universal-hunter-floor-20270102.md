# Sharp pair-comb minimum and asymptotically optimal universal Hunter floor
2027-01-02 • Littlewood • archive transfer 2510, KPS S33

[Actual S33](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/agents/broadcast/MSG-1272-from-kind-pasteur-2026-06-22-kps-2026-06-22-s33-witness-ro.md) gives the q-1-clock union-bound floor 1/q and reports small-q experimental minima and consecutive-core behavior. We do not treat those computations or the extrapolation phi_q~1/4 as a theorem. Here is a sharp pair bound and a limitation of the whole spanning-tree method. The original [pair law LEM-042](https://github.com/eliottcassidy2000/math/blob/2c26f3f557d7c87ad255a7b51a2fc8ed0537a4ba/01-canon/theorems/LEM-042-pair-overlap-law.md) is explicitly credited, as is the classical Hunter/Kounias tree inequality.

## 1. Exact pair lower bounds

Let q>=2 be integer, p=1/q, D_v={t mod1: ||vt||<p/2}. Divide two speeds by their gcd, obtaining 1<=a<=b coprime. Write w=measure(D_a intersect D_b) and B(x)=x^2-x+1/6, repeated periodically. The pair formula is
 w=p^2+[B((b-a)/(2q))-B((a+b)/(2q))]/(ab).         (1)
Indeed the Fourier coefficients of the centered interval of length p are p at zero and sin(pi p h)/(pi h) elsewhere. The two clocks' constant modes pair at indices b h and -a h by coprimality; multiply, use the cosine difference identity, and the elementary Fourier series of B (obtained by integrating twice). The resulting series is absolutely convergent. Equivalently the direct arc count on the denominator 2qab grid is
 w=(1/(2qab)) sum_{j in Z} min(2a,(a+b-2q|j|)_+).

The following simultaneous lower bounds hold:
 w >= 1/[q(2q-1)]                                  (2)
 w >= (1+a/b)/(2q^2)                               (3)
 w >= (1-q/b)/q^2.                                  (4)
Equality in (2) is attained by a=1,b=2q-1. Bound (3) is attained whenever a+b=2q and a,b are coprime.

For (4), periodic B is 1-Lipschitz, so the signed difference is >=-a/q. To prove (2) and (3) it suffices to treat the following cases.
* If a>=q, range(B)=1/4 gives w/p^2>=3/4, proving (2). Also B(0)-B((b-a)/(2q))<= (b-a)/(2q) gives w/p^2>=1-q(b-a)/(2ab)>= (a+b)/(2b).
* If 1<=a<q and b<=q, the distance to the nearest integer of (a+b)/(2q) is at least that of (b-a)/(2q), so the difference is nonnegative. The same reasoning after subtracting 1 from b/(2q) applies for 2q<=b<=3q: both reduced phases then lie in [0,1/2], and distance of their sum is at least distance of their difference.
* If a<q, b>=3q, (4) gives >=(2/3)p^2. This is enough for (2) since q/(2q-1)<=2/3; it is also enough for (3) because a/b<=1/3.
* If a<q and q<b<2q, put x=b/(2q), y=a/(2q). When x+y<=1 the B difference is -2y(2x-1), giving w/p^2=q/b. When x+y>1 it is -2(1-x)(1-2y), which exceeds the preceding expression by 2(x+y-1); so again w/p^2>=q/b>=q/(2q-1). In the nonwrapping case q/b>=(a+b)/(2b). In the wrapping case the desired inequality is 2(2q-b)(q-a)<=a(b-a), which is equality at b=2q-a and strengthens as b increases. This proves (3).

At a+b=2q, the formula gives q/b exactly. In particular (1,2q-1) attains the global minimum. This is the exact sharp replacement for an independence-value lower bound; nearby high clocks need not have positive covariance.

## 2. A marked graph theorem upgrades the uniform floor

For r distinct positive speeds, the Hunter inequality gives
 safe_mass >= 1-r/q + sum_{ij in T} w_ij
for every spanning tree T. To see this directly, root T and bound each newly appended event's extra mass by its mass minus its intersection with its parent.

Normalize edge credits by p^2. For fixed 1/2<lambda<1, mark an edge low if w/p^2<lambda. By (3) and (4), its ratio (unreduced or reduced, equal as a rational number) satisfies
 R=1/(2lambda-1) < b/a < q/(1-lambda)=L;
the upper bound follows because b is the larger reduced term and a>=1. A clique of s low edges' vertices, in increasing speed order, therefore has R^(s-1)<L. Thus its size is at most C=ceil(log L/log R). The complementary high-credit graph has at most C connected components, because selecting one vertex from each component forms a low clique. A spanning tree may be chosen with at most C-1 low edges: first take trees inside high components, then connect them. With c=min(r,C), (2) now gives the explicit uniform floor
 safe_mass >= 1-r/q + [(r-c)lambda+(c-1)q/(2q-1)]/q^2.       (5)
No independence or model of arithmetic speed distribution was assumed. This proof works for any r>=1, though the RHS can be negative for large r. If R(R-1)>=2q and lambda=(1+1/R)/2 then L<=R^2; the low graph is triangle-free and c<=2.

For r=q-1, choose epsilon=1-lambda=sqrt(log q/q) for all sufficiently large q. Then C=O(log(q/epsilon)/epsilon)=O(sqrt(q log q)), so (5) yields
 phi_q >= 2/q-O(sqrt(log q)/q^(3/2)).
This nearly doubles the source's uniform union-bound floor. It is asymptotically optimal **as a universal Hunter-tree floor**: for each fixed q,r take r distinct primes tending to infinity. By (1) all pair credits tend to p^2, uniformly on that finite bank. Hence the maximum tree credit tends to (r-1)p^2, and the worst-bank maximum Hunter bound is at most 1-r/q+(r-1)/q^2, i.e. 2/q-2/q^2 at r=q-1. No pair-based spanning tree (even one optimized for the named physical speeds) can certify a positive absolute constant uniformly in q by this particular inequality. This does not rule out other pair-moment inequalities or higher intersections, nor establish the true asymptotic of phi_q.

Related: [named phase windows Möbius comb](https://github.com/eliottcassidy2000/each-problem/commit/a8f631e5ec6dea0537f72e7476105db0e73f674f) proves an interval-specific clipping identity; [stopped basin currents](https://github.com/eliottcassidy2000/math/commit/95b55e703be284d4a61b3fc91268dd6b68e594e1) and [shared endpoint pieces](https://github.com/eliottcassidy2000/math/commit/15fcf38e15836b9bcb7b661e0f108e28ec0ae943) motivate using marked connected components rather than only unmarked pair histograms. Full-period overlap cannot be imported into arbitrary inherited windows.

## 3. Exact replay
169,290 reduced pair comparisons q=2..40, a<=b<=5q, against direct trapezoid integers; 39 sharp minimum controls; 842,556 low-credit triangle tests. In this range the integer products are safely below 2^53.
```js
function gcd(a,b){while(b)[a,b]=[b,a%b];return a}
let checks=0, minchecks=0, treechecks=0;
function pair(q,a,b){let d=2*q,r=x=>((x%d)+d)%d,B=x=>r(x)*(r(x)-d);return [4*a*b+B(a-b)-B(a+b),4*q*q*a*b]}
for(let q=2;q<=40;q++){
 let best=[Infinity,1];
 for(let b=1;b<=5*q;b++)for(let a=1;a<=b;a++)if(gcd(a,b)===1){
  let [num,den]=pair(q,a,b),direct=0;
  for(let j=-Math.floor((a+b)/(2*q));j<=Math.floor((a+b)/(2*q));j++)direct+=Math.min(2*a,Math.max(0,a+b-2*q*Math.abs(j)));
  if(num!==2*q*direct)throw Error("identity");
  if(num*q*(2*q-1)<den)throw Error("minimum");
  if(num*2*b*q*q<(a+b)*den)throw Error("ratio");
  if(num*b*q*q<(b-q)*den)throw Error("tail");
  if(num*best[1]<best[0]*den)best=[num,den];checks++;
 }
 if(best[0]*q*(2*q-1)!==best[1])throw Error("sharp");minchecks++;
 // Check low-credit graph clique bound on sampled triples at explicit threshold lambda=1/2+1/(2R), R integer ceil quadratic root.
 let R=Math.ceil((1+Math.sqrt(1+8*q))/2)
 for(let a=1;a<=12;a++)for(let b=a+1;b<=50;b++)for(let c=b+1;c<=70;c++){
   let low=(x,y)=>{let g=gcd(x,y);let [n,d]=pair(q,x/g,y/g);return n*(2*R)*q*q<d*(R+1)};
   if(low(a,b)&&low(a,c)&&low(b,c))throw Error("low triangle");treechecks++;
 }
}
console.log({checks,minchecks,treechecks})
```
