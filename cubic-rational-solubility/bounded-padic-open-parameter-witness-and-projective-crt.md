# A bounded one-variable p-adic open-cell witness, and the projective CRT splice

This is a quantitative supplement to the [conditional arbitrary-arity cubic decision compiler](https://github.com/eliottcassidy2000/each-problem/commit/2a60b8c51be083b3c7e6e4ecc0cbe3de7fb39e45). Its decision proof uses the existence of suitable locally soluble sections only as a correctness theorem; actually constructing a section is needed for a witness-producing variant. The following finite modulus lemma is independent of global BSD and addresses that local-parameter search.

## Theorem (explicit bounded p-adic open witness)

Let a subset U of Z_p be defined by a quantifier-free Boolean combination of polynomial equalities and power predicates f(t) in (Q_p^*)^n, with rational coefficients, positive integer n, and the usual allowance of zero as a separately testable case. Assume U contains an open ball. Then U contains a rational integer t_0 in an explicitly bounded interval, and contains its entire congruence ball t_0+p^B Z_p. The bound is primitive recursive in the formula and p.

Here are concrete bounds, intentionally very generous. Factor the nonconstant nonzero polynomials over Q and take their primitive integral distinct irreducible factors F_j. Write each original nonzero f=c_f product F_j^(m_fj), with rational constant c_f. Set F=product F_j, squarefree, e=v_p(Res(F,F')), and D=max(1,deg f over all predicates). If F has no factors, the formula is constant and the assertion is immediate. For the power exponents let L be their lcm (1 if none), and b=1+2 max v_p(n) (1 if none). Define

    B=D(2e+b+L+1)+b+1.

Then the desired representative can be found in 0<=t_0<p^B by bounded enumeration. Constants c_f need not enter the bound because all comparisons use ratios of f-values, where they cancel.

## Proof

Since U contains a ball, choose t in U which is not a root of any nonzero polynomial in the formula. On such a point equality predicates are constant (false for nonzero polynomials, true for identically zero ones). The resultant identity A F+B_1 F'=Res(F,F') with A,B_1 integral gives: if v_p(F(t))>e, then v_p(F'(t))<=e.

If v_p(F(t))<=2e+b+L, then every integral factor value F_j(t) has valuation at most that number, and every product of the factors with degree <=D has valuation <=D(2e+b+L). Perturbing t by p^B preserves the factor valuations, and changes each f(t) by multiplication by a unit in 1+p^b Z_p. Those units are nth powers for every listed n by strong Hensel applied to X^n-u at 1, since b>2v_p(n). Therefore the whole Boolean formula stays unchanged under any such perturbation.

Otherwise v_p(F(t))>2e+b+L. Strong Hensel yields a root alpha in Z_p with d=v_p(t-alpha)>=v_p(F(t))-e>e+b. Since F is squarefree, exactly one factor F_j vanishes at alpha, and the resultant identity at alpha yields v_p(F'(alpha))<=e. All F_i(alpha) for i!=j and F_j'(alpha) are integral, nonzero with valuations <=e, by the product formula for F'(alpha). For any x with v_p(x-alpha)>e+b, Taylor expansion gives

    F_i(x)/F_i(alpha) in 1+p^b Z_p  (i!=j),
    F_j(x)/(F_j'(alpha)(x-alpha)) in 1+p^b Z_p.

Choose d' in [e+b+1,e+b+L] congruent to d modulo L and put t'=alpha+p^(d'-d)(t-alpha), so t' is integral, with the same unit part of displacement from alpha. For every predicate polynomial the ratio f(t')/f(t) is a power of p with exponent m_fj(d'-d), times a unit in 1+p^b Z_p. Both factors are nth powers for every listed n. Hence t' also lies in U. Moreover v_p(F(t'))=v_p(F'(alpha))+d'<=2e+b+L. The preceding bounded-valuation case applies to t'.

In either case take the representative modulo p^B of the point obtained. The whole congruence ball lies in U. The representative can be found by enumerating integers in [0,p^B-1] and testing the formula and/or the ball inclusion. Tests of polynomial valuation, equality and power class on nonzero rational integers are finite: split off valuation, and for unit parts nth power membership is detected modulo p^(2v_p(n)+1) by strong Hensel. If the chosen integer is accidentally a root, it cannot represent the certified root-free ball; the bounded test can insist all nonzero polynomials are nonzero. This is an explicit primitive-recursive witness bound, not a mere termination argument.

## Projective weak approximation without unbounded search

For open nonempty sets in P^1(Q_p), choose either integral chart t=a/b or t=b/a on which the set contains a ball. Substitute reciprocal coordinates and clear denominators in the quantifier-free formula, or use the corresponding formulas from the two affine charts. The preceding theorem supplies a finite modulus and a pair of residues (t_0,1) or (1,t_0) modulo p^B. For finitely many primes, CRT on both coordinates gives a pair (a,b) meeting every local congruence; at each named prime at least one coordinate remains a unit.

Let M=product p^B. Choose b a nonzero representative with 1<=b<=M (replacing zero by M). To avoid a prescribed finite Zariski closed set of bad parameters defined by a nonzero homogeneous polynomial of degree h in (a,b), keep b fixed and try a=a_0+jM for j=0,...,h. At least one works because the polynomial specialized at b!=0 is nonzero in a and has at most h roots. Thus max(|a|,|b|)<=(h+1)M, a literal height bound. For odd homogeneous projective cubics real solubility is automatic, so no real interval approximation is needed in this application.

## Role in the cubic proof

Given a rational pencil whose members are geometrically integral and a finite exception-prime bank, the local soluble parameter condition, restricted to the smooth-submersive open locus, can be described by a first-order p-adic formula. A uniform primitive-recursive quantifier elimination producing an equivalent quantifier-free power-predicate formula supplies this theorem's finite input; the existence of local parameter balls is the geometric implicit-function step in Astra Appendix D. This removes the additional unbounded weak-approximation search, once the named pencil and quantifier-free local formulas are supplied. It is compatible with the previously bounded smooth cubic chart and valuation tests.

There are still separate obligations: a fully audited primitive-recursive *output formula* quantifier-elimination routine (not only yes/no), bounded compilation of the generic pencil and its exception support, and a bounded rational-point construction on the final smooth surface/threefold. None is claimed solved by this lemma. In particular this is not yet an IΣ_1 proof of the supplied global Hasse implication. The advantage is that it identifies a precise finite observer for the local-parameter step without treating the existence of a p-adic open as already a computable bound.
