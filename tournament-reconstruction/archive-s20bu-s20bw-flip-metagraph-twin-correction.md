# Transfers 839–841: the first asymptotic correction to the tournament flip metagraph

Sources in chronological order: [S20bu: cascade and width inventory](https://github.com/eliottcassidy2000/math/commit/ad0d83d121ac3d5aca29fcc04b9b512dcff2b227), [S20bv: labeled move orbits versus quotient edges](https://github.com/eliottcassidy2000/math/commit/5739227635e184a649b6168e5eb08ce55bb7ebd0), [S20bw: separating loops from duplicate neighbors](https://github.com/eliottcassidy2000/math/commit/4240a736efb9c9d0db9b12cfd1ef3cfc4a617db3). Next manifest entry: 842. The central-binomial width pattern in S20bu is finite evidence only and is not needed here. The named root/edge distinction in the [atlas](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/rooted-cycle-observations/README.md) motivates retaining the physical witness until projecting to classes.

## Theorem

Let V_n be the number of isomorphism classes of n-vertex tournaments, and E_n the number of edges of the simple undirected graph on these classes, two distinct classes adjacent when a one-arc reversal realizes the pair. Write m=binom(n,2). Then
```
2 E_n/(m V_n) = 1 - 2^(-(n-2)) + O(n^8 2^(-2n)).
```
This is a statement about the simple quotient and not the number of orbits of marked hypercube edges, or an ordering by Hamilton count. The first correction is the physical twin pair, not the archived central-binomial fraction.

## Near-relabeling estimate

Let T be uniformly labeled. For a fixed vertex permutation g, the condition that gT differs from T on a specified set of unordered pairs consists of affine binary equations around the edge-orbits of g. Their rank is m minus the number of edge-orbits, since the equations on a cyclic orbit determine all variables from one variable (or are inconsistent); orientation swaps just change the constants. Thus probability of distance at most two is at most (1+m+binom(m,2)) times 2^(-rank).

If the vertex support has s vertices in c nontrivial cycles, the edges to the fixed complement supply rank (s-c)(n-s). For s=3,4 this is at least 2(n-4). For 5<=s<=n/10 it is at least (9/20)sn. For s>n/10, at least s(n-s)+binom(s,2)-s/2=s(n-s/2-1) unordered pairs move, and at least half of those contribute to rank. Summing over at most n^s permutations of support s, the event Bad that some permutation of support ≥3 is at distance ≤2 has probability O(n^8 2^(-2n)). Indeed s=3,4 give that bound directly; the middle case is a geometric sum beginning at s=5 with exponent ≥(9/4)n, and the last case is 2^(-Ω(n²)) after multiplying by n!. The same sum with no mismatch choices gives E(|Aut(T)|-1)=O(n^4 2^(-2n)), since every transposition reverses its internal pair and is never an automorphism.

## What survives projection

Outside Bad, a self-flip can be witnessed only by a transposition. That permutation reverses its internal pair and generates two further discrepancies for each external vertex distinguishing the two endpoints. Thus it witnesses a self-flip exactly for its internal pair with identical outside neighborhoods. For any named pair that event has probability 2^(-(n-2)). Moreover different physical flips cannot give the same neighbor outside Bad: a relabeling between those two cards induces distance either zero or two on T itself (the symmetric difference of two physical flip labels). No transposition has even distance on T, and the identity cannot identify different flips.

Therefore the expected simple-quotient degree of the class of a uniformly labeled T, divided by m, equals 1−2^(-(n-2)) up to O(P(Bad)). This expectation weights classes by inverse automorphism orders. Put K=2^m/n!: its class-weight sum is K, and V_n=K(1+E(|Aut(T)|−1)) by orbit-stabilizer. Replacing the inverse-automorphism weights by uniform class weights costs O(E(|Aut(T)|−1)) for a normalized degree in [0,1]. This proves the claimed simple-graph formula. Compare [regular conflict hosts](https://github.com/eliottcassidy2000/each-problem/commit/f50fd58cc826c92ea23899b89d9d5e4d6ef76740): named structures need not exhaust quotient structures; here one controls the additional witnesses by support rather than by a scalar count.

## Independent finite checks

Exact labeled enumeration of orbits through order 7 gave:
```
n   classes  simple edges  self flips  twin self flips  extra cross flips
3        2           1           2                2                  2
4        4           5           6                4                  8
5       12          30          16               12                 44
6       56         290          60               50                200
7      456        4086         328              300               1076
```
Move counts are summed once per isomorphism class with all physical moves of one representative, not once per labeled orientation. Enumerate permutations as a signed permutation of the m bits, assign each bit mask to its orbit on first visit, and reverse each bit of one representative. Count new distinct classes excluding the current class. A physical self-flip is tagged twin exactly when its endpoints agree on all orientations to the remaining vertices. In each row verify 2E_n = mV_n - self flips - extra cross flips. The n=4 untwinned loops explicitly show why the result is an asymptotic with a remainder rather than a rule declaring every self-flip twin at every order.
