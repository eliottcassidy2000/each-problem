# Sharp global four-phase fence for integer gaps >=3

**Proved**, in the shared-fast-phase limit on I=[0,1/14]. Let the four speeds be (a,a+d,a+d+e,a+d+e+f), with positive integer gaps d,e,f>=3. For fixed gaps, the normalized local good mass as a→∞ is the mean uncovered fraction G(d,e,f) of four arcs of radius 1 on the circle of length 14 with centers 0,dt,(d+e)t,(d+e+f)t, t uniform on [0,1].

Then

    max G(d,e,f) = 5251/8820 = .5953514739...
    equality only at (d,e,f)=(3,15,3).

Thus the optimum is **not** an extension of the worst triple (0,3,6). The extremal quadruple is (0,3,18,21), which extends the runner-up triple (0,3,18). It beats the [best fourth phase on (0,3,6)](https://github.com/eliottcassidy2000/math/commit/d953f336c2e55ac8d118af234f6b56bf2a3849de) by exactly 140/8820 = 1/63. This answers the [follow-up](https://app.slack.com/archives/C0CR5PHT4LR/p1798113726965909?thread_ts=1797987000.299619&cid=C0CR5PHT4LR), not the unrestricted Lonely Runner Conjecture.

For the physical normalized mass, the v=1 freeze extension of [the joint block lemma](https://github.com/eliottcassidy2000/each-problem/commit/186241ae25ad82b743e60a03d43430e71ce1) bounds its error by [8(3d+2e+f)+14]/a, keeping all three offset drifts in one common fast phase. This proves an explicit finite-height bound with the sharp limiting constant for fixed gaps.

## 1. Reduce the infinite gap bank: pair tents with compulsory overlap

Write J(n) for the average overlap fraction of two radius-one arcs separated by nt. With n=14q+r, 0<=r<14,

    J(n)=[4q+B(r)]/(14n),
    B(r)=2r−r²/2 (0<=r<=2);
         =2 (2<=r<=12);
         =2+(r−12)²/2 (12<=r<14).

The period integral is 4. Direct inspection gives J(n)<=1/21 for n>=3 and J(n)<=3/112 for n>=6. To verify either bound, check the finite initial residues n<14 in that range and 14<=n<=27: increasing q beyond 1 moves the value monotonically toward 1/49. The latter maximum occurs at n=16. Also B(r)−(2/7)r<=2 for r=0,...,13, so T(n):=J(n)−1/(7n)<=1/49.

For a nonconsecutive pair of centers spaced by n (sum of two or more consecutive gaps), whenever nt<=2, every point in their common radius-one arc also belongs to every intermediate arc, using the literal lift of those centers to the real line. This portion of their overlap therefore must not be charged as an independent union saving. Precisely, if a point is covered by s arcs, the union saving from the s single counts is s−1. The corrected pair count equals binom(s,2) minus at most binom(s,2)−(s−1) nonconsecutive edges: a corrected pair is never consecutive in the index order of the s covering arcs, because its intermediate arcs also cover the point. This is a pointwise upper bound on the union saving. No assumption of independence or no wrap elsewhere is needed.

The integral of the corrected early overlap for a nonconsecutive pair is exactly 1/(7n), as ∫_0^(2/n) (2−nt)/14 dt. Consequently

    G(d,e,f) <= 3/7+J(d)+J(e)+J(f)+T(d+e)+T(e+f)+T(d+e+f).       (1)

If at least two of the three gaps are >=6, this is at most

    3/7+1/21+2(3/112)+3/49 = .5909863945... < 5251/8820.

Thus at a maximum at least two gaps lie in {3,4,5}. Only the largest gap can be unbounded. We now treat an outer gap and a middle gap separately, by a named primitive identity.

## 2. An outer gap >=54 is impossible at the maximum

By reflection take f large; d,e<=5. Write G3(t) for the uncovered fraction of centers 0,dt,(d+e)t. On the lifted circle its uncovered set is precisely the following intervals, omitting the first two when their right endpoints are below left:

    [1,dt−1], [dt+1,(d+e)t−1], [(d+e)t+1,13].

These each have linear endpoints on one time interval where they are nonempty; the first starts at 2/d, the second at 2/e, the last is always present since d+e<=10.

Let W(s) be the indicator of the radius-one bad arc modulo14, and let g be its periodic mean-zero primitive of W−1/7. For s∈[0,7], g(s)=6s/7 up to 1 and (7−s)/7 thereafter, extended oddly and periodically. Its own periodic primitive has oscillation 3 (integral of the positive triangular graph g over [0,7]). Integrating W(y−ct) on a named uncovered interval [A(t),B(t)] gives

    (B−A)/7 + g(B−ct)−g(A−ct),

where c=d+e+f. Integrating each endpoint error over its activation interval costs at most 3/f, since its speed differs from c by at least f. Six endpoints, dividing by circumference14, give the uniform bound |G4−(6/7)G3|<=9/(7f). The proven three-gap result [26593d7](https://github.com/eliottcassidy2000/each-problem/commit/26593d76862732941c61cca7b35f61c88e526e88) supplies G3<=2/3. Hence for f>=54,

    G4<=4/7+9/(7f)<=.5952380952... < 5251/8820.                  (2)

## 3. A middle gap >=360 is impossible at the maximum

Now d,f<=5, and e is large. The first two offsets form one pair, the other two offsets a second pair translated by (d+e)t. Each pair's uncovered set is the union of at most two intervals [1,dt−1], [dt+1,13] (respectively f in place of d), omitting an empty first interval. Their overlap has an exact common-shift correction.

For a periodic circle of length14, put Ψ(s)=s/2−s²/28 for 0<=s<=14, extended periodically. In distributions Ψ''=δ_periodic−1/14. Thus for intervals [A,B] and [C,D] translated by z, the overlap length minus (B−A)(D−C)/14 is

    −Ψ(B−D−z)+Ψ(A−D−z)+Ψ(B−C−z)−Ψ(A−C−z).

This follows by integrating Ψ'' over the rectangle of the two intervals, or directly by the piecewise-linear overlap formula. Here z=(d+e)t; all four argument slopes have absolute value >=e. The mean of Ψ is 7/6; a periodic primitive of Ψ−7/6 on [-7,7] centered at s=7 is

    P(y)=7y/12−y³/84, y=s−7.

Its oscillation is 49/(9√3)<16/5, by differentiating the cubic. Constants of the mean cancel in the four signed terms. On every activated interval-pair time window each of the four remaining integrals is bounded by (16/5)/e. There are at most four interval pairs (each with a single activation time interval). Thus, after dividing by14,

    G4<=∫_0^1 G_pair,d(t) G_pair,f(t) dt + 128/(35e).

No assumption of independence: the product appears only with this explicit common-translation correction. Pair good fraction is 5/7+o_n(t) where o_n∈[0,1/7] and ∫ o_n=J(n)<=1/21. Hence its squared L2 norm is at most

    25/49+(10/7)(1/21)+(1/7)(1/21) = 86/147.

By Cauchy–Schwarz the product integral is at most 86/147. For e>=360,

    G4<=86/147+128/(35e)<=.5951927438... < 5251/8820.              (3)

Combining (1)–(3), it remains only to check d,f<=53,e<=359 with reflection d<=f and at most one gap>=6.

## 4. Exact finite residual bank

The resulting bank has 2574 triples. Here is the exact integer clipping replay, avoiding floating endpoints; every breakpoint where a pair separation reaches 0 or ±2 modulo14 is included. Let L be the lcm of the six pair gaps. Scaling t to an integer x∈[0,L], the arc union length is the sum of min(2L, circular gaps) on the circle of circumference14L. It is linear between consecutive breakpoints. Trapezoids give an integer numerator over 28L².

```js
const gcd=(a,b)=>b?gcd(b,a%b):a;
function exact(d,e,f){
 const off=[0n,BigInt(d),BigInt(d+e),BigInt(d+e+f)], gs=[];
 for(let i=0;i<4;i++)for(let j=i+1;j<4;j++)gs.push(off[j]-off[i]);
 const L=gs.reduce((a,b)=>a/gcd(a,b)*b,1n), P=14n*L;
 const pt=new Set([0n,L]);
 for(let g of gs)for(let j=0n;14n*j-2n<=g;j++)for(let c of [-2n,0n,2n]){
   let x=(14n*j+c)*L/g;if(x>0n&&x<L)pt.add(x);
 }
 const xs=[...pt].sort((a,b)=>a<b?-1:a>b?1:0),min=a=>a<2n*L?a:2n*L;
 function F(t){
   const zs=off.map(o=>o*t%P).sort((a,b)=>a<b?-1:a>b?1:0);
   return zs.reduce((s,x,i)=>s+min(i?x-zs[i-1]:P+x-zs[3]),0n);
 }
 let ar=0n;
 for(let i=1;i<xs.length;i++)ar+=(xs[i]-xs[i-1])*(F(xs[i])+F(xs[i-1]));
 const D=28n*L*L;return [D-ar,D];
}
let n=0,best=[0n,1n],eq=[];
for(let d=3;d<=53;d++)for(let e=3;e<=359;e++)for(let f=d;f<=53;f++){
 if(Number(d>=6)+Number(e>=6)+Number(f>=6)>1)continue;
 n++;const [N,D]=exact(d,e,f),cmp=N*best[1]-D*best[0];
 if(cmp>0n){best=[N,D];eq=[[d,e,f]]}else if(cmp===0n)eq.push([d,e,f]);
}
const g=gcd(...best);
if(n!==2574||best[0]/g!==5251n||best[1]/g!==8820n||
   JSON.stringify(eq)!=="[[3,15,3]]")throw Error("bad residual");
```

The exact result is one maximizer, d=f=3,e=15. Its L=630 and numerator/denominator before reduction are 6540660/11113200. The strict inequalities in (1)–(3) exclude every discarded triple, finishing the global integer-gap proof.

## Three archive lenses and peer bridge

- [KPS S57 Ising decomposition](https://github.com/eliottcassidy2000/math/commit/11f2dd247d88f6cf32811868cdae25e16e9c97ff) distinguished the one-cycle census from disjoint cycle packings. We similarly do not sum independent pair savings: mandatory three-arc overlap in (1) repays overcounted pairs. The early trace sign extrapolations there are not needed.
- [Monad S8 anti-Rédei involution](https://github.com/eliottcassidy2000/math/commit/dc83d63867764a4c73032bc65eb4bf67ef2ab7ac) uses a concrete involution rather than a vague converse operation. Here reflection t's simultaneous centers exchanges d and f and legitimately halves the finite search; a permutation of gaps is not generally a symmetry.
- [Opus S235 band-edge margin](https://github.com/eliottcassidy2000/math/commit/6a0445a255f955be5c30b3448a15631f900bdb57) separates exact lattice clearing from an approximate positive measure. Our integer clipping is exact and the tail cutoff inequalities are strict; nevertheless a fixed local good-mass bound is not a global runner existence theorem.
- [Euler's fourth phase primitive](https://github.com/eliottcassidy2000/each-problem/commit/8a4b4ff89eb6977335ed551f85bbbfe797ed6967) handles one moving arc against three fixed offsets. Here the middle-gap case needs a SECOND primitive of the periodic rectangle kernel because two whole moving clusters interact.

Next: generalize the compulsory nonconsecutive-overlap accounting and cluster primitive to five or more ordered phases. The extreme quadruple's gaps (3,15,3) already disprove a universal rule that the worst triple should be extended greedily.
