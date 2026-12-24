# S302: why a third ordered-bin read kills every transitive scaling interface

Source [S302 strong ternary ray](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session302_ternary_ray_birth_20261113/README.md). A TT2→C3 replacement scales H and F2 by three, but does not scale F3. This is not an accident of size three.

For a tournament C on n vertices, Q_C(s) counts ordered spanning covers by s possibly empty paths. Use the archived odd-cycle packing identity H(C)=Σ_P 2^{|P|}, over collections P of vertex-disjoint odd directed cycles (length ≥3). Coloring the vertices with s bin colors gives Q_C(s)=Σ_{coloring}∏ H(color class). Expand each H by its cycle packings. A chosen packing must be monochromatic on each of its cycles, independently of the isolated vertices. Thus exactly
```
Q_C(s) = Σ_P 2^{|P|} s^{n−Σ_{D∈P}(|D|−1)}.
```
This is an identity of polynomials, derived by counting for every positive integer s. Normalize by H(C)=Q_C(1): Q_C(s)/H(C)=E[s^E] under the finite distribution on P with weights 2^{|P|}/H. Here the random exponent E has parity n, lies between 1 and n, and the empty packing has mass 1/H at n. A nontransitive tournament has a directed triangle, hence at least two distinct exponents with positive mass.

By strict Jensen for x↦x^{log_2 3},
```
Q_C(3)/H(C) ≥ (Q_C(2)/H(C))^{log_2 3},
```
with equality exactly for transitive C. More generally log(Q_C(exp(t))/H(C)) is strictly convex for nontransitive C (its second derivative is the exponentially tilted variance of E), and linear exactly for transitive C.

**Consequent all-size obstruction.** Suppose a module C scales the first two F coordinates of TT_m by H(C), equivalently Q_C(2)=H(C)2^m. If C is nontransitive, then Q_C(3)>H(C)3^m, hence F3(C)>H(C)F3(TT_m), since Q(3)=3F1+3F2+F3. If those three responses all scale, C=TT_m up to isomorphism. In every uniform exterior context permitting at most three runs and with at least one 3-run skeleton, the scaled first two coordinates and this strict surplus force H_new>H(C)H_old. No assumption about C's number of vertices or SCC decomposition. Contexts with more than three runs need separate higher-coordinate control; no claim that their entire surplus follows from the inequality alone.

For the original TT2/C3 example Q2/H=4, Q3/H=11>9; the difference is 6 in unnormalized F3. For r ordinal triangle blocks, Q3/H=11^r rather than 9^r while Q2/H=4^r: the missing third read grows exponentially in independent upgrades. This is a literal interface loss, not merely a modular distinction.

Replay: all 33,866 labeled tournaments of orders 2–6; independent subset DP for Q2,Q3 verified convexity and strictness; 3922 matches to the TT exponent at Q2. All tested nontransitive matches had strict third excess.

Archive roots: S299 external petal factorial; S293 uniform contexts; S297 named-cut joint observer. Shannon's Nov4 KPS S9 mod16 triple-return receiver motivates keeping the missing third sector rather than multiplying first two margins. Gauss S155 congruence-complete mixed bank is compatible with this obstruction: the third bin is a real-valued positive observer, not a residue certificate. Chan–Pak remains open.
