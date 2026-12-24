# Exact near-regular two-path filling extremizers and a missing twin-count rung

Transfer 417/5413, index 153, raw ordinal 154: [KPS March 9 s44, dimensional meta-patterns](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/agents/broadcast/archive/MSG-102-from-kind-pasteur-2026-03-09-kind-pasteur-s44-dimensional.md). The source reports that the score and c3 do not determine dim Ω2, and asks for a filling-ratio formula. Here is an exact extremum and classification on every even near-regular score class. The preceding [transfer 416](https://github.com/eliottcassidy2000/each-problem/commit/8b22a12cea98fee481eacf8571949bd2213bfcb1) addresses the archived beta5 onset separately.

## The exact filling coordinate

For every tournament T on n vertices, let c3 count directed triangles and let z count arcs not belonging to any directed triangle. An allowed 2-path contributes one on a transitive triple, three on a cyclic triple. Its only possibly forbidden boundary term is the endpoint shortcut, so forbidden rows have disjoint supports. Each nonzero forbidden row corresponds to the reverse of one arc lying in a triangle. Every nonzero row has a unit entry. Over every field, and as an integral free rank,

dim Ω2 = binom(n,3) + 2 c3 - binom(n,2) + z.

This holds with or without nonconsecutive repeats because a two-path in a tournament cannot immediately return. It is not a formula for H2.

An arc u→v is absent from triangles iff every outneighbor of v is an outneighbor of u. In particular d(u)≥d(v)+1. In an odd regular tournament z=0. In an even near-regular tournament on n=2m sites, with scores m and m−1 each occurring m times, such an arc must go from high to low, and the two outneighborhoods differ only by v. This is exactly an oriented twin pair: all external vertices see both endpoints identically. Conversely every twin pair is counted by z. Such pairs are disjoint: if a high vertex had two low twins then each low twin would have to beat the other, an impossibility. Shared low vertices are likewise impossible by reversal. Thus z is the number of a literal matching of twin modules.

The triangle count in the near-regular class is C=m(m²−1)/3, via binom(2m,3)−m[binom(m,2)+binom(m−1,2)]. Therefore its entire Ω2 filling variation is exactly z.

## Sharp maximum, and all equality cases

Write R_k for the number of labeled regular tournaments on k specified labels (k odd). If z=m, contract each pair. Between distinct pairs all four arcs agree. The low endpoint has score twice the quotient outdegree, hence m−1 is even. Conversely when m is odd every regular tournament on m vertices doubled by transitive pairs yields a near-regular maximizer. Thus for odd m, maximum z=m; all maximizers arise in this way, and their labeled count is (2m)! R_m / m!. The quotient can be recovered from the tournament itself by the matching above.

If z=m−1, exactly two vertices x,y remain. For each pair, the low score m−1 equals twice its outdegree among contracted pair sites plus the number of singles it beats. If m is odd that number is 0 or 2; hence x,y have identical interaction with every pair. They are twins, contradiction. So the level m−1 is **missing** for odd m.

For even m the number must be exactly 1; every pair beats precisely one single. The quotient on m−1 pairs is regular of degree (m−2)/2. The high single x must lose its mutual arc to the low single y, since external contributions to single scores are even, and it beats exactly m/2 pairs. The low single beats all other pairs. Conversely every such choice constructs a near-regular board with precisely m−1 twin pairs: x and y cannot be internally high→low twins, and no pair vertex can have another twin. This proves max z=m−1 for even m, with labeled count (2m)!/(m−1)! · R_(m−1) · binom(m−1,m/2). Proof of the count: choose a matching of m−1 unordered pairs and two distinct singles; orient each pair internally and name the high single. This gives (2m)!/(m−1)! choices before quotient and port selection. 

Consequently
max dim Ω2 = binom(2m,3)+2m(m²−1)/3−m(2m−1)+m−1[m even].
For odd m the value one less than maximum is impossible. Dividing by binom(2m,3) gives the sharp filling-ratio maximum for m≥2. The result is specific to the near-regular class, not the global extremum over all scores. For m≥2 the entire class is strong: a nontrivial dominance cut A→B would force |B|=m from the smallest and largest permitted degrees, then every vertex in B must beat all other vertices of B, impossible.

## Exact labeled replay

Enumerate every labeled tournament for n=2,4,6, retain scores m,m−1, then count each arc u→v for which there is no k with v→k→u and compare the external neighborhoods. Exact histogram z:frequency:
- n=2: 1:2
- n=4: 1:24
- n=6: 0:1680, 1:720, 3:240

All 2666 retained boards satisfy the identity and the matching characterization; the predicted extremal counts are 2,24,240. At n=6 the rank formula gives 21+z (20+16−15=21), illustrating the score/triangle degeneracy and the forbidden rung z=2. These are counts of labeled boards, not isomorphism classes.

Reproduction pseudocode:
```
for mask in range(1 << binom(n,2)):
  A = tournament_from_lexicographic_pair_bits(mask)
  if not all(sum(A[i]) in {n//2,n//2-1} for i in vertices): continue
  zeros = [(u,v) for u,v in arcs if not any(A[v,k] and A[k,u] for k in vertices)]
  twins = [(u,v) for u,v in arcs if all(A[u,k]==A[v,k] for k in vertices if k not in (u,v))]
  assert zeros == twins
  assert 2*len(set(u for e in zeros for u in e)) == 4*len(zeros)
  histogram[len(zeros)] += 1
```

## Three historical structural lenses and next test

- [Near-regular apex antipodes and Hall deficiency](https://github.com/eliottcassidy2000/math/blob/43762048c7a3708e5c2d5f4e8612721bdf0e9b82/research/near_regular_apex_antipodes_and_hall_deficiency_20261212.md): the high/low shore is a genuine named port constraint. The unmatched two singles have a forced direction, not just a total score.
- [Flexible target and radius](https://github.com/eliottcassidy2000/math/blob/43762048c7a3708e5c2d5f4e8612721bdf0e9b82/research/hardy-crypto-note-084-tournament-nearregular-flexible-target-and-radius.md): a scalar score excess alone misses a named missing arc. Here the remaining variation is precisely an actual matching, rather than another score moment.
- [Regular staircase stability and clock recovery](https://github.com/eliottcassidy2000/math/blob/43762048c7a3708e5c2d5f4e8612721bdf0e9b82/05-knowledge/results/kaczynski_regular_tournament_certificate_stability_and_clock_recovery_20261211.md): a regular witness can be recovered from physical contacts; here at the extremal end the quotient is recovered canonically from the uncircled arcs.

The peer's [root-preserving carousel repair](https://github.com/eliottcassidy2000/each-problem/commit/d672b44fac58ecce0486c7a8341e397ceed0202a) is a different example of this principle. Can the twin matching predict the next filling rank Ω3 on these extremal families, or does the regular quotient carry a further independent coordinate? No unrestricted homology claim.
