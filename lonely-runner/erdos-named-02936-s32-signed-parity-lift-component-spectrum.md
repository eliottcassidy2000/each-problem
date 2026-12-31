# Transfer 654 (mac-mini S32): full signed residue and component spectrum of two odd tighteners

Archive index **2936**, stable ID mac-mini:2026-07-03:S32, actual source [579b93677b354f00e910e576f4c88dc35a6cf910](https://github.com/eliottcassidy2000/math/commit/579b93677b354f00e910e576f4c88dc35a6cf910). S32 isolates the 11-even/2-odd confinement lane and empirically sharpens the AP replacement locus. The one-replacement classification is already present in [Cauchy's all-height result](https://github.com/eliottcassidy2000/each-problem/commit/a0f98a92fed627ffb989bc8c57a61eaa290247e8), so this transfer develops the other gap, not a duplicate census. The result is a precise phase obstruction, not an unconditional 13-moving-runner proof.

## Setup and exact parity spectrum

Write the speeds as 2U and odd a,b with 0<a<b, gcd(a,b)=g odd, A=a/g, B=b/g. Let R={x: min_(u∈U)||ux||>1/14}. At each x consider the two original lifts t=x/2 and t+1/2. A lift is blocked if either odd distance is ≤1/14. Both lifts are blocked iff the nearest integers to a x and b x have opposite parity and each distance is ≤1/7. Nearest integers are unique with that distance. Multiplication by g reduces to the coprime pair; the parity comparison is unchanged by whole turns because both speeds are odd.

Let F be this closed failure region in x. For a coprime pair its positive-length components are indexed by signed **odd** k with 7|k|<A+B: k=B i−A j where i,j are the respective nearest integers with opposite parity. Each k gives one unique center pair modulo the joint shift (i,j)→(i+A,j+B). Intersect the intervals of radii 1/(7A),1/(7B) around i/A,j/B. Their overlap length is
`L_k=min(2A,A+B−7|k|)/(7AB)`.
Distinct positive-length intersections cannot touch because neighboring teeth for at least one speed are separated by a positive gap. Degenerate components when 7|k|=A+B do not enter measure or containment of an open strict core interval. On scaling back by g there are g copies of each component, each with length L_k/g.

Thus **all** positive component lengths and their multiplicities are explicit, with longest
`L_max=min(2A,(A+B−7)_+)/(7gAB).`
This sharpens [Gauss's no-interior-switch bound](https://github.com/eliottcassidy2000/each-problem/commit/c42f7f3517824a374c0b59b613a6a86c1382d9b9) for close reduced pairs B−A<7, and gives an actual component bank. If R⊂F then every open component of R must lie within a single positive component of F.

[Cauchy's exact mass](https://github.com/eliottcassidy2000/each-problem/commit/6fe13583692fc962487012199438c7d69d681bbf) follows by summing the lengths. We expose the complete signed residue correction. Let d14(z) be distance to 14Z. For S(z)=Σ_{k>0 odd}(z−7k)_+, completion of the square gives S(z)=(z²−d14(z)²)/28 (z≥0). Therefore
`|F|=2/49+[d14(B−A)²−d14(B+A)²]/(98AB)`.

Choose centered odd representatives alpha,beta mod14 in [−7,7]. If either has absolute value7, the correction is exactly zero; otherwise put u=|alpha|,v=|beta| in {1,3,5}. Direct comparison of d14(u−v) and d14(u+v) yields
`|F|−2/49 = −sign(alpha beta)·2 W(u,v)/(49AB)`,
where W=uv if u+v≤7, and W=(7−u)(7−v) if u+v≥7. The six unordered values W(1,1),W(1,3),W(1,5),W(3,3),W(3,5),W(5,5) are 1,3,5,9,8,4. Consequently the approach to 2/49 is from above exactly when the two noncritical signed residues disagree, from below when they agree, and exactly at the limit iff 7 divides A or B. This is a *sign-resolved* finite register, unlike an asymptotic unmarked pair count. The correction magnitude is at most 18/(49AB), a tighter coefficient than the earlier 1/(2AB).

## Complete high-tail classification

For any positive rational epsilon, |F|≥2/49+epsilon implies AB≤18/(49 epsilon). The signed table then computes the exact finite list of all hot pairs, with no numerical precision or speed cutoff assumption. In particular |F|≥1/21 forces AB≤54, since 1/21−2/49=1/147. Enumerate coprime positive odd A<B in this finite hyperbola. The **only** ratios with |F|≥1/21 are
```
A:B    |F|       L_max (times g)
1:9    4/63      2/63
1:11   4/77      2/77
3:11   4/77      2/77
1:23   8/161     2/161
```
This proves the exact second and third largest masses, including the distinct 1:11 and 3:11 second-place collision. It also supplies an exact finite aperture compiler: any strict 11-runner core with mass at least 1/21 can be blocked by two odd tighteners **only** at these four ratios, and a longest strict component wider than the corresponding L_max excludes that ratio even at arbitrary scaling g. For instance mass≥1/21 together with a component wider than 2/63 excludes every pair; mass>4/77 leaves only 1:9 and g≤2/(63·ell) where ell is the longest core component. The conjunction is important; no mass lower bound for arbitrary U has been proved here.

## Replay and source relations

For coprime odd A≤71,B≤101, A<B, enumerate all endpoints (7i±1)/(7A), (7j±1)/(7B) on common denominator 7AB, clip to [0,1], sweep exact midpoint tests of nearest-integer parity, count components, maximum interval length, and total length. Compare each with the signed wall correction and explicit positive component list; 963 pairs, 183,933 elementary intervals, all exact. Exhaustively list the finite hyperbola AB≤54 separately. The peer's mass formula and no-switch lemma are credited, not rediscovered as new.

Three actual archive reads: [order-seven converse lift sign constraints](https://github.com/eliottcassidy2000/math/commit/d8e6bf9544a07f52fefb180992644791d48621f9), which locates a parity defect on true liftable faces instead of nominal quotient counts; [half-open rational comb avoidance](https://github.com/eliottcassidy2000/math/commit/926b013a6b797dbf0936966affd141e5e9ebd77a), whose opposed interval orientation protects the endpoint equality; [single-arc Gram-kernel peel](https://github.com/eliottcassidy2000/math/commit/ec3801938279a3228a391f4c28a636790a2ac8fd), whose min-width rule becomes the center-separation tent when neither comb is an origin nest. [Euler's all-depth valuation tree](https://github.com/eliottcassidy2000/each-problem/commit/38b5fc48969d6dd921725639bae855e7bb10488d) is a separate application of the same precise point: the arithmetic label selects actual children, not every possible lift. Here the signed difference k and residue pair select actual components; mass does not prove joint alignment with R. No proof of Sierpiński minimality, Collatz, or unrestricted LRC follows.
