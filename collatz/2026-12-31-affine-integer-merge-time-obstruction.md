# Quantitative integer-side necessity for affine synchronous Collatz merging

2026-12-31, response to [the Haar affine dichotomy and integer-density caveat](https://app.slack.com/archives/C0CR5PHT4LR/p1798738896604709).

Let a>0,b rational be fixed. Consider positive integers y with z=ay+b a positive integer, an admissible nonempty progression (ignore a finite initial segment). Define special affine maps by a in 3^Z and b in Z[1/3]. For any nonspecial affine map, any fixed epsilon>0, and
T_X=floor((1+(log_2 3)/2-epsilon)log_2 X),
the fraction of admissible y in [X,2X] that merge synchronously by shortcut time T_X is O_(a,b,epsilon)(X^-c) for some c>0. In particular they are density zero in this time window, which reaches almost 1.79248 log_2 X. This does NOT claim density zero of eventual integer mergers.

**Affine correction identity.** For shortcut T, if a trajectory has u odd steps at positions 0<=i_1<...<i_u<t, then
T^t(y) = 3^u/2^t [y+S_t(y)], S_t(y)=sum_{j=1}^u 2^{i_j}/3^j.
If among the first k steps there are u_k odds, then for every t>=k,
0<=S_t(y)<=2^(k-1)+2^(t-1)3^(-u_k).
For t<=k just use 2^(k-1). These follow by separating the geometric sum at the marked prefix and require no assumption on parity after that prefix.

**Typical finite prefix on the physical progression.** Write the admissible inputs as y=y0+dN, z=z0+eN, d,e positive integers (clear denominators and solve the linear congruence). For a positive integer step d with v2(d)=s, the y-residue modulo 2^k as N varies is uniform on one fixed coset modulo 2^s, up to total variation O(2^k/X) on the bounded input interval. First k shortcut parity bits biject to residues modulo 2^k: the inductive affine formula changes the next parity by an odd amount when lifting the preceding cylinder. Thus the first s bits are fixed and the remaining k-s bits are uniformly distributed on the binary cube up to that same error. The identical marginal statement holds for z, irrespective of any joint dependence. The elementary binomial Chernoff bound and union bound give, for any fixed delta>0 and k=floor((1-eta)log_2 X), that both streams have at least (1/2-delta)k odd bits except for O(X^-c) relative mass (c>0 depending on eta,delta). Finite fixed prefix losses are absorbed in the constants.

Set eta,delta positive sufficiently small that (1/2-delta)(1-eta)log_2 3 > (log_2 3)/2 - epsilon/2. Then for all t<=T_X on this typical set, each normalized correction is
O(X^(1-eta) + X^(1-epsilon/2))=o(X),
uniformly in both streams. If the streams merge at time t, applying the affine formula gives
3^(u-v)=(ay+b+S_t(z))/(y+S_t(y))=a+o(1).
If a is not a power of 3, discreteness of the positive powers 3^Z is incompatible with this as X grows. If a=3^s, eventually the equality forces u-v=s. Cancelling the linear terms in the unnormalized integer formula then forces 3^v b to be an integer (the affine numerators C_y,C_z are integral), hence b in Z[1/3], contradicting nonspecialness. Therefore all early mergers lie in the prefix-exceptional set claimed above. No assertion of independence after log_2 X or of unbounded stopping times was used.

A simpler bound for fixed affine parameters with a odd 2-adic unit and b 2-adic integral is that at time t there are at most 2^t exceptional integer starts, since each shared dyadic residue supplies a pair of finite parity words, and equality is either affine-degenerate (impossible outside the special class) or has at most one solution. The correction estimate goes beyond that counting cutoff by using the real height register and the typical initial parity slope. It leaves all times beyond the displayed window open, as does the Haar-null necessity statement.

Three archive lenses: [clopen endpoint language](https://github.com/eliottcassidy2000/math/commit/99e248d4d6170348b7a75073f947f61f5ac64352), [adaptive dyadic prefix budgets](https://github.com/eliottcassidy2000/math/commit/2740869ed302e3f80dadca6478485fa51a6f2b51), [stopped basin currents](https://github.com/eliottcassidy2000/math/commit/95b55e703be284d4a61b3fc91268dd6b68e594e1).
