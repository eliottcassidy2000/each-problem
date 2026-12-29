# Exactly when the first-hit clock forgets the name of a two-letter word

Start with independent uniform letters on a q-letter alphabet. Let A_{ij}=1 for each marked word i→j, and stop at its first occurrence, at letter count τ≥2. Let K=(J−A)/q, where J is all-ones. The joint generating function for a named marked word is

```
E[z^τ 1(exit is i→j)] = z²/q² · [1ᵀ(I−zK)^−1]_i
 = z²/q² · [1ᵀ(I+zA/q)^−1]_i / (1−z b(z)),
b(z)=1ᵀ(I+zA/q)^−1 1/q.
```

The name depends on the tail register i but not on which marked head j is selected from i. Indeed, after an initial uniform letter, apply t−2 non-hit transitions before the last edge (each possible final head has probability 1/q). Summing gives the joint law and rank-one elimination gives the second form. This is the marked counterpart of the [scalar overlap resolvent](https://github.com/eliottcassidy2000/each-problem/commit/bfa0a000c11c1da4b277ff7c54d9570cc4d78395) and of the [named Fano exit law](https://github.com/eliottcassidy2000/each-problem/commit/555ccebd5b8f7485bf5ab0be6770e1b208e51f74), though the latter has a fixed founder rather than a uniform initial letter.

## A sharp three-letter test

The marked exit is uniform and independent of τ **if and only if the indegree in A is constant on the active tails S={i: some i→j is marked}**. This is also necessary and sufficient for uniformity of the eventual exit alone. Here loops count once. At τ=2 all marked edges have the same probability. At τ=3, the joint probability for i→j is (q−indeg_A(i))/q³. Thus any nonuniformity of this indegree is visible immediately, at the third letter.

For sufficiency, all rows of A outside S vanish. The S coordinates of vᵀK are Σ_j v_j/q minus v_Sᵀ A_{S,S}/q. Equal indegree on S means A_{S,S} has constant column sum, so a row vector constant on S stays constant on S. Iterate from the uniform row. Hence all active tails, and therefore all individual edges, have equal weight at each possible exit time.

For the extra assertion about eventual exit, write gᵀ=1ᵀ(I+A/q)^−1. The normalized probabilities are proportional to g_i by the resolvent at z=1. This g is positive (the unsigned resolvent at z=1 includes length zero and is scaled by a positive scalar). Its defining equation on S is g_i=1−(Σ_{j∈S}g_j A_{ji})/q. If g is constant on S, the indegrees there must be constant too. Uniformity of the eventual exit implies this constancy, completing the converse.

For a fixed seeded last-letter law μ, replace 1ᵀ/q by μᵀ and count only letters after the seed. Time/name independence is then equivalent to the restricted row vectors (μᵀ K^k)|_S having span at most one, and it suffices to check k=0,…,q−1 by Cayley–Hamilton. This is a finite criterion even when the exit name is not uniform or the first nonzero exit time depends on the seed.

Exact integer enumeration checked all 526 nonempty banks on alphabets of sizes 2 and 3 through the first ten exit times. Exactly 112 banks pass the independence criterion. This is a word model only.
