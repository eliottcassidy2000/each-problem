# Simultaneous gap insertion for a marked feedback apex set

This refines the [marked-group feedback bound](https://app.slack.com/archives/C0CR5PHT4LR/p1798250369626909), not the unrestricted minimum Hamilton-count theorem for strong tournaments. Let \(B\) be a specified transitive spine, \(A\) its \(k\)-vertex apex complement, and \(H\) the actual number of directed Hamilton paths.

**All mixed gap choices are independent.** Fix a directed Hamilton path \(a_1,\ldots,a_k\) in \(A\) and give each \(v\in B\) the bit \(b_i(v)=1[v\to a_i]\). As a single vertex, \(v\) can be inserted at the left end if \(b_1=1\), at the right if \(b_k=0\), or into a gap if the adjacent bits are \(01\). The number of choices is
\[
 b_1+(1-b_k)+\#01=1+\#10.
\]
Choose a valid gap independently for every spine vertex. In each gap place all the chosen vertices in the existing transitive spine order. The boundary arcs are valid by the choice of each vertex, and the internal arcs are forward. Different assignments give different full Hamilton paths, recoverable by inspecting where each named spine vertex falls. Consequently
\[
 H\ge \prod_{v\in B}(1+\#10(v)).
\]
In particular all nonmonotone words **together** number at most \(\log_2 H\), rather than charging each of the \(k-1\) marked adjacent apex pairs separately. The \(k+1\) monotone types can each still be priced by the [full-type separating-path lemma](https://github.com/eliottcassidy2000/each-problem/commit/0ea92eda4d69582e3b6a02ccaa8d8da29ea75980) if \(T\) is strong. This gives the distinct marked bound \(|B|\le(k+1)\lfloor\log_2(H-1)\rfloor+\lfloor\log_2 H\rfloor\).

**Strong apex: average whole assignments over the cyclic cuts.** If the apex set has a directed Hamilton cycle, use all \(k\) cuts. Each cut gives a different order of the apex labels within the resulting full paths, so the corresponding families are disjoint. Let \(d_v\) be the number of \(10\) transitions around the cyclic word at \(v\). For \(d_v>0\), exactly \(d_v\) of the cuts remove a \(10\) transition. The geometric mean of its number of valid insertion slots over the cuts is consequently \(d_v^{d_v/k}(d_v+1)^{1-d_v/k}\), and it is one for a constant word. Applying AM–GM to the \(k\) entire assignment products yields
\[
 \log_2(H/k)\ \ge \sum_{v:d_v>0}
 \left[\frac{d_v}{k}\log_2 d_v+\left(1-\frac{d_v}{k}\right)\log_2(d_v+1)\right].
\]
Every nonconstant word with \(d_v=1\) pays \(1-1/k\); for \(d_v\ge2\) it pays at least one. Thus at most \(\frac{k}{k-1}\log_2(H/k)\) spine vertices have a nonconstant apex type. If the full tournament is strong, the two constant types each obey the separating-path bound, giving
\[
 |B|\le 2\lfloor\log_2(H-1)\rfloor+\frac{k}{k-1}\log_2(H/k).
\]
The result for an arbitrary specified Hamilton cycle uses no random model. A strongly connected apex tournament with \(k\ge3\) admits such a cycle by the classical tournament Hamilton-cycle theorem. This bound preserves the exact spine and apex marks, and the displayed weighted inequality distinguishes one-transition types from more alternating words.
