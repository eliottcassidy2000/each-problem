# Exact rational generating function for the constrained Euler factor

Source: https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/pollock_overnight_euler_and_16b_cover_20261203/README.md

Let x=1/p, z=xy². Keep the exponent index e in the local F_w(p^e) from the source instead of using its infinite majorant. The exact generating function in y is
sum_{e≥0} F_w(p^e)y^e =
[2(1+z)/(1−z)^2 −1 + 4xy/(1−z)^2] [1−w+w(1+6z+z²)/(1−z)^3]/(1−y).
Indeed i=2h contributes 2(2h+1)z^h except i=0 contributes 1; i=2h+1 contributes 4(h+1)xy z^h. The j contribution is the generating function of (2j+1)^2 with weight w for j>0. The remaining slack e−i−2j produces 1/(1−y). This is an exact rational recurrence with denominator (1−y)(1−xy²)^5, so the increment at e=2h and 2h+1 is x^h or x^(h+1) times a polynomial of degree at most four in h (apart from initial finitely many terms). In particular no independent prime exponent truncation heuristics are needed. For κ>0, any maximizing exponent of F_w(p^e)p^(−κe) must satisfy e≤ floor(log F_w(p^∞)/(κ log p)), because exponent zero has value 1. All terms in this finite bank can be evaluated by rational recurrences; bound logs outward to certify the penalty. This is a refinement of the local optimization method, not a claim of a new global analytic cutoff. It retains 2-adic exponent restrictions from the source.
