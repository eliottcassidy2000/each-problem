# Transfer 2587 — The full Ramanujan divisor read has an exact Smith lattice
Source: https://github.com/eliottcassidy2000/math/commit/799e280f4f58508457df16777ff15d5899396ce7 (S161 divisor quotient guardrails). Status: integral theorem; this is a quotient of unit-orbit data, no reconstruction of a non-unit-invariant physical row.

Fix positive q, list its divisors in increasing order, define R_(d,e)=c_d(e) for d,e|q, with c_d(e) the sum of primitive dth roots to power e. Let Z_(d,h)=1{h|d}, U_(d,h)=μ(d/h) if h|d else0. The exact integral factorization is
R = U diag(h:h|q) Z^T.
Proof: inclusion-exclusion over divisors in the primitive root sum gives c_d(e)=Σ_(h|d,h|e) h μ(d/h). Z is lower unitriangular and U=Z^−1 by Möbius inversion. Hence R is integrally equivalent to the diagonal of all divisors of q. In particular
coker R ≅ ⊕_(h|q) Z/h,
|det R|=∏_(h|q)h=q^(τ(q)/2).
To put it in invariant-factor order, for each prime p|q sort the valuations of the divisors (each exponent 0..v_p(q) occurring τ(q)/(v_p(q)+1) times) and multiply aligned prime powers. At q=14 the factors are 1,1,14,14; at q=27 they are 1,3,9,27. At q=60 the local prime exponents have repetitions 4,6,6 respectively. Mod a prime l, rank is exactly the number of divisors coprime to l (all divisors if l∤q), not the rational rank τ(q) when l|q.

The inverse integer test is also explicit. For a divisor-indexed integer response y, form Z y; it belongs to R Z^τ iff (Zy)_h≡0 mod h for all h. If so, recover x=(Z^T)^−1 diag(1/h) Zy. Thus divisibility by literal divisor labels is both necessary and sufficient. This is a fixed-chart integral register, analogous to Hadamard's moving dyadic Smith result; nothing here identifies the nonlinear intersection of switched charts.

For non-unit-invariant raw speed labels, the Ramanujan orbit read sees only projected scalar data: many physical residue patterns share it. Transfer 2583 illustrates that even the stronger full finite residue vector can preserve arbitrarily loose lifts. This exact Smith law quantifies the loss inside the orbit register, not outside it.

Archive lenses:
- https://github.com/eliottcassidy2000/math/commit/c88d67ceece24a19e521b696bc007bac512772f2 — Log-derivative add/multiply bridge: the factorization identifies an exact algebraic transformation rather than a formal analogy.
- https://github.com/eliottcassidy2000/math/commit/d6ae84dfa3e047297a6b69acf7ccadecce7efb88 — Bounded-base tail: local correctness and global coverage require separate bounds.
- https://github.com/eliottcassidy2000/math/commit/9a4e45cb39478e7edfcdc07a2e641d65d1aaa7df — Lossless codec benchmark: a quotient is genuinely invertible only with its full reconstruction register.
