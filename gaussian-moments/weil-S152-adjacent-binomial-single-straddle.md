# S152: general radial tower and exact adjacent-binomial horizons at powers 2 and 3

Historical [S152 / THM-1760](https://github.com/eliottcassidy2000/math/commit/b3f4dcc476f8ddf362bb950e570f290c134c23b3) gives a correct qualitative single-straddle reduction. The proposed dominant-straddle isolation is false in general by [S151](https://github.com/eliottcassidy2000/each-problem/commit/f32c92f9e39d8bce565c69a47f290084ff025e02). Its radial nonvanishing theorem is qualitative; it does not imply the claimed sparse read bound without an additional argument. We prove an exact result beyond the historical sample.

## General coprime power tower

For a,b≥1, g=gcd(a,b), s=(a+b)/g and V=ZW, let P=Z^a A(V)+W^b B(V). Its entire tower vanishes off m=s k, and
 E[P^(sk)] = binom(sk,bk/g) ∫_0^∞ exp(-x)[x^(ab/g) A(x)^(b/g) B(x)^(a/g)]^k dx.
This is exact by angular balance. Nonzero A,B give a nonconstant radial polynomial because ab/g≥1. [S135](https://github.com/eliottcassidy2000/each-problem/commit/c63d1980db86248c0454eef9ff9a0df797dcc875) gives qualitative nonvanishing. The identity applies to two arbitrary radial banks and every charge ratio, not just one constant positive bank or equal charge.

## Exact two eligible reads for consecutive radial monomials at power 2

For arbitrary L≥1 and t∈C consider Q=x^L(x−t)^2. After normalization, its first Laplace moment is zero exactly when t=L+1+u with u²=−(L+1). Let Y have gamma distribution of shape 2L+1 and unit scale; write D=Y−(L+1). The second read normalized by (2L)! is E[(D−u)^4]. Since u²=−(L+1), reduce to a real constant plus u times
 −4(E[D³]−(L+1)E[D]) = −4(L³+5L²+6L+2).
Indeed E[D]=L and E[D³]=L³+6L²+7L+2 by the gamma central moments. The linear coefficient is strictly negative and u is nonreal, so the second read is nonzero. Both first-read roots occur. Thus for P=Z^(2q) V^i C+W^q V^j(A+B V), q≥1,i,j≥0 and any complex A,B,C, the exact mixed-nullcone horizon is 6 (eligible moment indices 3 and 6). Here L=2q+i+2j, powers of B,C do not affect vanishing. If one of A,B vanishes, first eligible read is nonzero for mixed P. This is all offsets, not just the archived degree-zero start.

## Exact two eligible reads at power 3

Let Q=x^L(x−t)^3, L≥1 and again t=L+1+u. First read normalized by L! is −u³−3(L+1)u+2(L+1), using gamma central moments. Its real root produces nonzero second read by positivity of a sixth power of a nonzero real polynomial against a strictly positive measure. It remains to exclude a common nonreal root.

Let J_2=E[(D−u)^6] with the same Y,D. Reducing modulo u³+3(L+1)u−2(L+1) gives R=C+B u+A u²; in ascending powers of L the exact coefficient arrays are
 C=(189,798,1159,756,235,30,1),
 B=(-126,-486,-570,-264,-60,-6),
 A=(99,351,372,135,15).
These are reproduced by expanding the sixth power, replacing Y^j by (2L+1)_j, and successively reducing u³. In particular A,C>0, B<0 for L≥1. If R shared a nonreal root with the real cubic, its conjugate would also be shared, so R would divide the cubic. But the remainder of A²(u³+3(L+1)u−2(L+1)) modulo R is
 [B²−AC+3(L+1)A²] u + BC−2(L+1)A².
The constant is strictly negative, ruling out division. Hence the first and second reads cannot both vanish. Any first-read root gives actual delay of two eligible reads.

It follows that P=Z^(3q) V^i C+W^q V^j (A+B V) has exact mixed horizon 8, at indices 4 and 8, for all q≥1 and offsets i,j≥0. The conjugate-swapped family too. This extends the archived r=2 power-three example to every charge scale and base radial offset with a symbolic certificate. It does not cover nonadjacent binomial gaps or arbitrary power ≥4.

## What the shared archive suggests

- [S135 gamma saddle](https://github.com/eliottcassidy2000/each-problem/commit/c63d1980db86248c0454eef9ff9a0df797dcc875) handles qualitative radial nonvanishing; this exact finite remainder sharpens it only in adjacent-binomial families.
- [S150 product-shell multiplicity](https://github.com/eliottcassidy2000/each-problem/commit/c406419978333630d1d3b0614e1a2839e626d579) shows that both banks contribute to delay. Here the exponent is a coprime charge-ratio mark that multiplies the radial polynomial degree, but not the two-read budget in these cases.
- [S143 radial sparse Smith](https://github.com/eliottcassidy2000/each-problem/commit/beb55cf7d421f3ffee93eaa8b79bc7a4ff23808e) gives linear probes, not this nonlinear common-root argument.
- Peer [S235 shared clock](https://github.com/eliottcassidy2000/each-problem/commit/2a1f5222c24cceba4991280b8085aa6957ff053d) restores conditional CRT independence by marking shared exponents. Our single-straddle tower has one exact common grade; multi-straddle S151 loses independence due to same-grade collisions. Distinct observation models, no reduction to Lonely Runner.

All coefficient arrays checked by exact polynomial convolution; no numerical root tests needed. Wilson's qualitative theorem supersedes the historical general-open status; effective all-degree finite horizons remain separate.
