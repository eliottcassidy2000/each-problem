# Transfer 1022 — exact scalar regularization of Cayley–Dickson multiplication

Source: [KPS S18w](https://github.com/eliottcassidy2000/math/commit/c25cf3ece3d916cd16246b9b0c13c73ffe356c2e), proposes Cayley–Dickson structured layer couplings while avoiding zero divisors. The mathematically relevant invertibility is invertibility of the multiplication operator, not merely existence of a two-sided inverse element. Here is an all-depth regularization theorem on the standard real Cayley–Dickson algebras. This is an algebraic result; no architecture, training, or performance assertion follows.

Use recursive multiplication (a,b)(c,d)=(ac−bar(d)b, da+b bar(c)) and conjugation C(a,b)=(bar(a),−b), Euclidean inner product in the recursive basis. For any x let L_x and R_x be its real left and right multiplication matrices.

## Adjoint theorem
For every Cayley–Dickson depth, L_x^*=L_bar(x) and R_x^*=R_bar(x). Proof by simultaneous induction. In the lower algebra let C denote conjugation (orthogonal, involutive, anti-automorphism, as follows by substitution in doubling). Then
L_(a,b)=[[L_a,−R_b C],[L_b C,R_a]],
R_(a,b)=[[R_a,−L_bar(b)],[L_b,R_bar(a)]].
Taking adjoints in the lower algebra and using C L_bar(b)=R_b C, C R_bar(b)=L_b C gives L_(bar(a),−b) and R_(bar(a),−b), respectively. Base R is immediate.

Consequently for x=t+v, t scalar and v purely imaginary, both L_v and R_v are real skew-symmetric, and
L_x^* L_x=t² I−L_v²,  R_x^* R_x=t² I−R_v².
Every singular value is >=|t|; if t≠0 both multiplication maps invert and inverse operator norms are <=1/|t|. The bound is sharp whenever the imaginary operator has a kernel. Thus nonzero real part is a simple global certificate of no left or right zero-divisor failure, at every depth. For any imaginary v, adding arbitrarily small nonzero t regularizes its multiplication; for a singular imaginary operator this is precisely the minimum singular value. In particular all nonzero zero divisors are purely imaginary. This does not say that all purely imaginary elements are zero divisors.

## Determinantal tariff
The standard basis units multiply by signed permutations (induction on the doubling formula). Thus each column of L_x and R_x contains the coordinates of x up to signs/permutation, giving Frobenius norm squared N||x||² in dimension N. AM-GM on squared singular values yields
|t|^N <= |det L_x|,|det R_x| <= ||x||^N.
The upper bound is equality iff all singular values equal ||x||, i.e. that particular multiplier is a scaled orthogonal operator. For t≠0 the lower bound controls the inverse regardless of depth. Also ||L_v||_op,||R_v||_op <= sqrt(N−1)||v|| by triangle inequality over imaginary basis units; hence condition number <= sqrt(t²+(N−1)||v||²)/|t|. The norm-composition equality no longer holds generally beyond octonions, but these adjoint and scalar bounds do not require associativity or alternativity.

All nonzero x still satisfy x bar(x)=bar(x)x=||x||²1, so the element bar(x)/||x||² is a two-sided inverse in that limited algebraic sense; at the zero-divisor transition it is not necessarily an inverse *linear map*. This is the precise distinction the archived design proposal needs. An ordinary nonassociative layer cannot simply substitute the element inverse for operator inversion or infer that real-part constraints guarantee global network invertibility.

Three archived lenses:
- https://github.com/eliottcassidy2000/math/commit/fc6a0511e28578e5dfe0ffa85bada253b8aafca4 — klein-2026-06-29-S18: HYP-3599 -- the skeleton->rho_j bridge SPLITS by level (deeper j>=1 genuine/bounded rho_j>=0.56 increasing; top j=0 rho_0=m_S/(...) IS the existence question, ->0 at cusp, rho_0>0<=>LRC(S)); measure-rho_j NOT bounded by apex gap (binds at cusp end, opposite doublet); corrects HYP-3600(consequence-3) + THM-580(a); resolve HYP-3598 collision (descent ->3600)
- https://github.com/eliottcassidy2000/math/commit/ca6ff3dcadbccc91f4924b4af9889c0b61a2e0c6 — opus-2026-03-16-S90ay: understand the natural numbers — primes as irreducible translations, addition as log-sum-exp
- https://github.com/eliottcassidy2000/math/commit/6e2cc456f8ed8910f2433012ce6bdf376dcd0b42 — kind-pasteur-2026-03-22-S20al: deep extension -- H=1+2^d proved, two-tile interactions
- The prior [attention identifiability theorem](https://github.com/eliottcassidy2000/each-problem/commit/67b0b5a0fc5aa0cc67c1e31293a67b5f30660be0) similarly requires the actual transformation, not just its four component labels.
