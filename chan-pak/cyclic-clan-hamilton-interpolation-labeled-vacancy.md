# Extract every labeled vacancy partition count from actual cyclic-clan tournament Hamilton counts
2026-12-28 · extension of [Euler's positive vacancy path interpretation](https://app.slack.com/archives/C0CR5PHT4LR/p1798483323686799) and the [all-root contact difference](https://github.com/eliottcassidy2000/each-problem/commit/612f653f8829b99d69dc6d7db93049852773e67c).

For a nonempty tournament W, let Q_j(W) count ordered partitions of all its vertices into j **nonempty** directed paths, each path ordered. Let R_k(W) count the same into k labeled paths permitting empty paths; hence R_k=Σ_{j=1}^k binom(k,j)Q_j. Euler identified R_k with our positive residual weight via the odd-cycle expansion.

**New exact physical interpolation:** the entire R_1,...,R_k register is recoverable from k ordinary Hamilton path counts on actual tournaments extending W, each with at most 2(k−1) extra vertices. This is not an assertion that R_k itself is an ordinary tournament H.

## Construction and triangular recurrence

For m≥0, form U_m by adding two transitive blocks P,Q each of m vertices, with all cross arcs W→P→Q→W; for m=0 use W itself. Write H_m=H(U_m). Let O_j=m! times the exponential generating coefficient, or simply O_j=j! S(m,j), the number of ordered partitions of the m labeled vertices of a transitive block into j nonempty subsets. Each subset has exactly one directed Hamilton order. Take O_0=1 if m=0, otherwise 0; outside 0≤j≤m take O_j=0.

Any Hamilton path on U_m has a word of vertex colors W,P,Q. Its maximal runs necessarily follow the cyclic color order, since the reverse inter-block arcs do not exist. If there are j runs in W and u,v in P,Q, a fixed run word has Q_j O_u O_v realizations, independent of the precise internal tournament W. Enumerating the nine possible start/end colors yields
H_m = Σ_(j=1)^(m+1) C_(m,j) Q_j(W),
C_(m,j) = O_(j−1)^2+2O_(j−1)O_j+3O_j^2+2O_j O_(j+1)+O_(j+1)^2.

For explicit verification of these coefficients, the ordered pairs of P,Q run counts when start/end color varies are
(j−1,j−1), (j,j−1), (j,j), (j,j), (j+1,j), (j+1,j+1), (j−1,j), (j,j), (j,j+1).
The apparent zero-length P or Q blocks are allowed only if m=0 by the definition of O_0. In that base case the same formula gives H_0=Q_1. Since O_m=m!, O_(m+1)=0, the highest coefficient C_(m,m+1)=(m!)². Therefore
Q_(m+1) = [H_m − Σ_(j=1)^m C_(m,j)Q_j]/(m!)².
The numerator is guaranteed divisible by the positive square: these are actual tournament counts. Iterating for m=0,...,k−1 then applying the binomial transform reconstructs R_k.

The first rows are
m=0: H_0=Q_1=R_1,
m=1: H_1=3Q_1+Q_2=R_1+R_2,
m=2: H_2=11Q_1+17Q_2+4Q_3=−11R_1+5R_2+4R_3,
m=3: H_3=51Q_1+229Q_2+216Q_3+36Q_4=97R_1−203R_2+72R_3+36R_4.
The m=1 identity is the earlier poisoning-pair component law; the ordered-block construction extends it at all depths. The coefficients in the path-partition basis are positive while the transform to empty-allowed values has signed lower terms. Exact last-vertex Hamilton DP independently checked all 225 cases of m=1,2,3 and all labeled tournaments W at n=1,...,4.

The number 2(k−1) of extra vertices is sharp **within this cyclic three-clan construction** if one wants to support k distinct nonempty W runs: every transition from one W run to the next uses at least one P and one Q vertex. It is not a general lower bound for arbitrary tournament gadgets.

## Why this does not automatically unmark the observer or yield a prime selector

R_k is a count of k labeled paths, not generally an odd integer. By the odd-cycle formula every term for nonempty W carries at least one factor k (one cycle or singleton receives a label); hence k divides R_k. If k≥2 and |W|≥2, the empty-cycle contribution k^|W| alone shows R_k≥k², so R_k is composite. If W is a singleton, R_k=k; for instance k=7 or 21 gives precisely the excluded ordinary Hamilton path counts. Thus no all-k direct unmarking into a single ordinary tournament can hold, even with odd k. The interpolation above is a genuine physical reconstruction from a finite family of *actual* Hamilton counts, without claiming any of those counts individually equals the marked observer.

Archive connections: [poisoning-pair cyclic-clan law](https://github.com/eliottcassidy2000/each-problem/commit/343ebc899c020bc144f746f12a9801eb1ba2809f), [marked even-cycle denominator](https://github.com/eliottcassidy2000/each-problem/commit/7841e91f4610efba835ddf130d4e1dcf1e3dc4c1), and the [named colored-current history fiber](https://github.com/eliottcassidy2000/each-problem/commit/9e65771cf35047c57fb233799f447464a9011299). The new handle is a triangular family of actual cyclic-clan witnesses, not merely a determinant identity. A possible next Chan–Pak target is to find pairs whose lower Q_j agree but whose new top term differs by a controlled amount, then analyze whether the factorial multiplier can be avoided by a different pair of control blocks.
