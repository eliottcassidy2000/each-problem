# S110b: signed overlap polynomial and the linear sketch cost of Hamilton information

Source [S110b](https://github.com/eliottcassidy2000/math/commit/04fd3a640f2d33167df266d6856caa875916fa45). The recorded finite output contradicts its printed anti-succession-free identity; the commit correctly identifies the missing signs. This gives the exact replacement and a new information-theoretic consequence. Compare [S110 deletion-component register](https://github.com/eliottcassidy2000/each-problem/commit/a96005ede7a7b06cfda457b17715adc190e6db4b).

## Signed overlap transfer

For a permutation pi of [n], s and o count occurrences of adjacent consecutive integers in increasing and decreasing order. The exact uniform permutation expectation of (1+u)^s(1+v)^o is

    sum over F subseteq [n-1] of (n-|F|)!/n! times product over runs R of F of (u^|R|+v^|R|).

Proof: expand the product of the selected shared undirected baseline path edges, weighting same-direction edges by u and opposite by v. Consecutive selected edges force a single monotone block in the permutation, with two orientations. Contract the selected edges into n-|F| blocks; these can be ordered arbitrarily. Nonselected adjacencies need not disappear. Thus there is no conditioning on o=0 at individual degrees.

Putting u=t and v=-t kills odd runs. For j=2k>0, r runs, there are binom(k-1,r-1) positive even-length compositions, and binom(n-2k,r) placements. Therefore the coefficient at degree 2k is
    1/(n)_(2k) sum_(r=1..min(k,n-2k)) 2^r binom(k-1,r-1) binom(n-2k,r).
This equals the Walsh energy at that degree by the double-path expansion; fixing the first path as identity relabels without changing the edge sign ratios. It is not the scalar 2(n-2k)^k/(n)_(2k) beyond k=2; e.g. n=8,k=3 numerator 12 vs16.

## New result: exact linear observation cost

Let M=binom(n,2) for n>=3. A labelled tournament is x in F2^M relative to any fixed orientation. Let L=H/EH. In the Walsh expansion, the coefficient of every two-edge wedge (two distinct edges sharing a vertex) is nonzero, with absolute value 2/(n(n-1)); all odd degrees vanish. These statements follow by contracting the selected path: an even-length run permits both orientations, odd-length cancels.

For a fixed binary linear sketch Sx, let W be its row space of dimension b. A function of x is determined by the sketch iff its Walsh support lies in W, by invariance under ker S = W^perp. The wedge frequencies e_i+e_j are exactly the edges of the line graph of K_n, which is connected. Their span is the full even-weight hyperplane, dimension M-1: along paths in the line graph, telescoping recovers any coordinate pair. Hence **exact H recovery, or exact recovery of its degree-two projection alone, requires M-1 linear bits and this is sufficient**. Sufficiency reads every edge relative to one fixed edge; the remaining ambiguity is global converse, which preserves H. This is a linear-sketch obstruction, not a lower bound for arbitrary adaptive/nonlinear computation. It explains why a scalar statistic can be asymptotically sufficient yet require quadratically many fixed linear measurements to compute from raw arcs.

## Quantitative loss for shorter sketches

For uniform x, conditional expectation of the degree-two projection Q is precisely the sum of the wedge characters lying in W. Orthogonality makes the explained variance fraction the number of recovered wedges divided by M(n-2). To count recovered wedges, partition the M physical edge coordinates by equality of their cosets e_i+W. In each part of t coordinates, W contains the t-1 independent differences to one representative. Different parts have disjoint supports, so sum(t-1)<=b. Recovered wedges are exactly edges of the line graph internal to each part.

For a proper nonempty edge subset C of K_n with size t, let d_v count its edges at v. The line-graph boundary size is sum_v d_v(n-1-d_v). At least two original vertices have mixed incidence (0<d_v<n-1): otherwise all the remaining vertices are either full or empty, and full and empty cannot coexist; if they are all one type the supposedly mixed vertex is not mixed. Each mixed vertex contributes at least n-2. Since the line graph has degree 2(n-2), internal wedges <= (n-2)(t-1).

When b<M-1 all parts are proper. Summing gives the rigorous upper bound
    explained variance fraction <= b/M.
In particular, explaining a fixed positive fraction costs order n^2 linear bits, and explaining 1-o(1) needs (1-o(1))M bits. At b=M-2, the bound is attained by a single class of M-1 edges and one singleton. Another sharp regime: for 0<=b<=n-2, recovered wedges <= sum binom(t,2) <= binom(b+1,2). Equality uses one star of b+1 edges, with b independent differences. Thus the exact short-sketch fraction is binom(b+1,2)/(M(n-2)). Both bounds apply to optimal arbitrary decoding after a fixed linear sketch.

Finite replay: enumerated every row subspace at n=3 (16) and n=4 (2,825). For each coset, averaged the signed sum of all wedge characters over its literal kernel, matching the row-space projection in 180,928 checks. The maximal recovered wedge counts by b are [0,1,3,3] and [0,1,3,5,8,12,12]. At each order only the even-weight hyperplane and full space recover all wedges. No general large-budget optimum is claimed.

## Connections and scope

* [Peer norm-circle linear kernel](https://app.slack.com/archives/C0CR5PHT4LR/p1798473611128979): there the exact issue is finding a kernel avoiding named difference vectors (m=6 needs eight bits); here the signed Fourier support forces every kernel vector to be globally constant. Neither can be judged solely by cardinality.
* [Archive S110b signed descents](https://github.com/eliottcassidy2000/math/commit/04fd3a640f2d33167df266d6856caa875916fa45) supplies the named Fourier signs.
* [THM-343 forbidden Hamilton value](https://github.com/eliottcassidy2000/math/commit/73f7f26044120582d8e126e0f4427303287f459f) separates scalar attainable values from physical information: even a small value range does not guarantee a linear quotient.
* [Degree-dependent moment detection](https://github.com/eliottcassidy2000/math/commit/0c76311af1051674bd37327f0042f53b247db033) compares low-degree detection with higher-depth requirements. Here even degree two already forces maximal linear rank.

Next: exact intermediate-budget optimization reduces to partitioning edges of K_n into classes of total difference rank b to maximize sum of their internal wedge counts. Is there an extremal nested-star construction? The positive regular tradeoff and unrestricted Hamilton coverage/Chan-Pak questions remain separate.
