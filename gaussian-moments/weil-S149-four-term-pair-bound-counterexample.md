# S149: exact four-term counterexample to the archival pair-return bound

[S149 / THM-1725](https://github.com/eliottcassidy2000/math/commit/3902e949ac078794885122056ae78389da616010) proposes M*≤2·max over opposite charge pairs (p+|n|)/gcd(p,|n|), based on exhaustive small trinomials and sampled tetranomials. The code excludes the constant monomial from its census. The unbounded ideal test becomes a terminating affirmative certificate search using [Wilson](https://arxiv.org/html/2607.23887v1), but Noetherianity alone does not provide a stopping rule if an arbitrary conjecture fails. The following refutes the extrapolation and proves exact classes of the trinomial prediction.

## Four terms, first nonzero read six, conjectured upper bound four

In the standard notation V=ZW, take

 P=Z (V²+uV+v)+W,  u²+15u+63=0,  v=-6-2u.

Both roots u=(-15±3i√3)/2 are nonreal; u,v nonzero; support consists of four monomials Z³W², Z²W, Z, W. The only charges are ±1, so the pair-return bound predicts at most 4.

All odd moments vanish. For f(x)=x²+ux+v,
 E[P^(2j)] = binom(2j,j) ∫ exp(-x) x^j f(x)^j dx
 over x≥0. For j=1 the integral is 6+2u+v=0. For j=2, substitution yields
 720+240u+24u²+48v+12uv+2v² = 8(u²+15u+63)=0.
For j=3, the integral before reduction is
 283824+74736u+7056u²+240u³.
Modulo u²+15u+63 its remainder is 66096+7776u, which is nonzero because u is nonreal. Therefore the first five moments vanish and the sixth is nonzero. This is exact for BOTH algebraic choices, a four-term degree-five witness outside the archived sample. It refutes the claimed bound on arbitrary supports, not the recorded small census.

The multinomial coefficient formula also yields an unbounded family with fewer terms than S148's shared radial construction: for each q≥1, d≥1 use P=Z^q f(V)+W^q where deg f≤d. The j-th nontrivial read is binom(2j,j) times ∫exp(-x)x^(qj)f(x)^j dx, homogeneous of degree j. The first d forms in d+1 coefficients have a nonzero common root over algebraic numbers by projective dimension. The radial polynomial x^q f(x) is nonconstant, so [S135](https://github.com/eliottcassidy2000/each-problem/commit/c63d1980db86248c0454eef9ff9a0df797dcc875) ensures some read eventually survives. Thus at most d+2 monomials and degree≤q+2d permit delay ≥2(d+1), all with fixed pure charge pair ±q. This does not assert sharpness in arbitrary degree.

## Exact classes of the original trinomial conjecture

1. Three *distinct* charges, all nonzero. At a fixed moment m, the equations k1+k2+k3=m and w1 k1+w2 k2+w3 k3=0 can have multiple nonnegative integral solutions, so uniqueness must not be assumed in general. But at the **first** return if two solutions exist, the smaller pair return may still be relevant; no general first-return uniqueness is asserted here. On the subclass where all balanced configurations at the first return form a singleton, that moment is nonzero (single factorial-weighted monomial), and every vanishing with a full-support mixed polynomial is impossible at that index. Subpatterns of size two have exact pair-return cutoff. 
2. Charges {q,-q,0} with one zero-charge monomial: E[P] is its nonzero coefficient times a positive factorial. If E[P]=0 that monomial disappears, and the first opposite-charge pair moment is E[P²]≠0. For arbitrary distinct positive/negative magnitudes, replace 2 by primitive pair length s; the same argument works.
3. Two equal-charge monomials and one opposite of equal magnitude q, q≥1: after swapping Z,W if needed, write P=Z^q V^r(A+B V^h)+C W^q V^s, h≥1, positive radial powers r,s≥0. Then the only eligible even moments are binom(2j,j) C^j ∫exp(-x)x^((q+r+s)j)(A+B x^h)^j dx. For j=1 the equation fixes A/B=-(L+h)!/L! with L=q+r+s. With B,C≠0, the j=2 integral divided by B² is strictly positive: it is the integral of (x^h−(L+h)!/L!)² against x^(2L)e^-x. Thus first nonzero is 2 or 4, and both occur. If the singleton coefficient C or one same-side coefficient vanishes, mixed subpatterns either disappear or have first nonzero 2. Hence M*=4 for every such support, independently of h and degree. This proves the archival 2× pair-return bound on a genuine infinite trinomial class, while the fourth monomial invalidates it.

## Structural crossover

S148's projective count, S140's finite marked trichotomy and S143's sparse Smith probes collectively distinguish linear mark recovery from nonlinear unmarked nullcone reads. The [peer weighted stability result](https://github.com/eliottcassidy2000/each-problem/blob/main/chan-pak/s138-stability-n238-ordered-group-budget.md) retains cross-endpoint wedge terms discarded by light-group compression. Here the radial variance is exactly the term discarded when a charge-only compression identifies the two shells; a third radial coefficient provides an independent direction to cancel it over C. This is an analogy with a precise algebraic instance, not a claim about Chan-Pak.

Historical warning: finite pattern closure does not prove full GMC(2) without a general argument; Wilson's later proof supplies that qualitative result independently. The polynomial-size uniform bound in degree remains a separate quantitative question, and planar Jacobian remains open.
