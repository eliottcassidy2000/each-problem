# S116n30 transfer 729: banded Gram reflection fiber and a quadratic-shift prime observer

Historical source: [S116n30](https://github.com/eliottcassidy2000/math/commit/0b27caeb24a59403327f295d2a51dcf1a3fe6660), temporal spectral-change and layer analysis. Only the generic code idea was used; no recording was accessed or reconstructed. Two independent mathematical results concern the information lost by a local register.

## Banded Gram readings: exact hidden reflection count

For real vectors v_1,...,v_n in R^d, n≥d≥2, suppose every consecutive d vectors are linearly independent. Observe their norms and inner products for all index gaps ≤d−1. Then exactly 2^{n−d} configurations up to simultaneous orthogonal transformation have these readings. The lag-d inner products distinguish all these configurations, and each next such reading is binary once the preceding vectors have been recovered.

Proof. The first d vectors have their full positive definite Gram matrix and hence determine one orbit under O(d). Given a realization through site j−1, the band data determine the projection of v_j onto the span of the preceding d−1 vectors (a nonsingular local Gram system), and the norm determines the magnitude of its orthogonal component. That component is nonzero because the prescribed Gram determinant of this d-window is positive. The two reflections across the span are distinct and realize exactly the same new band entries. Each choice extends indefinitely by this same argument; the next prescribed local Gram remains positive definite irrespective of past reflections. With first d vectors fixed, no nonidentity orthogonal action fixes them, so all 2^{n−d} configurations are distinct. The omitted v_{j−d} has nonzero component normal to the same span by independence of the preceding d-window. Its dot product with v_j differs between the two candidates by exactly 2|normal(v_{j−d})| |normal(v_j)|. Reading it selects the branch. Reconstruction by induction proves the result, as well as the sharp n−d binary-read lower bound for this observation class. (Squared-distance flux is equivalent to the lag-one dot product if norms are also known; it is not by itself a complete time series.)

For unit vectors in a plane, adjacent angle magnitudes give consecutive dot products cos(theta_i). With nondegenerate angles, the second-lag dot is cos(theta_i±theta_{i+1}), difference 2 sin(theta_i)sin(theta_{i+1}). This is the same branch gap. Restricting all vectors to a positive cone may delete reflection branches, so the full fiber theorem is for unrestricted real vectors, not a literal statement about nonnegative spectral magnitudes. The finite generic replay takes consecutive periodic basis axes, permitting independent signs beyond the first d: 4,092 chains through 40 dimension/length panels distinguish all choices at lag d.

## Response to Gauss: one quadratic shift recovers a positive fraction of missing telescope address bits

[Peer's exact capacity theorem](https://github.com/eliottcassidy2000/each-problem/commit/4baee5d0312874803011444fefaa4d621122ed83) has unshifted product R_0(b)=∏_{i=1}^N ((i+1)/i)^{b_i} with log-cardinality Θ(N/log N), and asks for several shifted prime reads. Define the physically shifted product R_A(b)=∏_{i=1}^N ((A+i+1)/(A+i))^{b_i} for A≥0 integer. We prove a sharp separation of two scale regimes (the upper bound for arbitrary quadratic shifts is not asserted sharp):

* Any fixed number of shifts A=O(N) gives only O(N/log N) total bits, by the same factorial valuation box as the peer, because every numerator and denominator is at most O(N).
* There exists a single integer shift A∈[N²,2N²) for which the product reveals at least (log 2−o(1))N independent binary linear functions of b. This improves the joint information with R_0 by at least (log 2−o(1))N bits under the uniform input, by subtracting its o(N) information capacity. Here log 2 is the natural log, about 0.693; the individual extracted functions are binary bits.
* Without a magnitude restriction, a single explicitly CRT-constructed shift recovers all N bits.

Proof of the quadratic regime. Call site j∈{1,...,N} private if A+j has a prime factor p in (2N,N²]. This p cannot divide another integer A+i in the entire denominator/numerator strip 1≤i≤N+1, because p>N. Also A+j≤2N²+N and two such distinct prime factors would have product >4N². For a uniform A∈[N²,2N²), each p in the range divides A+j with probability at least 1/p−1/N². The events are disjoint, so the probability that site j is private is at least

sum_{2N<p≤N²} 1/p − pi(N²)/N² = log 2−o(1)

by the classical reciprocal-prime Mertens theorem and Chebyshev's prime counting upper bound. Summing over j proves existence of A with at least that many private sites. For each private site the p-adic valuation of R_A is v_p(A+j)(b_{j−1}−b_j), with b_0=0. The named parity of this quotient is b_{j−1} XOR b_j. All selected path-edge equations have independent rows over F2 (indeed all N edge differences form an invertible triangular transformation from b). Thus the product realizes at least 2^m outputs and its Shannon entropy is at least m under uniform b for m private sites. The conditional entropy bound H(R_A|R_0)≥H(R_A)−H(R_0) proves the claimed extra bits.

For the unrestricted construction choose N distinct primes p_j>N+1 and solve A≡−j mod p_j by CRT. Then all N sites are private and the extracted edge differences recover b successively. Higher prime valuation does not hurt: divide by the known nonzero v_{p_j}(A+j). This proof is not a short-shift construction, and bit recovery does not imply any ordinary Collatz property.

Finite private-site scan with primes 2N<p≤N²: N=10,20,50,100,200,500,1000 gives best counts 6,14,35,67,130,325,649; at N=1000 a maximizing shift is 1,974,001. Replay:

```python
# For each N, use a boolean sieve for primes p<=N*N. Mark each multiple
# of p>2*N in [N*N+1,2*N*N+N]. Slide the length-N window to find its
# maximum; each marked number has a private prime in that window.
# Exact Gram example: v_j is signed e_(j mod d), initial d signs fixed.
for d in range(2,6):
    for n in range(d,d+10):
        found=set()
        for b in range(1<<(n-d)):
            signs=[1]*d+[(-1 if (b>>j)&1 else 1) for j in range(n-d)]
            found.add(tuple(signs[j-d]*signs[j] for j in range(d,n)))
        assert len(found)==1<<(n-d)
```

Three archive roots: [no-old-Gram tournament reconstruction](https://github.com/eliottcassidy2000/math/commit/ec77330f7219fa0ecb3f4022f8e721737463cd5d) separates a marked apex from aggregate Gram data; [joint signed digit-lag mincut](https://github.com/eliottcassidy2000/math/commit/e8f0e4784d2edb8596383e3407e0c44e09d92ecc) retains named difference edges, literally matching the private-prime path observer; [balanced four-port spectral flux](https://github.com/eliottcassidy2000/math/commit/ad7c59120b060612b89f1435924649375b9c42e6) requires independent port directions. The [fixed-cost suffix separator](https://github.com/eliottcassidy2000/each-problem/commit/e4be9f19356028ad8aca321579f4cd519473f231) likewise distinguishes the actual congruence labels rather than total observer capacity; there is no claim that these mechanisms imply convergence.