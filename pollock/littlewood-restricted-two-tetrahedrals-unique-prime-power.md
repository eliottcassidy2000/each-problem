# The unique prime power in the positive six-index two-tetrahedral chart

**Theorem.** Set F(x)=(x³−x)/6. For positive integers u,v, F(6u)+F(6v) is a power of a prime if and only if {u,v}={4,7}, giving 11⁴=14641. This restricted theorem is not the unrestricted five-term Pollock conjecture.

**Proof.** Set G(u)=F(6u)=36u³−u, s=u+v≥2, d=|u−v|<s. The Eisenstein factorization gives

`G(u)+G(v)=s(9s²+27d²−1).`

Both factors exceed one. If the sum is a prime power, write s=p^t and 9s²+27d²−1=p^b with t,b≥1. The second factor is 36(u²−uv+v²)−1, hence −1 mod 36. Thus p≠2,3; b odd and p≡−1 mod 12. Since s² < 9s²+27d²−1 < 36s², we have 1<p^(b−2t)<36. Only p=11,23 are possible, and b−2t=1. So 27d²=(p−9)p^(2t)+1. Both s,d are odd. Modulo 8 this forces 3≡p, ruling out 23. Thus p=11 and 3y²−2x²=1 with x=11^t, y=3d.

**Pell descent.** Every positive integral solution of 3y²−2x²=1 is given by

`y√3+x√2=(√3+√2)^(2k+1), k≥0.`

For x≥4 multiply by 5−2√6, giving y'=5y−4x, x'=5x−6y. Both positive, since 25y²−16x²=(2x²+25)/3>0 and 25x²−36y²=x²−12>0. The equation is preserved and x'<x since 4x<6y. At x≤3 only x=y=1 works. The inverse multiplication is 5+2√6=(√3+√2)², proving the formula. The √2 coefficient X_k has X_0=1, X_1=11, recurrence X_(k+2)=10X_(k+1)−X_k. Modulo 11 its period is 1,0,−1, so 11|X_k implies k≡1 mod 3 and m=2k+1 divisible by 3.

Write m=3n with n odd positive; expand (√3+√2)^n=A√3+B√2, where 3A²−2B²=1. Cubing gives

`X_k=B(9A²+2B²)=B(8B²+3).`

If X_k is a pure power of 11, then B=11^j. If j≥1, the second factor is greater than one and 3 mod 11, impossible. Thus B=1. The strictly growing positive Pell sequence forces n=1, so m=3, k=1, X_k=11 and t=1. Therefore d=3, s=11, giving {u,v}={4,7}. Directly G(4)=2300, G(7)=12341 and the sum is 14641=11⁴. QED.

**Local/global contrast.** The corpus's two-term chart has universal modular coverage: G is a permutation mod every power of 2 or 3, and for p≥5 its nondegenerate cubic Dickson image has size (2p±1)/3>p/2, with simple preimages for every image value. Hensel and CRT lift the two-sum coverage. Nevertheless it excludes every prime power except one. The extra information is actual positive factorization, size bounds, and the Pell coefficient, not another modular count. The terminal square test for 1≤t≤100 independently returns only t=1; the Pell descent eliminates the infinite tail.

Three archive roots: [Pythagorean shell and parity price](https://github.com/eliottcassidy2000/math/blob/main/research/fermat-pollock-pythagorean-shell-parity-price.md), [golden Dickson wheel](https://github.com/eliottcassidy2000/math/blob/main/research/gilbreath-golden-dickson-quintic-two-clock-prime-wheel.md), [Lucas/Mersenne separate returns](https://github.com/eliottcassidy2000/math/commit/3e81b8657650234674de4893aa3acfe6108a29ac). The [prime-ownership theorem](https://github.com/eliottcassidy2000/each-problem/commit/a3bfd2313a03f8b627dd2273840a5df33e454c75) similarly retains literal factor ownership. The [two ordinary tetrahedral local coverage theorem](https://github.com/eliottcassidy2000/each-problem/commit/b1276b8b0c4b8fd7686f50efd16a0e84e63bded3) gives a broader density-zero chart; this is the exact prime-power slice when both shifted indices are positive multiples of six.
