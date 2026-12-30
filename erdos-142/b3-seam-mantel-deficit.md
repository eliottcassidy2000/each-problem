# The three-sum seam deficit improves to 1/sqrt(2)

Let a bipartite graph with physical integer shores P,Q have a=|P|, b=|Q| and e edges, all labeled x+y in a Sidon bank C. Here Sidon includes uniqueness of unordered two-sums with repetition. If C is B3 (unique unordered three-sums with repetition), then for every integer D>=1,

    e <= a(a-1)/D + (b+sqrt(b²+2ab(a+D+sqrt(2b))))/2.

In particular on comparable growing shores the coefficient of a sqrt(b) is at most 1/sqrt(2)+o(1), improving the [first six-cycle estimate](https://github.com/eliottcassidy2000/each-problem/commit/4336c53b73d0a15575b5448c1d1e687b3f1e494f). The key is that reflected triangles have unique edge owners, and each owner has only b available column witnesses.

**Proof.** Two rows share at most one column. Delete all columns of degree >D, costing at most a(a−1)/D edges because sum of d_y(d_y−1) is at most a(a−1). Let e' be the remaining incidence count and let G be the graph on rows where a pair is adjacent iff it has its unique column witness. Write M=|E(G)|, T its triangle count.

A triangle either has one common column witness or three different witnesses. The former contribute at most DM/3, because for a column of degree d the triangle-to-pair ratio is (d−2)/3 and each pair has only one column. In the latter case the two alternating triples of edge labels have equal sums. If the equality is trivial as a multiset equality, the forced hexagon matching from the first estimate puts all three row vertices in one reflected set S_q=P intersect (q−C).

Every edge {x,x'} of G belongs to exactly one such reflected set. In fact x'−x has a unique ordered representation as a nonzero difference of labels s'−s, and the only possible shift is q=x+s'=x'+s. For a specific q and any column y, the incidences in that reflected set give labels c=q−x and d=x+y with c+d=q+y; there is only one unordered pair {c,d}. Hence the graph induced on S_q has at most b edges. If it has m_q edges, its triangle count is at most (2m_q)^(3/2)/6 <=sqrt(2b)m_q/3, by the trace of the cube and the sum of squares of adjacency eigenvalues. Since the m_q sum to M, all the reflected triangles together contribute at most sqrt(2b)M/3. Under B3 there are no other triangles.

For any graph on a vertices, summing common-neighbor counts over its edges gives

    3T >= sum_v deg(v)^2 - aM >= 4M²/a-aM.

Combining the upper and lower bounds (the case M=0 is immediate) yields M<=a(a+D+sqrt(2b))/4. Finally e'^2<=b sum_y d_y²=b(2M+e'), which proves the bound above. Choose D=ceil(a^(3/4)) on comparable shores.

**Contrapositive with multiplicity.** Even for a bank that is only Sidon, the same two upper bounds cover all triangles whose three-sum equality is trivial. If e>=(1/sqrt(2)+epsilon)a sqrt(b) on comparable growing shores, trimming with D=ceil(a^(3/4)) leaves M>=(1/4+Omega_epsilon(1))a². Subtracting the two trivial upper bounds from the displayed lower bound forces Omega_epsilon(a³) physical distinct-witness triangles with nontrivial three-sum equality. An ordered sextuple of labels determines its six-cycle up to a common translation of row coordinates and opposite translation of column coordinates: fix one row coordinate and solve the six equations around the cycle. Thus each ordered label sextuple admits at most min(a,b) translations. This forces Omega_epsilon(a²) distinct ordered nontrivial three-sum coincidences in the bank, not just existence of one.

For the odd-seam graph the labels are the affine translates 2w−5h of center coordinates, so the three-sum equality is equivalent to one in the original center bank. No claim that equality components of actual AP-free near-extremizers reach the required density, or that either signed mean follows. [Dossier issue #5](https://github.com/0thernes/erdos-142-frontier-dossier/issues/5) still concerns the actual interval maxima.
