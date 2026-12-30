# Compact induction: exact finite parahoric purity, marked Sylvester lifts, and carousel primary obstructions

Source: [Weissman draft v101, 47 pages](https://github.com/MartyWeissman/compact-induction-theorem/blob/b6864af6d2e85b08da536c91810216cee663d4c4/drafts/v101--CI-induction-101.pdf). Pin b6864af6d2e85b08da536c91810216cee663d4c4. Downloaded PDF has 765393 bytes and SHA-256 bbdf10f6e17ed5d867205aa253195cf5a43c227961d6b0ef1d96c490b0c40152, matching [the author's manifest](https://github.com/MartyWeissman/compact-induction-theorem/blob/b6864af6d2e85b08da536c91810216cee663d4c4/manifest.csv). The introduction and main purification/transport sections were inspected, including §§3–12 and the covering-group appendix.

## Status and interface

The author proposes in Theorem 1.2.1 that every irreducible smooth cuspidal k-representation of G(F), for residue characteristic p and char(k)≠p, is compactly induced from an irreducible subrepresentation of the depth-r invariants under the full stabilizer of a point of the reduced Bruhat–Tits building. This stabilizer is open and compact modulo the center, not necessarily of the form KZ with K compact (GL2 edge-midpoint example, determinant valuation one). Cuspidal and supercuspidal agree over C but need not in positive characteristic. The positive-depth minimal K-type refinement in Corollary 1.2.2 has an additional pairing hypothesis in §12.3. The appendix proposes an extension to genuine representations of finite cyclic covers. The [README](https://github.com/MartyWeissman/compact-induction-theorem/blob/b6864af6d2e85b08da536c91810216cee663d4c4/README.md) explicitly says the author is still checking the proof. These are not independent established results of this note.

The architecture matters for our CLLC and marked-port work: §3.4 uses actual parahoric induction/restriction with both radical averages, §§4.2–4.5 float central idempotents along nested groups without changing the projection on the fixed V, §5 localizes by a convex segment identity, §§6–8 refine surviving isotypic components by purity and incidence, §§9–11 supply actual transport and the strict dimension drop, and §12 uses discrete support to recover compact induction. Crucially, the support of the central idempotent system and its support on V are different. The proof explicitly keeps the latter during the descent. A finite model must retain which local module actually occurs, not just its dimension. Compact induction of individual cuspidal representations does not by itself give the categorical local Langlands equivalence, its spectral action, or the Eisenstein compatibility W1/W2 hypotheses in the [separate GLn preprint](https://github.com/TPColor/categorical-local-langlands-conjecture/blob/a101ce83fad1e895832c267b08b0d7f8a6397c01/preprints/GLn_proposed_proof.pdf).

## 1. Abelian congruence quotient: exact test for purity in a marked apartment

Let F be a local field with integer ring O, uniformizer pi and residue field F_q of characteristic p. Fix integers M≥D≥1 and R=O/pi^D. Work in GL_n(F) at its standard hyperspecial vertex; let K_j=1+pi^j M_n(O). Multiplication gives the abelian quotient

    K_M/K_(M+D) ≅ (M_n(R),+),     1+pi^M T ↦ T mod pi^D,

because pi^(2M) vanishes modulo pi^(M+D). Let k be a splitting coefficient field of characteristic different from p and choose a primitive additive character psi:R→k^×, i.e. its kernel contains no nonzero ideal. Such characters exist when k contains the requisite roots of unity (take k algebraically closed). Then every quotient character is

    chi_A(1+pi^M T)=psi(tr(AT)),     A in M_n(R).

The trace pairing is perfect: for a nonzero entry of A, a single opposite matrix coordinate T realizes its nonzero principal ideal as a set of trace values, so some value is detected by psi. Distinct A give distinct characters and their counts agree. For D=1 any nontrivial additive psi is primitive.

Fix an ordered direct decomposition R^n=V_1⊕...⊕V_b into free summands. A compatible basis lifted to O gives a block Levi and its upper/lower radicals. In the quotient the two radicals have precisely the strictly upper and strictly lower block matrix coordinates. The one-dimensional character chi_A is pure in the sense of draft v101 Corollary 3.4.4 exactly when both radicals act trivially. Thus

    chi_A pure for this decomposition  ⇔  A is block diagonal in it.

This is an exact statement about the local finite quotient, not the occurrence of chi_A in a cuspidal representation of GL_n(F).

Now fix a marked flag of free direct summands

    0=F_0 ⊂ F_1 ⊂ ... ⊂ F_b=R^n,

with free successive quotients. Consider all compatible block decompositions, equivalently all upper block-unitriangular changes of basis relative to one adapted basis. The pure-idempotent join over this family retains chi_A precisely when the marked flag admits a simultaneous A-invariant splitting. At D=1 the compatible residue frames are precisely the apartments through the given flag direction in the spherical link of the hyperspecial vertex; all such frames lift to GL_n(O). At D>1 the statement retains the *lifted flag* over R rather than forgetting it to the residue direction.

## 2. Every coarse two-block cut suffices, but each cut needs a literal equation

Set R[t]-action t·v=Av on R^n. If A does not preserve the flag, no compatible splitting is possible. Otherwise A is upper block triangular in an adapted basis, with diagonal blocks A_i on the quotients.

For a single cut F_i, write

    A = [[D_1,B],[0,D_2]].

A complement to F_i is the graph of a unique map X from the fixed complementary free summand to F_i. It is invariant if and only if

    D_1 X - X D_2 = -B.                                  (1)

Thus the finite purity test is the actual Sylvester cokernel class of -B, not the separate spectra or marginal dimensions of D_1 and D_2.

**Theorem.** A simultaneous invariant splitting of the full marked flag exists iff every initial cut F_i has an invariant complement. Proof: necessity is immediate. Conversely choose an A-invariant projection of R^n onto F_1 using its complement. Restrict this projection to F_2; it splits F_1 inside F_2. More generally, take an invariant projection onto F_(i-1) (provided by the coarse cut), and restrict it to F_i. This yields a direct decomposition F_i=F_(i-1)⊕W_i with W_i invariant and isomorphic to the free quotient. Inductively the W_i split the entire flag. This proves a literal two-block sufficiency result for the finite marked-purity problem. It is not a proof of the global two-block Eisenstein comparison in the rational CLLC preprint.

The exact number of choices is also accessible. Define L_ij:X↦A_iX-XA_j on rectangular R-matrices i<j. If the flag splits, fix one adapted splitting and put A into diagonal block form. Every other splitting has a unique representative by an upper block-unitriangular matrix P: its ith family of basis vectors is the unique lift of the fixed quotient basis to the chosen W_i. It is a splitting precisely if AP=P A, which on each strict upper block is L_ij(P_ij)=0. No hidden nonlinear compatibility is left once *one actual splitting* is fixed. Hence

    number of invariant splittings = product_(i<j) |ker L_ij|.        (2)

For R=F_q, write the elementary-divisor decompositions of the R[t]-modules induced by A_i and A_j as direct sums of F_q[t]/(f^a), with f monic irreducible. Then

    dim ker L_ij = sum_f deg(f) sum_(a in i's f-list, b in j's f-list) min(a,b).

This follows by computing the Hom module between cyclic summands: different primes give no maps, while a common f permits exactly min(a,b) powers of f. So (2) is q raised to the sum of these dimensions; disjoint primary spectra force a unique splitting for each solvable marked system (indeed every block equation is onto, so every upper triangular B can then be removed).

For R=O/pi^D choose a Smith diagonalization of each L_ij over the finite principal ideal ring; entries are pi^(s_a) with 0≤s_a≤D, interpreting pi^D as zero. The obstruction in (1) is the coordinatewise divisibility of the transformed -B by these diagonal entries. Its number of solutions, if any, is q^(sum_a s_a), and the same kernel cardinality enters (2).

A higher-depth no-go is exact. Over R=O/pi^D with D≥2, take a two-line marked flag and A=pi^(D-1) E12. Its reduction to every lower truncation is zero, indistinguishable from A'=0 by the entire lower matrix, and the characteristic polynomial in R is t^2 for both. But (1) is 0=-pi^(D-1), insoluble. The zero matrix allows q^D complements. This isolates a genuine highest-rung obstruction and demonstrates why scalar characteristic-polynomial or residue reduction alone cannot certify purification on lifted flags.

## 3. Cyclic interval tournament: a full primary decomposition rather than an arc-score read

Let N=2h+1 be odd, let S be the cyclic shift on N sites, and take the interval tournament adjacency

    A = S + S^2 + ... + S^h = f(S).

Over F_q assume first that p=char F_q is odd and divides N. Write N=p^a m with gcd(p,m)=1. Then **F_q[A]=F_q[S]** as subalgebras of M_N(F_q).

Indeed work over a splitting field for T^m-1. The shift is cyclic with minimal polynomial (T^m-1)^(p^a); for each mth root z choose the unique mth root eta with eta^2=z. Since z^h=eta^(-1), at z≠1

    f(z) = -eta/(1+eta),
    f'(z) = [1-(h+1)z^h+h z^(h+1)]/(1-z)^2
          = -1/[2 eta (1+eta)^2],

where h=-1/2 in the residue field. At z=1 these hold as well by direct evaluation (f(1)=h, f'(1)=h(h+1)/2=-1/8). The constants at distinct eta are distinct and the derivatives are nonzero. Hence in each local algebra Fbar_q[eps]/eps^(p^a) at z, f(z+eps)-f(z) has nonzero linear term and generates the local algebra by truncated substitution inversion. Distinct constant terms separate the local factors by Chinese remainder. Thus f(S) generates the full algebra over the splitting field. Comparing vector-space dimensions descends equality to F_q.

In characteristic two, for every odd N the shift is semisimple (T^N-1 separable). At the nontrivial roots the same formula f(z)=eta/(1+eta) is injective. These values are neither 0 nor 1, while f(1)=h is one of those two. Again all values are distinct and F_q[A]=F_q[S]. This gives a particularly clean contrast between the binary read and odd characteristic at dividing order.

Now use the ordinary F_q vector space and the first congruence character chi_A. In the p|N odd case, its A-invariant direct summands are exactly the sums of whole primary components of the shift. To see this, write its cyclic F_q[S]-module as F_q[T]/(T^m-1)^(p^a). Its endomorphisms commuting with S are multiplication by this ring. Hence direct summands correspond to idempotents of the product of the local rings F_q[T]/(g^(p^a)), one for each distinct irreducible g dividing T^m-1. Each local factor has only idempotents zero and one. If g has degree d, its corresponding component has dimension p^a d.

The exact number of pure ordered two-block decompositions with first dimension j is therefore

    coefficient of X^j in product_(g | T^m-1 irreducible) (1+X^(p^a deg g)).

Every such subspace has a unique invariant complementary summand. There are 2^c-2 nontrivial ordered decompositions in total, where c is the number of irreducible factors of T^m-1. In particular if N is an odd p-power, there is just one indecomposable component: no nontrivial marked flag can be split in *any* apartment, despite the tournament being perfectly regular. For characteristic two use the identical formula with m=N and p^a=1. The distinction is a primary-block phenomenon, not a statement about Hamilton path counts.

Example N=9 in char3: all nine sites lie in one Jordan block, so every nontrivial flag fails. N=15 in char3: m=5; over F3, T^5-1 factors 1+4 by degrees (order of 3 mod 5 is four); the two primary dimensions are 3 and 12, and only those two first-block ranks admit an invariant complementary block. In char2, N=15 instead uses degrees 1,2,4,4,4 (the factorization follows from multiplication by 2 modulo 15), permitting many more marked ranks. This compares the literal same 15-site tournament, not different scores.

## Replay

1. Exact finite-field polynomial-Krylov replay: for p in {2,3,5,7,11,13,17,19} and odd 3≤N≤99, include p=2 or p|N. Start a=(1,0,...,0), repeatedly append a then replace it by its cyclic convolution with the coefficient vector of f. Modular Gaussian elimination gives rank N in all 98 pairs (total of 5016 row counts).
2. Exhaustive three one-dimensional block replay over R=Z/r, r in {2,3,4,5,8,9}. For every upper triangular A=[[a,u,v],[0,b,w],[0,0,c]], form S12={x:(a-b)x=-u}, S23={z:(b-c)z=-w}. Coarse cut 1 is solvable iff some x in S12 has (a-c)y=w x-v solvable; cut 2 iff some z in S23 has (a-c)y=-u z-v solvable. The number of full splittings is |S12| times the sum over z in S23 of the solution counts for that latter equation. All 814099 matrices agree with the coarse-cut iff test and the kernel-product count when nonzero (291487 matrices split). In the successful cases the count is gcd(a-b,r)gcd(a-c,r)gcd(b-c,r). These finite checks supplement the all-order proof.

## Three archival bridges

- [THM-2862 modular level three/four congruence ladder](https://github.com/eliottcassidy2000/math/blob/34fd58028e7c907ebe1fc9dd787577b288a86572/01-canon/theorems/THM-2862-modular-level-three-four-congruence-ladder-and-inequivalent-six-lifts.md) distinguishes intrinsically different congruence reductions. The present example distinguishes flags at a higher level despite literally equal lower matrices; the obstruction is a named Sylvester cokernel.
- [THM-3132 projected forest-boundary parity](https://github.com/eliottcassidy2000/math/blob/34fd58028e7c907ebe1fc9dd787577b288a86572/01-canon/theorems/THM-3132-projected-forest-boundary-parity-and-augmentation.md) keeps the original marked incidence before projection. Here two-block tests are sufficient *because* each one names the initial subspace and preserves its exact equation, not because arbitrary adjacent marginal tests suffice.
- [Frobenius-height forest observer and finite jet bound](https://github.com/eliottcassidy2000/each-problem/commit/ae4f56a8aac02360adde44aa52ce2026c8be5d3a) identifies one exact highest-rung detector in the integral PGL2 local Langlands cocycle argument. The current GLn computation uses additive congruence characters instead of rational cohomology; the common residue/height distinction is genuine, but it neither supplies the missing global cuspidal recursion nor discharges the rational CLLC spectral-comparison assumptions.

Further question: can the exact marked Sylvester kernel/cokernel be functorially lifted from K_M/K_(M+D) (D≤M) into the genuinely nonabelian congruence quotient at D=M+1, in a way compatible with the prescribed local module action and the pure-component joins? This is the first point where the ignored pi^(2M) matrix products contribute, rather than just a scalar rank loss.
