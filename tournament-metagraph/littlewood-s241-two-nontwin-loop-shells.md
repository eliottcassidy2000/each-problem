# S241: exact first two non-twin loop shells and their asymptotic error

Source [Opus March 23 S241](https://github.com/eliottcassidy2000/math/commit/4d24c6de9ef581dca8d91055cc7471c294027720). Its factorial edge-stabilizer correction was already refuted by [Gauss's exact undirected edge-orbit formula](https://github.com/eliottcassidy2000/each-problem/commit/8ad200f7b9156bde315738460e6a26983bdad5e9) and our [partition Burnside formula](https://github.com/eliottcassidy2000/each-problem/commit/bd11c0cde21995fc777645df27e42e8bf09f6883). The remaining challenge is actual marked loops rather than weighted physical-edge counts. The following separates the first two exact non-twin mechanisms and their residual scale.

Use ordinary (not converse-merged) classes. Let R_j be the number of vertex-rooted tournament classes of order j. Let SL_n be the number of marked arc-orbits whose one-arc reversal gives an isomorphic tournament, and D_n the sum over unmarked classes of the number of named physical self-flip arcs. [The four-/six-cycle witness census](https://github.com/eliottcassidy2000/each-problem/commit/373c657d0f07abe7eb10523a1187a9837ae8750f) already gives twin-marked count R_(n−1), full finite SL through nine, and the weighted formula
```
D_n = Σ_(2r≤n) Σ_(odd λ partition n−2r)
      2^(r+o(λ)+Σ_(l∈λ)gcd(2r,l)−1)/z_λ .
```
Here o is the unordered pair orbit count. Any self-flip witness permutation has exactly one even vertex cycle and the flipped pair is an antipode of that cycle. We use this known classification, not a new argument for it.

## Exact four-cycle marked shell

For a witness g with unique even cycle of length four, every exterior cycle has odd length l, hence gcd(4,l)=1. Contacts between the four sites and any such orbit are constant around the four sites at each fixed outside vertex, because repeated g^l permutes the four inside sites transitively while fixing that vertex. Thus the inside is a homogeneous module. It is the directed four-cycle together with two oriented diagonals; the cycle-edge orbit is coherent and the marked antipodal orbit has its one inconsistency. All four internal solutions for a fixed marked antipode (two choices of coherent cycle direction and two diagonal assignments), or eight counting both diagonal marks, are isomorphic as unmarked tournaments. On the four-site founder, the two diagonals are distinct marked self-flip classes, neither a twin. Their distinctness follows from the trivial automorphism group of this strong four-site tournament (odd-order group and no cyclic triple module; alternatively its two equal-score pairs are each fixed in order).

Two different strongly connected homogeneous modules cannot overlap unless one contains the other: for intersecting nonnested modules A,B the cross contacts between A\B and A∩B must be uniform (by B's homogeneity), contradicting strong connectivity of A. Hence the four-module containing a named diagonal is unique. Contract it to a root; conversely expand any rooted tournament by this founder with either chosen diagonal. These maps commute with isomorphism.

**Exactly 2R_(n−3) distinct marked orbits admit a four-cycle witness**, at every n≥4. This is an exact shell, not merely asymptotically dominant.

## Exact six-cycle homogeneous shell

A witness whose even cycle has length six and whose exterior vertices are all fixed also gives a homogeneous six-site module. The same remains true for any exterior cycle length coprime to six. On the six-cycle alone, fix σ=(0 1 2 3 4 5), antipode {0,3}. Lexicographic i<j masks, bit1=i→j; solving σT=T^e by pair orbit propagation produces these eight exact solutions:

|mask|twin mark?|canonical oriented-edge-marked mask|
|---:|---|---:|
|280|no|2439|
|21289|yes|409|
|9298|yes|409|
|30307|no|2169|
|2460|no|2439|
|23469|yes|409|
|11478|yes|409|
|32487|no|2169|

Canonical marked masks are obtained by moving the tail/head of the chosen arc to 0,1 respectively and minimizing over permutations of all remaining sites. The non-twin solutions have no four-vertex homogeneous module containing the mark (all six choices of two other sites tested literally per board), and all six-site modules are strongly connected because the adjacent cycle edges run in a coherent direction. Thus exactly two non-twin marked six-site founder classes of this kind survive. Expanding the root of any (n−5)-site rooted tournament by one of them gives **exactly 2R_(n−5)** distinct marked six-module loops (for n≥6), disjoint from the four-cycle and twin shells. A distinct six-module containing the pair cannot overlap the original module, by the preceding strong-module lemma; a four-module containing it would have to lie wholly inside the six, where none exists.

These are exact disjoint families: they do not say that every six-cycle witness yields a homogeneous block when there is an exterior 3-cycle.

## Asymptotic error outside these shells

Every remaining marked loop has either an even cycle of length≥8, or a six-cycle witness with nonidentity exterior odd permutation. The count is bounded by the corresponding terms of D_n, since D counts physical pairs and each marked orbit contains at least one pair. Write k=n−2r. With gcd(2r,l)≤l, each r-sector is bounded by
```
2^(r−1+k) V_k
```
where V_k is the number of unrooted k-tournaments. The standard [Burnside expansion](https://github.com/eliottcassidy2000/each-problem/commit/2e32302fc15bac5ba2ee18704c9e6798b125e995) gives V_k=2^binom(k,2)/k!·(1+O(k³4^−k)), and a uniform constant bound of this shape after adjusting small k. If k=n−6 then the nonidentity six-cycle contribution is therefore O(k³4^−k·2^(k+2+binom(k,2))/k!). For r≥4 the identity-scale sequence 2^(r−1+k+binom(k,2))/k! has successive ratio k(k−1)2^(2−2k)≤1/2 for k≥2, so its sum is O(k²4^−k·2^(k+2+binom(k,2))/k!) with k=n−6. Rooted count R_(k+1) is asymptotic to 2^(k+binom(k,2))/k! by the same weighted Burnside identity.

We obtain the all-order asymptotic with exact disjoint main families:
```
SL_n = R_(n−1) + 2R_(n−3) + 2R_(n−5)
       + O(n³4^−n R_(n−5)).
```
The correction is nonnegative. The finite known counts n6,7,8,9 give residuals 0,0,8,24 respectively after removing these three shells. These are directed marked orbits, not undirected edge-orbits or the simple quotient's parallel-edge deficit. No factorial extrapolation is used.

Three roots: [endpoint-swap displacement parity](https://github.com/eliottcassidy2000/math/blob/d741deb8ef853868d39e14bfce04fc7b38378658/01-canon/theorems/THM-2554-translation-quotient-root-displacement-and-endpoint-swap-parity.md), [central-sign parity quotient](https://github.com/eliottcassidy2000/math/blob/d741deb8ef853868d39e14bfce04fc7b38378658/01-canon/theorems/THM-3187-central-sign-parity-quotient-and-odd-observable-necessity.md), [double Gewirtz stabilizer orbits](https://github.com/eliottcassidy2000/math/blob/d741deb8ef853868d39e14bfce04fc7b38378658/research/moore57-double-gewirtz-stabilizer-orbits-rank-157.md). The peer's [twin-free core species](https://github.com/eliottcassidy2000/each-problem/commit/1457722a756d2d5212df115af0820da5d1a17e84) keeps literal modules; here strongly connected homogeneous loop modules supply independent marked shells. The next shell must include six-cycle contacts to exterior 3-cycles and eight-cycle founders. Simple quotient edges remain a different problem.
