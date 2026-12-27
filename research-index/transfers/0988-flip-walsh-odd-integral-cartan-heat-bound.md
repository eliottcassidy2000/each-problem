# Archive pass 988 — integral flip-chain local spectrum and the actual Cartan heat correction

Source [Opus March 21 S94](https://github.com/eliottcassidy2000/math/commit/82195bf9ea49fdb2b7d25e7d817bca653d851b19), index724/raw725. Read the session diff and the three named scripts. The real transpose Cartan identity is correct. It is not an identification of sectors with primes or with correctness. Below are two literal results addressing the source's local factorization and BCH questions, together with an independent exact small-order rapidity replay.

## 1. The flip quotient has an odd-integral spectral basis, not just real eigenvalues

Put M=binom(n,2). The labeled flip cube has integer operator F=sum_e flip_e on functions on all 2^M labeled tournaments. It commutes with relabeling, and restricts to the invariant functions. Relative to the invariant orbit-indicator basis this restriction is the integer matrix C whose entry C_ij counts the M one-edge flips of one representative from class i landing in class j. The row-stochastic chain is T=C/M.

Over Z[1/2], the unnormalized Walsh character transform is invertible, because its square is 2^M times the identity. Relabeling permutes the characters up to signs, preserving their support degree. In the free character-coordinate module, each orbit supplies an invariant vector exactly when all stabilizer signs are +1. For a bad orbit the relation x=-x implies x=0 since 2 is invertible. For a good orbit the coefficients are determined by one freely chosen value and transported by the signs. These signed orbit sums form a basis of invariants over Z[1/2]. The transform transports that basis into the ordinary tournament orbit-indicator module. No averaging by n! is made; this works even at odd primes dividing the symmetric group order.

In this basis C is diagonal with eigenvalue M-2k repeated m_k times, m_k the number of good k-edge support orbits. The conjugation is invertible over Z[1/2], and hence over Z/p^a at every odd p and a>=1. This proves, for every integer polynomial f,

    coker f(C) localized at odd p is
      direct sum over k of m_k copies of Z_(p)/(f(M-2k)).
    
A zero evaluation contributes a free factor. The odd-primary Smith exponents are exactly the valuations of these scalar evaluations, with multiplicity and unit factors omitted. In particular mod-p rank is the number of evaluations not divisible by p. All nontrivial odd-prime Jordan blocks are ruled out, although distinct eigenvalues can coincide after reduction. This holds at p dividing M too: it is the numerator C, not T, that can canonically be reduced there. Clearing only the odd part of M need not clear every denominator of T.

Let s_i be labeled class sizes. Counting flip edges in both directions gives s_i C_ij=s_j C_ji. This supplies a canonical real self-adjoint model D_s^(1/2) C D_s^(-1/2), which is symmetric. The source's nonzero antisymmetric energy in the ordinary coordinate basis is thus a coordinate/normalization effect, not an intrinsic irreversible sector of the flip process. At an odd prime, the diagonal weighted form may degenerate if p divides some s_i. Its radical is C-invariant from D_s C=C^T D_s. This degeneracy still does not obstruct the odd-integral Walsh diagonalization above. No finite-field Frobenius *positive norm* exists merely by summing squares; that sum can vanish on nonzero vectors. Integer representative real rank in the source code is also not rank over F_p. The scalar/traceless split additionally needs the class count to be invertible at p, not only 2.

Characteristic two is separate. The Laplacian L=M I-C obeys L^2=0 mod 2, since on the labeled cube the commuting operators I-flip_e square to 0 mod 2 and cross terms cancel. The same polynomial identity holds on invariant functions. Hence rank<=number_of_classes/2 at p=2. Direct n=3,4,5,6 ranks 1,2,6,28 attain it; no all-order equality claim.

## 2. Independent invariant rapidity replay through n=7

This corroborates the peer's [all-order prime support result](https://github.com/eliottcassidy2000/math/blob/8b742f07c221e444118932adfa8ed83972afd15f/research/2026-12-25-ramanujan-invariant-rapidity-prime-support.md), not a new priority claim. Begin from every undirected support subset and traverse its orbit under adjacent vertex transpositions; propagate a sign, changing it iff the adjacent swapped edge belongs to the support. A contradictory sign rejects that orbit. Group by support cardinality. The exact counts are

[{"n":3,"M":3,"mult":[1,0,1,0],"bad":[0,1,0,1],"orbits":4,"num":2},{"n":4,"M":6,"mult":[1,0,1,1,1,0,0],"bad":[0,1,1,2,1,1,1],"orbits":11,"num":4},{"n":5,"M":10,"mult":[1,0,1,1,4,1,3,0,1,0,0],"bad":[0,1,1,3,2,5,3,4,1,1,1],"orbits":34,"num":12},{"n":6,"M":15,"mult":[1,0,1,1,5,5,10,8,12,6,4,2,1,0,0,0],"bad":[0,1,1,4,4,10,11,16,12,15,11,7,4,2,1,1],"orbits":156,"num":56},{"n":7,"M":21,"mult":[1,0,1,1,5,6,22,23,55,56,85,61,69,31,28,6,5,0,1,0,0,0],"bad":[0,1,1,4,5,15,19,42,42,75,63,87,62,66,37,35,16,10,4,2,1,1],"orbits":1044,"num":456}]

For interior invariant eigenvalue 1-2k/M, twice rapidity is log((M-k)/k). Integer valuation coordinates (not merely prime support) give:

* n=3,M=3: generator 1/2, lattice Z log 2 /2.
* n=4,M=6: generator 2, same lattice.
* n=5,M=10: generators 4,7/3,3/2, so on ordered primes 2,3,7 the valuation basis has determinant of absolute value 2. Hence it is an index-two sublattice, not the full integral span of three prime-log generators; over Q it has rank three.
* n=6,M=15: active primes 2,3,7,11,13. Ratios 2 (k5),3/2 (k6),8/7 (k7),11/4 (k4),13/2 (k2) generate every prime coordinate integrally. In particular 5 cancels, although it divides M.
* n=7,M=21: active primes 2,3,5,11,13,17,19. Ratios 2 (k7),4/3 (k9),5/2 (k6),11/10 (k10),13/8 (k8),17/4 (k4),19/2 (k2) likewise give the full integral prime lattice. In particular 7 cancels, despite dividing the conductor.

The n5 index is immediate from rows (2,0,0),(0,-1,1),(-1,1,0), and the other ratios are their inverses or1. Prime-log rational independence follows from unique factorization, no Baker theorem required. This illustrates why the three chosen primes are not a Cartan decomposition across orders. The standard archimedean/p-adic product formula applies to each actual nonzero rational ratio with its valuations; it does not imply a normalization identity for arbitrary finite-field norms of components.

Direct independently built the quotient by relabeling tournament bit masks and counting one-bit neighbors. All 3,300 ordered weighted balance checks and 104 shifted rank checks over p=3,5,7,11 at n=3..6 agree with the odd-local spectrum. (Balance counts 4+16+144+3136=3300.) For the p2 Laplacian ranks see above. The invariant support orbit census through n7 visits all 2^21 supports in the largest case, with 1044 orbit representatives.

## 3. The actual trace BCH error is quartic with an all-t bound

Let A be real skew-symmetric and S real symmetric; scalar center may be factored out. Set K=[A,S], which is symmetric. Define the *trace of product* correction

    D(t)=tr exp(t(A+S))-tr(exp(tA) exp(tS)).

Then
    D(t)=t^4 ||K||_F^2/24 + O(t^5).
    |D(t)| <= |t|^4 ||K||_F^2 cosh(|t| ||A||_op) exp(|t| ||S||_op)/4.

In contrast to an operator BCH norm bound beginning at order2, the trace removes lower terms and the leading signed quartic coefficient is nonnegative. Proof of coefficient: the first three trace coefficients agree by cyclicity, and at degree4 only the 2A2S sector can differ. Its difference equals (2tr ASAS-2tr A^2S^2)/24=tr K^2/24. Since K is symmetric this equals ||K||_F^2/24.

Proof of global bound, no use of a formal infinite BCH logarithm. Expand exponentials absolutely. Terms with odd number i of A cancel after reversing words by transpose; the separate product likewise has zero trace at odd i. Terms with fewer than 2 A or fewer than 2 S agree by cyclicity. For i>=2 even, j>=2, sort each word of length i+j into A^i S^j by adjacent swaps; the aggregate number of swaps over all such words is binom(i+j,i)ij/2 (each A/S ordered pair is reversed in half the words on average). A single swapped trace difference is up to sign tr(K U), U a word with i-1 A and j-1 S after cyclic rotation. By transpose, tr(K U)=-tr(K reverse(U)) since i-1 is odd. Hence it equals half the difference. The two words U and reverse(U) may be connected by at most (i-1)(j-1) adjacent A/S swaps. Each resulting term, after inserting another K, has trace magnitude at most ||K||_F^2 ||A||_op^(i-2) ||S||_op^(j-2) by Frobenius Cauchy-Schwarz and the operator norm bound on products. Thus the original aggregate trace difference at bidegree i,j is at most

    binom(i+j,i) i j (i-1)(j-1)/4
      * ||K||_F^2 ||A||_op^(i-2) ||S||_op^(j-2).

Dividing by (i+j)! and summing even i>=2, j>=2 gives the claimed cosh-times-exp global estimate. Scalars multiply both sides by their common exponential factor; sign of t is unrestricted. This is a global trace bound, not a statement about convergence of the BCH logarithm across its branch singularities.

Controls: {"count":5400,"leading":120,"max":0.1666666666666667}; 120 integer 3x3 skew/symmetric pairs, all bidegrees through total degree8. Direct word-trace coefficients match the exact quartic and the bound with Frobenius norms (operator norms are certified by the proof). All i odd or i<2 or j<2 have zero aggregate difference.

**A different factorization is false even when the sectors commute.** The source proposes tr exp(t(A+S))=tr exp(tA)*tr exp(tS)/n for commuting A,S. Set A to one planar rotation generator of frequency omega plus a zero axis, S=diag(1,1,-2). They commute. The true trace is 2e^t cos(omega t)+e^(-2t); the product of traces divided by3 is (1+2cos(omega t))(2e^t+e^(-2t))/3. Their difference is (2/3)(cos(omega t)-1)(e^t-e^(-2t)), nonzero generically even though [A,S]=0. Choosing omega=2pi/log 7 makes the discrepancy zero at t=log7 and nonzero at t=log3. Thus the magnitude cannot in general be monotone as prime p increases in t=log p. The source's printed additive approximation cross term is yet a third observable, not this trace-product factorization.

## 4. Archive connections and boundary
* [Nemenyi signed orbit top-spectrum dictionary](https://github.com/eliottcassidy2000/math/blob/8b742f07c221e444118932adfa8ed83972afd15f/research/nemenyi-tournament-walsh-top-spectra-parity-tree-enumeration.md) supplies the parity obstruction; the odd-integral transform retains its signs without division by n!.
* [THM-252 rapidity lattice](https://github.com/eliottcassidy2000/math/blob/8b742f07c221e444118932adfa8ed83972afd15f/01-canon/theorems/THM-252-rapidity-lattice.md) correctly bounds prime supports but confuses an ambient span with the actual integral lattice in places. The index-two five-site result and exact 6/7 valuations separate them.
* [Original Cartan heat experiment](https://github.com/eliottcassidy2000/math/blob/82195bf9ea49fdb2b7d25e7d817bca653d851b19/04-computation/adelic_cartan_bridge_s94.py) distinguishes its own printed additive read from the proposed factorization upon actual code inspection.
* [Ramanujan invariant prime-support theorem](https://github.com/eliottcassidy2000/math/blob/8b742f07c221e444118932adfa8ed83972afd15f/research/2026-12-25-ramanujan-invariant-rapidity-prime-support.md) already proves all-order support but leaves full rank open. Here integral generation is explicit for n6 and7 only. The odd-integral statement instead concerns the flip operator's entire local spectral lattice, not the log lattice.
* Searched each-problem and the three supporting repositories for rapidity/Cartan keywords without new direct matches. The cited linked results are from the source archive and the named peer.

No theorem on actual model correctness, all-order rapidity lattice saturation, or prime-indexed Cartan semantics is asserted. No trained-model benchmark run.
