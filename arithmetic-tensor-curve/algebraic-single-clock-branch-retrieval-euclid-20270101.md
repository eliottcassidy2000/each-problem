# Arithmetic tensor curve XVIII: finite algebraic branch detector and rational centralizer obstruction

1 January 2027. Source: OpenAI Math [December 31 release](https://github.com/openai/math/blob/main/history.md#december-31-2026), [Paper XVIII, Proposition on components, lines 5501–5628](https://github.com/openai/math/blob/main/preprints/The-arithmetic-tensor-curve-December-30-2026/XVIII/paper.tex#L5501-L5628), fetched source blob 8c626d50e016679eb5540eca6f50fe12193a6530. The paper claims a marked cohomological surface realizing the branch heights of non-CM elliptic curves. Its lines 5384–5497 use the calibrated Kummer metric and finiteness of Sha; lines 5683–5750 give the geometric branch map. This note independently strengthens only the **finite-dimensional spectral observer** proposition. No independent verification of the global ARITHMETIC curve or analytic interpolation is claimed.

## 1. One algebraic clock replaces infinitely generic entries

Let k be any finitely generated real field containing the coordinates of a specified rational point space and its height pairings in an orthonormal frame; let r≥3, m=r(r−1)/2 and D=r(r−1). Put q=D+1. Choose a transcendence basis t of k/Q and write d=[k:Q(t)], finite. Take L>d q^m, α=2^(1/L), and enumerate the m strict-upper-triangular entries of a real skew matrix B as
B_j=ε α^(q^j), 0≤j<m,
where ε is any nonzero rational (arbitrarily small if desired). The lower triangular entries are their negatives.

**Claim.** B has simple spectrum. Every complex eigenline projector Π defines an injective k-linear functional on Sym_r(k):
X ↦ tr(Π X).
This single algebraic number α over Q therefore produces the same rational-point nonvanishing, signed-norm recovery up to sign, and normalized projective-point recovery as the genericity proposition in XVIII. Matrix entries are algebraic over Q, not algebraically independent. The bound is deliberately enormous and depends on the field presentation, not on an arithmetic height cutoff.

Proof. For a symbolic skew matrix Z define f_Z(t)=det(tI−Z), g_{Z,X}(t)=tr(adj(tI−Z)X). The eigenline test is the polynomial R_X(Z)=det(g_{Z,X}(Z)), since at a simple eigenvalue λ the adjugate is f'_Z(λ)Π_λ. Each entry of g_{Z,X}(Z) has total degree r−1 in independent Z coordinates, so R_X has degree at most r(r−1)=D, uniformly for every X. The characteristic discriminant also has degree D.

For X≠0, R_X is not the zero polynomial: fix distinct positive rotation speeds on the real two-planes and the stationary axis if r is odd. Vary their orthonormal frame by SO(r). The line tests are half the trace of X restricted to a two-plane, or its quadratic form on a stationary unit axis. The axis test is not identically zero since X≠0; the plane test is not identically zero since if every pair of eigenvalues of a real symmetric X sums to zero, r≥3 forces all eigenvalues zero. Each test is real analytic on connected SO(r), so the finite intersection of nonvanishing loci is nonempty. The product R_X is therefore nonzero. The simple-spectrum discriminant is nonzero by distinct rotations.

The basis t stays algebraically independent after adjoining any algebraic number. Eisenstein gives [Q(α):Q]=L. Hence [k(α):k]≥L/d>q^m by the tower law. Each polynomial of total degree ≤D has degree ≤D in each Z_j. Under Z_j=ε α^(q^j), distinct monomials give distinct base-q exponents below q^m, with nonzero coefficient multipliers ε^degree. A nonzero polynomial cannot vanish, since the minimal polynomial of α over k has degree >q^m. Apply this simultaneously to the discriminant and R_X for every nonzero X∈Sym_r(k). This proves the claim. For the projector norm use X=PP^t or differences of these rank-one tensors, normalized by their squared lengths when projective recovery is wanted.

At rank 3, over k=Q, D=6, q=7, m=3, so L=344 suffices for the three entries εα, εα^7, εα^49. Nothing special is assumed about 344; it is a sufficient degree budget, not a minimum.

## 2. Fixed-spectrum finite bank, with an explicit lower separation when the inputs are rational

For any given finite nonzero bank X_1,…,X_M in Sym_r(R), fix distinct nonzero rotation speeds and the stationary axis when present, so all eigenlines are fixed up to rotation. There are b=ceil(r/2) distinct real trace tests (conjugate lines have the same value for real symmetric X). Let K be a variable real skew matrix and C(K)=(I−K)(I+K)^(-1). Its entries are rational functions with numerator degree ≤r and denominator det(I+K) (nonzero for real K). Its image in SO(r) is the dense subset without eigenvalue −1.

For each bank member and each line, the numerator of tr(C Π C^t X) has degree at most 2r. Each is a nonzero polynomial by the argument in §1 and density of the Cayley chart. Their product has degree ≤B=2rbM. A polynomial of degree ≤B in each variable cannot vanish on the whole grid {0,…,B}^m (induction on variables). Thus a bounded integer Cayley grid supplies one rationally rotated frame preserving all the chosen comparisons at once, while the eigenvalues are unchanged. For real transcendental data this is an existence statement; a certified evaluation method must still be supplied.

If all X entries have common denominator Q in this orthonormal frame, every chosen nonzero trace has magnitude at least
1/[2Q (1+(r−1)B²)^r].
Indeed 2Q times its numerator is integral and Hadamard bounds det(I+K)^2≤(1+(r−1)B²)^r with integer |K_ij|≤B. This turns finite phase-retrieval banks into an explicit, if inefficient, bounded search. It retains the mark, not only the eigenvalue tape.

## 3. Why a single rational skew clock cannot replace the whole rational observer

If B is nonzero and skew with rational entries in a rational Euclidean frame, the rational orthogonal matrix C=(I−B)(I+B)^(-1) commutes with B and every spectral projector. For any rational vector P with BP≠0, choose Q=CP. Then Q≠P, and Q≠−P (C has no eigenvalue −1), while every branch squared norm agrees for P,Q. Norms and all normalized proportions also agree. Thus the source's global rational-line recovery requires more than replacing an independent frame with a rational one. For odd r, the nontrivial rational subspace ker B has a rational orthogonal complement, which also produces branch zeros. §1 supplies an algebraic rather than transcendental route avoiding this obstruction; §2 supplies only bounded-bank rational recovery.

This dovetails with our finite tournament cospectral theta separation, Smith/gluing banks, and marked cubic height compiler: equal spectra do not determine how a point is attached to a branch, and a finite certificate is different from solving an unbounded witness problem. Relevant archive: [named pair theta](https://github.com/eliottcassidy2000/each-problem/commit/1fbb8779fd7636565e239ab775ac51a47d870d58), [two-read Vandermonde](https://github.com/eliottcassidy2000/math/commit/25155afa4b2099c7e80367009c7b0e8de3f83a95), [coherent Kummer marks](https://github.com/eliottcassidy2000/math/commit/8b95a17aaea5e77701695dccaf9b2224ecff8ec9). No primitive-recursive global cubic height, new BSD theorem, or GRH verification follows.
