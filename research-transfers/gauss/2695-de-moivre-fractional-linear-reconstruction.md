# S272: all odd-prime De Moivre packet reconstruction by a fractional-linear map

Source [S272/HYP-3135 resolvent-packet synthesis](https://github.com/eliottcassidy2000/math/commit/b6c40f22ef0da2a700c5c97aa59b48030e77a007): roots 2,-4,8,-16 encode middle e2=-120,e3=320 and yield a real fifth radical sum. The archival LRC application still requires a uniform signed SPEC constant, far monotonicity and bounded-core certificate. Here the algebraic branch can be closed exactly for arbitrary odd prime p.

Let rational q !=0,1 and alpha^p=q. Put s=alpha+...+alpha^(p-1). The geometric series identity is
 (alpha-1)s=q-alpha, hence alpha=(s+q)/(s+1).
Since q!=1, s!=-1. Thus the marked branch recoveries are bijective and the polynomial is the monic
 F_{p,q}(s)=((s+q)^p-q(s+1)^p)/(1-q).
The coefficient of s^(p-j) is binom(p,j)*(q^j-q)/(1-q) for 1<=j<=p. In particular the s^(p-1) term is zero. When q=-2,p=5, F=s^5+20s^3-20s^2+30s-10. Set x=-s to obtain the archived x^5+20x^3+20x^2+30x+10 exactly, rather than a floating residual.

If q is not a rational pth power, X^p-q is irreducible: choose a prime valuation of q not divisible by p (exists for odd p). Any rational monic factor of degree m has constant product, up to sign, alpha^m times a pth root of unity; taking pth powers forces p|m. Hence F is irreducible, the splitting fields are identical via the inverse above, and the Galois group is C_p semidirect C_(p-1): Q(alpha) has degree p, Q(zeta_p) degree p-1, linearly disjoint; the full affine permutations of p roots are realized.

Its discriminant is
 (-1)^((p-1)/2) p^p q^(p-1) (q-1)^((p-1)(p-2)).
Indeed each conjugate difference transforms by a factor (1-q)/((alpha_i-1)(alpha_j-1)); the product of all alpha_i-1 is q-1. The resulting exponent of q-1 in the squared Vandermonde is p(p-1)-2(p-1). This gives an exact root packet and demonstrates that all branch identity is recoverable before forgetting the joint data; it does NOT identify an LRC miss-PGF with this one-parameter family, nor does it prove LRC14.

Cross links: [Farey resonance Euler product](https://github.com/eliottcassidy2000/math/commit/abe75417c85f503fb5bbcb0ddc6f5031d86e5c74) keeps the factor parameter; [ghost-channel congruence audit](https://github.com/eliottcassidy2000/math/commit/7d98de9885ef5a0e9dfce0fa35a72b23dcb72ec8) distinguishes arithmetic equality from analogy; [Potts partition-function audit](https://github.com/eliottcassidy2000/math/commit/281009c2da4eeb85b42b6af028d4c0c4df0a9973) distinguishes actual factorization from a similar energy expression. In the LRC analogy one would need an actual map and inverse preserving signed SPEC, not just a matching quartic degree.
