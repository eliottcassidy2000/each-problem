# Named transfer 674: parity-sensitive dilation protection, not a magnitude bound

Source opus 2026-07-03 S63 logical index 2956 [receipt 1664f7ae](https://github.com/eliottcassidy2000/math/commit/1664f7ae4bbd234c1abc24a41c0f4757a492dded), actual retraction MISTAKE-101. S63 correctly retracts S62 random-sampling gap growth, observes dilated AP plateau, and suggests dividing gcd(U) without changing the gap. The earlier transfer [673](https://github.com/eliottcassidy2000/each-problem/commit/716dd46c0c71f103204f7a0ce450e18883bfd848) already independently found the plateau and extends it to a primitive even part. Here is a general parity-sensitive dilation theorem, motivated by the subsequent peer copy-count argument. It is conditional on the base clearance, not on the AP shape.

## Two odd tighteners cannot tighten a low-clearance dilated core if either is nondivisible

Let U be any finite nonempty positive integer speed set, k≥2, a,b positive odd, and θ=min(M(U),1/8). Suppose k does not divide at least one of a,b, say a. Then

 M(2kU∪{a,b}) ≥ θ.

In particular if M(U)≤1/8, equality M(2kU∪{a,b})=M(U) holds exactly (the reverse inequality follows from the even core alone).

Proof. Choose x with g_U(x)=M(U). The lifts t_j=(x+j)/(2k), 0≤j<2k, have the same even phases and organize into k antipodal pairs t_j,t_j+1/2. Since a is odd, their a-phases are opposite. A pair is hit (has a member with distance <θ) exactly if the a-phase modulo 1/2 lies in the open arc of radius θ about 0. After doubling this circle, the k pair phases form d=k/gcd(k,a) equally spaced residues, each repeated k/d times, with d≥2. The bad arc now has length 4θ≤1/2. An open arc of length ≤1/2 hits at most ceil(d/2)≤d−1 sites of a d-grid. Thus a whole pair survives a. Since b is odd and θ≤1/4, at least one member of that pair survives b. Its even phases are unchanged, proving the assertion. This uses the length of the paired bad arc (4θ), not the single-site arc (2θ).

## Exact parity-dilation law for the tightening gap

Assume h=1/14≤M(U)≤1/8 and define g(U)=inf over distinct positive odd a,b with M(2U∪{a,b})≥h of M(2U∪{a,b})−h, with inf empty=+∞. If g(U) finite, then:
- for odd k, g(kU)=g(U);
- for even k, g(kU)=M(U)−h, whether or not g(U) attains that value.

Indeed if k odd and divides both tighteners, divide the entire set by k to produce precisely the original admissible pairs; otherwise the theorem gives M=M(U). The new off-divisibility value cannot lower a finite g(U). For even k no odd tightener is divisible by k at all, so every pair has the base maximum. This supplies a concrete qualification to the archive's phrase 'gap is dilation-flat': it is exact for odd dilation on the low-clearance stratum, but even dilation has a potentially different value. The conclusion does not claim an example of strict difference or prove g(U)>0 universally.

For U={1,...,11}, M=1/12. The nondivisible cases are already discharged. To handle the divisible case directly, use the eight units modulo 24 at t=j/24; all 11 even speeds clear 1/12. Each odd tightener excludes at most two of these j: if its gcd with24 is1, unit residues of distance<2/24 are ±1; if gcd≥3, all its residues are nonzero multiples of an odd divisor and distances≥3/24. Thus some of the eight units survives both odd tighteners. This gives the original all-pair equality and g(kU)=1/84 for all k. The peer Lagrange copy-count proof further treats an added exceptional even speed; our new general theorem instead handles arbitrary low-clearance U.

The archived uniform-gap question and confinement remain open. This transfer explains exactly why scaling is not a free reduction without tracking the parity of the added odd sites.

Archive connections: [binary cut/cycle charts](https://github.com/eliottcassidy2000/math/blob/484e61c81f70e3a2a9fbfed08d68f6807c394ff5/07-reflections/tournaments-and-even-graphs.md); [individual deletion norm defect](https://github.com/eliottcassidy2000/each-problem/commit/af08c6c003c1b3a0bdd3fd8ead777e274f0dfa09); [2/3 orbit accounting](https://github.com/eliottcassidy2000/math/commit/21a5c18c96e62b94a63816b4373a79c19db48418). The parallel with the peer shifted triangular clock: parity is a real phase label in the quotient, not just a numerical count.
