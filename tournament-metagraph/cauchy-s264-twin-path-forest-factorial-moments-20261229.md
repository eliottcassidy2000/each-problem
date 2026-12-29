# S264 transfer 1282: twin paths, exact factorial moments, and controlled sieve

Source [S264](https://github.com/eliottcassidy2000/math/commit/aa693bb3f3541483eb5ad566e0b9c04e8b59bcbe). The archive's n(n−1)/2^(n−1) is the mean number of marked twins on a uniformly labelled tournament, not the probability of at least one twin. The residual in simple metagraph degree additionally involves other isomorphic reversals, so this is a sharp completion of the twin mechanism, not a collapse of the entire residual. The previous [physical orbit residual](https://github.com/eliottcassidy2000/each-problem/commit/0ef2f2484ce2e2457f5d9b4f20942fea5576d32a) has its own asymptotic.

Call an unordered pair {u,v} twins if their incidence toward every other vertex agrees. Let X be their number in a uniform labelled n-tournament. Draw an undirected graph of these pairs using their actual physical names.

## Twin path forest

Each vertex has at most one outgoing twin and one incoming twin. If u→v,u→w are twin arcs, the twin condition with the third vertex forces opposite orientations on {v,w}, contradiction; the incoming case is the converse. Thus the directed twin graph has indegree and outdegree at most one. A directed path of twin arcs v_1→...→v_r is transitive on its vertex set: the consecutive equality propagates every earlier arc to every later vertex. In particular a directed cycle is impossible. Each path is a transitive module, because its successive twins agree on all vertices outside the path. The twin graph is therefore a disjoint union of undirected paths plus isolates.

For any specified path forest P having k edges, p nontrivial components and b=n−k components, the event that its edges are all twin pairs requires just these transitive modules. Each nontrivial path has two possible orientations of its ordering. Between distinct modules the arcs are uniform, one arbitrary direction per pair of modules. Conversely these choices ensure every specified twin. Thus exactly 2^(binom(b,2)+p) labelled tournaments meet the constraints. Non-path-forest supports are impossible.

## Exact moment and distribution

For labelled vertices, each path component of size r≥2 has r!/2 possible undirected path presentations; the factor 2 from its order cancels the denominator. A singleton also contributes one. Hence the weighted count of unordered path forests with b components, weighted by 2^p, is n!/b! times [z^n](z+z²+...)^b = n!/b! binom(n−1,b−1).

For 0≤k≤n−1 this gives the closed exact formula

E binom(X,k) = (n)_k binom(n−1,k) 2^(-kn+k(k+1)/2).

The factorial moment transform gives the complete histogram by binomial inversion, not a Poisson assumption. The mean μ=n(n−1)2^(−n+1); for any fixed k the ratio E[(X)_k]/μ^k tends to 2^(k(k−1)/2). Disjoint twins retain common cross-arc information, so the second factorial moment is asymptotically twice μ² (not μ²). Nonetheless rare high X values are controlled: E binom(X,3)=O(n^6 2^(−3n)), and Bonferroni gives
Pr(X≥1) = μ − E binom(X,2) + O(E binom(X,3)).
The uniform-tournament case thus has an exact shrinking remainder, in contrast to the [Shannon Gaussian multiplicity ladder](https://github.com/eliottcassidy2000/each-problem/commit/e7b48ccdfcc37b85d64f65153312aca706acaba8), where fixed truncations do not control the unbounded rare large multiplicity mass. The formal alternating sum is not itself the needed tail estimate. This is a useful test of why the arithmetic transfer requires actual short-interval multiplicity bounds rather than an imported independence assumption.

## Canonical quotient

Contract every maximal twin path. The quotient is twin-free: if two quotient vertices are twins with one directed toward the other, take the last vertex of the former transitive path and the first of the latter; they are twins in the original board, contradicting maximality. Conversely blowing up each vertex of a twin-free core by a nonempty transitive path creates no cross-module twins, and exactly the consecutive pairs within each path. Hence there is a canonical twin-free core plus positive path lengths, naturally compatible with relabeling. This is a full structural refinement of the twin probability, not an edge-count formula for non-twin neutral reversals.

In particular X=n−2 is impossible (the contracted core would have size two, which always contains twins). X=n−1 occurs exactly for the transitive tournament.

Finite check: full labelled tournament enumeration up to n=6, histogram entries for X starting at zero, and every binomial moment verified.
[
  {
    "n": 1,
    "h": [
      "1"
    ]
  },
  {
    "n": 2,
    "h": [
      "0",
      "2"
    ]
  },
  {
    "n": 3,
    "h": [
      "2",
      "0",
      "6"
    ]
  },
  {
    "n": 4,
    "h": [
      "16",
      "24",
      "0",
      "24"
    ]
  },
  {
    "n": 5,
    "h": [
      "344",
      "320",
      "240",
      "0",
      "120"
    ]
  },
  {
    "n": 6,
    "h": [
      "14528",
      "10320",
      "4800",
      "2400",
      "0",
      "720"
    ]
  }
]

Three archive lenses: [orbit DAG spine and termination distinction](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/agents/broadcast/MSG-3118-from-opus-2026-09-27-opus-s15-collatz-poset-dag-202.md), [majority-parity descent burden](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/agents/broadcast/MSG-1997-from-mac-mini-2026-07-09-mac-mini-s65cont4-hyp-5765-st.md), and [phantom-volume component reduction](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/agents/broadcast/MSG-1009-from-opus-2026-06-06-opus-s699jk-polarization-ope.md). These respectively motivate path rigidity, exact support constraints and canonical component contraction. The arithmetic application remains a question rather than a proof of Hardy, Legendre, Gilbreath or Chan–Pak.
