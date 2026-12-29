# Three-period tower: quantitative error at every fixed depth
Source [kind-pasteur:2026-03-20:S7](https://github.com/eliottcassidy2000/math/commit/2fec57d227b113cdc216d5cb03b3bf9e78260252). Here depth is number of nontrivial vertex cycles in an odd permutation, not the height of a p-adic flow.

Let Q=2^N/n!, d≥0 fixed, r=d+1. Truncate the rooted deficit D=nT−P to types with at most d nontrivial parts. Write R_d for omitted deficit. Then R_d=0 exactly for n≤3d+2, and for n≥3r,
```
R_d/Q =
 [3r(n)_(3r)/(3^r r!)] 2^(−2rn+3r²+r)
 + O_r(n^(3r+3) 2^(−(2r+2)n))  as n→∞.
```
The leading omitted type consists of r disjoint 3-cycles. Its orbit loss is 2r(n−3r)+2r+6 binom(r,2)=2rn−3r²−r, and permutation count (n)_(3r)/(3^r r!), root defect 3r. Every other omitted type has even D₀=m−t≥2r+2, where t nontrivial cycles, m moved sites. For fixed D₀ there are finitely many types and m≤3D₀/2. Thus the first remaining block D₀=2r+2 costs at most O_r(n^(3r+3)2^−((2r+2)n)). For larger D₀ the loss is at least D₀(n−m), since external edges alone cost D₀(n−m) orbits. When m≤δ n for a sufficiently small fixed δ depending on r (choose δ<1/(r+2)), the exponent for D₀≥2r+4 beats (2r+2)n by a fixed multiple of n. More explicitly with δ≤1/[2(r+2)], the total over types is bounded using ≤2^D₀ types, ≤n^(3D₀/2) permutations and root weight ≤n; geometric summation yields exponentially smaller terms. When m>δ n, nonfixed edge orbits have odd length≥3 and loss Ω_r(n²), dominating n!. This proves the error bound.

For d=0 the archived tower starts at n=3 and relative deficit D/(nT) is asymptotically 6 binom(n,3)2^(−2n+4)/n, exponentially small with polynomial factor, not superexponentially small. For each fixed d the omitted leading contribution is an actual r-fold support of disjoint 3-cycles, not a conjectural recursion. The first absolute activation at n=3r is 3r·2^(r+3 binom(r,2))/(3^r r!) as a rational layer, even if separate layers need not be integral. The total deficit is integral.
