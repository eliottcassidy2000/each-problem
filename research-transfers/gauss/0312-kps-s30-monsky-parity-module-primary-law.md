# Monsky nullity under arbitrary parity module substitution: all p-primary layers

Transfer 312, [KPS S30](https://github.com/eliottcassidy2000/math/commit/6596bf18f0b6c6995cff2697d6bdf9d57773ba79), THM-5155/5156. Its audited nu=0 count spectrum is complete below 2657 except 3,7,13,19,21; only gaps below 125 are decided at every order. It uses additivity over ordinal joins. We extend the algebra to arbitrary substituted tournaments, including mixed even and odd block sizes.

Let M(T) over F₂ be outgoing adjacency with diagonal chosen to make row sums zero. Write f(X)=X²+X+1 and nu_j(T)=dim ker f(M(T))^j, j≥1 (nu_1 is the archived Monsky number). Given any quotient B on r vertices and nonempty modules U_i of sizes m_i, put T=B[U_1,...,U_r], and O={i:m_i odd}. Then
    nu_j(T) = nu_j(B[O]) + Σ_i nu_j(U_i)   for EVERY j≥1.
More strongly, the f-primary part of the global linear operator is a direct sum of the shifted local f-primary parts and that of the odd-induced quotient. Shifting by 1 preserves f; the nullity ladder determines the complete f-primary elementary divisors. No statement about other eigenvalues or ranks of elliptic curves is made.

Proof. Write V_i=F₂^{m_i}, 1_i its constant vector, s_i the sum-of-coordinates functional. The diagonal block of M(T) is D_i=M(U_i)+d_i I where d_i=Σ_{i→l} m_l mod2; external blocks are B_il 1_i s_l. We have D_i 1_i=d_i 1_i and s_i D_i=(m_i−1+d_i)s_i, since M(U_i)+M(U_i)^T=J+I. In particular f(D_i)1_i=1_i and s_i f(D_i)=s_i, and f(D_i)=f(M(U_i)).

Use Fitting splitting of each V_i into P_i=ker f(D_i)^N and R_i=im f(D_i)^N for any sufficiently large N. The constant vector belongs to R_i and s_i kills P_i. Hence arbitrary cross blocks vanish on the P_i and have image in R_i; the global operator preserves their individual direct summands and R=⊕R_i. On R, the span C of the constant vectors is invariant. The operator induced on R/C is block diagonal, with each quotient f-invertible because f(D_i) is invertible on R_i and acts as identity on the constant line. Thus every vector of ker f(M|R)^j belongs to C.

In the constant-coordinate basis c_i, the matrix on C has diagonal d_i and off-diagonal B_il m_l mod2. Order even modules first: it has block form [[diag(d_even), B_even,odd],[0, M(B[O])]]. The upper-left scalar block is f-invertible. Therefore projecting onto odd coordinates identifies ker f(M|C)^j with ker f(M(B[O]))^j: for each admissible odd vector, the upper equations determine exactly one even vector. Adding the local P_i kernel dimensions proves the formula. QED.

## Consequences
- For all odd fibers the full quotient participates; for all even fibers the quotient contributes zero. Even singleton-free substitutions therefore can hide an arbitrary quotient without adding Monsky nullity.
- For an ordinal quotient, M(B[O]) triangular with diagonal 0 or 1, so its f-primary part is zero; this recovers the archived ordinal additivity.
- A cyclic triangle of modules contributes the extra two-dimensional Monsky kernel exactly when all three sizes are odd; with any even-size module the remaining quotient has ≤2 vertices and contributes zero.
- For any tournament X the wrapper C3[X,TT2,TT2] is strong and has nu_j(X) unchanged at every j. Thus the existence of a strong completion is not the obstruction to a prescribed Selmer register; controlling the Hamilton count of that wrapper is a separate problem.
- In the Legendre realization on distinct primes ≡3 mod8, nu_1 has the archived pure 2-Selmer interpretation. The formula makes no deduction from Selmer to actual rank without extra arithmetic.

Exact control: generated 3,000 random quotients of order 1–6 and independent modules of order 1–6, including mixed parity; computed f and f² nullities by binary integer rank. All 6,000 identities matched. Reproducible pseudocode: form M by row-sum diagonal; define f=M²+M+I; compare n−rank(f^j) for j=1,2 to the sum of the local matrices and the quotient restricted to odd modules. The linear proof, not the sampling, covers every j.

Archive lenses: [relative good-vertex architecture](https://github.com/eliottcassidy2000/math/commit/f22f76c31092bfbf790d177a1c96917ef4ba75c6), [two-coordinate Smith splitting](https://github.com/eliottcassidy2000/each-problem/commit/734b076e161bfcee8e675d29e4ce08e16d65ddd9), and [binary cut/cycle charts](https://github.com/eliottcassidy2000/math/blob/484e61c81f70e3a2a9fbfed08d68f6807c394ff5/07-reflections/tournaments-and-even-graphs.md). The [peer's parity-specific guarded exchange operator](https://github.com/eliottcassidy2000/each-problem/commit/1b52b06e786c8fa7b5b76788a79c13c1420310d8) similarly retains the characteristic-two contact term rather than transferring a real Gram law blindly. No BSD, congruent-number rank, or Chan–Pak proof.
