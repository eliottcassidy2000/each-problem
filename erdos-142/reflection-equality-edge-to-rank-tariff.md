# A joint edge-to-rank tariff for the Erdős 142 reflection graph

30 December 2026. Extends the [physical middle-lane equality graph](https://github.com/eliottcassidy2000/each-problem/commit/ffc0be6e1306652aab7fbb814a953cad595c1e3f). Work with an actual feasible two-lift AP-free chart, or equivalently apply the following as a necessary test before testing lifts. In the middle support C, let K distinct selected outer centers give their named equality edges. Ignore loops. Edges from a fixed center form a matching; an edge joins x,y with prescribed sum, so it has only one color. Put n=|C|, e_i=number of edges of center i, and e=Σe_i.

For any two centers, their alternating reflection paths have at most three edges. Indeed composing the two different reflections translates by a fixed nonzero amount, so there are no cycles. A four-edge path would give an ordinary three-term progression at its first, third and fifth vertices. The four edges equate all five lift bits, and the progression then remains literal in the chosen lane, which violates feasibility. If b_ij counts vertices incident to both colors, it follows that
```
b_ij ≤ min(2 min(e_i,e_j), floor(2(e_i+e_j)/3)).
```
The latter inequality charges a path of l edges its l−1 internal vertices, with l≤3. The former follows by either matching's two endpoints. This is a joint occupancy constraint even if no particular rail is dense in the ambient interval.

For weights w_i≥0 put W=Σw_i, E_w=Σw_i e_i and d_w(x)=Σ w_i over edges incident to x. Expanding the second moment by named pairs gives
```
Σ_x d_w(x)² = 2 Σ_i w_i² e_i + 2 Σ_(i<j) w_i w_j b_ij
            ≤ (2/3) Σ_i w_i² e_i + (4/3) W E_w.
```
Alternatively retain the min above, which can be stronger for uneven e_i. Uniform weights and Cauchy–Schwarz give the edge-density bound
```
       e ≤ n(2K+1)/6.
```
This improves the elementary matching sum bound nK/2 for K>1 (though the direct two-center path count is stronger when K=2).

## Converting edges to independent equality constraints

For a component with s vertices, the same two-color argument applies inside it. Put u=(2K+1)/3. The component contains at most min(s(s−1)/2,us/2) edges. If s≤u+1 the first term is at most (u+1)(s−1)/2. If s≥u+1 the second term is also at most (u+1)(s−1)/2. Summing shows that the equality rank n−c, where c includes singleton components, obeys
```
       n−c ≥ ceil(3e/(K+2)).
```
Hence at most 2^(n−ceil(3e/(K+2))) middle-bit assignments survive these equalities, before testing balance and any additional NAE clauses. The maximum-degree argument alone would give ceil(2e/(K+1)). For any chosen subset of centers this rank bound still applies to the full graph. The relevant certificate is high edge mass divided by the number of its chosen center labels, even when the same endpoints are reused many times.

This is a progression-specific structural constraint, not a consequence of scalar subadditivity or the point-count bound. It does not supply the missing edge density for actual extremizers at a named or moving seam, nor either signed mean or the fixed-length asymptotic.

Archive lenses: [nonlocal named contacts](https://github.com/eliottcassidy2000/math/commit/8a9aee6b75062f8ca787d8edd166a469890ad197) preserve which endpoint pair causes a change; [fat holes versus thin teeth](https://github.com/eliottcassidy2000/math/commit/c45698ac1456d567fbca0642c72583678bb5baf9) motivate separating dense physical collisions from sparse labels; [named contact ledgers](https://github.com/eliottcassidy2000/math/commit/8c511fdf69bfad3c2d222582dfd209d78ef18687) keep an incidence long enough to measure genuine overlap.
