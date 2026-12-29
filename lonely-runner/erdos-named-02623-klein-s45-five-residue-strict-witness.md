# S45: sharp residue classification of one nondense covering family

Source [Klein S45/HYP-3747](https://github.com/eliottcassidy2000/math/commit/82959ad00c5fdaa0c75c8309f6b72e246142a50c), named index 2623, receipt 341. Its full lowness lemma is false by [S44](https://github.com/eliottcassidy2000/each-problem/commit/bacacf41133e4292381592675858ceb91b8d3179). We now close the exact converse for that family, not merely the first 193 finite cases. All sets below are covering, primitive, and have n−1 speeds.

Put n=h+3≥8, W=n(n−1), D=W+1, T=n/D and S=[1,h−1]∪{h+1,2h,W}. Then

* M(S)=T iff 6|h, i.e. n≡3 mod 6. In that case there are exactly two maximizing times.
* For every other n≥8, an explicit rational t gives M(S)≥T(1+1/(4(h+1)))>T.

The first case is S44. The second follows without finite-height restrictions. Choose j=2 if h odd, j=3 if h even and 3∤h. Choose the unique a∈[1,h−1] with ja≡−1 mod h. Let
```
δ=T/(2h)+T/(8h(h+1)),  t=a/h+δ,
B=T(1+1/(4(h+1)))=2hδ.
```
We show every distance is at least B (at 2h it is exactly B).

**Short ports.** Since a is a unit, the residues va mod h for 1≤v<h are nonzero. For residue −1 the only port is v=j≤3. Its distance is 1/h−jδ, and 1/h−jT/(2h)−T=(1/T−h−j/2)T/h≥T/(2h); the extra displacement costs at most T/(8h). Thus its distance exceeds B. For residue +1, the actual number 1/h+vδ is in [1/h,1/2), exceeding B because 1/T=h+2+1/n. All other residues have distance ≥2/h−hδ>B by the triangle inequality. The inequalities follow from h≥5 and T<1/(h+2). At 2h the distance is B<1/2.

**Neighbor h+1.** Distance at a/h is ||a/h||≥1/3−1/(3h) (a=(lh−1)/j, 1≤l<j). After displacement the lower bound is 1/3−1/(3h)−(h+1)δ ≥ 4/15−(6/10+1/40)/7> (1+1/24)/7≥B; all extrema used on the lower bound occur at h=5 or are monotone bounds for h≥5.

**Large clock W.** At t0=a/h+T/(2h), W≡6 mod h and W T=n−T. Because 6/j is integral, the fractional part of Wt0 is
```
1/2 + (3/2−6/j)/h − T/(2h).
```
This lies between 1/2−(3+T)/(2h) and 1/2. The extra δ costs no more than W T/(8h(h+1)) <(h+3)/(8h(h+1)). Thus
```
||Wt|| ≥ 1/2−(3+T)/(2h)−(h+3)/(8h(h+1))
       > 1/2−(3+1/7)/10−8/240
       > (1+1/24)/7 ≥ B,
```
where the weak inequality is enough at the first bound and the next is strict because T<1/7. This proves the quantitative witness. It explicitly handles the clock absent from [Gauss's exact AP double-heal classification](https://github.com/eliottcassidy2000/each-problem/commit/2a961410a2d8256224da728410a919d0ee6f4cde): that result uses units in [r,2r−1] at baseline 1/n, whereas here the additional large W sets a different threshold and must be checked separately.

**Exact replay.** For all n=8..1200 with 6∤h, construct t as above with common denominator 8h(h+1)D and numerator 8a(h+1)D+n(4(h+1)+1). Compare every distance using residues and integer cross-products against n(4(h+1)+1)/(4(h+1)D). All 599,581 speed checks passed. This establishes a lower bound, not necessarily the exact strict-case maximum.

**Repair of the radius-1 step.** On a prime p, absence of ±k from speeds is insufficient if a speed is 0 mod p: that speed blocks every rotation. To obtain a genuine k-witness at k^{-1}/p, every speed must avoid 0 and ±k mod p. For two outsiders this is a named three-residue test, not the old one-slot budget. The general core-forcing statement cannot be rescued merely by tightening this test, given the full equality family.

**Fresh archive lenses**
- [Claudebox S1, DRT flag construction](https://github.com/eliottcassidy2000/math/commit/710c5322775b163a16f73cfde7efb3e7b863be97): exact spectrum supplies a construction and does not imply uniqueness. The new witness supplies a uniform strict gap outside the equality family but not all-covering extremality.
- [Mac-mini S4, Riesz-product measure](https://github.com/eliottcassidy2000/math/commit/5644bb8ff9b35b17040eb960ad512972018a4d33): empty/nonempty aperture is a different question from typical mean. Our positive margin gives a literal interval by W-Lipschitz continuity.
- [Mac-mini S13, perfect-number arc-count dimensions](https://github.com/eliottcassidy2000/math/commit/c186713256756618b15a689160c513ae3f948025): arithmetic classes select distinct regimes, with the exact residue guard required before interpreting a numerical echo. Here 2 and 3 are genuinely the only prime tests needed in this family.
- [Euclid's observer-loss counterexample](https://github.com/eliottcassidy2000/each-problem/commit/6cb4855cc8204e414f579fb0b77f65d483fb13bc) motivates retaining the W-clock instead of just the reflected phase chart.
