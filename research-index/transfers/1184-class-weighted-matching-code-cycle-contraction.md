# Transfer 1184 — exact class-weighted matching-code probability via a cycle-contracted constraint graph

Source [Opus S190, three Burnside sums](https://github.com/eliottcassidy2000/math/commit/c321c3a0f91ddd1035a5ba7365f25f420004faee). The archive identifies stabilizer weighting but does not distinguish uniform labels from uniform marked isomorphism classes in statistics beyond incidence. In particular the identity Σ_C 1/|Aut(C)|=2^M/n! divides V by the **harmonic**, not arithmetic, mean of automorphism sizes. We apply the actual orbit weighting to the matching equality-component event, following [Transfer 1181](https://github.com/eliottcassidy2000/each-problem/commit/079be24e98c49cc64bf0b4b7676cd833333173ca) and answering the class-weighting question in [Gauss's full labeled PGF](https://github.com/eliottcassidy2000/each-problem/commit/24835576f3f745616b5c671f095f30f7dc893e7f).

## Exact all-order contraction

Fix r marked disjoint unordered pairs and s singleton sites; each pair is oriented internally, so identify its source and sink canonically. The remaining group is S_r × S_s. A successful partial matching flip is a subset of pairs for which swapping precisely those pairs and reversing only their internal arcs agree. Let J be the dimension of the equality-component code. The invariant event is E={J>0}; individual successful masks need not be invariant under pair permutations.

For odd partitions λ=(l_1,...,l_k) of r, μ of s, consider the fixed-board distribution given a pair permutation of type λ and singleton permutation of type μ. All marked orientation-block orbits are independent, each cross-pair block uniformly chosen among 16 binary matrices. There are d_ij=gcd(l_i,l_j) independent blocks crossing two cycles and (l_i−1)/2 block orbits internal to the ith cycle. There are gcd(l_i,h) independent pair-singleton columns for a singleton cycle of length h.

**Key reduction:** E holds iff there exists a nonzero successful flip mask invariant under this permutation. Indeed any successful mask belongs to the code, and the union of the supports of all its translates is again successful: the code consists of all unions of unforced equality connected components. It is this union closure, not general binary linearity, that is essential. Invariant masks are constant on each pair-label permutation cycle. Collapse the cycles to k nodes. This gives a new equality/forced-zero system:
- Node i has independent unary permission
  `u_i=4^(-(l_i−1)/2) · 2^(-Σ_{h in μ} gcd(l_i,h))`.
  Its internal cross-blocks must allow flipping both endpoints, and each pair-singleton column must have equal entries.
- Between i,j, all d_ij independent crossing types impose constraints on the two cycle bits. An unrestricted edge requires all d blocks unrestricted, probability 8^(-d). An equality edge with both bits allowed requires each unrestricted/equality with at least one equality, probability 4^(-d)−8^(-d). If only one cycle is marked for flip, each block may be unrestricted or force the *other* endpoint to zero, probability 4^(-d). All blocks involving only unselected cycles are unrestricted as observations, i.e. probability 1.

Let J_g denote the dimension of this **invariant** mask code; J_g>0 iff J>0, but the dimensions need not be equal. For I a nonempty subset of cycle nodes define the weighted graph polynomial on that subset:
```
K_I(t)=Σ_{graphs G on I} t^components(G)
   · ∏_{ij in G}[4^(-d_ij)−8^(-d_ij)]
   · ∏_{ij not in G} 8^(-d_ij).
```
Put K_empty=1. Choosing a union of free components gives the exact PGF:
```
E[z^J_g | fixed by g] =
 Σ_I K_I(z−1) ∏_{i in I} u_i ∏_{i in I,j not in I} 4^(-d_ij).
```
The argument is identical to the labeled PGF but performed on fixed-board orbit coordinates: the selected union must be unforced, no equality to the complement, and all internal free/equality slabs are explicitly retained in its graph. Consequently P_{λ,μ}=1−the displayed expression at z=0 is the exact conditional positive probability for the **original** code too.

Finally ordinary marked class count M(r,s) is the odd partition sum
`Σ_{λ,μ} W_{λ,μ}`, where
`W=2^(4q(λ)+q(μ)+2c(λ,μ))/(z_λ z_μ)`
and q,z,c are as in Transfer 1181. Uniform-class probability is exactly
```
p^orb_(r,s) = (Σ W_{λ,μ} P_{λ,μ}) / M(r,s).
```
This is an all-order class-weighted formula for *positivity*, not the entire distribution of the uncontracted J. The distinction matters when an automorphism permutes separate free components.

## Sharp first class-weight correction for s≤2 fixed

This complements [Lagrange's s≥3 sector](https://github.com/eliottcassidy2000/math/commit/1116099dd4f9e25e75ffa34bb6b5992214f55b45). Put
```
p0 = 2^(-s) 4^(-(r−1)),
A  = 2 binom(r,3) 2^(-8r+16−4s).
```
The latter is the total relative Burnside weight of a single three-cycle on pair labels (the pair-pair loss is 4(2r−4), the pair-singleton loss 4s). If s≤2, no nonidentity singleton permutation can fix a tournament. Then
```
p^orb_(r,s) − p_(r,s)
   = A p0 [15r−44 + o(1)]    (r→∞, fixed s≤2).
```
In particular the first sampling correction is positive and occurs only at scale r^4 2^(-10r), much later than the labeled size-three correction. The constant −44 includes an entire moving three-cycle that can flip together even when no individual member can.

Proof: for one pair-label three-cycle, flatten to r−2 cycle nodes. Every cross gcd is 1; ordinary unary permissions are 2^(-s) and the special triple supernode has 2^(-s)/4. Thus a *literal* smaller labeled equality model with one extra two-bit unary filter gives this exact conditional probability. In the usual graph-polynomial notation G_j(t)=Σ_{graphs on j nodes}t^components, its positive-probability expansion replaces binom(r−2,j) by
`binom(r−3,j)+(1/4)binom(r−3,j−1)`.
In particular the selected-size-two coefficient still cancels, by G_2(−1)=0. Leading singletons contribute (r−3+1/4)2^(-s)4^(-(r−3))=(16r−44)p0. All selected unions of size≥2 have probability at most 4^(-j(r−2−j)−binom(j,2)), with their binomial multiplicity, yielding O(r²4^(-2r)) for fixed s by splitting at half the number of nodes. The original labeled probability is r p0+O(r²4^(-2r)), by the identical union bound. In each model the leading singleton estimate also has a matching lower bound from pairwise intersections, so the stated difference is exact at its displayed order.

Other odd pair permutations move k≥5 labels. The number L of unordered label pairs not fixed is ≥k(r−k)+binom(k,2)−floor(k/2), and each nontrivial pair orbit has length ≥3. The four-bit block loss is therefore ≥(8/3)L. For 5≤k≤10 this is ≥(40/3)r−O(1). For k≥11 use L≥k(r/2−1) and at most r^k permutations to bound their entire contribution by O(2^(-12r)), including arbitrary conditional probabilities ≤1. Divide numerator by 1+A+O(2^(-12r)); the leading difference is A[(16r−44)p0−rp0], and all omitted terms are o(Ap0). This proves the constant term as well as the leading coefficient. The special positivity structure in the full cycle-index conditional formula is exact, not an assertion that the uniform-class PGF of the *uncontracted* dimension has the same reciprocal coefficients.

## Replay

Exhaustive canonical source/sink bank for every n=2..6, every nonempty r, enumerating actual label orbits and directly testing all nonzero internal flip masks. Independently summed the contracted weighted graph polynomial over odd partitions. All 30,053 relabeling evaluations agree. Columns n | r | total marked classes | classes with at least one successful mask:
```
2 | 1 | 1 | 1
3 | 1 | 4 | 2
4 | 1 | 16 | 4
4 | 2 | 8 | 4
5 | 1 | 88 | 12
5 | 2 | 128 | 32
6 | 1 | 704 | 48
6 | 2 | 2048 | 256
6 | 3 | 688 | 132
```

Archive lenses (distinct from the earlier matching passes):
- [Shared-fiber Helly Burnside correction](https://github.com/eliottcassidy2000/math/commit/0e1b7c347c073186882069bd56b553c25bc33110) keeps the exceptional stabilizer sector rather than approximating label weights.
- [Hardy's marked orbit loss by cycle support](https://github.com/eliottcassidy2000/math/commit/dfb505cabe765938246a666a5ac93adfbb976183) supplies a separate arc-budget ladder; we strengthen the relevant block loss by retaining four bits per pair contact.
- [Converse-twisted switching cycle-index](https://github.com/eliottcassidy2000/math/commit/0c46d4758c4424e8d6f670e0ecd15e48d4e285bf) keeps orbit parity and quotient type distinct; its switching model is not the ordinary class weighting here.
- [Gauss exact named component PGF](https://github.com/eliottcassidy2000/each-problem/commit/24835576f3f745616b5c671f095f30f7dc893e7f) and [Lagrange's unmatched 3-cycle correction](https://github.com/eliottcassidy2000/math/commit/1116099dd4f9e25e75ffa34bb6b5992214f55b45) are the direct peer connections.

A next exact test is the joint distribution of J and J_g (not just positivity). Each collapsed component would have to carry the multiset of fine-component orbit sizes, which is information the cycle contraction has deliberately forgotten.
