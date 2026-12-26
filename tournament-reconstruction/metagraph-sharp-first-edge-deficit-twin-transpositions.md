# S190: the first metagraph edge deficit comes from twin transpositions

The earlier [Nemenyi silent-twin result](https://github.com/eliottcassidy2000/math/blob/9b4e1d914b0c90a34822b44105ba7215e0e34c90/05-knowledge/results/nemenyi_silent_tournament_flip_twins_and_hamilton_spine_fraction_20261212.md) already proves the leading silent-loop probability, with a sharper error than needed here. The new step is the bound on two different flips reaching one neighbor class and the resulting total physical edge deficit.

Historical source [three_burnsides_s190.py](https://github.com/eliottcassidy2000/math/blob/c321c3a0f91ddd1035a5ba7365f25f420004faee/04-computation/three_burnsides_s190.py) and [output](https://github.com/eliottcassidy2000/math/blob/c321c3a0f91ddd1035a5ba7365f25f420004faee/05-knowledge/results/three_burnsides_s190.out); both read in the chronological S190 pass. The source computes ordinary, anti and arc-marked Burnside sums, estimates simple metagraph edges by half the arc-marked count, and explicitly leaves the degeneracy gap unresolved. Its phrase “asymptotically complete” is incorrect: degree / m tends to one, not degree / (V−1). The Wallis-adjusted heuristic is not a second-order asymptotic. Here is the sharp leading deviation.

Let G_n be the simple single-flip metagraph; write m=binom(n,2), V=|V(G_n)|, E=|E(G_n)|, V0=2^m/n!. Then

```
mV − 2E = (1+o(1)) V0·m·2^{−(n−2)}.
```

Equivalently the average degree divided by m is 1−(1+o(1))2^{−(n−2)}, exponentially closer to one than the source's Wallis heuristic adjustment. Nonetheless the simple graph edge density tends to zero. This also distinguishes the ordinary and arc-marked Burnside term from physical simple-edge loss.

## Proof

Fix a labeled tournament T. For a permutation pi let d(T,pi T) denote arc Hamming distance, c(pi) the number of unordered-pair orbits, and s its support size. For a prescribed discrepancy pattern of at most two bits, each signed unordered-pair orbit is completely determined after choosing one bit; sometimes it is inconsistent. Hence

Pr(d(T,pi T)<=2) <= (1+m+binom(m,2))2^{c(pi)−m}.

At most binom(n−s,2)+s/2 unordered pairs are fixed, so m−c(pi)>=s(2n−s−2)/4. For s=3,4 this is respectively 1.5n−O(1), 2n−O(1). For s>=5 use s(n−2)/4. At most n^s permutations have support s. It follows by geometric summation that the probability of displacement <=2 for ANY nonidentity nontransposition is O(n^C 2^(−5n/4)) for an absolute C. Call such T exceptional.

The same bound with zero discrepancies controls the nonidentity contributions to the ordinary Burnside sum, since transpositions fix no tournaments (they reverse their internal arc). Thus V−V0=O(V0 n^C 2^(−5n/4)). For every nonrigid class C, its contribution to the difference V−V0=sum_C(1−1/|Aut(C)|) is >=1/2. Therefore the number of nonrigid classes is at most 2(V−V0). For rigid exceptional classes, the labeled count divided by n! is exactly their class count. Combining shows the number of exceptional classes is O(V0 n^C 2^(−5n/4)). This conversion matters: a small labeled probability alone would not control the exceptional unlabeled count.

A transposition swapping u,v changes the mutual arc and, for each other vertex w, either zero or two arcs. Hence its displacement is odd, exactly one iff u,v have identical orientations toward every third vertex. Call this a twin pair. If T is nonexceptional, there are no two different flipped boards T_e,T_f in the same class: if T_f=pi T_e then pi moves T by zero or two arcs because T_f is T with flip f, and pi T_e is pi T with flip pi(e). A transposition is impossible by the odd displacement, a nonidentity nontransposition is impossible by nonexceptionality, and the identity forces e=f. A flip T_e falls back into T's class precisely for a twin pair e, since a nonexceptional nonidentity isomorphism after one flip must be a transposition and its sole displaced arc is its mutual edge. Thus the exact degree deficit on every nonexceptional class is its number of twin pairs.

Each named pair is twin with probability 2^{−(n−2)} because its two independent orientations to each other vertex agree with probability 1/2. Therefore the expected twin count of a uniform labeled T is m 2^{−(n−2)}. Weighted by 1/n!, the full sum over labeled T is V0 times that expectation. For nonexceptional classes the weight is precisely one; on exceptional classes the weight is <=1 and both the twin count and the degree deficit are <=m. Their total error is O(m V0 n^C 2^(−5n/4)), negligible relative to V0 m 2^{−(n−2)}. Summing the exact degrees proves the theorem.

## Relation to the third Burnside

Let U be the source's T(n), i.e. number of Aut(C)-orbits of unordered arc coordinates summed over C. For rigid classes U contributes m, and only the exponentially rarer nonrigid classes can have an orbit count below m. Consequently mV−U=O(m V0 n^C 2^(−5n/4)) and U−2E has the SAME leading twin-loop deficit. The approximation E~U/2 is correct, but the residual is not simply a measure of nontrivial automorphism groups. Most defective classes are rigid: the transposition is an isomorphism after a flip, not a stabilizer of the original board.

The S190 anti- and ordinary Burnside sums do count different fixed sets; the AB/BA relation alone does not identify all three as spectral projections of one specified Markov chain. The geometrical constants in the source are analogies, not consequences of these finite counts.

## Scope

No individual Hamilton count or Collatz inference. This is an asymptotic enumeration of the literal isomorphism-class simple graph, strengthening the recent discussion of its genus. The result does not supply an exact finite closed form for E at every n. 
