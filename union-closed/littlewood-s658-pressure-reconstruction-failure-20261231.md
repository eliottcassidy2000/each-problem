# S658: exact pressure reconstruction failure and exponential union-closed collision fibers

Source: [S658 actual finite atlas](https://github.com/eliottcassidy2000/math/blob/789ef22ee6b67dd6d5346d9203967bb35dddd5c9/04-computation/frontier_small_carriers_s658.py). It found the joint sorted element-frequency and sorted set-pressure signature injective through four coordinates. This fails at the very next coordinate. The failure also has an exponentially large all-order mechanism.

For a finite set family F, let M=|F| and f_i=number of members containing i. The archive pressure is P(A)=sum_{B in F}|A union B|. The exact identity is

P(A)=S+sum_{i in A}(M-f_i), where S=sum_i f_i.

Indeed for i∈A every B contributes i; otherwise only the f_i sets containing i contribute. Thus pressure is a weighted subset-sum histogram, not a direct read of the union operation. It determines F when all subset sums of the weights M-f_i are distinct and the coordinate weights are recovered up to permutation, but can lose enormous information in tied-frequency strata.

## First failure on five coordinates

With subset a encoded by its usual five-bit mask, and a family encoded by setting bit a for each member, take:

* F = 0xfaf8ef22: [1,5,8,9,10,11,13,14,15,19,20,21,22,23,25,27,28,29,30,31].
* G = 0xfeccbb8a: [1,3,7,8,9,11,12,13,15,18,19,22,23,25,26,27,28,29,30,31].

Each is union closed (literal OR of any two of the 20 members stays in its list). Both have size 20, sorted frequencies [10,11,12,13,13], size profile [0,2,4,8,5,1] for sizes 0..5, and sorted pressure values
[66,66,73,74,76,76,81,82,83,83,83,84,85,86,90,91,92,93,93,100].
The element-frequency vectors in coordinates 0..4 are [13,10,12,13,11] and [13,12,10,13,11]. Thus only two permutations could give an isomorphism. The map [0,2,1,3,4] sends member 14 to 14, which is absent in G; [3,2,1,0,4] sends 5 to 10, absent in G. Therefore no isomorphism exists. The entire size histogram was not part of the pressure signature in S658, but ties as well.

Independently enumerating every nontrivial union-closed family on m=1,2,3,4 and quotienting by all coordinate permutations gives respectively 2,8,36,366 classes and exactly as many frequency/pressure signatures (labelled closed family counts 2,12,120,4958). Thus five is the first failure, not just an upper bound. Both examples satisfy the half-frequency condition and are not Frankl counterexamples.

## Exponentially large collision fibers, even with more data

Take m=4t+r, 0<=r<4, t>=1. On the first 4t coordinates split two bipartite shores of size 2t, each further split into t pairs. In each of the t² pair-pair rectangles independently select either perfect matching (two possible edge patterns). The resulting simple graph J is t-regular on these 4t vertices; the remaining r sites are isolated. Distinct choices give 2^{t²} labelled graphs. Up to arbitrary coordinate permutation they give at least 2^{t²}/m! isomorphism classes, exp(Ω(m²)) as m→∞.

Define F_J to consist of every subset of size at least three, plus precisely the two-sets which are J's edges. Optionally add the empty set to all families. The union of any two distinct included edges has size at least three; larger sets are automatically closed under union. Thus F_J is union closed. A coordinate permutation isomorphism of two such families must map their two-sets, so exactly induces an isomorphism of J. No collision in this embedding.

The common family size is M=2^m-1-m-binomial(m,2)+2t² (plus 1 if empty is included). Every coordinate appears in exactly 2^{m-1}-m of the size>=3 sets. Hence the active 4t coordinates all have f=2^{m-1}-m+t; isolated ones have f=2^{m-1}-m. The full size histogram and named frequencies are the same across all J. Moreover all larger sets are included, so their pressure histograms are determined solely by their sizes and the two frequency strata. Every selected edge has both endpoints active and thus exactly the same pressure. The pressure histogram therefore ties even *separately at each set size*. The unordered histogram of element-pair co-occurrence counts also ties: each pair occurs in 2^{m-2}-1 of the larger sets, plus 1 if it is a selected edge; the edge count 2t² is fixed. This holds even when sorting pair counts within each type of pair of frequency strata. In contrast the full named pair co-occurrence matrix would recover J in this family.

Consequently the proposed pressure read, even supplemented by size distribution, size-conditioned pressures, and pair-count histogram, has fibers of exp(Ω(m²)) nonisomorphic union-closed families. For an easy explicit six-coordinate collision, use graphs C6 and C3 disjoint-union C3 (both 2-regular). Their families have 48 members, common element frequency 28 and pressure P(A)=168+20|A|, but the graphs are not isomorphic.

## Replays

The five-site pair was found by sampled union closure, then certified by all 400 OR pairs for each and the literal two permitted permutations above. Minimality replay:
```
for m in 1..4:
  for nontrivial bitmask family on m:
    require a|b in family for every a,b in family
    canonicalize under all m! coordinate permutations
  key each canonical family by (size,sorted frequencies,sorted pressures)
  verify number of distinct keys equals number of classes
```
The main exponential theorem is deterministic and needs no random sampling or large-instance enumeration.

Three archive lenses: [full bad-indicator span](https://github.com/eliottcassidy2000/math/commit/fcbab37127c5d3e2469ebd12d5738eca618a7633), [degree versus complement cancellation](https://github.com/eliottcassidy2000/math/commit/9240cf5eb4ccc00c98b1288cd74a1ed12b7287f4), [shifted independence basis](https://github.com/eliottcassidy2000/math/commit/a1726ae866e7a4cd0ab333cd6e79ba5476029d64). Compare the [recursive DRT15 deck collision](https://github.com/eliottcassidy2000/each-problem/commit/59502977fa283a693a345bd565bf4d50a803c742): in each setting a structural embedding allows an entire observational fiber to grow. No unrestricted union-closed sets theorem follows.