# Mixed-sign Moore trade: all distinguished reverse patterns can be charged

25 Dec 2026. Extend the [mixed-sign single-pivot rectangle](https://github.com/eliottcassidy2000/each-problem/commit/ef055d9b82018a604e0b3a4996a66fe3533c6746) without assuming any extra Moore graph existence claim. In its notation choose nonzero V_ij via the same minor argument, write x=m_i^+, y=m_j^-, s=x+y, g=deg_V(i), h=deg_V(j). We have 1≤g≤x, 1≤h≤y. Retain the full pool lower bounds A=j−x−h and B=j−y−g, instead of truncating both to l=j−s. If l≥2 these are both at least 2. Choose exactly A and B actual row restrictions in the two respective pools.

The fixed missing union (positive i or negative j) has s−1 patterns. Each of the g nonzero contacts of i forces a reverse negative-i pattern outside this union. Each of the h contacts of j forces a positive-j pattern outside it. They intersect precisely in e_j−e_i. Thus the extra named missing count is g+h−1, and none belongs to the cross rectangle, whose indices avoid i,j. The clean cell count E therefore satisfies
    E≥max(0,AB−M+s+g+h−2).
As previously E≤A+B−1, because the clean sign chooses a shared physical pivot in the actual A- or B-adjacency graph. (Here A and B also denote the chosen pool sizes, not adjacency matrices in this inequality.)

Consequently
    M≥(A−1)(B−1)+s+g+h−2.
Write α=x−g and β=y−h. Then A=l+β, B=l+α, g+h=s−α−β. Substitution gives
    M≥(l−1)^2+2s−2+(l−2)(α+β)+αβ.
Since l≥2, the last two terms are nonnegative. The new necessary scalar test is
    M≥l²−2l+2s−1.
No unknown degree parameters remain. This is a stronger result than counting just the reverse e_j−e_i, and no additional assumption of reverse-pattern symmetry is made.

Use the same exact scan as the cited preceding result, replacing only its mixed-sign condition `l*l-2*l+s+1<=M` with `l*l-2*l+2*s-1<=M`. The rank20 budget scan now has 25,668 triples checked, 23 removed in the integer degree refinement, and 419 residuals. Full-pivot capacities q=12..20: 247,292,337,390,441,501,559,627,691. Residual groups q,c: count [min,max]:
14,6: 6 [332,337]; 15,5: 14 [377,390]; 16,4: 26 [392,441]; 17,3: 61 [441,501]; 18,1: 5 [555,559]; 18,2: 70 [490,559]; 19,0: 20 [608,627]; 19,1: 87 [541,627]; 20,0: 130 [562,691]. Reproduced by the exact same integer arithmetic and BigInt gap test. The changed residual total is not the sum of independent capacity improvements; every subset capacity enters the layer-cake factor.

Connections: [one-lane AP matching](https://github.com/eliottcassidy2000/math/blob/46e4d8540202294491ee096be6c4497412b480c6/research/heraclitus-erdos142-one-lane-matching-and-scalable-cover-gap.md) separates mandatory singleton removals from remaining matched losses; [THM-1580 product-only moment shadow](https://github.com/eliottcassidy2000/math/blob/46e4d8540202294491ee096be6c4497412b480c6/01-canon/theorems/THM-1580-product-shadow-one-sided-all-degrees.md) isolates a product of two opposed charges, but here the separate linear charges also survive; Riemann's [two covers and permutation register](https://github.com/eliottcassidy2000/math/blob/46e4d8540202294491ee096be6c4497412b480c6/research/riemann-moore-rectangle-two-covers-permutation-register.md) similarly requires the two covers to use the same physical edges rather than treating their counts independently. These are structural lenses; they do not assert equivalence of open problems.

Still conditional on two actual degree-57 Moore adjacencies; rank20 rigidity and unrestricted existence remain open.
