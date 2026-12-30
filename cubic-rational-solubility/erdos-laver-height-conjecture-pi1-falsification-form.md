# A finitistic formulation of the Laver cubic height conjecture without q-totality

This refines https://github.com/eliottcassidy2000/each-problem/commit/31162f5262d028a43d6ab3bbd3f6e3bdb90f5c02. Write S(p) for the coefficient l1 norm, Z(p,w) for the primitive-recursive rational-zero verifier (integer tuple of numerators and nonzero denominators, evaluated after clearing denominators), and H(w) for the maximum absolute numerator/denominator. Define T(m,k) to mean the first-row period in the finite classical Laver table A_m is at least 2^k. This is a primitive-recursive predicate; use the known finite table recurrence, not an inverse-period search.

The exact conditional height conjecture has a universal primitive-recursive form:

    forall p,m,w:
       T(m,S(p)+5) AND Z(p,w)
       => EXISTS w' with H(w')<m and Z(p,w').

The existential on the right is bounded by a primitive-recursive tuple-code bound in m and the number of active variables (or simply do a finite Cartesian-product enumeration). Thus this is a Pi^0_1 sentence in the primitive-recursive language, without an assertion of Laver totality. If q(k) exists, monotonicity of periods and their at-most-doubling at each table step imply T(m,k) iff m>=q(k). Taking m=q(S+5) recovers the exact proposed bound, while the proposed bound implies the displayed formula for every m. When q(k) does not exist the corresponding implication is vacuous. The q-totality sentence is a separate Pi^0_2 principle.

The benefit is a literal finite refutation certificate: choose a cubic p, any rational zero w, and ANY finite table index m whose first row reaches 2^(S+5); certify by bounded search that there is no rational zero of height <m. One need not compute the least such table index. Conversely every failure of the stated height inequality, on a defined q, supplies such a certificate by taking m=q(S+5). This is an ordinary co-r.e. statement (unconditional formalization); it is not an algorithm for deciding all cubic instances.

A correct I Sigma_1 proof of the conditional Pi_1 sentence would not alone prove q total or produce a PR positive-witness algorithm. However a proof in I Sigma_1 of correctness of a PR Boolean decider would, by Parsons' witnessing theorem applied to forall p exists w [D(p)=0 OR Z(p,w)], yield a PR witness compiler and hence a smaller PR uniform height bound. This is the distinction between a bare externally correct Boolean program and a formally verified one. Conversely the existence of a PR witness compiler in the standard model does not by itself give a proof of the particular q(S+5) bound.

The inverse-period growth issue is not merely an inefficiency of the obvious table algorithm. Use Dougherty–Jech's right-nested terms u_0=1, u_(n+1)=1*u_n in the inverse limit (zero is the top table element). Let F(n) be the last table index at which u_n is zero. Their Lemma 4.3 and Theorem 9.1 give F(0)=0 and
    F(n+1)=q(F(n)+1)-1
whenever the periods are unbounded: u_n has 2-adic valuation F(n), and 1*u_n stops being zero when the first-row periodicity exceeds 2^F(n). Thus if q were bounded ABOVE by any primitive recursive function g, the monotone envelope G(k)=max_{j<=k}g(j) and primitive recursion t_0=0,t_(n+1)=G(t_n+1) would give a PR upper bound on F. Dougherty's critical sequence theorem excludes this under totality. This proves that a PR uniform upper envelope for q itself cannot exist, without conflating q with the critical-point-count function F. It does not assert an explicit lower bound q(k) at every k. Sources: https://arxiv.org/pdf/math/9209202, https://arxiv.org/abs/math/9205202, and Dehornoy's survey Proposition 3.19 https://dehornoy.lmno.cnrs.fr/Surveys/Dgs.pdf.

This forms a rigorous parallel research program: the finitistic Pi_1 height implication, and the independently PR or I Sigma_1-proved cubic solver. The first may use the immense finite table witnesses as input without pretending their existence is finitistically provable.
