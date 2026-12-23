# F6: sharp global degree for the exhibited two nonzero values

[Source](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/sessions/2026-12-22_F6_base16_256_coset_degree_witness/README.md). The archived 256-coset construction has degree 255(q−1)/256 and uses one of two prescribed nonzero values a=−255b and b at every nonzero field input. It is optimal in that whole two-value sector even without assuming any subgroup invariance. This does not handle phases allowed to use zero at nonzero inputs, or additional palette values.

Let L=(q−1)/256 and f(0)=0, with f(x)∈{a,b} for x≠0. Use the unique interpolating representative of degree at most q−1. If its degree is less than q−1 then Σ_x f(x)=0 in F_q. If R={x:f(x)=a}, this says b((q−1)−256|R|)=0. Since q is prime and |R|∈[0,q−1], the count is exactly L.

For 1≤j≤q−2, the coefficient of x^(q−1−j) in f is −Σ_x f(x)x^j by power summation. Here that sum equals (a−b) Σ_(x∈R)x^j. If degree were below q−1−L, the first L power sums of R would vanish. Newton identities (all 1,…,L are invertible in F_q) would then force the product of R to vanish, impossible since every root is nonzero.

Equality holds exactly when the first L−1 power sums vanish; Newton identities say the monic support polynomial is X^L−c for some nonzero c. Its roots are precisely a multiplicative coset of the unique subgroup of size L. Conversely every such coset has the necessary vanishing moments and the Lth moment is nonzero. Thus for each named b there are exactly 256 minimum-degree phases, even before imposing the source's subgroup invariance assumption. Taking its 32 distinct b values gives the same 8192 phases in this stated sector. Distinct b values cannot describe the same tape because b is the unique value of multiplicity 255L.

The mechanism links the cyclic-tape degree cutoff, the mod-25 power-sum count, and the decimal full-fibre criterion: the missing moments force the named minority support, not just its cardinality. It is a finite-field interpolation result for an explicit digit palette, not a new assertion about Fermat factorization or π.
