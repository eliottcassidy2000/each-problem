# Transfer 1561 — single-core spectrum: exact edge gaps and a rigorous support-density ceiling

Source: [Opus 2026-05-29 S11](https://github.com/eliottcassidy2000/math/commit/4c5a446a79815e79fe5566b446ee06ae879ad8ae),
reconciled 1297/raw 1298. S11 identifies the two eight-site H=63
classes as single-core signatures 1001100 and 1100110 and proposes
r=3,10 gaps. The later
[HYP-2198](https://github.com/eliottcassidy2000/math/blob/main/05-knowledge/hypotheses/HYP-2198-single-core-signature-gap-complete.md)
already proves these gaps by a finite length cap. 
[HYP-2199](https://github.com/eliottcassidy2000/math/blob/main/05-knowledge/hypotheses/HYP-2199-single-core-gap-set-density-half.md)
reports approximately half the integers missing through 2^20;
this is computational evidence, not an asymptotic proof. The new
result is a uniform local ceiling on the distinct attainable values,
plus exact extremal and second-extremal gaps at each length.

## Setup

Take one apex over a transitive ordered m-chain, with s_i=1 for
apex -> i and s_i=0 otherwise. Its odd cycles all contain the apex.
Each pair of endpoints i<j with s_i=1,s_j=0 can use any even-size
subset of the j−i−1 interior vertices, in the fixed transitive order.
Thus their count is \(r(s)=\sum_{i<j}s_i(1-s_j)w(j-i)\),
\(w(d)=2^{\max(d-2,0)}\), and the odd-cycle conflict graph is
complete, so the odd-cycle formula gives \(H=1+2r(s)\).
Strip initial zeros and final ones; every positive r has a
canonical signature starting 1 and ending 0.

## 1. Exact extrema for the canonical length m>=6

For fixed p ones and q=m−p zeros, every adjacent interior
01 -> 10 swap strictly increases r: it adds weight 1 and
moves previously counted pairs with an earlier 1 or later 0
weakly farther apart. Thus the maximum is attained uniquely
at \(1^p0^q\), and the minimum uniquely at
\(10^{q-1}1^{p-1}0\). Geometric sums give, with
\(F(0)=0,\ F(j)=2^{j-1}\) for j>=1,
\[
 r_{\max}(p,q)=2^{m-1}-2^{p-1}-2^{q-1}+1,\quad
 r_{\min}(p,q)=2^{m-3}+F(p-1)+F(q-1).
\]
The first formula uses twice each geometric weight plus a
one-unit adjacent-pair correction. The second is the mandatory
first-to-last pair plus the two endpoint tails.
Both global extremizers are balanced p,q=floor(m/2),ceil(m/2),
by the convexity of these sums (for m>=6 the exceptional
F(0) cannot tie a balanced value).

The distances to the next *distinct* attainable values are exact:

| canonical length | min-to-second-min | max-to-second-max |
|---|---:|---:|
| 2k, k>=3 | 2^(k−3) | 2^(k−2) |
| 2k+1, k>=3 | 3·2^(k−3) | 3·2^(k−2)−1 |

Proof: nearest unbalanced p,q give the smallest nonzero
difference among their within-count extrema by convexity.
For even m=2k these differences from the balanced min and max
are respectively 2^(k−3) and 2^(k−2); for odd m=2k+1 they
are respectively 3·2^(k−3) and 3·2^(k−2).
Within balanced p,q, a nonextremizer requires a first swap from
the corresponding unique extremizer, then strictly favorable
swaps in the same direction. The only first swap at the
minimum is its internal 01 seam, with cost
\(1+2^{p-3}+2^{q-3}\). It changes the two endpoint contributions
by the geometric increments and adds the adjacent pair.
The only first swap at the maximum is its 10 seam, with loss
\(2^{p-2}+2^{q-2}-1\), from the two telescoped strings of
exterior contributions. Both prices are attained by making
just that swap. Comparing with nearest unbalanced values
gives the table. In particular the odd upper edge is governed
by the one-swap move, beating imbalance by exactly one.

Exact integer check: all **131,056** canonical words of length
6 through 18 satisfy the extrema and second-extrema formulas.
For example at m=18 the bottom two values are 33024,33088,
and top two are 130561,130433. This is not an exhaustive
all-tournament spectrum claim.

## 2. Independent endpoint limit of the multiplicity distribution

Choose the interior m−2 bits independently and fairly. Normalize
by \(2^{m-3}\), and let
\[
 U_m=\sum_{i=0}^{m-1}s_i2^{-i},\qquad
 V_m=\sum_{j=0}^{m-1}(1-s_j)2^{-(m-1-j)}.
\]
Then
\[
 |r(s)/2^{m-3}-U_m V_m|=O(m2^{-m})
\]
uniformly. Expanding the product retrieves the geometric weights;
pairs with i>=j have total at most O(m2^-m), and correcting
weight 1/2 to 1 on adjacent pairs costs another O(m2^-m).
The first and last roughly m/2 digit lists are independent
because they use disjoint interior bits. Replacing the remaining
digits by independent fair tails couples U_m,V_m to independent
uniform U,V on [1,2], with sup error O(2^-m/2). Their product
has density \(f(z)=\log z\) for 1<z<2 and \(\log(4/z)\) for
2<z<4, zero outside; this density is bounded. Therefore the
CDF of normalized r differs uniformly from that product CDF
by O(2^-m/2). All bounded moments converge, in particular
mean 9/4 and variance 55/144. The finite exact normalized mean
is \(9/4-2^{1-m}\): the outer pair contributes one,
the two outer-to-inner sums each one-half, and the interior
pairs contribute \(1/4-2^{1-m}\).
This resembles the [peer two-feedback endpoint product limit](https://github.com/eliottcassidy2000/each-problem/commit/68d1a979744422ba1b8ad2dcdf68e9215d7ff7a6),
but the new factor law is uniform times uniform, not its
mixed distribution.

## 3. A uniform count ceiling for distinct attainable r

Put R=2^k, k large, and take any interval [a,b] within [R,2R)
with integer endpoints, allowing O(1) endpoint rounding.
The basic bounds \(2^{m-3}\le r(s)<2^{m-1}\) show that only
canonical lengths k+2 and k+3 can contribute.
There are respectively R and 2R strings; their normalizing
scales are R/2 and R. Thus the total number of signatures
with r in [a,b], with multiplicity, is
\[
 R\int_{a/R}^{b/R}2f(2x)\,dx+
 2R\int_{a/R}^{b/R} f(x)\,dx + O(\sqrt R).
\]
On 1<=x<=2 the summed density is constant:
\(2f(2x)+2f(x)=2\log2\).
The count is therefore \(2\log2\,(b-a)+O(\sqrt R)\),
uniformly over the interval. The CDF coupling justifies the
absolute error, including endpoint atoms.

Reverse-complement of the canonical string preserves r.
Its fixed strings can occur only at even length, with at
most 2^(m/2) possibilities. All others pair with a distinct
signature of the same length and the same r. Accordingly
\[
 \boxed{\#\{r\in[a,b]:r\text{ attainable in the single-core family}\}
         \le (\log2)(b-a)+O(\sqrt R).}
\]
Summing dyadic intervals proves an unconditional global lower
density of missing values at least \(1-\log2 =
0.30685281944\ldots\). It also applies uniformly in local
intervals of length much greater than sqrt(R). The actual
density close to 1/2 in the historical census is still open:
multiple *different* reverse-complement orbits can produce
the same integer r, and their overlap is not counted by
the product limit. This is a meaningful improvement over a
finite gap search, not a general Chan–Pak obstruction.

A concrete next test is a bound on integer coincidences of
the weighted signatures across equal or adjacent canonical
lengths. The bit-reversal product approximation keeps two
endpoint registers, whereas exactly equal r values depend
on the short-seam correction as well.

Three older lenses:
[paired Young staircase moments](https://github.com/eliottcassidy2000/math/commit/626d4ef981696a1b5297aa4140d42fa6af78989a),
[shared-endpoint pieces](https://github.com/eliottcassidy2000/math/commit/15fcf38e15836b9bcb7b661e0f108e28ec0ae943),
and [Fibonacci product versus Hamilton ranking](https://github.com/eliottcassidy2000/math/commit/f42617cfeebff39f59bc3d995f187786b3d8fd5a)
suggest ordering the actual weighted pairs and counting
their joint, not extrapolating a marginal spectrum. The
independent proof audit confirms the extremal gaps, product
coupling and constant density bound. No new claim about
unrestricted Chan–Pak, H=7, or H=21 is made.
