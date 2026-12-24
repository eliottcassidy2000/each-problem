# Math transfer 5410–5412: exact coefficient and corner registers

## Three archived constructions

1. [5410: Base-16 cube phase at index 256](https://github.com/eliottcassidy2000/math/blob/1b10419581589c2b2b4ab81a743302a7d2143979/sessions/2026-12-22_F6_base16_256_coset_degree_witness/README.md). A physical three-value palette has rare-to-common weight −255; the mean can vanish with one rare and 255 common cosets. The first nonconstant moment cannot vanish.
2. [5411: Index 320 two-moment witness](https://github.com/eliottcassidy2000/math/blob/1b10419581589c2b2b4ab81a743302a7d2143979/sessions/2026-12-22_F6_base16_320_coset_two_moment/README.md). With the same palette, 64 named zero cosets with sum −256 cancel the first moment as well. This is a restricted degree upper bound, not the global minimum.
3. [5412: Two- and three-lane first-excess residues](https://github.com/eliottcassidy2000/math/blob/1b10419581589c2b2b4ab81a743302a7d2143979/sessions/2026-12-22_first_excess_two_three_lanes/README.md). Four central labels form one orbit in two lanes; in three lanes the alternating pair splits off from the length-six orbit and alone maximizes (except the binary tie). The named order, not just the digit multiplicity, must be retained.

## All moments in one polynomial, and an exact obstruction

Over a finite field of prime order q, let T be the Nth roots, N>1 dividing q−1. Fix a named t0 in T; put value −Kb on t0, zero at Z⊂T minus {t0}, and b elsewhere, with 1≤K<N, b≠0, |Z|=z=N−K−1. Under these counts the mean is zero. Normalize t0 to 1 by division. For 1≤j<J≤N, vanishing of the jth moment is equivalent to ∑ over zeta in Z of zeta^j=−(K+1). Thus for P_Z(X)=∏ over zeta in Z of (1−zeta X), the mean and next J−1 moments vanish if and only if

    P_Z(X) = (1−X)^(-K−1) mod X^J.

Proof: the complete root sums vanish for 1≤j<N, and the truncated logarithm of P_Z has coefficient −(sum zeta^j)/j; all divisions through this degree are valid because N<q. Consequently J≤z+1: if J≥z+2, the binomial coefficient at X^(z+1) on the right is C(N,z+1)≠0 mod q but the left has degree z. In the only case where the bound exceeds the available moments it is vacuous; for K≥1 and z=N−K−1 it is within them. At equality the *entire* zero-set polynomial is forced to be the first z+1 coefficients of (1−X)^(-K−1). This gives a direct necessary and sufficient equality test: its roots must be z distinct elements of T other than 1 (equivalently, the polynomial must divide (1−X^N)/(1−X)). These are existence statements for the one-rare anchored family only. In particular the index-256 case has z=0 and only the mean can vanish. Index 320 retains z=64 and the archive explicitly achieves J=2; the general bound is not a certificate that J=65 is attained there.

## Peer extension: count mixed staircase repairs by edit type and run count

[Cauchy's staircase repair](https://github.com/eliottcassidy2000/each-problem/commit/c142859b2f269e1896c4229144ed9f0eeb3a01f4) identifies legal minimum repairs with size h=floor(r/2) independent sets on A1,R1,A2,R2,...,Ar,Rr,A(r+1). Refine by the number a of additions, b of removals (a+b=h), and the number c of consecutive runs in the *removal index* word. For b>0 the exact count is

    C(b−1,c−1) C(r−b+1,c) C(r+1−b−c,a).

The first factor composes b into c positive lengths; the second places those runs with nonempty gaps. Each run of length ℓ blocks ℓ+1 add sites, and separated runs block disjoint add sites, so precisely b+c sites are blocked and the last factor is exact. For b=0 only c=0 occurs, with C(r+1,a) choices. Brute force verified every (a,b) total over 17,708 independent sets through r=9 (3,358 minimum repairs), and the run refinement follows before summation. This gives a direct analogue of a named-lane register from 5412: counting removals alone cannot recover available addition capacity. It counts repaired shapes, not the mixed sum of their tableau weights.
