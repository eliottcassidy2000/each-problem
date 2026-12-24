# S223 — Exact self-converse completion distance, first missing parents, and logarithmic random core

Source: [S223 twelve-layer observer-cut audit](https://github.com/eliottcassidy2000/math/commit/e706c199081de57db93e39898403fc56def52649), HYP-3059. The archived twelve self-converse six-classes touch all twelve five-parents. We resolve the actual general extension predicate, not only the small-count coincidence.

## Completion/deletion duality

For any finite tournament T on n vertices define d_ext(T) as the least number of added vertices in an induced embedding into a self-converse tournament; d_del(T) as the least number removed to leave a self-converse tournament (empty allowed).
 
The exact theorem is
    d_ext(T)=d_del(T)=n−max{|R|: R⊆T induced self-converse}.
Every self-converse tournament admits a reversing involution J: in its extended automorphism group ordinary automorphisms have odd order (an involution would reverse its swapped arc), so a Sylow 2-subgroup of the enlarged index-two group has order two. If T sits inside a self-converse extension T∪S', |S'|=k, the intersection T∩J(T) has at least n−k vertices, is J-invariant, and hence is self-converse. This proves d_del≤d_ext.

Conversely choose a deleting set S of k old vertices, with R=T−S self-converse and reversing involution J_R. Add a copy S' of S and extend J by swapping s_i↔s'_i and acting as J_R on R. All arcs from S' to R and inside S' are now forced as the reversed J-images of the old arcs. The remaining square of arcs between S and S' is equivalent to a symmetric binary matrix B, where B_ij=1 iff s_i→s'_j; reversal equivariance demands B_ij=B_ji. Every symmetric matrix works, giving exactly 2^{k(k+1)/2} named cross seams for this fixed S,J_R,named pairing. The result is self-converse and keeps T induced. This proves the converse inequality.

At a minimal completion, J can have no fixed new vertex and no transposition entirely among new vertices, since removing its invariant orbit would preserve T in a smaller self-converse tournament. Thus every added vertex is mated to an old one, and the above construction describes ALL minimum completions (possibly different choices give isomorphic outputs). The square seam is the literal binary matrix side of the source's abstract observer-cut calculus.

For exactly-one-vertex extension (not minimum≤1), a new vertex is either fixed or paired. If fixed, its parent has even order and is itself self-converse. If paired to v, deleting v from the parent leaves a self-converse core. Conversely those cases construct a child, using a fixed singleton with forced antisymmetric incidences in the first case and the symmetric 1×1 seam in the second. The union of these cases is an iff; one must not count only the first.

## Exact first missing parents

The complete canonical tournament expansion through order eight gives the following one-child coverage histogram; the key in hist is number of distinct self-converse child classes containing a parent by one deletion. All parents through order6 have at least one such child. At order7 precisely 368 of 456 are covered; 88 are absent, not the 88 self-converse parents (those do have completions). The first maximum distance3 occurs at order8 and has four classes.

```json
{
  "coverage": [
    {
      "n": 1,
      "total": 1,
      "sc": 1,
      "nextSc": 1,
      "covered": 1,
      "hist": {
        "1": 1
      },
      "firstMiss": []
    },
    {
      "n": 2,
      "total": 1,
      "sc": 1,
      "nextSc": 2,
      "covered": 1,
      "hist": {
        "2": 1
      },
      "firstMiss": []
    },
    {
      "n": 3,
      "total": 2,
      "sc": 2,
      "nextSc": 2,
      "covered": 2,
      "hist": {
        "1": 1,
        "2": 1
      },
      "firstMiss": []
    },
    {
      "n": 4,
      "total": 4,
      "sc": 2,
      "nextSc": 8,
      "covered": 4,
      "hist": {
        "4": 2,
        "5": 1,
        "6": 1
      },
      "firstMiss": []
    },
    {
      "n": 5,
      "total": 12,
      "sc": 8,
      "nextSc": 12,
      "covered": 12,
      "hist": {
        "1": 3,
        "2": 2,
        "3": 4,
        "4": 1,
        "6": 2
      },
      "firstMiss": []
    },
    {
      "n": 6,
      "total": 56,
      "sc": 12,
      "nextSc": 88,
      "covered": 56,
      "hist": {
        "2": 4,
        "4": 7,
        "5": 5,
        "6": 6,
        "7": 4,
        "8": 5,
        "9": 5,
        "10": 7,
        "11": 3,
        "12": 1,
        "13": 2,
        "14": 3,
        "18": 2,
        "20": 2
      },
      "firstMiss": []
    },
    {
      "n": 7,
      "total": 456,
      "sc": 88,
      "nextSc": 176,
      "covered": 368,
      "hist": {
        "0": 88,
        "1": 51,
        "2": 131,
        "3": 46,
        "4": 98,
        "5": 10,
        "6": 14,
        "7": 4,
        "8": 12,
        "9": 2
      },
      "firstMiss": [
        155712,
        147968,
        25602,
        532736,
        1061378,
        819460,
        823424,
        66560
      ]
    }
  ],
  "distance": [
    {
      "n": 1,
      "hist": {
        "0": 1
      },
      "total": 1
    },
    {
      "n": 2,
      "hist": {
        "0": 1
      },
      "total": 1
    },
    {
      "n": 3,
      "hist": {
        "0": 2
      },
      "total": 2
    },
    {
      "n": 4,
      "hist": {
        "0": 2,
        "1": 2
      },
      "total": 4
    },
    {
      "n": 5,
      "hist": {
        "0": 8,
        "1": 4
      },
      "total": 12
    },
    {
      "n": 6,
      "hist": {
        "0": 12,
        "1": 44
      },
      "total": 56
    },
    {
      "n": 7,
      "hist": {
        "0": 88,
        "1": 280,
        "2": 88
      },
      "total": 456
    },
    {
      "n": 8,
      "hist": {
        "0": 176,
        "1": 5078,
        "2": 1622,
        "3": 4
      },
      "total": 6880
    }
  ]
}
```
Canonicalization sorts by outdegree and enumerates all permutations within equal-degree groups, minimizing the upper-triangle arc mask (bit order lexicographic pairs i<j). Extend every previous canonical representative by all incident words and deduplicate. A board is self-converse iff its canonical mask equals the canonical mask of its bitwise complement. For the distance ledger use d=0 on SC boards, else 1+min d(T−v). The one-child criterion was checked against all SC child deletion supports through n8. The first missed masks are in this degree-sorted convention, not the unconstrained minimum convention of older ledgers.

## Sharp first-order random law

For a uniformly random labelled tournament, the largest induced self-converse core has size (4+o(1))log_2 n with probability tending to one. Consequently d_ext=d_del=n−(4+o(1))log_2 n. Here is a direct proof that keeps the shared arc constraints rather than making the subset events independent.

Take even r=2m. A named fixed-point-free reversing involution on r vertices requires exactly m²−m independent binary equality/complement constraints on arc bits: each unordered edge orbit of size2 contributes one, the m matched-pair edges are free. Thus a specified involution succeeds with probability P=2^{−m²+m}. Upper bound: at r≥(4+ε)log_2 n (round to even), at most n^r r! subset-involution candidates, so the union probability is ≤n^r r! P=o(1). Any larger self-converse core contains a self-converse r-subcore by removing invariant pairs and the fixed center if needed, so this upper bound controls the maximum.

Lower bound: on each r-subset A choose one deterministic pairing (e.g. successive vertices in label order). Let X count the subsets satisfying this particular reversing involution. If A,B intersect in s vertices, the two sets of equality/complement equations are matchings on arc-bit variables. The union is a maximum-degree-two multigraph, allowing parallel edges. A connected path has independent constraints; an alternating cycle has at most one redundant equation, and inconsistent cycles give probability zero. Every cycle uses at least two common variables, of which there are only binom(s,2). Therefore
    Pr(E_A∩E_B)/P² ≤ 2^{binom(s,2)/2}.
For s=0,1 the events are independent. For independent random r-subsets, Pr(|A∩B|≥s)≤binom(r,s)(r/(n−r))^s≤(r²/(n−r))^s. At r=(4−ε)log_2 n rounded to even, summing the possible excess second moment for s≥2 is bounded by
    Σ_{s=2}^r [(r²/(n−r))·2^{(r−1)/4}]^s=o(1).
This includes identical subsets; E[X²]/E[X]²→1. The second moment gives X>0 with high probability. No independence of overlapping induced subgraphs is assumed. This proves both constants. In every deterministic tournament, a transitive subtournament of order at least floor(log_2 n)+1 exists by choosing a vertex and recursively using its larger in/out shore; transitive implies SC, hence the worst-case d_ext≤n−floor(log_2 n)−1. The random law is a sharp typical core size, not a worst-case equality and not the A000568 recurrence.

## Bridges

S218's self-converse signed half-board normalization gives the reversing involution; S220's joint observer ledger becomes the named matrix gluing, not separate marginal cuts; S221's named cyclic triple module shows why contraction and completion must preserve actual vertices. Klein's module reversal counterexample and Fermat's affine missing-locus flag both distinguish named incidence from unmarked spectrum. The template also resembles the user's paired topological shtuka leg: detach a noninvariant shore, reflect the stable core, and glue the missing shore by a symmetric seam. That is a finite graph-theoretic theorem, not a construction of an absolute shtuka over Spec Z or a proof of unrestricted LRC.
