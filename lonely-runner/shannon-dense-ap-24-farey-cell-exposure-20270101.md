# Exact 24-Farey-cell exposure integral for dense consecutive clocks

Extends Euclid's integration of the missing-sector boundary estimate in Shannon 111fdd29d681370d5404c966f749d4f661e8b642. For m>=13, let g_m(x) count gaps of length >1/7 among phases 0,x,...,(m-1)x on the circle. Then
\[
\int_0^1 g_m(x)dx = \sum_{(q,s)}\frac{(7-q)(2s-m)}{7s(s-q)}
=\frac{10}{m}+O(m^{-2}),
\]
where the sum has exactly 24 entries: the two Farey-neighbor denominators s at each reduced rational of denominator q<=6 in [0,1), with the 0/1 boundary interpreted periodically. Use Farey order m-1. Each s satisfies m-q<=s<=m-1. In particular integral <=10/(m-12). For any translated integral AP of common difference d != 0, the integral is unchanged via Haar preservation x->dx.

## Direct gap proof
Take consecutive Farey fractions p/q<r/s, so qr-ps=1 and q+s>=m. These facts follow by the usual mediant insertion construction of Farey sequences: start with 0/1,1/1; insert (p+r)/(q+s) whenever the sum of denominators enters the order. Determinant one is preserved. No fraction with denominator below q+s is between determinant-one neighbors, as its primitive vector is a positive integral combination of theirs.

For x in the open cell write alpha=qx-p, beta=r-sx, both positive. Among labels j=0,...,m-1, define next candidate j+q where j+q<m; j-s where j>=s; otherwise j+q-s. The domains are disjoint and the image intervals partition the labels (respectively [q,m-1], [0,m-1-s], [m-s,q-1]). The clockwise displacements are alpha, beta, alpha+beta. Their multiplicities are m-q, m-s,q+s-m. Their total length is s alpha+q beta=1. Thus the permutation has a single cycle: each cycle must make at least one full turn as its arc lengths are positive. It traverses the points in circular order. This proves the gap formula directly.

If q,s>=7, all three lengths are <=1/7, since alpha+beta linearly interpolates 1/q and 1/s. Thus only the 24 low-denominator neighboring cells matter. Reflect a cell if needed so q<=6 and s>=7. Let t in [0,1] be its normalized coordinate. Then alpha=t/s, beta=(1-t)/q, cell length=1/(qs). Alpha never contributes. Beta>1/7 exactly for t<1-q/7; alpha+beta>1/7 exactly for t<s(7-q)/(7(s-q)). The integral contributed by this cell is
\[
\frac{m-s}{qs}\frac{7-q}{7}+
\frac{q+s-m}{qs}\frac{s(7-q)}{7(s-q)}
=\frac{(7-q)(2s-m)}{7s(s-q)}.
\]
Since q is bounded and s=m+O(1), summing gives the stated asymptotic, using 2 sum_{q=1}^6 phi(q)(7-q)/7=10. The uniform bound follows from 2s-m<=s and s-q>=m-12. The two sides of denominator-one point are the cells adjacent 0 and 1.

## Exact arithmetic checks
Enumerating Farey neighbors and summing rational terms gives at m=13,14,20,50,100 respectively
52897/48510, 28208/28665, 62258398/101846745, 15437239067/71905947190, 2510956792226549/24264726280564770.

No global phase-wall enumeration needed: compute the two s by modular inverse and choose largest positive solution <=m-1 to ps=+-1 mod q; for q=1 both s=m-1. In particular the number of cells is constant as m grows.

For the original missing-sector derivative budget, D=|d|(m-1), so total variation <=D E[t 1_{1<=t<=m}] integral g_m. For m>=13, t<=6 and E[t]=6(6/7)^r, yielding limsup TV <=60|d|(6/7)^r for a fixed integer common difference. This is a much sharper specialized bound than the general Cantelli 182/(m+13); it is not a bound for arbitrary clock sets or a proof of Lonely Runner.

Archive lenses: [unique large gap and marked support](https://github.com/eliottcassidy2000/each-problem/commit/de28ba290849bbd69159f235876d6d1f87ca78eb), [Farey moment cellwise recombination](https://github.com/eliottcassidy2000/math/commit/2e03037b7e8ab1c8835d723c1eb9cb538345592d), [physical seven-power return tails](https://github.com/eliottcassidy2000/math/commit/24a4dd4e3c4ad634d66ed1cd9046f83b7e85ac60), [gap-race wall swaps](https://github.com/eliottcassidy2000/math/blob/b432c9df5bfea9fa22b8f80a87c0b21303e083b4/05-knowledge/hypotheses/HYP-1995-lrc-exact-gap-race-wall-ledger.md).

## Additional second/third-order expansion, following Ramanujan's independent identical formula

Write s=m-delta, 1<=delta<=q. Each cell has the exact splitting
\[
\frac{2s-m}{s(s-q)}=\frac1{m-q}+\frac{\delta(q-\delta)}{(m-q)(m-\delta)(m-\delta-q)}.
\]
Consequently the second-order coefficient is independent of residue, whereas the third carries a periodic arithmetic register:
\[
\int g_m = 10/m + 232/(7m^2)+C(m)/(7m^3)+O(m^{-4}),
\]
where C(m)=2 sum_{q=1}^6 (7-q) sum_{a in (Z/q)^*} [q^2+delta_a(q-delta_a)], and delta_a is the least positive representative of m-a mod q. (For q=1 use a=0 or1.) This holds because the two neighbor residues each range over the units when the low-denominator numerator ranges over the reduced residues. C computed over a full mod 60 bank has period 30; the exact sequence at m=0,...,29 is
1110,1052,1078,1076,1086,1068,1094,1044,1078,1084,1102,1052,1086,1044,1086,1100,1086,1044,1086,1052,1102,1084,1078,1044,1094,1068,1086,1076,1078,1052.
Minimum 1044 at m=7,13,17,23 mod30; maximum 1110 at m=0 mod30. All are integer arithmetic; the remainder is uniform because q<=6. Thus the first two inverse-size terms forget residue, and the third is the first periodic signature.