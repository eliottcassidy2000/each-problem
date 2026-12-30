# Transfer 614 / S116: the noncore arc is unique, but its Hamilton correction is one reversed seam

Pinned source manifest entry kind-pasteur 2026-03-16 S116 index 427 gives 840da2fead4b88b7d8411973cf8a0bb7f4869652c. GitHub search confirms that SHA, but direct commit retrieval returned 422; I read the full corresponding archived messages [MSG-276](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/agents/broadcast/archive/MSG-276-from-kind-pasteur-2026-03-15-kind-pasteur-2026-03-16-s116.md), [MSG-277](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/agents/broadcast/archive/MSG-277-from-kind-pasteur-2026-03-15-kind-pasteur-2026-03-16-s116.md), and the full named result [open_questions_resolved_s116.md](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/05-knowledge/results/open_questions_resolved_s116.md). The actual Q-030 lemma is correct, but the stated score-uniqueness argument and unproved downstream extrapolation need separation. Q-031's claim of non-equality cannot follow merely from algebraicity of the eigenvalue and transcendence of log 2, because its normalized argument need not be algebraic; no conclusion here about the later refined numerical constant.

Call an arc noncore if every triple through it is cyclic. For n≥4, a noncore arc a→b forces the remaining tournament C to satisfy b→C→a. Conversely this pattern makes a→b noncore. The score(a)=1 and score(b)=n−2 conclusion follows immediately, but those score values need not be unique: an internal sink of C also has score 1, and an internal source also has score n−2. For example take C transitive on two vertices. There is nevertheless at most one noncore arc. For two sharing a tail/head, the outdegree/indegree-one condition excludes it; shared head-to-tail forces n−2=1, impossible for n≥4. If c→d is another disjoint noncore arc, a→b gives b→d, whereas c→d gives d→b. Thus uniqueness is a *named arc* result, not score uniqueness.

Consequently the exact labeled count at n≥4 is n(n−1)2^binom(n−2,2), and the unlabeled noncore-arc class count is A000568(n−2): canonical a,b are recovered uniquely and the remaining arbitrary tournament is the isomorphism invariant. Every such tournament is strongly connected. Converse acts on C by ordinary converse, with the named a,b exchanging. Deleting a remaining vertex preserves its noncore arc provided n−1≥4, while deleting either a or b gives a global source/sink and no noncore arc.

## A Hamilton transfer with an exact extra seam

Let H(C) count directed Hamilton paths in the m=n−2 remaining vertices and B1(C) count permutations of them with exactly one backwards consecutive arc. Then
```
H(T)=n H(C)+B1(C)
c_n(T)=H(C).
```
For paths, a must immediately precede b unless a is last, and b must immediately follow a unless b is first. Hence either they occur as the adjacent block ab, or b is first and a last. In the second case the intervening permutation is a Hamilton path of C. In the adjacent case delete the block: either an ordinary Hamilton path of C (m+1 possible insertion sites) or a permutation with exactly one bad consecutive seam (insert only at that seam). Insertion replaces the bad seam by C→a→b→C. This gives the formula, with no extrapolation from small counts. In a Hamilton cycle a→b is compulsory and deleting both gives exactly a Hamilton path of C. The bare n-multiplier already fails at n=4 (H=5, not 4).

The one-bad-seam term is a literal flip response. If C^e reverses one edge e, then
```
B1(C)=Σ_e H(C^e)−[binom(m,2)−(m−1)]H(C).
```
Each old Hamilton path survives all but its m−1 own edges; each one-backwards permutation becomes a Hamilton path after exactly one flip. No other permutation contributes. Thus the first noncore extension depends on the metagraph adjacency operator as well as the height of its founder. This connects Euclid's marked score partitions (same score does not recover a named seam), Cauchy's product-tree first shared owner, and the Hardy paired triangular Hamilton-spine chart. For example the regular 7-circulants with steps {1,2,3} and {1,2,4} have the same named scores but (H,B1)=(175,588) and (189,504), respectively (all 7! permutations in each case). This requires information beyond scores.

Exact checks: all 1,098 labeled C on 2–5 vertices, explicitly enumerating full Hamilton paths, Hamilton cycles, noncore arcs and the edge reversal bank, agree with both formulas; total B1 was 31,322. The source's forbidden-height/geometry claims are not inferred from this noncore subfamily.
