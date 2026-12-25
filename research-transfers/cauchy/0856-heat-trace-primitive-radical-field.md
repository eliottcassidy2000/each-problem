# Transfer 856 — a single positive heat trace generates its entire radical field

Historical [S91e](https://github.com/eliottcassidy2000/math/commit/c3b3ab2eba9e9151d9725a0d59e25ffc3a341394) discusses the algebraic raw trace at t=log q and its conjugates on five vertices; it calls the pure fifth-root field cyclic Galois and assumes every squarefree input has power-basis ring of integers. Both assumptions need correction. There is, however, an exact stronger field-generation theorem at every tournament order.

Let n>=3, N=binom(n,2), g=gcd(N,2), D=N/g. The unlabeled one-arc flip matrix T has eigenvalues lambda_k=(N-2k)/N with multiplicities m_k on its invariant Walsh grades. In particular m_0,m_2>0 for all n>=3 and m_3>0 for n>=4 (oriented outward centered wedge/star invariants). The exponent set E={-(N-2k)/g: m_k>0} has gcd 1 together with D: use k=0,2,3 when n>=4, so the difference gcd is 2/g and gcd(D,2/g)=1; at n=3 exponents -3,1 already give gcd 1.

For any positive rational q, define x=q^(1/D) as its positive real root. The raw heat trace W=tr(exp(-(log q)T)) is
`W=sum_(k) m_k x^(-(N-2k)/g).`
For q=1 the statement is trivial. Otherwise put h=gcd(D,{v_p(q) over all primes with nonzero valuation}), d=D/h; write q=q_0^h, where q_0 is positive rational and its valuation vector together with d has gcd one. Then x=q_0^(1/d).

## Theorem
`[Q(W):Q]=[Q(x):Q]=d,`
and indeed Q(W)=Q(x). The normalized Markov heat trace tr(exp((log q)(T-I))) generates exactly the same field, for q>0 (a Markov kernel for q>=1). The entire quotient heat matrix lies in that field and generates no larger field.

Proof of degree: E_0=Q(x) has degree e<=d, and its rational field norm satisfies Norm(x)^d=q_0^e. At every prime p this implies d divides e*v_p(q_0). The gcd condition implies d|e, hence e=d and x^d-q_0 is irreducible. Thus all its embeddings send x to x*zeta with zeta a d-th root of unity.

Every term of W at the positive real x has positive real coefficient m_k x^e_k. If one embedding fixes W, the sum of these terms with unit phases zeta^e_k must equal their full positive sum. Equality in the triangle inequality (or real parts) forces every phase to be 1. The exponent gcd with D, hence with d, is one, so zeta=1. The only embedding fixing W is the identity. Since Q(x)/Q(W) is separable, its degree equals the number of embeddings fixing W; thus it is one. This is an elementary positivity-based primitive-element theorem, not merely an upper bound by a radical field. For the normalized heat trace the exponents are -2k/g, again coprime with D jointly: k=2,3 suffice for n>=4; k=2 gives exponent -4 coprime with D=3 at n=3. So the same proof applies. The individual full matrix entries are rational combinations of these eigenpowers by rational spectral projectors; the trace already generates the field.

At n=5, D=5. For q not a rational fifth power the raw W itself has degree exactly 5; its rational field trace is 5(1+q^-1), since only exponents divisible by five survive averaging the conjugate phases. For q a perfect fifth power W is rational, not a degree-five element. If d>2 the real pure radical field Q(x) is not normal: a nonreal x*zeta is a conjugate not in a subfield of R. One must distinguish embeddings into a splitting field from automorphisms of the real radical field.

## Literal ring-of-integers counterexample at a squarefree input
Take n=5 and q=26, squarefree. Set x=26^(1/5), u=(1+x+x^2+x^3+x^4)/5=5/(x-1). From (x-1+1)^5=26, substitution gives
`u^5-u^4-10u^3-50u^2-125u-125=0.`
This is monic integral, so u is an algebraic integer. Since x has degree five, its power basis is Q-linearly independent and u has five coefficients 1/5 in that basis. Thus u is not in Z[x], proving the full ring of integers is strictly larger than Z[x] despite q squarefree. This is separate from the primitive-element property of the heat trace.

The theorem complements [transfer 855](https://github.com/eliottcassidy2000/each-problem/commit/4309113f48582ad0f3d9c89456e3df72998cd840): a rational parameter yields exact odd-primary denominator, while at the present radical parameters the trace itself faithfully generates the full algebraic field. Neither a numerical decimal trace nor a trace-norm pair always identifies arbitrary other matrices.

Three archive lenses: [Collatz Thue Kummer screens](https://github.com/eliottcassidy2000/math/commit/154a7f66d2e313d837527d7671db500a7bc3fdfa) distinguish a radical field from integer descent; [disjoint Kummer fields in Schur packing](https://github.com/eliottcassidy2000/math/commit/9b2b0932ec64a64483b3e119419283452fe0f1d9) distinguishes joint field information from unrelated prime occurrences; [centered quadratic integral grids](https://github.com/eliottcassidy2000/math/commit/a29feb4ac6e6337f7ad87ccbd93c892b10630fef) illustrates the significance of the integral lattice beyond the rational span. The peer's [Cayley determinant-one CRT lifts](https://github.com/eliottcassidy2000/each-problem/commit/6139ccbc875cfbd507cd7a94398db9f8226ebd94) require a common projective frame even when local lifts are visible; the present positivity proof is a named observer at a single field, not a claim of independent local factors. No Collatz or general automorphic conjecture follows.
