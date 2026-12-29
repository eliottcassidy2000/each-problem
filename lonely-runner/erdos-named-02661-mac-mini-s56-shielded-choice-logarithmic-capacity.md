# S56 transfer: logarithmic capacity of independently shielded runner substitutions

Source: [Mac-mini S56](https://github.com/eliottcassidy2000/math/commit/249105d7c8082cc928552ef7fe3aa1c8718a9d9e). The proposed general lowness rule (construction-height sets must contain the full consecutive core) fails by S55's ties. At n=14 the unrestricted rule remains unproved. The archived second step, assuming the full core, is valid: covering forces the outlier to be a multiple of n(n−1), and the construction-height bound forces the smallest such multiple.

## Simultaneous shield and capacity

Write H=n²−n+1, h=n/H, M(S)=max_t min_{v∈S} ||vt||. Begin with [1,n−2] plus n(n−1). For distinct offsets d_j≥3, let i_j=n−d_j be even; choose multipliers 1≤k_j≤K_j independently, K_j≥2. Assume n>2(max d_j)(max K_j)+4 and gcd(i_j,u)>1 for every integer d_j−1≤u≤K_j(d_j−1). Then all product-many choices of replacing i_j by k_j i_j have M=h, and the resulting speed sets are distinct.

The simultaneous binary case was independently proved by [Parmenides](https://github.com/eliottcassidy2000/each-problem/commit/7ec6f91cd51d79f638dbfc440b81c402a9e411ce); the capacity bound below applies to all integer multiplier menus.

Proof: if a point is safe at h for the new core but fails an original i, write t=a/i±δ with 0≤δ<h/i. Non-reduced a/i has denominator at most i/2, a retained speed, contradicting safety (its distance is at most that denominator times δ<h). The new ki forces δ≥h/(ki). Select the unit u∈[1,i−1] whose signed residue at a/i decreases under the perturbation. Since i is even, u is odd, hence cannot be another deleted hole. If u≤d−2, use v=u+i instead: v≤n−2 and remains odd. Otherwise use v=u. In either case v is retained, and its distance starts at 1/i and decreases by vδ, with vδ<1/i since (n−2)h<1. Its safety implies
v≤ki(1/i−h)/h=k(d−1+1/n).
As n>K_j, the integer v is at most k(d−1). For v=u+i this is impossible by the size assumption, and for v=u the gcd shield is violated. Thus new-core safety implies old-core safety. The old full set has M=h (the consecutive-core/outlier formula of S46). Any open strictly safe point would therefore be impossible. At t=n/H the unchanged speeds remain safe and each new speed has residue of magnitude k((d−1)n+1)/H before taking distance to the nearest integer; the size assumption places its numerator between n and H−n. Hence every choice attains h. All ki with k≥2 exceed n, are distinct across different (k,i) by n(k−l)=kd_j−ld_l and the size assumption, and remain below n(n−1).

**Theorem (sharp logarithmic order for shielded menus).** Even without the simultaneous parity/size assumptions, any independent menu satisfying the gcd shield with distinct d_j≥3, i_j=n−d_j>0 and K_j≥2 has product ∏K_j=O(log n). Its rank r is at most (1+o(1))log₂ log n. The order of the product bound is sharp along an infinite sequence of n where the simultaneous theorem applies.

Put B_j=d_j−1, E_j=K_j B_j and sort B_j increasingly. Every prime in [B_j,E_j] divides i_j. No prime is shared by distinct intervals: for j<l, a shared p≥B_l>d_l−d_j would divide i_j−i_l=d_l−d_j, impossible. For p(B) the smallest prime ≥B, Bertrand's theorem gives p(B_l)≤2B_l≤E_l. Therefore E_j<p(B_{j+1}). By the classical prime number theorem, p(B)/B→1, so B_{j+1}≥(2−o(1))B_j for large B. The sum of logs of the primes in [B_r,E_r] is at most log i_r<log n, while by the prime number theorem it is ≥(1/2−o(1))E_r; thus E_r≤(2+o(1))log n when E_r grows. This proves the rank bound.

For the product, the classical prime number theorem with its de la Vallée Poussin error implies p(B)/B≤1+1/(log B)^2 for all sufficiently large B (indeed the theta increment on this interval is positive). The B_j eventually grow at least geometrically, so the product of these ratios is bounded by an absolute constant, including the finitely many distinct small B_j. Telescope:
∏K_j=(E_r/B_1)∏_{j<r}(E_j/B_{j+1})≤(E_r/B_1)∏_{j<r}(p(B_{j+1})/B_{j+1})=O(log n).

Sharp order: take d=3, K→∞, i=∏_{p≤2K}p, n=i+3. Then every integer 2≤u≤2K shares a prime with i, i even, and log n∼2K. The simultaneous theorem yields K∼(log n)/2 distinct ties. This upper bound prices the *independently gcd-shielded* architecture, not the entire set of all construction-height ties.

## Exact replay

Independent rational interval clipping at n=75 and n=285, offsets 3,5, tested all four subsets of doubled replacements per n: 8 sets, 1432 binding residue comparisons; no strictly-safe interval at h and the marked witness t=h survives. CRT permits both shields at every n≡75 mod210. Three independent binary choices also occur at n=23175 (offsets 3,5,9; gcd shields verified by divisibility by 6,70,858 respectively); the simultaneous proof supplies all eight tied sets.

## Archive/peer connections

- [Opus S260, even/odd metagraph distinctions](https://github.com/eliottcassidy2000/math/commit/135b569d346fde222a4ae0c1ed62f0627ffc19fb): parity permits a live representative, rather than claiming an arbitrary substitution cube.
- [KPS S29, pigeonhole versus witness measure](https://github.com/eliottcassidy2000/math/commit/b02bd1b04e04f4ab584536d4b880530ec65821c3): disjoint prime banks give an actual resource bound but the existence of a marked safe point is separately proved.
- [Opus S32, ensemble versus trajectory](https://github.com/eliottcassidy2000/math/commit/508c47d3f1ccc58b9c5149eb681e3de28f18879f): an entire menu at the same height is not a strictly better trajectory.
- [Peer support retiming](https://github.com/eliottcassidy2000/each-problem/commit/5fc831b16d030ef607720c8a1d0434ed449c616d): a positive-rank support bank has a physical cost even when the aggregate statistic is invariant. Here disjoint prime intervals provide the cost.

No unrestricted Lonely Runner or n=14 covering theorem follows.
