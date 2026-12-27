# Transfer 2163 — infinite tight single-replacement shell-partner families and exact fixed-defect density

Source https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L55623 (S699 signed LRC). Use the peer's exact upper-single-replacement theorem as established input (proof: https://github.com/eliottcassidy2000/each-problem/commit/86b696ff042cddd3877e0a20adb77156f053927c ). For base [1,N], omit i=N−k>N/2 and insert mi, m≥2. Let s be the least integer >k coprime to i. The theorem gives tightness M=1/(N+1) iff m(k+1)<s, and all tight maxima retain the AP wall law.

For m=2 the replacement has speed 2i and complementary shell partner C−2i=(2N+1)−2(N−k)=2k+1. Whenever 2k+1≤N and it is not the omitted i, the pair is literally present. For fixed k this holds for all sufficiently large N. Thus the *exact* criterion for the tight shell-partner family is
gcd(i,j)>1 for every j=k+1,...,2k+2.
This is a finite congruence condition, not a statistical approximation. It is nonempty for every fixed k, by taking i divisible by the product of the primes ≤2k+2 and large enough. The shell-partner effect is therefore not confined to C=27 or the n=14 row.

The first four fixed defects k=1,2,3,4 give respectively
- k=1: 6|i (2 and 3 necessary and sufficient); n=N+1≡2 mod6.
- k=2: 30|i (3, 4, 5 force 3,2,5).
- k=3: 70|i (4, 5, 7 force 2,5,7; 6 and 8 already covered).
- k=4: 210|i (5, 7, 8, 9 force 5,7,2,3).
For k=1 the first legal n=8 has speeds (1,2,3,4,5,7,12), tight M=1/8 with shell 3+12=15. Direct integer pinch replay confirms the exact maximum and the four unit grid times. Thus the archive's first-instance wording at n=14 was too strong. Its n=14 example remains valid.

For every fixed k the natural density in i (and hence in N) is exactly
Σ_{J⊂{k+1,...,2k+2}} (−1)^|J| ∏_{p|∏_{j∈J}j}(1−1/p).
The empty product is 1. This follows by CRT inclusion-exclusion on the events gcd(i,j)=1, since gcd(i,j)=1 for all j∈J is precisely avoidance of the finite union of their prime divisors. For the first four defects the densities are 1/6,1/30,1/70,1/210. The same formula applies to multiplier m, replacing the upper endpoint 2k+2 by m(k+1), though its inserted shell partner need not be a positive base speed for m>2.

The full pair-distance histogram can distinguish the doubled tight replacement from the AP even when its complete near-terminal observer law is identical: select opposite signs for the pair 2i,2k+1 and a folded zero difference occurs. The AP never has a zero difference under a signing. This is a literal separation of complete local phase behavior from a coarser-looking global residue observer. No unrestricted LRC conclusion follows.

Archive lenses:
- https://github.com/eliottcassidy2000/math/commit/5f57b1b4d53c91bb31218213e41ab905c0d61146 — kps-2026-07-09-S122: formalize monad THM-680 into HasLiveRuler (LRCResidualFromLedger.lean sorry-free, 8511 jobs) -- hasLiveRuler_of_fires + hasLiveRuler_of_exists_live +
- https://github.com/eliottcassidy2000/math/commit/3c8823c0e08baf9f2a1609bb84fb106d9e863bbf — klein-2026-07-01-S87: HYP-3834 (lonely distribution function = Farey gap-sum; LRC14 collapse constant EXACTLY 1666/6435 = (2/n)Hx(n), mac-mini's 0.26 exact; THM-523's 1/1
- https://github.com/eliottcassidy2000/math/commit/0a6ab552daf14e951717794c33a498f2b9d55ebd — opus-2026-03-16-S90bm: five primes and five Platonic solids — tetrahedron is unique Platonic tournament, icosahedron closes by 1/30
