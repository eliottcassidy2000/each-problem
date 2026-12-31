# Transfer 1975 (S572): exact two-tail connected-width formula and harmonic dominance

Source [S572 THM-398 dominance dodge](https://github.com/eliottcassidy2000/math/commit/1535f6ebe5240452cff20e769822c225aee827f0), [archived proof](https://github.com/eliottcassidy2000/math/blob/1535f6ebe5240452cff20e769822c225aee827f0/01-canon/theorems/THM-398-lrc-reduction-to-Cprime-and-dominance-dodge.md). We extend the interval criterion from one tail to an exact two-tail largest-component formula and improve the one-tail insertion radius using the two largest core speeds. The [Gauss two-tail marked decoder](https://github.com/eliottcassidy2000/each-problem/commit/1050b5043ea485f0c16ab90325988edf38a51c7d) already tests whether a particular interval is covered; the new result is the exact largest component across all phases, in a constant number of integer operations. The conjecture C' must be restricted to primitive configurations: scaling the tight AP by n otherwise gives an immediate counterexample. Nothing here resolves unrestricted LRC.

## 1. Width theorem (open and closed versions)

Use threshold θ=1/n, n≥5, and two distinct positive integer speeds a≤b. Let g=gcd(a,b), q=a/g, p=b/g, common denominator L=nqb. The following theorem gives the longest connected **bad** interval for the union of the two periodic unsafe arc banks, either with both inequalities ≤θ (closed) or <θ (open).

Define J=floor((p+q)/n) in the closed case, or ceil((p+q)/n)−1 in the open case. Define E=q+nJ−p if nJ≥p−q (closed) or nJ>p−q (open), and E=0 otherwise.

Set W_num=2p+E. Let k be a nearest integer to 2p/(nq), and put
```
lo = max(p−q, knq−p−q)
hi = min(p+q, knq−p+q).
```
If ceil(lo/n)≤floor(hi/n) (closed), or floor(lo/n)+1≤ceil(hi/n)−1 (open), replace W_num by max(W_num,knq+2q). Then the exact maximum component length is W=W_num/L.

This takes a constant number of Euclidean, floor, and comparison operations regardless of the two heights. For general rational θ=A/D in (0,1/4), use exactly the same formula with n replaced by D and each occurrence of p or q in radius terms replaced by Ap or Aq, leaving denominators Dq b and center spacing kDq unchanged.

**Proof.** As in the peer's tooth-chain lemma, no component contains two slow a-tooths: their gap (1−2θ)/a is strictly larger than a fast b-tooth length 2θ/b. A connected chain bridging a slow gap would have to use a single fast tooth, since fast teeth themselves are disjoint. Each component with a slow tooth has at most one fast extension at either endpoint; fully contained fast teeth do not affect width. An isolated fast tooth has no larger width than the slow baseline.

Scale physical time by b. The slow center c=b s/a has all residues j/q modulo 1, since gcd(p,q)=1; slow radius R=p/(nq); fast centers are integers with radius θ. For the left endpoint c−R to belong to the fast tooth centered at integer ℓ, write j=q(c−ℓ), an integer. Its signed displacement is j/q−R. The overlap condition is −θ≤j/q−R≤θ (closed) or strict (open); the extension beyond the slow left endpoint is θ+j/q−R. The largest possible extension is therefore E/(nq) from the J formula. Right extensions have identical length spectrum by reflection. Thus if at most one endpoint extends, max width is 2R+E/(nq), and this value is always a lower bound on the actual maximum (the optimizing endpoint may enjoy a second extension).

If both endpoints touch or belong to fast teeth, shift the left center to 0 and let the right center be k. Then c belongs to the intersection
```
[R−θ, R+θ] ∩ [k−R−θ, k−R+θ]
```
with open brackets in the strict case. The difference of centers must have |k−2R|≤2θ<1/2, hence only the nearest k can occur. Multiplying the intersection bounds by q gives exactly [lo/n,hi/n]; existence is the stated integer test. For such a phase the component width is (k+2θ)/b, i.e. numerator knq+2q over L, with no dependence on the position inside the joint interval. For the open case a tooth tangent at an endpoint is disconnected and is correctly rejected; in the closed case tangency is a connected union and correctly counted. Taking the maximum establishes the formula.

In particular if the integer interval [p−q,p+q] contains no multiple of n (equivalently dist(p,nℤ)>q), there is no endpoint extension in the closed bank, so W=2/(na). More exactly the closed extension is positive iff (p−q,p+q] contains a multiple, and the open extension is positive iff (p−q,p+q) contains one.

## 2. Two-tail insertion criterion

Let C consist of n−3 speeds with V=max C; append a,b. Assuming LRC(n−2), the core has a point of radius at least 1/(n−2). By the elementary Lipschitz argument, a strictly core-safe interval at θ=1/n has length at least 4/[n(n−2)V]. If the above closed-bank W is strictly smaller than that, the core interval cannot be covered by closed tail-bad components. Therefore the augmented set has M>1/n. In particular a>(n−2)V/2 is sufficient when dist(p,nℤ)>q, including the simple family b=pa with integer p∈{2,...,n−2} (q=1). Neither appended runner need dominate the other by n−1. This extends the original one-runner dominance certificate without independence assumptions.

## 3. Sharper general one-tail insertion radius

Let C be a core with at least two distinct positive speeds, maximum and second maximum V_1,V_2, and M=M(C)>0. Append any speed X distinct from the core. Define H=2/(1/V_1+1/V_2). Then
```
M(C∪{X}) ≥ min( M X/(X+H), X/[2(X+V_1)] ).
```
For a fixed θ<M choose a core maximizer t*. In the connected core-safe interval at θ, each bounding endpoint is certified by some core speed u (left) or v (right). Its distance from t* is at least (M−θ)/u or (M−θ)/v by Lipschitz. If the binders are distinct, the length is at least (M−θ)(1/V_1+1/V_2); if the binders coincide, the interval is the full θ-safe tooth of that speed, so its length is at least (1−2θ)/V_1. Both quantities exceed 2θ/X whenever θ is strictly below the displayed min. The old dominance-dodge argument then gives a joint strict point. Passing up to this threshold yields the inequality.

Compared with S572, for n≥5 and a core of n−2 speeds satisfying LRC(n−1), a tail X≥V_1 with X>(n−1)H suffices for strict clearance at 1/n; H<V_1 for distinct speeds. This improves the old X>(n−1)V_1 threshold, and explicitly preserves which pair controls the interval.

## 4. Exact replay

For θ=1/n, n=5..20, all 1≤a≤30 and a<b≤40, open and closed widths each checked by a literal merged interval union in integer scale L. All 23,520 exact comparisons pass. Among the 11,760 closed comparisons the new width is strictly smaller than the old universal 2θ/a+4θ/b bound in 11,593 cases; 3,485 have no positive extension at all.

```js
const gcd=(a,b)=>b?gcd(b,a%b):a,ceil=(a,b)=>-Math.floor(-a/b);
function width(n,a,b,closed=true){if(a>b)[a,b]=[b,a];const g=gcd(a,b),q=a/g,p=b/g,bot=n*q*b;let j=closed?Math.floor((p+q)/n):ceil(p+q,n)-1,E=(closed?n*j>=p-q:n*j>p-q)?q+n*j-p:0,ans=2*p+E;const k=Math.round(2*p/(n*q)),lo=Math.max(p-q,k*n*q-p-q),hi=Math.min(p+q,k*n*q-p+q);
let l=closed?ceil(lo,n):Math.floor(lo/n)+1,r=closed?Math.floor(hi/n):ceil(hi,n)-1;if(l<=r)ans=Math.max(ans,k*n*q+2*q);return {num:ans,den:bot}}
function sweep(n,a,b,closed){let L=n*a*b/gcd(a,b),ar=[];for(let v of [a,b]){let s=L/(n*v);for(let k=-v;k<=2*v;k++)ar.push([k*n*s-s,k*n*s+s])}ar.sort((x,y)=>x[0]-y[0]);let [l,r]=ar[0],best=0;for(let i=1;i<ar.length;i++){let [a,b]=ar[i];if(closed?a<=r:a<r)r=Math.max(r,b);else{if(l>=-L/2&&r<=3*L/2)best=Math.max(best,r-l);l=a;r=b}}return best}
let checks=0,better=0,noext=0;for(let n=5;n<=20;n++)for(let a=1;a<=30;a++)for(let b=a+1;b<=40;b++)for(let closed of [false,true]){let v=width(n,a,b,closed),s=sweep(n,a,b,closed);if(v.num!==s)throw Error({n,a,b,closed,v,s});checks++;if(closed){let max=(2*b+4*a)/gcd(a,b);if(v.num<max)better++;if(v.num===2*b/gcd(a,b))noext++;}}console.log({checks,better,noext});
```

Three archive lenses: [S572 interval criterion](https://github.com/eliottcassidy2000/math/commit/1535f6ebe5240452cff20e769822c225aee827f0), [S48 alignment bands](https://github.com/eliottcassidy2000/math/blob/05b1b1785b6289e26588c9b5b4656419e1a3e83c/01-canon/theorems/THM-619-alignment-band-confinement.md), [paired endpoint tile classes](https://github.com/eliottcassidy2000/math/commit/9ca37b535e335deca68965cbe6315dccf5f8f483). The arithmetic endpoint condition is the exact resource that the old width sum discarded. No general theorem about small-multiple configurations follows.

Independent audit confirmed the exact two-sided width formula, the open/closed attachment distinction, and the strict insertion criterion. The harmonic one-tail estimate is the direct endpoint-binder argument in section 3.
