# GLn Chow RingResult: exact dependency compression and integral projector compiler

Actual source [constantterm/gln Challenge.lean lines 25710–26060](https://github.com/constantterm/gln/blob/9924a353b78b2920c20fdf585ae0e302d6206451/Challenge.lean#L25710-L26060), pinned commit, read literally including Correspondence.act, Duality, Traces, Motives, Composition, Polynomials, IsNumericallyTrivial, Lifting, RingResult, Roof and Motive definitions. This is a mathematical implication between the specified propositions, NOT a Lean replay, nor unconditional proof of those premises.

## Claim
At the finite-dimensional correspondence-operator level in these declarations, the separate Polynomials and Lifting clauses follow from Duality, Traces, Composition, and Motives. More precisely:

- Duality + Traces + Composition imply Polynomials and the first two algebraic lifting assertions; 
- the final automorphic clause of Lifting is an immediate application of the already separate Motives premise once the corrected common projector is constructed.
Thus the source's intended RingResult can be reduced to Result ∧ Examples ∧ Composition at this semantic interface. The underlying geometric and automorphic claims are unchanged; an actual Lean derivation would require trace/base-change/Newton library interfaces.

## Shared algebra and trace
Fix the source's variety X and degree i over a number field k, and coefficient number field E. Let C be the formal E-linear finite-support span of source correspondences. For each place (ell,j:E→PadicAlgCl ell) write rho_v(p) for the specified combination operator. It is E-linear relative to j. By Duality applied to the identity endomorphism over f, there is a rational correspondence acting as the identity in every realization. Its trace in Traces is a common rational number, equal to the finite integer dimension N in every ell (and unchanged by scalar extension). Thus N is common.

Composition supplies a simultaneous rational expansion for every product of two elementary correspondence operators. Extend bilinearly to E-linear combinations; for a desired finite product choose one such expansion for each elementary pair and use finite sums. No uniqueness of formal expansion is required; equality holds in every realization. Therefore powers, products and all polynomials of operators admit simultaneous formal representatives, including constants via the identity.

Traces gives the rational trace of each elementary correspondence independent of ell. Its E-linear extension is a map tau:C→E; trace rho_v(p)=j(tau(p)), using trace scalar extension. In particular for any fixed p and any elementary c the trace of rho_v(p)rho_v(c) is j of a single element of E, obtained from one common product expansion. If it vanishes at one embedding it is zero in E, since j is injective. This transports every source numerical-triviality test to all places. It also allows a numerically trivial operator to be tested against any E-linear combination by linearity.

## Polynomial compatibility and nilpotence
Every power rho_v(p)^r has a common representative. Thus its trace for r=1,...,N is the image of a common element of E. Newton's identities in characteristic zero compute all characteristic coefficients in E, starting at the common leading coefficient 1. This is the source's Polynomials (including N=0, characteristic polynomial 1).

If rho_v(p) is numerically trivial at one place, all its powers of orders 1,...,N have zero trace at every place: test against its algebraic power of order r−1, with r=1 handled by the identity. Newton then gives characteristic polynomial T^N. By Cayley–Hamilton the operator is nilpotent with uniform exponent at most N (use D=max(1,N)). This derives the first implication in Lifting, including the simultaneous numeric-triviality conclusion.

## A universal INTEGER idempotent correction
Suppose at the named initial place rho(p)^2−rho(p) is numerically trivial. Choose its simultaneous formal representative using Composition. By the preceding deduction w_v=u_v^2−u_v is numerically trivial at all places and w_v^D=0, D=max(1,N). Take the integer polynomial

F_D(T)=sum_{r=D}^{2D−1} binom(2D−1,r) T^r(1−T)^(2D−1−r).

It is 0 modulo T^D, 1 modulo (T−1)^D, by the complementary binomial sum. Hence F_D^2−F_D is divisible by [T(T−1)]^D in Z[T]; the monic coprime factors yield divisibility integrally. Also F_D(T)−T is divisible by T(T−1) since both endpoints agree. Use Composition and the identity to choose a single E-valued formal representative p' for F_D(u). At every realization u'_v=F_D(u_v) is idempotent. The difference u'_v−u_v=w_v G_D(u_v) is numerically trivial: for each elementary c, the algebraic product G_D(u_v)rho_v(c) is an E-combination of correspondence operators, against which w_v has zero trace. If u_v was already idempotent then w_v=0, so it is fixed exactly. Thus all the source's specified algebraic projector properties hold, with a universal degree ≤2D−1 integral formula and no coefficient field extension.

Finally Motives in the previous source block says that if a combination is idempotent at *some* ell and embedding, then for every integer m the specified automorphic realization exists. Apply it to p' and the already supplied ell_0,j_0. This obtains exactly Lifting's final ∀m,∃n P condition, CONDITIONAL on source Motives. It does not prove the source's automorphy or any unconditional motivic correspondence theorem.

## Marked interpretation
This identifies the actual ring/additive/composition interface enabling a shared projector construction across all places. The local trace pairing is the numerical kernel; the finite common rank bounds the nilpotence depth and makes the same integer polynomial work for every prime. It parallels the prior marked Smith and determinant registers, but here the structural relation is literal polynomial functional calculus rather than a numerical analogy.

Archive lenses: [trace-compatible rank/gluing](https://github.com/eliottcassidy2000/math/commit/b01dd16e92e0953c8363628ba4082b7d0681c249), [finite-det order](https://github.com/eliottcassidy2000/math/commit/58bd143224ce0b6775f90081dc01476b27f8619f), [mixed prime boundary](https://github.com/eliottcassidy2000/math/commit/731b1f75b71ae0d398f06a2d234db88d76788871). No claim of checked Lean theorem or absolute-shtuka reconstruction.
