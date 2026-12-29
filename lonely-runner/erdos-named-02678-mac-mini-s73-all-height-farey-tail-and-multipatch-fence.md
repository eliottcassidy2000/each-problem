# S73 transfer: exact Farey tail and an all-height multipatch fence

Source: [mac-mini S73, HYP-3784](https://github.com/eliottcassidy2000/math/commit/dfba1561e2ffc07952b7c8b204495d589a895dac). This upgrades the scaling sketch to a proof and treats an unbounded multipatch family. Write M(S)=max_t min_{v in S} ||vt||, and D=n²−n+1.

## 1. Exact single-patch theorem, with the actual binding cells

For every m≥2 and positive multiple w of m,
\[
M(\{1,\ldots,m-1,w\})=\frac{w}{m(w+1)}.
\]
The witness is t=w/[m(w+1)], since the core distances are ≥t and wt is congruent to −t mod 1. For the upper bound use the Farey sequence of order m−1. On a neighboring interval a/q<b/s, the core is bounded above by min(qt−a,b−st); the maximum of these two lines' minimum is 1/(q+s). Since q+s≥m, any point with core clearance >1/(m+1) lies in an interval with q+s=m. Its mediant j/m has both lines equal to 1/m. At distance δ from j/m, the core is at most 1/m−δ (each descending slope is a positive integer). Also w is a multiple of m, so ||wt||≤wδ. Their minimum is at most w/[m(w+1)]. For w=m the target equals 1/(m+1), so the same argument excludes strict improvement. For w>m the target is strictly above 1/(m+1). Thus the proof covers every height, without relying on three-gap scale invariance.

For m=n−1, w=n(n−1)k, this gives nk/[n(n−1)k+1]. The residue of the *speed* w is −1 modulo w+1; the residue of the *marked entry* w nk is −nk. The nonzero runner residues therefore have gaps 1, nk (n−3 times), 2nk, exactly as archived. They are not uniform dilations of the k=1 gap list, because the unit seam remains 1. The optimum rises strictly with k.

## 2. Arbitrary high multipatches, not necessarily covering or aligned

Let 2≤r≤floor((n−3)/2), m=n−r, and S={1,...,m−1} plus r distinct arbitrary positive integer speeds w_i≥n(n−1). Then
\[
M(S)>n/D.
\]
No divisibility or relative phase restriction on the high speeds is needed.

More generally set h=n/D, L=1/m−h. On I=(h,1/m) every core speed is strictly good: jt>h and jt≤(m−1)/m<1−h. For a high speed w, the measure of its closed bad set in I is at most
\[
2hL+2h(1-2h)/w.
\]
Indeed 1_{||u||≤h}−2h is periodic with zero mean and a primitive of oscillation 2h(1−2h); integrate on wI and divide by w. Thus a strict common good point exists whenever
\[
(1−2rh)L>2h(1−2h)\sum_i1/w_i .
\]
This is a literal measure certificate, including correlated and adjacent high speeds. Unlike a product or independent-phase estimate it holds simultaneously for every phase.

Since L=[n(r−1)+1]/(mD), using w_i≥n(n−1) reduces the sufficient inequality to positivity of
\[
P=(D-2rn)(n(r-1)+1)(n-1)-2r(D-2n)(n-r).
\]
Put r=2+x and n=2r+3+y, x,y≥0. Direct expansion:
\[
\begin{aligned}
P={}&140+306y+125y^2+19y^3+y^4\\
 &+x(396+657y+218y^2+26y^3+y^4)\\
 &+x^2(284+400y+94y^2+6y^3)\\
 &+x^3(80+96y+12y^2)+x^4(8+8y).
\end{aligned}
\]
Every coefficient is positive. This closes all high two-patches keeping the initial core 1..n−3 for n≥7, and all such r-patches through floor((n−3)/2), at arbitrarily large heights. At n=14 it closes r=2,3,4,5. Nonconsecutive cores, intermediate heights and general covering-min/Lonely Runner remain separate.

## 3. Exact finite validation and relation to the fractional obstruction

Enumerate all pair denominators u+v and |u−v| (including u=v for the cusp of one speed), and all numerators 1..floor(d/2). For each candidate take min of integer residues min(vj mod d,d−(vj mod d)); compare by cross multiplication. All 170 boards m=2..18, w=m k, k=1..10 reproduce the single-patch formula exactly. The analytic certificate covers every other case. The preceding [fractional-cut obstruction](https://github.com/eliottcassidy2000/each-problem/commit/131ec7e3302b592784fb8b5f1c90968d8acb21a2) shows why this restricted geometric window is useful: it exploits the literal contiguous core; it is not a global fractional LP certificate. The [large-divisible-shore proof](https://github.com/eliottcassidy2000/each-problem/commit/44ae285a6c45bd3c5d26fe94375d905f89b30cd4) keeps a different mark, namely the parity of seven possible lifts. These are complementary, not interchangeable.

Scope: unconditional exact subclass theorem and strict exclusion of the specified multi-high boards. Neither the general LRC nor unrestricted covering-min is resolved.
