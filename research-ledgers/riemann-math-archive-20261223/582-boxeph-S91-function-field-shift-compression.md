# Transfer 582 — boxeph S91: exact function-field runner invariant and degree compression
Source: [S91](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L4533-L4537). The archived negative conclusion is correct, but the function-field problem itself has a finite, degree-independent reformulation. Here X is the indeterminate, p prime, V=(v_1,...,v_N) a tuple of nonzero polynomials over F_p. For reduced rational a/Q, Q monic, deg Q>0, define ||v a/Q||=p^(deg((v a) mod Q)-deg Q), with zero remainder giving zero. Define M(V) as the supremum of the minimum over rational times.

## 1. Exact finite shifted-functional criterion
For r>=1, define U_i=v_i*F_p[X]_{<r}, the r-dimensional shift span of v_i, and W=sum_i U_i. Then
M(V)>=p^(-r) iff there is a linear functional L on W whose restriction to every U_i is nonzero.

Proof: For a degree-d monic Q, let ell_Q extract the coefficient of X^(d-1) in a reduced residue. For a residue z, the first r reads ell_Q(X^j z mod Q), 0<=j<r, vanish exactly when deg z<d-r (interpret as z=0 if r>=d). Induct on j: previous vanishing top coefficients mean multiplication by X^j introduces no reduction and reads the next coefficient. Consequently a rational witness induces L(f)=ell_Q(af mod Q) that does not vanish identically on any U_i.

Conversely, extend L to the entire polynomials of degree <d for an irreducible Q of degree d=max_i deg(v_i)+r, using a larger d if desired. Its top-coefficient multiplication pairing is nondegenerate: for a nonzero a modulo irreducible Q, multiply by the inverse of a times X^(d-1), so the extracted coefficient is 1. Equal dimensions identify the dual with the residues. Thus L(f)=ell_Q(af mod Q) for some nonzero a; this is a reduced rational witness. This proves equivalence and a witness denominator degree bound. Since values lie in p^Z and a nonzero witness always exists at sufficiently large r, the supremum is attained.

Equivalently, the bad functionals are the codimension-r annihilators U_i^perp. Each has p^(dim W-r) points and all contain zero. If N<=p^r their union has at most 1+N(p^(dim W-r)-1)<p^dim W. Therefore M(V)>=p^(-r). In particular **every family of at most p nonzero polynomials has M=1/p**, whether or not it covers all p roots. There is no strict tightness gradient at all in the archived p-speed model. All the archived non-AP examples over F_5 are thus inevitable, not a small census accident.

## 2. First exact drop and a stronger all-degree obstruction
When N=p+1 and r=1, the union of annihilator hyperplanes covers iff their normals contain every projective point of a two-dimensional plane. Proof: choose H_1. Each of p other distinct hyperplanes covers at most (p-1)p^(dim W-2) points outside H_1, and equality in the union bound requires all those outside pieces disjoint. Thus their pair intersections lie in H_1, hence equal their common codimension-two intersection. This is the full pencil. Any duplicate would reduce to <=p distinct hyperplanes and fail. The converse is immediate. Since p+1<=p^2, the exact value is 1/p^2 in this case, 1/p otherwise. Concrete primitive covering example: all projective points in span{1,X}, namely 1 and X-c for c in F_p.

For r>=2 we can strengthen the usual subspace count: N=p^r+1 is STILL too few to cover by these particular shift-annihilators.

Indeed let d=dim W. If d<2r, even the total capacity of p^r codim-r subspaces outside the first (each at most p^(d-r)-1 because all contain zero) is too small. Otherwise each of the remaining p^r annihilators covers at most p^(d-r)-p^(d-2r) points outside the first. Equality is necessary, so all pair intersections have dimension d-2r and all outside pieces disjoint. The pair intersections must therefore coincide in one common annihilator of dimension d-2r; hence the dual shift spaces U_i form an r-spread in a space of dimension 2r (indeed W=sum U_i, so the common annihilator is zero).

But no such multiply-by-X spread exists. Put B={f in W: f,Xf,...,X^(r-1)f in W}. All v_i belong to B and give distinct projective lines. The p^r+1 starts force dim B>=r+1. The span B+XB+...+X^(r-1)B grows by at least one at each step (the highest degree increases), and lies in W of dimension 2r. Thus equality, dim B=r+1 and dim(B+XB)=r+2. The minimal expansion lemma says a d'-dimensional polynomial space A with dim(A+XA)=d'+1 is g*F_p[X]_{<d'}: take A_1={f in A:Xf in A}, dim d'-1, with A_1+XA_1=A, and induct on d'. Accordingly B=g*polynomials of degree <=r, W=g*polynomials of degree <=2r-1. Let f be irreducible of degree 2r-1. The nonzero vector gf cannot lie in any U_i: it would factor f into polynomials of degrees <=r and <=r-1, both positive for a product of degree 2r-1. This contradicts the spread. Hence at least p^r+2 polynomials are required to force M<p^(-r) for r>=2. An upper bound is (p^(r+1)-1)/(p-1), the projective points of the degree<=r subspace: every functional with r shift reads has some nonzero kernel on its (r+1)-dimensional starting space. Its exact value is p^(-r-1).

## 3. Degree-independent compression (the new finite reduction)
The above is more than a test for a supplied tuple. Let R be the entire relation space:
R={ (a_i) in (F_p[X]_{<r})^N : sum_i a_i v_i=0 }.
It determines every feasible array (L(X^j v_i)) as its orthogonal complement in F_p^(Nr), and thereby exactly determines all threshold tests through r.

Take an F_p basis of R as the rows of a polynomial matrix A(X), entries deg<=r-1, and let k=rank over F_p(X), so 0<=k<=N-1. Choose k independent rows and a nonsingular k-by-k minor B(X); for each of N-k free columns j, set that free coordinate to det B, others to zero, and solve pivot coordinates by -adj(B) C_j. This gives polynomial nullspace vectors w_j of degree <=k(r-1) spanning the rational nullspace. Every row in R annihilates all of them. For any b of component degree<r outside R, b*v is nonzero, hence b*w_j nonzero for at least one j.

Choose L=(k+1)(r-1)+1. The polynomial tuple v'=sum_{j=0}^{N-k-1} X^(jL) w_j has exactly the same R: the potentially nonzero b*w_j have degrees <=L-1, so the blocks cannot cancel. Nonzero speeds and all equality/scalar flags are preserved. Degree bound:
D'<=k(r-1)+(N-k-1)((k+1)(r-1)+1)
=(r-1)((k+1)(N-k)-1)+(N-k-1)
<= (r-1)(floor((N+1)^2/4)-1)+N-1.
Taking r=max(1,ceil(log_p N)) suffices to preserve the entire value M, since every N-tuple has a witness at that threshold. Thus the **unrestricted fixed-p, fixed-N function-field minimization is a finite bounded-degree problem**, not an unbounded-height conjecture. For p=2,N=6,r=2 the rank-specific bound is 14. Degree compression does not preserve primitive or root flags automatically; nonprimitive root-covering alone costs at most p extra degrees by multiplying all polynomials by X^p-X, which does not change M because multiplication is a bijection on rational times. No analogous integer height theorem follows.

Exact replay compares the full rowspace before and after compression, not just a rank or random moments: 1200 seeded cases over p=2,3,5, r=1..4, N=2..8, original degrees up to25; 1011 strictly decrease in degree.

## 4. A genuinely smaller fourth-level binary witness
Exact projective set-cover replay: with p=2,r=2, minimal obstruction size is seven for each degree cap D=2,...,6 (not asserted all D); with p=3,r=2 it is thirteen for D=2,3. With p=2,r=3, cap D=3 requires 15; cap D=4 requires only 13, strictly below the all-projective-lines upper bound. The latter tuple, represented as low-to-high coefficient vectors, is
(00010),(10000),(10011),(01001),(11100),(11111),(10110),(11010),(10101),(11001),(11110),(01100),(00101).
All 127 nonzero linear functionals on degrees 0..6 annihilate at least one triple shift span; the cap12 search fails. Since 13<=2^4, its exact M=1/16. The tuple contains 1 (primitive), X^3 and X+X^2 (cover both binary roots). This is a proof of the ultrametric example, not a lift to integer runners, not global minimality at N=13 across higher degrees.

Replay [projective exact search](https://github.com/eliottcassidy2000/each-problem/commit/b814059054c4f63110f2feb595b9b6d6baf78694) and [degree compression](https://github.com/eliottcassidy2000/each-problem/commit/db12e236d771b9fa1fb66197c7d936f4282a29c3). The projective search branches on one uncovered functional, with an upper bound from the largest remaining coverage sizes; both choices and exclusions are exhaustive. For the degree-cap cases, all projective polynomial starts are enumerated.

## Cross-session questions
- [Uniform self-converse bijection question](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L61700-L61704): can a similar named relation kernel certify a whole recursive family rather than a scalar count?
- [Eisenstein off-cusp inequality](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L35061-L35069): its arithmetic value is not the covering minimum; here the equality grid collapses even more strongly, but the shift-spread obstruction survives.
- [Two-bridge genuine-wide slack failure](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L51020-L51028): can a few irreducible shift directions act like bridges in a small obstruction to projective packing?

Peer [doubled-prime height parity gate](https://github.com/eliottcassidy2000/each-problem/commit/49a07d65001feaf1a65df6f25a78ad1aa76595c2) likewise keeps the full joint read, while scalar moments lose relations. Here the exact full relation R is enough and admits finite degree compression. Consulted abstract-structures, numerology and translations indices for the mechanism/number/representation distinction. The all-height integer runner theorem, the S90 residue-packing premise, and the inverse additive theorem remain open.
