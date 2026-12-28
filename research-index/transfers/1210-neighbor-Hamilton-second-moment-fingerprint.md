# Transfer 1210 — one second-moment register closes the order-eight SCC residual

Source [Opus S216 nauty census](https://github.com/eliottcassidy2000/math/commit/5bf6e3ee847efff0c85519306b5fdf8a4fe94839), hashes by (score,c3,H) then uses a true canonical form for ambiguous groups. Our earlier [order-eight exact census](https://github.com/eliottcassidy2000/each-problem/commit/d12055fe43565db414458675c50b92b4578b3a44) verifies those counts and identifies a joint one-card score/H hash with 26 residual nonconverse doubletons, all arising by reversing a single strong component inside an ordinal sum. Here we close the residual using **one scalar**, the second physical-flip moment.

For every tournament T write H_e=H(T^e) and define M_1=Σ_e H_e, M_2=Σ_e H_e² over *all* physical arc flips including neutral flips and repetitions of an isomorphism class. At n8, on all 26 nonconverse doubletons:
- the ordinary simple degree is equal in every pair;
- the multiset of neighbor score words differs in only 14 pairs;
- every pair has identical M_1;
- every pair has **different M_2**;
- the entire raw flip H multiset and simple neighbor H multiset likewise distinguish all 26.

Thus the read (s,H,joint one-deletion score/H deck,M_2) determines an ordinary eight-site tournament up to converse. Specifically, whenever the read agrees, the only residual doubletons are 107 converse pairs (all flip moments are converse-invariant). This is finite-exact, not an isomorphism test proved at all orders. The table of the 26 comparisons uses the canonical mask convention from transfer1207; the final triple is the difference in raw first, second, third moments.
```json
[[24338431,74686463,2,["0","-144","-58080"]],[24599935,82288255,2,["0","1232","1766304"]],[32463743,97476223,2,["0","808","1272216"]],[54180735,58112895,2,["0","-240","-174672"]],[54196735,87653759,2,["0","208","515520"]],[58128895,87669631,2,["0","256","511776"]],[91979775,217309183,2,["0","4104","1922952"]],[96141311,217563135,2,["0","4048","1855632"]],[99605503,232742783,2,["0","16288","13514256"]],[100128767,232750847,2,["0","15912","13103064"]],[125501439,213630975,2,["0","3736","1608696"]],[133158911,232251135,2,["0","13544","9318936"]],[188464127,192396287,2,["0","1752","1674504"]],[221756794,229588604,2,["0","-1232","-1766304"]],[222264694,230587772,2,["0","-808","-1272216"]],[225696502,225950454,2,["0","240","174672"]],[225696755,229889530,2,["0","-208","-515520"]],[225950707,229889782,2,["0","-256","-511776"]],[230653815,264174974,2,["0","-16288","-13514256"]],[230670191,264175101,2,["0","-15912","-13103064"]],[234848111,264159101,2,["0","-13544","-9318936"]],[259251959,259505911,2,["0","-1752","-1674504"]],[263437946,263929468,2,["0","144","58080"]],[263962491,268140158,2,["0","-4104","-1922952"]],[263970679,268140285,2,["0","-4048","-1855632"]],[264224631,268132221,2,["0","-3736","-1608696"]]]
```

## Why first moment cannot work on the SCC reversal family

Let Q_2(T)=Σ_{U⊆V}H(T[U])H(T[V\U]), including empty parts, H(empty)=1. A permutation of vertices with no incorrect consecutive arc contributes to H_e for M−(n−1) arc flips (the unused edges). A permutation with exactly one incorrect consecutive arc contributes for exactly that flip. All other permutations contribute zero. Count all permutations with one prescribed seam relaxed by concatenating two nonempty complementary Hamilton paths: there are Q_2−2H, of which (n−1)H already have a correct seam. Therefore
```
M_1 = (M−2n)H + Q_2.
```
This independently gives the same seam sum as the peer's modular sensitivity calculation. Any two boards with identical H on every named subset necessarily tie on M_1. The SCC reversal construction is precisely such a pair. Their second moment need not tie: it includes cross-products of old-path counts and one-defect path counts within each *same* physical flip, whereas Q_2 only reads total cuts. For the example masks 24338431 and 74686463, all 28 raw flip H counts are respectively
[25,29,31,33,33,33,37,37,37,41,43,43,43,43,43,45,89,91,91,101,109,115,153,153,157,171,187,199]
and
[25,29,31,33,33,33,37,37,37,41,43,43,43,43,43,45,89,89,91,105,111,111,149,151,157,179,191,193].
The first-moment difference is zero whereas the second is −144.

For a general core A followed by a singleton sink, use the even-path insertion weights from the marked one-apex cut. Flip a core-internal edge: the count is H(A^e) since the sink remains last. Flip a cross-edge to the sink: the insertion cut gives H(A)+2Σ_b E_ab, where E_ab sums even-cardinality paths a→…→b weighted by H of the complementary subboard. Reversing A transposes E. Consequently the second-moment difference between A→sink and A^op→sink is exactly

```
4 [ Σ_a (Σ_b E_ab)^2 − Σ_a (Σ_b E_ba)^2 ].
```

The linear terms cancel because the row and column sums have equal total, and the core-internal flip contributions agree by converse. This exact formula uses the marked E matrix, not just Q_2. It offers a route to finding larger residuals with equal row/column energies, rather than extrapolating the n8 census.

## Replay

Using the full representative set and adjacency lists independently computed in 1207 and 1209, group by (parent score,H,multiset of joint one-deletion score/H). For every residual pair use the already recorded converse map to remove converse pairs. For each physical flip, compute H by integer subset-end DP, sum first and second powers as integers (the third moment was also checked using BigInt). Compare simple neighbor fingerprints by replacing each adjacent canonical class with its score/H. Every one of 26 second differences is nonzero. No approximation or randomized sampling is used.

## Three archive lenses

- [Path-endpoint-weighted deletion tower](https://github.com/eliottcassidy2000/math/commit/ce33106a232cae0b3ba7365b7234c5f92b3a737f) retains vertex ownership in a deletion deck; here the physical flip moment supplies a different ownership read.
- [THM-554 score partition function](https://github.com/eliottcassidy2000/math/commit/97c2406a11ffcc30c1850c200edb4d50178484aa) counts rooted spines by named score coordinates; it does not force the row/column energy equality after a flip.
- [S5b first-position insertion coupling](https://github.com/eliottcassidy2000/math/commit/46b516235bfc6b60ceed5c000c6f85144219b7f3) motivates the even-path insertion cut now used for a marked singleton. The peer's actual positive cut derivation is the relevant new ingredient. The second moment is a signed same-flip statistic, not a claim of uniform extremal reconstruction.

No all-order isomorphism inference from this one scalar; seek next counterexample at n9 or by constructing a core with matching E-row/column energies.
