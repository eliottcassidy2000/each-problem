# S49 transfer: dilation guard and the cyclic Paley obstruction

Source [mac-mini S49 / HYP-3727](https://github.com/eliottcassidy2000/math/commit/4f75802785a8edda442a52c928661392060061b2). Two distinctions matter: normalization does not automatically discharge the covering condition, and GF(27)^+ is not the cyclic group Z/27. We give an exact dilation equivalence, an elementary all-order cyclic flat-spectrum classification, and a finite quantitative defect at 27.

## 1. Dilation is an equivalence, not a proof of the floor

For any positive speed set S, M(g S)=M(S), since t↦gt maps the circle onto itself. If C_n denotes the banks of n−1 distinct speeds in which every q=2,...,n divides at least one speed, then

inf_{S∈C_n} M(S) = inf_{all banks of n−1 speeds} M(S)
                 = min(inf_{primitive covering banks} M, inf_{primitive noncovering banks} M).

The first equality is unconditional: multiply any bank by lcm(2,...,n) to enter C_n without changing M, and the reverse inequality is inclusion. The second is ordinary gcd normalization. Every noncovering bank has M>=1/n by an omitted q<=n (the phase 1/q has all clearance at least 1/q). Hence the last primitive noncovering infimum equals 1/n, attained by {1,...,n−1}. It follows that the source's claimed full covering minimum 1/n is equivalent to unrestricted LRC, not established by producing a scaled consecutive block. A nonprimitive normalized bank can STILL be covering: e.g. double the archived n=7 beater {1,2,5,6,7,8}; normalizing gives the same primitive covering bank.

Exact dilation guard: multiplying S by g covers q iff at least one q/gcd(q,s) divides g. This is a conjunction over q of finite divisibility disjunctions; a minimal positive g can be chosen dividing lcm(2,...,n) by removing all excess prime valuations. For the consecutive block q<n is already covered, and n is covered exactly when gcd(n,g)>1. Thus its least covering multiplier is the smallest prime factor of n, independently of the unreduced global infimum.

## 2. Cyclic flat-skew classification

The Paley tournament on a finite field of size q≡3 mod4 is a Cayley tournament of the **additive field group**, not automatically cyclic (see [Jørgensen et al., Cayley/Paley construction](https://www.mat.univie.ac.at/~slc/s/s71joerg.pdf)). A doubly regular tournament is equivalently flat on the nonconstant skew spectrum by the standard identity S S^T=qI−J (also related to [Reid–Brown skew-Hadamard equivalence](https://doi.org/10.1016/0097-3165(72)90098-2)). For regular tournaments this follows directly from A+A^T=J−I and S=2A+I−J: S S^T=4AA^T−I−(q−2)J.

**Claim.** A nontrivial doubly regular tournament on the cyclic group Z/q exists iff q is prime with q≡3 mod4, and in the named cyclic coordinates it is exactly Paley or its converse.

Proof. Let s(x) be the skew signs, s(0)=0, s(−x)=−s(x), s(x)=±1 otherwise. The eigenvalues λ(k)=sum_x s(x)exp(2pi i kx/q) are 0 at k=0 and ±i sqrt(q) at all nonzero k under flatness. For any p|q prime, λ(q/p) lies in Q(zeta_p). Its conjugates under a∈F_p^× can differ only by sign; the sign homomorphism is nontrivial because complex conjugation negates λ. It is therefore the quadratic character χ_p, with χ_p(−1)=−1. The quadratic Gauss sum τ_p transforms by the same character and satisfies τ_p²=−p. For completeness, the transformation follows by multiplying its summation index; orthogonality gives |τ_p|²=p and conjugation gives −τ_p. The quotient λ(q/p)/τ_p is fixed by all automorphisms of Q(zeta_p), hence rational and its square is q/p. Thus the squarefree part of q is p, for EVERY p dividing q. Necessarily q=p^(2r+1), p≡3 mod4.

For every conductor p^j, j=1,...,2r+1, the Galois sign character on the unit group mod p^j factors through mod p because its reduction kernel is an odd p-group, and is again χ_p. The nonzero Fourier eigenvalues therefore have the form λ(p^(2r+1−j)a)=ε_j p^r τ_p χ_p(a) with ε_j∈{±1}. Evaluate Fourier inversion at x coprime to p. Every conductor j>=2 contributes zero: group a by its residue mod p, and the remaining geometric sum of primitive additive phases vanishes. At conductor p the sum has magnitude sqrt(p). Consequently |s(x)|=p^r p/q=p^(−r). A sign must have magnitude one. Hence r=0. At prime q=p, Fourier inversion uniquely gives s(x)=±χ_p(x); these realize the required flatness by the Gauss sum. QED.

Thus q=27 has a Paley tournament with flat skew spectrum on (Z/3)^3, but NONE on Z/27. Moreover ordinary adjacency nonprincipal eigenvalues are (−1±i sqrt(q))/2, whose modulus is sqrt(q+1)/2, not sqrt(q)/2. The undirected regular Ihara–Ramanujan condition is not a theorem about arbitrary directed speed-residue Fourier sums.

## 3. Exact quantitative cyclic defect at the 27-rung

Put C(t)=sum_x s(x)s(x+t). The skew spectral fourth-moment deficit is
tr(S^4)−q²(q−1)=q sum_{t≠0}(C(t)+1)² .
Indeed S S^T is the circulant with first row C, C(0)=q−1, sum_t C(t)=0, and C(t)=C(−t). For q≡3 mod4 each C(t)≡−1 mod4 when t≠0: pair x with −x−t, with one singleton product −1 and the zero pair omitted, leaving (q−3)/2 doubled products, an even number. Every nonflat board therefore pays at least 64q (the nonzero integer discrepancies (C+1)/4 have signed sum zero and opposite shifts agree).

Exact exhaustive cyclic results:
| q | minimum sum_{t≠0}(C+1)² | tr(S^4) excess | labeled marked-step minimizers |
|---|---:|---:|---:|
| 3 | 0 | 0 | 2 |
| 7 | 0 | 0 | 2 |
| 11 | 0 | 0 | 2 |
| 15 | 128 | 1920 | 32 |
| 19 | 0 | 0 | 2 |
| 23 | 0 | 0 | 2 |
| 27 | 256 | 6912 | 36 |

At 27 the minimizers split into exactly two unit-multiplier orbits of 18 each, with representatives
{1,2,3,4,5,7,9,10,11,14,15,19,21}
and
{1,2,3,4,5,6,9,10,12,14,16,19,20}.
Unit orbits are named-coordinate orbits, not an assertion about arbitrary graph isomorphism. This supplies a genuine spectral penalty on the **cyclic** 27-rung; the field carrier has zero penalty. Reproduce: for each of 2^((q−1)/2) masks, choose one sign per opposite residue pair, compute C(t) for 1<=t<=(q−1)/2 and double the squared defect sum. At 27 multiply each minimizing step set by each unit and use the lexicographically least sorted list as orbit key. The total census is 10,922 sign masks over the seven orders; all tests integer. The general cyclic classification did not depend on this enumeration.

Three fresh archive lenses:
- [SC/NS edge-color reconciliation](https://github.com/eliottcassidy2000/math/commit/ca458bd0130dc1b7d832927ae4ca63f7b74a78ae) is another place where changing a carrier label without changing the object causes a false identity.
- [recursive staircase boundary](https://github.com/eliottcassidy2000/math/commit/ccec37f10f83a57e664b1c2067b16360631888fa) separates physical new tiles from unmarked quotient coordinates; prime-power character layers play the same role here.
- [finite-field Kakeya/Falconer carriers](https://github.com/eliottcassidy2000/math/commit/fd9c87ff40e9670e159a3d22c1835e7cbb3ffb6f) show why a finite-field incidence space is not encoded by a cyclic distance-support scalar.
- Peer [regular fourth-moment floor](https://github.com/eliottcassidy2000/each-problem/commit/3e62bad360be50d426c1b242190cea09dc5979b9) detects the named triangle-pair defect in all regular boards; here cyclic Fourier inversion rules out zero defect at every composite order and exact census quantifies it at 27.

The 27/3^3 distinction is a genuine algebraic obstacle, not a proof of Hardy discrepancy, any Ihara analogue for irregular metagraphs, or the primitive covering minimum.
