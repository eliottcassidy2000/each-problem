# S326: actual orbit entropy in recursive tournament coding

Source https://github.com/eliottcassidy2000/math/commit/e5a4bedd151df8791964c688327641680d8e4fc9 . Its empirical conditional residual entropy is correct for uniform random labelled tournaments at fixed peeling order, but the claimed compression omits the score entropy and final base bit, and the proposed cross-level boost is absent on this sample space. See S314 https://github.com/eliottcassidy2000/each-problem/commit/b987738dd8685b2754c6864d4ec084334adb7aac for the initial incident-word independence. Here we compute the exact recursive quotient cost and its sharp rare-symmetry leading term.

## Labelled code: no free score or order
For uniform independent labelled arc bits, peel a fixed vertex and write R its k incident bits, C the class of the remaining k-vertex tournament, S=sum R. R and all prior remaining-graph information are independent. Therefore H(R|C,S)=E log₂ binom(k,S)=k−H(Bin(k,1/2)). Including the score costs the missing binomial entropy; across all fixed named layers the total is binom(n,2), with the final two-vertex base arc costing one bit, not zero. Conditioning on earlier residual patterns cannot change the conditional entropy: the independent fixed-order edge sets do not overlap. The correct class entropy of the uniform labelled source is
H(C_n)=binom(n,2)−log₂(n!)+E log₂|Aut(T_n)|,
not log₂ of the class count unless the class distribution is uniform. A deterministic adaptive ordering is additional information: if π is chosen from full T and X its rearranged arc word, then (π,X) reconstructs T, so H(X)=binom(n,2)−H(π|X). Without transmitting or otherwise recovering the permutation the original labelled graph generally is not reconstructible. A nontrivial automorphism already prevents an equivariant deterministic choice of an actual vertex order.

## Genuine one-step quotient codec
Fix an unlabelled remaining tournament C on k vertices, with automorphism group A. A new rooted extension (larger tournament together with the distinguished new vertex) is determined exactly by an A-orbit O of subsets of V(C) (the neighbors of the new vertex in one direction). This is a bijection: extension isomorphisms fixing the new vertex restrict to precisely the old automorphisms taking one subset to the other. The number of weight-j possibilities is
[z^j] (1/|A|) Σ_{g∈A} prod_{cycles c of g}(1+z^{|c|}),
by ordinary Burnside on subsets. This retains the root/stabilizer, unlike a score-only read.

Sample from the uniform labelled source. Conditional on C, the residual subset is uniform, so orbit O has probability |O|/2^k. Its exact Shannon cost is k−E(log₂|O| | C), and conditional on score j equals log₂ binom(k,j)−E(log₂|O| | C,S=j). Thus after including the score, genuine symmetry savings per layer are exactly s_k=E log₂|O|. With fixed chronological insertions, previously decoded rooted classes and subset orbits determine C, and the independent next incident bits make this conditional distribution unchanged. So the rooted-insertion history has entropy
sum_{k=1}^{n−1}(k−s_k)=binom(n,2)−Σs_k.
This history reconstructs the final ordinary class, but retains extra rooted history information. It is not the optimal entropy of the final unrooted class.

## Sharp rare-symmetry term
For a random labelled k-vertex tournament, every automorphism has odd order (an involution transposes an edge's endpoints, impossible); hence every nontrivial permutation either is a 3-cycle or moves at least five vertices. A fixed 3-cycle costs 2k−4 free edge bits: two within its triple and two per outside vertex. Its inverse has identical fixed set, so the 3-cycle subgroup probability is 2^(4−2k) per triple, not twice this. Two distinct 3-cycle subgroups cannot share two vertices (their generated group contains a double transposition); if they meet in one vertex their product is a 5-cycle, and if disjoint it moves six vertices. Thus in the absence of automorphisms moving at least five vertices, the automorphism group is either trivial or exactly one such C3.

For any permutation moving h sites the pair-orbit defect is at least h(2k−h−2)/4, as in S317; fixed tournament count is 2^C for odd-order permutations. To bound the exceptional probability: h=5 is a 5-cycle with loss 4k−12, h=6 consists of two 3-cycles with loss 4k−14. For h=7,…,10 the number of moved cycles is at most floor(h/3), so the cross-site loss alone is at least (h−floor(h/3))(k−h)≥5(k−10). For 11≤h≤k/2 the defect bound is ≥h(3k/8−1/2), and the sum over at most k^h permutations is o(2^−4k); for h>k/2 the defect is quadratic and dominates k!. Hence exceptional probability O(k^6 2^−4k). The union estimate for exactly one C3 subgroup differs from binom(k,3)2^(4−2k) by at most the number of candidate triples times this exception probability. In the C3 case a subset orbit has size 1 if its triple intersection is all-in or all-out (probability 1/4), and 3 otherwise. Thus
s_k = (3/4) log₂(3)·binom(k,3)2^(4−2k) + O(k^9 2^−4k).
The exceptional contribution is bounded by log₂(k!) times its probability; this fits the remainder. In particular S∞=Σ_{k≥1}s_k is finite. The whole rooted-history codec saves only O(1) expected bits from m=binom(n,2) on the uniform labelled source, whereas the optimal final-class entropy is m−log₂(n!)+o(1). Rooted histories discard the factorial label redundancy only if these marks are subsequently forgotten; the archived claimed inter-level compression cannot come from the independent rows themselves.

Exact census over ordinary classes through k7, weights = (k!/|Aut|)/2^m, every subset orbit literally evaluated. Fields: saving = s_k, rootEntropy = entropy of the orbit of a uniform vertex conditional on class, classEntropy = H(C_k), asym = labelled probability of trivial automorphism.
```
[
  {
    "n": 1,
    "classes": 1,
    "saving": 0,
    "rootEntropy": 0,
    "classEntropy": 0,
    "asym": 1
  },
  {
    "n": 2,
    "classes": 1,
    "saving": 0,
    "rootEntropy": 1,
    "classEntropy": 0,
    "asym": 1
  },
  {
    "n": 3,
    "classes": 2,
    "saving": 0.29718046888521676,
    "rootEntropy": 1.188721875540867,
    "classEntropy": 0.8112781244591328,
    "asym": 0.75
  },
  {
    "n": 4,
    "classes": 4,
    "saving": 0.29718046888521676,
    "rootEntropy": 1.7028195311147831,
    "classEntropy": 1.811278124459133,
    "asym": 0.75
  },
  {
    "n": 5,
    "classes": 12,
    "saving": 0.23675672091943778,
    "rootEntropy": 2.118917670720831,
    "classEntropy": 3.395179984853085,
    "asym": 0.8203125
  },
  {
    "n": 6,
    "classes": 56,
    "saving": 0.13376714209987575,
    "rootEntropy": 2.482826369616353,
    "classEntropy": 5.675596894317296,
    "asym": 0.90087890625
  },
  {
    "n": 7,
    "classes": 456,
    "saving": 0.05453170099406361,
    "rootEntropy": 2.7720457581687508,
    "classEntropy": 8.769783994048668,
    "asym": 0.9589004516601562
  }
]
```

Three archive lenses: https://github.com/eliottcassidy2000/math/commit/3791d7f8f78b1e0c4ba0ec767b240bc84a923ccf odd automorphism equality lever is not a general lower bound; here its actual subgroup contributes a quantified rare savings. https://github.com/eliottcassidy2000/math/commit/ccdf8e15b4faad9474326acea008a71776530355 separates a finite expectation from a universal coverage statement. https://github.com/eliottcassidy2000/math/commit/8e033f481f40da11bbab713110d6b9187d907270 distinguishes empirical quotient profile from an intrinsic entropy. Parmenides's rooted graft code (https://github.com/eliottcassidy2000/each-problem/commit/bcf2e6ac0003dbb65180964a860a525af857a6d3) similarly charges actual orbit probability rather than uniform orbit labels. The atlas fixed-fiber ledger applies to each stabilizer fiber. No result about special nonuniform structured sources or unrestricted Chan–Pak follows.
