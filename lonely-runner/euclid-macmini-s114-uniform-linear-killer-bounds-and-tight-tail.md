# Mac-mini S114: linear recursive killer height and the exact tight-tail exception

Pass 178 / final index3889. Source [S114 fragmentation](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/agents/broadcast/MSG-2304-from-mac-mini-2026-07-16-mac-mini-2026-07-16-s114-thm.md), [THM726 scope and addenda](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/01-canon/theorems/THM-726-multi-killer-covering-min-rigidity.md), [later tight12 quantifier audit](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/07-reflections/n12-sporadic-uniformity-quantifier-audit-codex-S64.md). Source's inference “nonempty good set ⇒ positive-length component” is not valid at a binding prefix. We repair the finite reduction without claiming a twelve-speed rigidity theorem. Assume the lower-order bound M(P)≥1/(|P|+1) for prefixes of at most12 positive distinct speeds, exactly the lower-order LRC input used in the archive. Roots S114 fragmentation, S31 exact killer envelope, THM763 finite-height versus true exhaustion. Peer Noether's finite-core receiver and Weierstrass's finite intercept fence are analogous.

## Sharper uniform bound
For an arc grid of dangerous fraction d=2λ and integer speed w, on any interval I of length ℓ, dangerous measure ≤ dℓ+d(1−d)/w. Proof: the centered indicator has a continuous periodic primitive G with oscillation d(1−d), attained between the two endpoints of the arc; integrate on wI and divide by w. This improves the source's dℓ+d/w. For a prefix P of r=13−j speeds with B=max P and μ=M(P)>λ, use Lipschitz continuity of min ||v t|| (constant B) around a maximizing point. There is a circle interval of length at least 2(μ−λ)/B on which all prefix speeds are safe. If j remaining outliers wipe it out, with jd<1, their smallest value w satisfies
  w ≤ j d(1−d) B / [2(1−jd)(μ−λ)].
Using μ≥1/(14−j) gives the following explicit **linear-in-current-height** recursion.

* At actual LRC14 threshold λ=1/14, j≤6, w ≤ 6(14−j) B/(7−j). This includes j=1 (13B); all prefixes are strictly safe somewhere. Starting B=12 and 2..6 outliers, recursively bounding the smallest remaining outlier gives maximum final speed respectively 2236,37063,741312,20015424,960740352. These are conservative finite boxes, not enumerated and not proofs of LRC14.
* At strengthened λ=1/13, j≥2 and ≤6, w ≤ 11j(14−j) B/[(13−2j)(j−1)]. After choosing all but the last outlier, with j0=2..6 the prefix height bounds are respectively 352,9122,267696,11043472,1165992490. This is uniform over all small-part shapes, not just interval cores. No assertion that the same linear bound holds at the last step of this strengthened test.

## Last-step exact dichotomy
For a 12-speed prefix P, either μ>1/13 or μ=1/13. In the strict case its positive-measure good set has an interval of length≥1/(13B²): endpoints of positive components are band boundaries (13a±1)/(13v), with denominators dividing13v; difference of distinct endpoints at least 1/(13 B²), using their common denominator 13uv. A last dangerous grid must cover the open entire interval within one arc, hence w≤2B². Therefore the strict branch is finite.

In the binding case μ=1/13, the good set consists of finite rational isolated points: the min of finitely many piecewise-linear tent functions has no positive-length constant interval since every linear piece has slope ±v≠0. Each point is an endpoint of some threshold band, with denominator dividing13 lcm(P). Let Q=lcm(13 lcm(P),lcm(2,...,14)). For fixed P, an integer w makes M(P∪{w})<1/13 iff it sends EVERY good point strictly inside the dangerous arc (||w t||<1/13). Both this criterion and covering all q=2..14 depend only on w mod Q; primitivity of P∪{w} also depends only on w modulo gcd(P), a divisor of Q. Thus each binding node has an exact finite residue compiler, not a bounded list of actual outliers. If P is primitive and a binding node reached in the multi-killer range, every sufficiently large positive multiple of Q creates a primitive covering 13-set with M<1/13. Indeed the multiples map all good points to0, and cover every divisor2..14. This means the strengthened rigidity itself would force nonexistence of such binding prefixes. In the present branch (at least seven small speeds in1..12), P is automatically primitive, since no common prime divides seven distinct elements of1..12. This is an identified residual, not an actual counterexample: existence of a non-AP tight twelve-speed prefix in this small-part range is not established here. Generic tight prefix {1,...,12} illustrates the symbolic infinite tail but lies outside the multi-killer branch.

Consequently S114's finite recursion can be rigorously stated as **finite positive-width search plus finite symbolic residue tails** at threshold1/13. At threshold1/14, the finite linear boxes are unconditional *given the lower-order LRC input* without a tightness classification. This distinguishes empty strict-safe interval from a nonempty point certificate.

## Integer arithmetic replay
```js
for(let j0=2;j0<=6;j0++){
 let B=12,seq13=[B],seq14=[B],C=12;
 for(let j=j0;j>=1;j--){
  if(j>=2){B=Math.floor(11*j*(14-j)*B/((13-2*j)*(j-1)));seq13.push(B)}
  C=Math.floor(6*(14-j)*C/(7-j));seq14.push(C)
 }
 console.log(j0,seq13,seq14)
}
```
No sweep of these huge boxes is claimed. The actual recursive endpoint data can substantially reduce each local cap. Next refine the last symbolic tails by exact primitive point patterns or show that the bounded penultimate bank contains no tight noninterval prefix.
