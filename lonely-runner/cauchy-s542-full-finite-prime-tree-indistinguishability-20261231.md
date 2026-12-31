# S542: every finite bank of full p-adic distance trees loses physical clearance

[Actual source S542](https://github.com/eliottcassidy2000/math/commit/716210cc0346a67ab1eab71856625ea6ba1c7819) proposes rank defined by the number of prime towers of n/2 and a single-tree moat-descent route to LRC. The CRT decomposition of residue classes is exact, but no finite bank of such complete labeled distance trees determines the archimedean clearance.

## Theorem
Fix n>=3, any finite set P of primes, arbitrary finite depths K_p, and epsilon>0. There are two primitive named n-site integer-speed banks (including observer 0), with:
- identical actual residues modulo p^(K_p) at all named sites for every p in P;
- identical exact pairwise values v_p(v_i-v_j) for every pair of named sites and every p in P (hence identical marked congruence-distance trees at ALL depths);
- maxima of observer clearance respectively 1/n and >1/2-epsilon.

Proof. Start with v_i=i, i=0,...,n-1; its clearance is exactly 1/n by the circle pigeonhole on 0,t,...,(n-1)t, attained at t=1/n. Enlarge K_p if needed so p^(K_p)>n-1 and set L=prod p^(K_p). Choose an odd prime Q outside P large enough that 1/(2Q)<epsilon. For each i>=1 prescribe

w_i = i (mod L),   w_i = (Q-1)/2 (mod Q).

These congruences are consistent and make the w_i distinct modulo L (since L>n-1 when P nonempty), or choose distinct lifts if P is empty. Set w_0=0. For p in P and i!=j, v_p(i-j)<K_p, so adding a multiple of L leaves the exact valuation fixed. This is stronger than fixing just the first K_p levels: the full labeled distance hierarchy at those primes agrees. At t=1/Q all nonzero phases are exactly (Q-1)/(2Q), giving the desired clear collar. Positive distinct lifts can always be chosen primitive. Choose the first n-2 speeds positively, then take their gcd G. No prime dividing LQ divides G (the first speed is a unit mod LQ). For every prime outside LQ dividing G, prescribe the last speed congruent to 1 modulo that prime, and use CRT with the already prescribed last residue. Positivity and distinctness can be ensured by adding a large common conductor to that last representative. Thus all constraints survive and gcd=1.

Note that equality of full distance trees does not assert equality of infinite p-adic digits of each individual speed; the latter would already identify the integer itself.

## Actual n=14 control
The source's one 7-adic channel tree plus the 2-adic moat. Take L=2^4*7^2=784, Q=101. The AP has speeds 1..13. A distinct primitive alternative in that named order is
(14897,77618,61155,44692,28229,11766,74487,58024,41561,25098,8635,71356,54893).
Each w_i = i mod784 and 50 mod101. Exact integer checks: gcd=1, distinct positive entries, all congruences satisfied. Hence all 2-adic and 7-adic pair distances including the observer are identical to the AP, and even the exact residue cells through the named depths agree. The AP is tight M=1/14; the alternative has M>=50/101. The latter witness is almost antipodal.

Thus the size/depth/rank of the chosen prime trees cannot determine whether a bank is tight or strictly loose, much less give a tight uniform prediction of clearance. This does not disprove an arithmetic proof that uses p-adic structure together with additional archimedean or other-prime data, and does not falsify LRC. It exposes the missing register: global integer labels/physical phase conductor, not merely more levels of the same distance trees. The fixed-hole center shift also fails as shown in S541; translation by c preserves p-adic distance trees but is not a movement toward a deeper residue-tree level.

Archive lenses: [private prime isolation](https://github.com/eliottcassidy2000/math/commit/0e58d9c1594c6c7bd70de9a1394a66cba6b8e5c9), [separate return clocks](https://github.com/eliottcassidy2000/math/commit/3e81b8657650234674de4893aa3acfe6108a29ac), [prime-tag limits](https://github.com/eliottcassidy2000/math/commit/fcbab37127c5d3e2469ebd12d5738eca618a7633). The peer's [finite affine closed-hit arithmetic tests](https://github.com/eliottcassidy2000/each-problem/commit/6c2107ab719552f4f8219816b008fcf170fdf092) retain integer linear forms and their divisibilities; Gauss's [strict adaptive denominators](https://github.com/eliottcassidy2000/each-problem/commit/e39a3c2f9465ba08b2bd97415d5cce4a625e5ab7) retain a physical witness conductor. Both are strictly stronger than the proposed tree shape register. No unrestricted LRC proof.
