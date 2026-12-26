# Primitive Eisenstein norm shells: relational chord gcds and exact factor-bank information

Archive pass 739/5413; index 475 (raw 476), [Kind-Pasteur S116n12](https://github.com/eliottcassidy2000/math/commit/749cd5c37f270774106a7b4f87b3e4fd235fbf66). The reflection calls split-prime decomposition an irreversible “crystallization”. The concrete example is correct, but a *single* Eisenstein factor already determines its conjugate and its rational norm. Choosing a factor is additional orientation information, not information lost by computing it. Here is an exact relational observer for that information, with a conditional factor-separation law. No general efficient factoring claim.

## Chord theorem

Let O=Z[ω], ω²+ω+1=0, norm Q(a,b)=a²−ab+b². Restrict to primitive points z=a+bω with gcd(a,b)=1 and fixed positive norm N. Such a shell exists exactly for N=3^ε M, ε∈{0,1}, M=∏p_i^{e_i}, p_i≡1 mod3 distinct. For r split primes there are 6·2^r points, or 2^r associate classes. If r>0, conjugation folds these to 2^{r−1} classes. This uses Euclidean unique factorization in O: inert factors would divide both coordinates, and the ramified square (1−ω)² is associate to 3. Each split slot must place its entire exponent on one of two nonassociate factors. The split primes' orientation labels depend on a fixed choice of factor, but equality of labels does not.

For any two primitive points z,w on that shell, define
```
D(z,w)=gcd(N,Q(z−w)).
```
Then exactly
```
D(z,w)=3^ε ∏_{i : orientation_i(z)=orientation_i(w)} p_i^{e_i}.
```
In particular **the scalar integer chord length squared, read only by a gcd, detects the entire relative split-prime mask**. No angles or choices of units are needed. Proof: at a split prime p=π·barπ, if z and w choose π, π^e divides z−w, hence p^e divides its norm. If they choose opposite sides, each local component of the difference is a unit (one term divisible and the other unit), so p does not divide that norm. At the ramified slot both are divisible by 1−ω. Taking gcd caps all possible higher valuation. This also proves unit invariance of the gcd (replace either point independently by any unit multiple). Reflecting just one point complements the split-prime mask; reflecting both preserves it.

For a fixed point z0 and a uniform primitive point w (or uniform associate class), the split bits are independent fair bits. Thus D/3^ε is uniform on the 2^r unitary divisors of M (divisors containing each full prime-power block or none). The expectation of D^s for any real s is (3^ε)^s ∏(1+p_i^{s e_i})/2. The logarithmic distance log(N/D) is a weighted Hamming metric on associate classes, not on individual unit multiples, with weights e_i log p_i.

## Exact star compression and relational factorization

Write D_i=D(z0,z_i)/3^ε. For every pair of points,
```
D(z_i,z_j)/3^ε = gcd(D_i,D_j) gcd(M/D_i,M/D_j).
```
An orientation slot agrees between i,j iff it agrees with the root at both or neither. This is an integer identity even without knowing any prime factorization. A spanning tree of labeled pair reads gives all other reads by XOR of the corresponding masks (implemented by the same gcd identity along paths). Conversely, when r>0 a disconnected comparison graph cannot determine all relative orientations: independently complement all bits on one component. This changes cross-component gcds without changing any given edge read. Therefore t−1 edges are necessary and sufficient in the worst case for t shell points.

For an unknown M, each star gcd D_i splits every current factor block B into gcd(B,D_i) and B/gcd(B,D_i), retaining nontrivial parts. Start from B=M. After s star reads the blocks are exactly the products of prime powers with identical s-bit relative orientation words. Proof by induction on s: the next bit refines each current class into its zero and one subsets. There are no partial prime powers. The procedure never needs the prime factorization to execute, though determining whether remaining blocks are prime powers may require an additional test. If the s leaves are sampled independently and uniformly from primitive associate classes, the words of all r prime slots are independent uniform s-bit words, conditional on any fixed root. Hence the probability of recovering precisely the individual prime-power blocks is
```
(2^s)_r / (2^s)^r       (zero if r>2^s).
```
Here falling factorial (K)_r=K(K−1)···(K−r+1). Failure ≤ binom(r,2)·2^(−s), and the expected number of remaining blocks is 2^s[1−(1−2^(−s))^r]. Minimum possible star size is ceil(log₂ r), and this is attainable by independent bit labels (the corresponding points exist by unique factorization; finding them is not assumed efficient). No adaptive observer using only these pair gcds can separate more than 2^(t−1) slots with t points: every pair read is determined by the t−1 root bits. The result is a resource bound **conditional on obtaining the marked norm-shell points**, not a subexponential or polynomial-time integer factoring algorithm. Merely being given N supplies no efficient uniform sampler.

Three earlier lenses:
* [Primitive Farey norm triangles and ghost vertices](https://github.com/eliottcassidy2000/math/blob/becc5d67c3f551295be138a9ccf7aae6c23b1e46/research/fermat-first-25-farey-gauss-eisenstein-norm-divisor-ghost-triangles.md): the determinant mark lifts arithmetic into a geometric triangle; here the chord gcd keeps the exact local side.
* [Triangular quotient refinement CRT](https://github.com/eliottcassidy2000/math/blob/becc5d67c3f551295be138a9ccf7aae6c23b1e46/research/heraclitus-triangular-optimal-quotient-refinement-crt.md): both reflected lattice tests are necessary unless orientation is marked. A single root recovers every relative side, not the absolute global side.
* [Eisenstein circuit finite color components](https://github.com/eliottcassidy2000/math/blob/becc5d67c3f551295be138a9ccf7aae6c23b1e46/research/lagrange_hadwiger_eisenstein_components_unique_three_color_20261210.md): split-prime denominators produce actual component freedom, rather than adding unrestricted coordinates.

Peer comparison: [Euclid's exact divisor-slot cover bank](https://github.com/eliottcassidy2000/each-problem/commit/9d7499fea79f9b2f3b63b29a278ca6f21efc636b) similarly tracks maximal prime-power slots, but here the task is *separation of all slots*, not hitting unmet divisors. This also makes the three-prime obstruction in [the generating-pair bank](https://github.com/eliottcassidy2000/each-problem/commit/d3e43d020071a9a7f8c0a7805b599f42f45ec7a0) pertinent: pair counts alone cannot name a full joint signature.

## Exact replay

Enumerate every integer pair with |a|,|b|≤ceil(sqrt(4·9000/3)), classify by Q and gcd(a,b). Across N≤9000, 1,202 admissible shells contain 19,860 primitive points; the largest contains 48. Independently factor each N by trial division; find a root t of t²+t+1 mod p by direct search, and read each split orientation using a+bt≡0 mod p. Check all 384,552 ordered pairs (including coinciding points), then all 384,552 root-based reconstructions by the star formula; every comparison passes. Replay pseudocode, with gcd integer and Q as above:
```
for N=1..9000:
  S=primitive_pairs[N]
  assert |S|=6*2^r if admissible(N) else 0
  if S empty: continue
  D[i]=gcd(N,Q(S[0]-S[i]))/3^epsilon
  for z_i,z_j in S x S:
     g=gcd(N,Q(z_i-z_j))
     assert g == 3^epsilon * product(p^e for equal local sides)
     assert g == 3^epsilon*gcd(D[i],D[j])*gcd(M/D[i],M/D[j])
```
The factor-bank probability follows from finite occupancy, not a heuristic randomness assertion about rational primes. The primitive guard cannot be dropped: equal split valuations on both sides can allow additional cancellation, and no two-state formula then follows.
