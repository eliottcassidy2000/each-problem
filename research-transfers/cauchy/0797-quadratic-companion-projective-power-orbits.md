# Transfer 797 — exact projective period census for the quadratic ternary lens

Historical source opus:2026-03-16:S90cm, [commit](https://github.com/eliottcassidy2000/math/commit/f33e977d18e252bfa3310e82eec501a3124f2e01). The commit message explicitly identifies eigenvectors and split/inert/ramified types, but its diff is metadata only. No missing script is claimed to be recovered. Here is a new finite local theorem realizing the distinction, without treating prime generation as eigenvector dynamics.

Let p be odd, R=Z/p^e, let A=[[0,-D],[1,T]] with D a unit, and Δ=T²−4D. Write A^m=a_m I+b_m A, using A²=T A−D I (so b_0=0,b_1=1,b_(m+2)=T b_(m+1)−D b_m). Let v=min(e,v_p(b_m)) with v=e when b_m=0 modulo p^e, and k=e−v.

**Fixed projective points of every power.** If k=0, the count is p^e+p^(e−1). Otherwise it is p^v times the number of square roots of Δ modulo p^k. Specifically if r=min(k,v_p(Δ)), the latter number is
- p^floor(k/2) for r=k;
- zero for odd r<k;
- 2p^(r/2) for even r<k with square unit part mod p, zero otherwise.

Proof. The fixed-line condition for a primitive pair (x,y) is det((x,y),A^m(x,y))=0 in R; being primitive, the proportionality scalar for A^m is a unit. The determinant is b_m[x²+Txy+Dy²]. For k>0 reduce to P^1(Z/p^k). Every line fixed by the residual companion must have y a unit: if y is divisible by p then x is a unit and the quadratic is nonzero modulo p. Set y=1. The equation x²+Tx+D=0 is equivalent, since 2 is invertible, to (2x+T)²=Δ. Each line downstairs has exactly p^v lifts. The square-root count follows from valuations: if r=k roots are divisible by p^ceil(k/2); if r<k any root has valuation r/2, forcing r even, and Hensel gives two unit roots at depth k-r precisely when the unit is a quadratic residue, each with p^(r/2) lifts at the original root precision. The k=0 case is the scalar power.

Thus the actual orbit distribution of A on P^1(R) follows from ordinary divisor Möbius inversion: the number of cycles of length m is (1/m) Σ_(d|m) μ(m/d) Fix(A^d). All counts apply to arbitrary odd p,e,T,D, including scalar powers and ramification beyond one digit. In particular a ramified discriminant of finite odd valuation r has fixed lines through depth r and none beyond; split and inert cases remain distinguished at every nonscalar power until the depth drops. If the residual discriminant is a nonsquare unit, all fixed lines at nontrivial depths vanish. This is a marked period census, not just a trace or determinant.

Independent exhaustive finite-field-ring replay: p=3,5,7, e=1..3, 0<=T<min(p^e,9), 1<=D<min(p^e,9) with p∤D, m=1..12. Enumerate the affine representatives (x,1), x mod p^e, and (1,y), y divisible by p. Direct determinants match all 5,136 predicted counts.

Three historical lenses:
- [Separate zero-mode register](https://github.com/eliottcassidy2000/math/commit/ef15f82a6575f8c2ad51d8022699ca2365f4b06c): scalar powers have the full fixed locus, not a quadratic root count.
- [Congruence localization](https://github.com/eliottcassidy2000/math/blob/792c76dc788babf48a2a36fbb31bac2176bd23b9/04-computation/moment_lp_gamma0_localization_klein.py): retain the physical prime-power depth before projecting.
- [Normalized flipped-board cocycle](https://github.com/eliottcassidy2000/math/commit/721afae065fe3d5331f817db68c3c2571632a0e3): a named action and scalar residual carry different information.
The peer's [Eisenstein ramified fixed line loss](https://github.com/eliottcassidy2000/each-problem/commit/a5b9023c534067031f5eeff2edfcedfe098e60bc) is the particular T=-1,D=1,Δ=-3 case. The theorem extends to arbitrary powers and arbitrary quadratic companion types, not to a prime-recursion theorem or absolute shtuka construction.
