# Almost every site can be matched in long-gap near-progressions

Let A⊂[0,N) be 3-AP-free and write s=|A|. Choose integers q≥2 and J≥1. Keep the literal hyperedge x<y<z when the three compressed values f(t)=floor(t/q) form an AP of step at least J. Every such edge has physical shorter gap at least q(J−1)+1 and nonzero absolute gap defect at most 2(q−1). Every maximal matching in this hypergraph leaves uncovered at most

**r₃(q) · J · r₃(ceil(N/(qJ)))** sites.

The same number bounds the independence number, and hence its complement is a lower bound for a vertex cover. This is a stronger matching regime than the [two-phase half compression](https://github.com/eliottcassidy2000/each-problem/commit/ac5812346c2dd67a71243aca5f6076e7e931e461), at the cost of allowing a wider defect window. It needs only one fixed compression phase.

## Proof

For an independent subcarrier B, f(B) has no AP of step ≥J: any such AP could be lifted by choosing one point from each of its three distinct fibers, whose order is guaranteed. Split f(B) by residues mod J. After affine rescaling each lane is AP-free and has ambient length at most ceil(ceil(N/q)/J)=ceil(N/(qJ)). Each f-fiber contains at most r₃(q) points, since it lies in a literal length-q interval. Multiply the two bounds. The complement of the union of a maximal matching is independent. Finally write t=q f(t)+u(t) with 0≤u<q. The defect is |u(x)+u(z)−2u(y)| and can’t be zero because A is AP-free; each physical gap is at least qJ−(q−1).

## Consequence on the good dyadic shells

Use the [uniform relative-density sandwich](https://github.com/eliottcassidy2000/each-problem/blob/79da22e28aff8d69513162c87d147251a088d2b2/erdos-142/mesoscopic-partition-stability-and-oscillatory-control.md) at L=ceil(N/(qJ)). If qJ≤2^(h/2−2) and the shell is good, the uncovered bound is (1+o(1))(r₃(q)/q)r₃(N). For s=(1−o(1))r₃(N) and q→∞, this is o(s) by [the three-term progression density bound](https://arxiv.org/abs/2302.05537v6). For example q=floor(2^(h/8)) and J=floor(2^(h/4)) give a matching of (1−o(1))s/3 disjoint triples: gap ≥(1−o(1))2^(3h/8), gap defect ≤2^(h/8+1). Alternatively first choose q fixed and large for a prescribed coverage loss, then let J grow with the window. All conclusions are uniform over the near-extremizers in each good shell.

Exact replay: enumerated all AP-free subsets of [0,N) for 1≤N≤14, swept 2≤q≤min(N,5), 1≤J≤4, and greedily removed the first qualifying triple until none remained. All 75,524 comparisons with the bound passed.

The defects may vary across the matching. This does not prove a near-perfect matching at one named signed seam. It also does not evaluate either signed mean in [the frontier dossier](https://github.com/0thernes/erdos-142-frontier-dossier/issues/5).
