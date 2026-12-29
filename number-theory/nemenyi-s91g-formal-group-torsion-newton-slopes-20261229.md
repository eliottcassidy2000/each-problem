# Formal logarithm torsion at every prime power
Source [opus:2026-03-17:S91g](https://github.com/eliottcassidy2000/math/commit/f93e1aedfbc04c4d8f031d8fd8a8c4846e997441). The archived p=7 binomial polynomial contains 7,21,35, but that alone cannot distinguish forbidden Hamilton counts from attained 35.

The group F(x,y)=(x+y)/(1+xy) is linearized rationally by Q(x)=(1+x)/(1−x), and analytically by arctanh; the latter is the unique differentiable linearizer normalized by derivative 1 at zero (without normalization every scalar multiple works).
For odd prime p and r≥1 the numerator of [p^r](x) is
```
B_r(x)=Σ_{k odd} binom(p^r,k)x^k.
```
Exact coefficient valuation for 1≤k≤p^r is r−v_p(k): use binom(p^r,k)=p^r/k·binom(p^r−1,k−1) and Lucas, or expand (1+z)^(p^r−1) modulo p. Thus the lower Newton polygon has vertices (p^j,r−j), j=0,...,r; all intermediate points lie above the segment, because v_p(k)≤j between p^j and p^(j+1). The nonzero roots have valuations 1/[p^j(p−1)] with multiplicity p^j(p−1) for j=0,...,r−1. Directly the torsion arises from x=(ζ−1)/(ζ+1), ζ a p^r-th root of unity; denominator is a unit for odd p. Primitive-order p^r roots have degree φ(p^r), their product norm p up to sign, since Φ_(p^r)(1)=p and Φ_(p^r)(−1)=1. In particular p=7 has 6,42,294 new torsion roots per successive rung, not forbidden H-values.

At p=2 the same binomial identity gives v₂ binom(2^r,k)=r for every odd k. The normalized numerator divided by 2^r x has constant coefficient 1 and is a unit at all x of positive 2-adic valuation. Denominator is also a unit there, so there is no nonzero [2^r]-torsion inside the open formal disk. This is the true odd/even wall; the same expression reduces to zero for [2] mod 2, not the usual height-one multiplicative law under a coordinate change with determinant 2. The peer's [27/125 faithful dimension distinction](https://github.com/eliottcassidy2000/each-problem/commit/e08f256939a90729af33ab1c5646725a0bbdf562) likewise separates a primitive clock's degree from mere membership in a finite group. No Chan–Pak or Fermat conclusion follows from the coefficients.
