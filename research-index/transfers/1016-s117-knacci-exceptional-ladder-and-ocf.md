# Transfer 1016 — the complete k-nacci critical-root chart and its real asymptotic ladders

Archive index 752/raw 753, [Opus March 21 S117](https://github.com/eliottcassidy2000/math/commit/fffdeb2fccdf8f59a3757105114b53fd3d1a8c1b). The identity rho_k+rho_k^(-k)=2 is correct. The claim that this identity forces the tournament OCF fugacity is not a deduction: a numerical equality does not imply a recurrence of a physical tournament family. We extend THM-224's cubic exceptional-point calculation to an explicit all-order companion family and separate the two phenomena.

## 1. A genuine all-order transfer

For k≥2, let
```text
P_k(z;x)=z^k−z^(k−1)−x(1+z+...+z^(k−2)).
```
The companion is the length-k renewal recurrence with weight 1 on a singleton and weight x on every tile of size 2,...,k. Equivalently its sequence starting at empty length has ordinary generating function 1/[1−t−x(t²+...+t^k)]. At x=1 its dominant real root is rho_k. For k=3 the polynomial is the characteristic polynomial of the archived M(x). This is an extension of its characteristic family, not a claim that the cubic matrix literally has all higher-degree algebraic roots at one fixed rational coupling.

For x≠0, every repeated root d is nonzero and differs from 1. Indeed P(0;x)=−x and P(1;x)=−(k−1)x. The remaining possible denominators 1+d+...+d^(k−2)=0 cannot give a root, since then d^(k−1)(d−1) is nonzero. Solve P(d;x)=0 for x:
```text
x(d) = d^(k−1)(d−1)^2/(d^(k−1)−1).
```
The condition P_z=0 is exactly x'(d)=0; away from the excluded points this is
```text
F_k(d)=2d^k−(k+1)d+(k−1)=0.
```
Discard d=1. Thus all nonzero-coupling repeated roots are precisely the roots of
```text
2(d+d²+...+d^(k−1))−(k−1)=0,
x(d)=((k+1)d−(k−1))(d−1)/(k−1).
```
The simplified expression uses F_k(d)=0. No other forbidden root occurs: d=0 is not a zero of F, and d^(k−1)=1 would force (k−1)(1−d)=0.

All these repeated roots have *multiplicity exactly two*. If F and F' shared a root, then F' gives d^(k−1)=(k+1)/(2k), and F then gives d=k/(k+1). But (1+1/k)^k>2 by its binomial expansion, which makes (k/(k+1))^(k−1)<(k+1)/(2k). Contradiction. Thus the critical points of x(d) are simple and the roots have the usual square-root splitting (x−x(d) is a nonzero multiple of (z−d)^2 to lowest order). For a companion matrix every eigenspace has dimension one, so the double eigenvalue is defective. At x=0 the polynomial is z^(k−1)(z−1), giving a separate zero block (simple when k=2). The formulas classify critical roots even if two critical values happen to coincide; we do not assume distinct values or exclude nonreal repeated roots at real couplings.

## 2. Real repeated eigenvalues: two very different ladders

There is exactly one positive critical root d_k in (0,1): the geometric sum above strictly increases from 0 to k−1. Its coupling x_k^- is negative because d_k^(k−1)<1. If k is even, F_k(z)>0 for z<0. If k is odd (k≥3), F_k(−r)=−2r^k+(k+1)r+(k−1) has exactly one positive zero r_k>1: its derivative is strictly decreasing for r>0 and the function is positive at 0 and 1, negative eventually. This gives one negative critical root −r_k at positive coupling x_k^+.

At k=3 the two roots are 1/phi and −phi. The couplings are 8−5phi and 3+5phi, exactly THM-224. The positive eigenvalue at the negative coupling is 1/phi (not phi).

For the positive-root ladder there is a nonzero limiting constant alpha, the unique positive solution of
```text
(1−exp(−alpha))/alpha = 1/2,
alpha = 1.593624260... .
```
Then
```text
k(1−d_k) → alpha,
k² x_k^- → −alpha²/(exp(alpha)−1) = −alpha(2−alpha).
```
Proof: insert d=1−a/k for any fixed positive a in the defining sum and divide by k. The Riemann sum converges to the integral of exp(−at) over [0,1]. It is strictly decreasing in a; bracket the unique limiting crossing and squeeze k(1−d_k). Consequently d_k^(k−1)→exp(−alpha), and insertion into x(d) gives the coupling limit.

For odd k the negative-root ladder instead obeys
```text
r_k = 1+log(k)/k+O(log²(k)/k²),
x_k^+ = 4+4(log(k)+1)/k+O(log²(k)/k²).
```
Indeed 2r_k^k=(k+1)r_k+(k−1), hence k≤r_k^k≤(k+1)r_k. This initially bounds r_k−1=O(log k/k). Taking logs in the equality gives k log r_k=log k+O(log k/k), yielding the first expansion. Also r_k^(k−1)=k(1+O(log k/k)); therefore x_k^+=(r_k+1)^2[1+1/(r_k^(k−1)−1)], giving the second. The two real branches approach 0 from below and 4 from above, not a shared golden limit. This is a precise dimension ladder in the companion model.

Some numerical checks (the theorem above does not rely on them):
```text
k     d_k        x_k^-         x_k^+ (odd k)
2     .500000    -.250000
3     .618034    -.090170      11.090170
5     .741271    -.028953       7.757237
11    .868822    -.005586       5.669713
21    .928034    -.001500       4.918322
51    .969436    -.000251       4.420550
99    .984086    -.00006635     4.237115
100   .984243    -.00006503
```
Checked 148 dyadic brackets of denominator 2^24 (all positive roots k=2,...,100 and all negative roots at odd k≤99) by exact integer sign of 2m^k−(k+1)m·2^(24(k−1))+(k−1)2^(24k), using monotonicity and the sign changes proved above. The values in the table are rounded approximations.

## 3. Why OCF uses 2 is a distinct combinatorial question

One directed triangle has three Hamiltonian paths and its odd-cycle conflict graph has exactly one node, so the identity H=I(Omega,x) for *every* tournament already forces x=2 from 3=1+x. The actual all-order OCF expansion gives the existence of this universal identity. The k-nacci equation alone cannot supply it.

There is even a strong tournament family that rules out a universal tribonacci growth law based solely on the minimum odd-cycle length. Orient all arcs forward in the order 0,...,n−1 except n−1→0 (n≥3). The directed Hamilton cycle following this order makes it strong. Every directed cycle uses that single backward edge. Hence each odd cycle consists of 0, an odd-sized nonempty subset of the n−2 interior vertices in increasing order, and n−1, followed by the backward arc. There are 2^(n−3) such cycles, all mutually intersecting. Thus
```text
I(Omega,x)=1+2^(n−3)x,       H=1+2^(n−2).
```
The latter is also direct: one all-increasing Hamilton path, plus one path for each partition of the interior vertices into an increasing segment before n−1 and an increasing segment after 0, with the backward arc joining them. This family has minimum odd cycle length three but exponential base 2, not rho_3. The renewal transfer above imposes much more than the atom size.

## Cross-index

- [THM-224 Golden Exceptional Points](https://github.com/eliottcassidy2000/math/blob/1ac13621d47aac3b5b0d5ee322f65bf096fbc26e/01-canon/theorems/THM-224-golden-exceptional-points.md): recovered exactly at k=3, including sign of the double eigenvalues.
- [The dimension axis](https://github.com/eliottcassidy2000/math/blob/1ac13621d47aac3b5b0d5ee322f65bf096fbc26e/07-reflections/the-dimension-axis.md): separates the real positive rho_k hierarchy from these different critical roots and coupling constants. This is a transfer result, not a literal classification of physical tilings.
- [Keys 2 and 3](https://github.com/eliottcassidy2000/math/blob/1ac13621d47aac3b5b0d5ee322f65bf096fbc26e/04-computation/keys_23_deep.py): two evaluation points can recover the quadratic packing polynomial, distinct from the reason a single universal Hamilton evaluation is fixed at 2.

Hadamard's recent nested reversal transfer has a physical path-cover derivation, unlike an arbitrary recurrence inferred just from minimum atom length. An interesting next test is to locate a genuine growing tournament family whose marked transfer degenerates along the k-nacci critical chart, rather than equating recurrence symbols. No claim on Moore 57, Chan–Pak, Gilbreath, or a tournament extremal theorem. Searches in abstract-structures, numerology, translations and each-problem returned no matching excerpts on tribonacci; the cited math sources were read directly.
