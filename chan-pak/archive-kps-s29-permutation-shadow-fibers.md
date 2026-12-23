# Kind-Pasteur S29: arbitrarily large arc-usage collisions by permuting separated cores

[Audited S29 arc-usage census](https://github.com/eliottcassidy2000/math/blob/6d9b8a067d1356b203f15bc997d57140bce94d1c/05-knowledge/results/kps_s29_arc_usage_multisets_20261113/README.md).

Let C₁,…,C_k be pairwise nonisomorphic nontrivial strong tournaments, all self-converse. Form the ordered sum
```
1 ⇒ C_π(1) ⇒ 1 ⇒ C_π(2) ⇒ 1 ⇒ ⋯ ⇒ C_π(k) ⇒ 1
```
for any permutation π. All k! ordinary isomorphism classes are distinct, and for k≥2 they give exactly k!/2 classes after merging converse. Yet they share BOTH their full slot polynomial and their entire unlabelled arc-usage multiset (including zero weights).

Indeed the strongly connected component order is intrinsic, so it recovers the permuted core word, and converse merely reverses that word. Write H for the product of the core Hamilton counts. Inside C_i every arc has its own core usage multiplied by H/H(C_i). At the seam from the preceding singleton to C_i, the weights are its start counts multiplied by the same factor; the seam into the following singleton uses its end counts similarly. Adjacent core-to-core seams never occur here. All other arcs have weight zero, since a Hamilton path must visit the strongly connected components in order, without skipping one. Thus the nonzero multiset is an order-independent concatenation of precisely three lists per core, and the zero multiplicity follows from the fixed total number of arcs. Slot-polynomial agreement follows from its ordinal product law.

The supply can be made completely explicit: use C_i=C₃[TT_i,1,1], all strong and self-converse by reversing the transitive child and swapping the singleton ports. Their differing orders distinguish them, and the common order of the displayed witnesses is k(k+1)/2+3k+1. This turns the source's isolated interior block reversal into a factorial lower bound for a single joint observer fiber. It does not create strong witnesses, nor contradict the source's finite strong-tournament census. A marked connector identifies its adjacent core; an unlabelled usage histogram does not.
