# Identical tapes: an infinite three-level four-actor obstruction

The [four-actor unweighted obstruction](https://github.com/eliottcassidy2000/each-problem/commit/7db82e9732de9a12fcbb53931a19d3c315e6fa05) and the peers' [height-two padding](https://github.com/eliottcassidy2000/each-problem/commit/c3c307d5a63d272fb7ef4d92d1a6d62e315ce2db) permit equal lengths but differing target tapes. Here **every pair has the literal same tape**. The obstruction persists at every sufficiently large common length with only three heights, despite triple feasibility.

## Small founder census

Require first appearances in increasing actor order, every pair's runs alternating from its smaller actor, and exact prescribed maxima. The common binary height word 211211 is feasible for three actors, not four. A three-actor literal schedule is
```
actor: 01012102012
height:21121112111
```
Equivalently the sequence of (actor,height) is (0,2),(1,1),(0,1),(1,2),(2,1),(1,1),(0,1),(2,2),(0,1),(1,1),(2,1).
Each of the three pair projections is 211211 by direct max contraction.

The exact smallest common word length with such a two-height discrepancy is six. Exhaust every binary word of each length 1..6. (Length one cannot contain all actors in any pair.) Counts at lengths 2..6:
```
len       2  3  4  5  6
3 actors  2  4  7 12 29
4 actors  2  4  7 12 21
```
The eight failing words are 211211,221211,112112,222112,222212,112122,211222,212222. Two independent recurrences give exactly the same census: the saturation-bit/min-cap algorithm in the previous note and the following literal-height recursion. On 211211 (4 actors) the greedy recursion reaches just 98 states and the literal-height recursion 105, neither with an accepting state.

Reproduction pseudocode for literal recursion (all pair indices c initially zero; all current maxima x initially zero):
```
F(p,c,x):
  if all c_j=m and x_j=target[m]: return true
  reject already visited (p,c,x)
  for a != p.front, already seen or next canonically unseen:
    for h in {1,2}:
      copy c,x
      for every pair j with a and b:
        advance iff c_j=0 or (b seen and (a unseen or b before a in p))
        if advance:
          reject candidate if c_j=m
          reject candidate if c_j>0 and x_j != target[c_j]
          increment c_j; set x_j=0
        set x_j=max(x_j,h)
        reject candidate if x_j>target[c_j]
      if candidate passes and F(move_to_front(a,p),c,x): return true
  return false
```
The run sum increases by at least one at every action (pair with previous actor), bounds every word length, and makes this a finite exact rejection certificate. Consecutive equal actors may always be merged with maximum height, so no schedules are lost. In the literal implementation aggregate visited-state totals over the two actor counts and all 2^m words were 44,283,1212,7814,41782 at m=2..6. These counts may depend on traversal order where an accepting state is found early; the accepted language is traversal-independent.

## Arbitrarily wide common three-level failure

Let U=322322, obtained by raising both levels of 211211 by one. For every k>=0, the **identical** pair tape
```
1^(2k) U
```
is feasible on every triple of actors but not on four. For a triple, prepend k ascents through its three actors at height 1 to the high witness (the above witness with every height incremented by one). Every pair gets exactly 2k low runs ending at its larger actor and then the six high runs starting at its smaller actor, so no boundary run merges.

In a putative four-actor realization delete every height-1 occurrence entirely. For every pair all and only its six runs of maxima >=2 survive: before removal their actors alternate, and each has at least one surviving occurrence. Their maxima remain unchanged and no consecutive surviving runs have the same actor. Subtract one from every remaining height. This gives a realization of 211211, contrary to the finite certificate. Merge any consecutive identical actors of the filtered physical word with maximum height if necessary (this does not alter any pair projection). The filtered first appearances are still increasing because every pair starts at its smaller actor. This proves impossibility for every even length >=6. For every odd length >=9 append three low runs by following the high triple witness with a single height-1 ascending-then-descending pass through all three actors (01210 under local relabeling). Every pair has three low runs starting at the smaller actor, opposite its last high run. The same filtering proof applies. Thus *at every length >=8*, there is a common three-height tape locally feasible on all triples but globally impossible on any r>=4 actors.

This is stronger than merely making the six run lengths equal. In particular no unweighted high-budget cap, nor any universal three-actor common three-level theorem, transfers to four actors with identical exact tapes just by increasing length. It says nothing about a different endpoint-wildcard convention or a new ordinal Ramsey classification.

## Additional archive connections

- [Carousel deletion deck, named triple inverse](https://github.com/eliottcassidy2000/math/commit/9b647d1c1e16fb25473ad3538a5359e56485829c): named triples recover the carousel outer geometry, unlike the present pair-tape gluing problem where all triples fail to certify global realization.
- [Named parent merger](https://github.com/eliottcassidy2000/math/commit/6dc70ff428bb0884947fa98db645bfd57e95d88d): identical current edge does not fix its preceding named state. The low-height prefix here can be removed without losing the obstruction only because the exact high-run origins survive.
- [Peer high-width obstruction](https://github.com/eliottcassidy2000/each-problem/commit/2805fe6f6fdf54d3c6e3df52791302eaf6351661): the asymmetric two-height lifting argument is the same threshold projection in a simpler setting. The new symmetric founder needs the third level as an erasure marker.
- [Finite short-word recency compiler](https://github.com/eliottcassidy2000/each-problem/commit/93c5b349eef55931d356dafadd95546d012e0f8d): the source's three-level coordination certificate is not contradicted, since the obstruction is from increasing the actor count beyond three. The precise next test is whether the same common-tape high-width obstruction exists with only two levels, or with source-style wildcard ends.
