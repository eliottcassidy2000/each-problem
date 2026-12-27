# Transfer 2264 — Fixed-inradius Heron factor board, subpolynomial divisor tariff

Source: https://github.com/eliottcassidy2000/math/commit/7a3a1884dc42ea1329dc9576cd78a0aece4917b3 (the Heron/four-product and octal odd-square correspondence). The archive's five fixed-inradius-2 triangles are accepted, not recounted.

## Theorem
For integer r≥1, the number of unordered Heronian integer triangles with inradius r is O_ε(r^{1+ε}) for every ε>0. An exact finite divisor parametrization uses x=s−a≤y=s−b≤z=s−c, positive integers (opposite the reverse sorting of sides), with:
 1≤x≤floor(√3 r),
 D_x=r²(r²+x²),
 choose positive divisor d|D_x, d≤√D_x,
 require d≡−r² (mod x), D_x/d≡−r² (mod x),
 y=(d+r²)/x, z=(D_x/d+r²)/x, require y≥x.
The corresponding sides are x+y,x+z,y+z and area r(x+y+z). Every triangle is counted exactly once.

Proof: a Heronian triangle has even perimeter: odd perimeter gives 16 area² as a product of four odd integers, impossible for integral area. Thus all x,y,z are positive integers. Heron's identity A²=(x+y+z)xyz and r=A/s give xyz=r²(x+y+z). Since x≤y≤z, x²≤ each of xy,xz,yz, hence rewrite 1/r²=1/(yz)+1/(xz)+1/(xy)≤3/x². Rearranging gives xy−r²=r²(x+y)/z>0 and xz−r²>0, with
 (xy−r²)(xz−r²)=r⁴+r²x².
Sorting gives the listed divisor inequalities; conversely the congruence conditions make positive integers y,z satisfying the original equation, so reverse construction is exact. Since x≤√3 r, D_x≤4r⁴. The elementary divisor bound τ(m)=O_δ(m^δ) (split the finitely many primes with p^δ<2, absorbing constant factors) gives O_ε(r^{1+ε}) by δ=ε/4. Thus the fixed-area/perimeter multiplier M=r/2 has a nearly linear search tariff, not a cubic search over side lengths. The divisor equation displays a square factor times a sum of two squares, directly linking the Heron four-product to square-sum factor geometry. This is an exact family classification by divisors, not a Pollock, Fermat, or prime cutoff.

One useful parity consequence: if r is even and x odd, then y,z have same parity iff d and D_x/d have same parity; both odd impossible since D_x divisible by 4. If both x,y,z odd then xyz odd and r²(x+y+z) even, impossible. More generally when r is even, the minimum valuation among the leaves and the full divisor congruence must both be retained. No geometric implication follows merely from five triangles vs five Platonic solids.

## Three archive lenses
- https://github.com/eliottcassidy2000/math/commit/74645cb6482db96d56aadbb9e18852f7eee44739 — opus-2026-04-02-S4: tic_final.c — 13/14 wins vs PNG, run-cap fix
- https://github.com/eliottcassidy2000/math/commit/d3b00cd96230e91441b7debe64aa2ef1ee17b3da — mac-mini-2026-07-04-S37: complete opus THM-615 tight-U case (11-runner tight-locus={AP11}, no GW_12) + a=b dodge for loose-U (rigorous but vacuous for small tighteners = opus argma
- https://github.com/eliottcassidy2000/math/commit/93073c0abf6a6099cabc9d68e993b90de3bafd74 — oracle-2026-06-01-S547o: the line and the trees -- +2/x2 = adelic/treebolic geometry; LRC = line-vs-tree tension (HYP-2046)
Run-cap compression motivates a divisor board rather than a scan, tight-U confinement gives the finite core analogy, and the line/trees arithmetic recursion keeps the real and divisibility parts separate. Peer https://github.com/eliottcassidy2000/each-problem/commit/a3729fac04efedb784335ad2c095369b774cf244 similarly uses Newton's identities to keep an exact small-address symmetry rather than infer a Pollock theorem.
