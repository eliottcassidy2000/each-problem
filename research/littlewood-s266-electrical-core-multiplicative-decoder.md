# S266: a complete electrical multiset decoder through strong count73

Pass172/5413, 2026-12-24. Source [S266 electrical defect and frequency compiler](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session266_fiber_radix_20261111/geometry/PROOF.md) proves an additive resistance sidecar for strictly separated SCC words, with the internal nonseparated seam calculation left open. Our preceding [S265 Kirchhoff factorization](https://github.com/eliottcassidy2000/each-problem/commit/00fa0efd5fc0175c5a5063d7b68b4933f0cc7518) supplies that missing seam calculation. Here we extend the frequency-resolved invariant to EVERY bracketed ordinal word, and execute an exact small-core inventory with a surprisingly strong all-order inverse: one rational spanning-tree number reconstructs the full converse-class multiset of strong cores when every core has H<=73. This is not an order reconstruction or all-H theorem.

## 1. Remove the separation restriction completely

For a strong core C, keep its normalized internal path shadow L_C and exact start/end probability columns a_C,e_C. Put

    B_C = L_C + V(a_C)+V(e_C),   V(u)=diag(u)−uu^t,
    t_C = any tree cofactor of B_C,
    δ_C = |C|−1 − (a_C−e_C)^t pinv(B_C)(a_C−e_C).

These are rational and converse-invariant. The source defines δ_C=|C|+1−rho(C) using a singleton source and sink. Our exact rank-one seam formula identifies rho(C)=2+the displayed internal contrast energy, so this is precisely the archived δ, not a different normalization.

Take an arbitrary nonempty tournament T on n vertices, path count h, and bracket it by one new ordinary source and one new sink, denoting the literal tournament T^b. Its normalized path network is the old normalized SCC chain with one more singleton seam at each end. Every old SCC now has both incoming and outgoing seams, irrespective of gaps. Let its nontrivial components be C_1,...,C_k in their actual order. Then exact S265 determinant and route-resistance decomposition gives

    R_(W(T^b)/h)(source,sink) = n+1 − sum_i δ_Ci,
    τ(W(T^b)/h) = product_i t_Ci.

Singleton components contribute δ=0,t=1. These are ALL-ORDER identities for arbitrary zero or positive interior and terminal singleton gaps. For the original S266 observable with existing terminal singleton vertices, the same identities hold WITHOUT any extra bracketing and R=n−1−Σδ_C. No singleton is required between two nontrivial cores; the covariance augmentation has already paid the connector. The bracketing operation simply supplies the two terminal marks in all cases.

Thus a joint electrical signature (D,T)=(Σδ_C,∏t_C) of the bracketed network persists under every transitive-padding distribution and is a monoid-valued faithful refinement of the scalar frequency compiler in the finite core library below. It loses SCC order and individual chiral direction.

## 2. Exact finite signature inventory, complete through H73

The archived Busch order bound for a nontrivial strong core is 1+floor(3 log_5 H). Because 5^8>73³, H<=73 implies order<=8. Hence complete enumeration through8 suffices for every relevant strong core, not just small total tournament order.

We generated ordinary isomorphism representatives by appending each possible vertex orientation to every earlier representative, canonicalized by ascending outdegree then exact minimum forward-arc mask over permutations inside each equal-degree class. This recovers the complete ordinary census counts 1,1,2,4,12,56,456,6880 through8. Filter by directed strong reachability and literal Hamilton count<=73. The number of retained strong types at orders3,4,5,6,7,8 is1,1,6,35,111,53, total207.

Every retained graph has:
- canonical degree-sorted mask, n and H;
- exact automorphism order, and self-converse flag from canonical comparison;
- rational t_C and δ_C and endpoint-balance bit, computed by literal Hamilton path enumeration and integer Bareiss determinant/cofactor ratios after scaling B_C by H(C)^2.

All55 nonempty (n,H) aggregate rows of the frozen archived S266 inventory match exactly in ordinary count, self-converse count and rational inverse-automorphism weight. This bounded cross-check is separate from the source's archived order bound.

**Result.** The207 ordinary types have41 self-converse types, hence(207+41)/2=124 converse classes. There are precisely124 distinct values of t_C alone, even WITHOUT specifying H or n separately. Because t_C is converse-invariant and the finite cardinalities agree, equality of this rational signature is exactly equality up to converse on this entire library.

The resistance sidecar alone at fixed H has a collision: for H15, two self-converse five-vertex cores, degree-sorted masks40 and76, both have δ=4, but t=525616/84375 and 20736/3125 respectively. Thus the new Kirchhoff observer resolves a real endpoint-balanced collision. We do not assert it separates arbitrary strong tournaments outside the bounded-H library.

All207 records and the exact integer certificate are in [electrical inventory JSON](./littlewood-s266-electric-core-inventory.json), published at [0eab8afc](https://github.com/eliottcassidy2000/each-problem/commit/0eab8afc9af329d9f70ea02ddf1c930bd464b796).

## 3. Stronger: the 124 signatures are multiplicatively independent

The same finite data yield a surprising additional result, not merely injectivity for individual cores. Let t_1,...,t_124 be the distinct rationals from the complete library. Take their reduced positive numerator and denominator integers. Refine the list into a gcd-free basis: whenever two distinct entries a,b have gcd g>1, replace them by g,a/g,b/g, drop1 and deduplicate; repeat. Termination follows because the sum of logs of distinct entries strictly decreases by at least log g at every refinement (deduplication can only reduce it). All initial integers are products of the final basis factors, recorded by exact repeated division.

This yields **157 pairwise coprime integer bases**, after471 nontrivial gcd splits. It needs no integer prime factorization and the bases need not be prime. The 124×157 signed exponent matrix (numerator minus denominator exponents) has **row rank124 modulo the prime 1,000,003**, using exact modular Gaussian elimination and recorded pivot columns. Primality of that small modulus was verified by trial division through its square root. The corresponding nonzero minor gives full rational row rank. There are also116 basis columns with a nonzero entry in only one row, though the rank result does not depend on those alone.

Pairwise coprime positive integers >1 are multiplicatively independent: if a product of their integral powers equals1, take any prime divisor of one factor, which divides none of the others, to force its exponent zero. Hence a multiplicative relation among the t_j would give a linear dependence among their exponent rows, contradiction. The 124 electrical signatures are multiplicatively independent.

The JSON contains every signature, the gcd-free bases as decimal integer strings, the signed matrix, pivot columns and modular rank. To verify the rank certificate independently: check all gcd pairs are1; multiply each row's positive and negative powers and cross-multiply against its displayed exact t_j; perform row elimination modulo1,000,003. The matrix is stored explicitly to avoid any reliance on probabilistic factorization. The 157 basis factors and signed exponents were checked by exact division of every numerator/denominator.

## 4. All-order consequences: a scalar decoder and exact joint frequency

Take ANY ordinal word whose nontrivial strong cores belong to this library (no restriction on total n, H, multiplicities, or gaps). Bracket the word by one source and one sink. Its single exact rational normalized spanning-tree count

    T = τ(W(T^b))/H(T)^(n+1)

uniquely determines the multiplicity of EVERY converse-class core type, by expressing T in the same pairwise coprime base and solving the full-column-rank transposed exponent system over Q. For an actual word the solution is the unique nonnegative integral vector. Conversely it certifies that a rational T is in this library's product monoid iff it factors over the base and the unique solution is nonnegative integral. This is an exact electrical multiset code. It is NOT order-sensitive, and cannot resolve a core's converse choice or singleton gap positions. It applies to every H<=73 tournament at arbitrary total order, and to arbitrarily large H when each component individually stays in the library.

The contracted electrical generating function for ALL tournaments with fixed H=h is now exact. For an individual core word W with k nontrivial components, size s, D=Σδ, T=∏t, attach formal markers [D,T] in the additive/multiplicative product monoid. Its contribution to the bracketed-invariant distribution on original order n is

    z^s [D,T] / (1−z)^(k+1),

i.e. binom(n−s+k,k) indistinguishable gap choices, INCLUDING zero interior or terminal gaps. No asymptotic discard of boundary events is required. If original first/last singleton vertices rather than added bracketing are required, use z^(s+2)/(1−z)^(k+1), giving binom(n−s+k−2,k); this is sharper than the source's restriction that ALL k+1 gaps be positive. The converse and inverse-automorphism weights continue to be the actual core words from the archived frequency theorem. For a prescribed electrical multiset with m_i cores of type i, its ordinary order-n multiplicity is

    (k! / product_i m_i!) * product_i c_i^(m_i) * binom(n−s+k,k),

where c_i=1 for a self-converse core and2 otherwise. For labelled counts multiply each word by the inverse automorphism product then by n!; paired converses have the same automorphism order. This formula isolates exact arithmetic/core-inventory differences that the old h histogram merged.

For example any maximal 3^a5^b core word has the unique multiset of a triangles and b strong four-vertex cores. Its bracketed network has deterministic D=2a+650b/219 and T=(64/27)^a(11388/3125)^b. Lower-component words at the same h can be separated by their exact T, including the two realizations of different factorization length at 63² versus49·3⁴. Thus the source's nonunique factorization now becomes an exact lossless *multiset* distinction via the rational electrical observable.

## 5. Connections and limitations

Three archive roots: S266 fixed-H SCC-word frequency, S265 rank-one Kirchhoff/endpoint covariance, S260 physical Bernoulli clone-content ideal (a different kind of multiplicative object-level read). Fermat's S6112 exact 5/2 elasticity and factorization length spectrum is literally complementary: scalar atom relations can change length, and this electrical code separates the underlying fixed-library core multisets rather than treating a scalar height as a state. In contrast the 63-versus49 examples remain numerical atom relations, not curve identifications or a Collatz step.

The bounded strong-core inventory is exhaustive ONLY for H<=73, using the inherited explicit order bound. The multiplicative independence result is all repetitions of that finite library, not an infinite family of new independent strong species. It says nothing about the existence of missing H or general inverse Schatten/electrical shadows. No proof of Chan–Pak or Collatz.
