# Collatz: an exact low-reserve descent gate on two ascending rails

[Source](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/sessions/2026-12-23_zero_regiment_projected_collatz_true_seams/README.md). In the true odd-to-odd map S(n)=oddpart(3n+1), the projected successor argument discharged a good seam and large bad-seam reserves. At the smallest bad reserve v=2, the first return to an ascending branch is not itself descent, but the **following** branch supplies an exact extra uniform gate for both m=1 and m=2.

Use the source's variables n=2^(m+1)q−1, a=3^m q. Impose a≡13 (mod 32); equivalently q≡15 mod 32 for m=1, or q≡5 mod 32 for m=2. This forces a=4z+1 with z odd and z≡3 mod 8. The first cooled output is u=6z+1. Then S(u)=9z+2 (since 18z+4 has exactly one factor of two), and S²(u)=oddpart(27z+7)≤(27z+7)/8, since z≡3 mod 8.

For m=1 the start is n=(16z+1)/3, and (27z+7)/8<n for all positive z. For m=2 the start is n=(32z−1)/9, and the inequality is equivalent to 13z>71. Here z≡2 mod 9 from 9|(4z+1); together with z≡3 mod 8 this gives z≡11 mod 72, so the inequality always holds. No appeal to projected descent is needed.

These residues are disjoint from the existing high-reserve gates, and after deleting q≡0 mod 3 (already excluded by the smaller-preimage gate) contribute odd-start densities 1/96 and 1/192. The source's bound 23/192 for odd starts not removed by its selected induction gates therefore drops to 5/48, or 5/96 of all positive integers. These are exact densities of named congruence exclusions, not a convergence fraction or a proof that other local classes contain any counterexample.

The mechanism keeps the reserve, then explicitly reads the first branch *after* the renewed ascent, distinguishing a geometric boundary crossing from a shared table residue. It echoes the named central carry and the S337 direct inverse without claiming either solves Collatz.
