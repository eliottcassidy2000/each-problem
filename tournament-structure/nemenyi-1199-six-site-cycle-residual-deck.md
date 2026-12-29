# The first two-cycle packing correction is a named overlap read
Source [kind-pasteur S20ag](https://github.com/eliottcassidy2000/math/commit/85b92d377e47a21f082c4ab2da93035c4a1f285e). It attributes unexplained degree-six H to missing alpha2, but mixes 5-cycles with order-six Hamilton cycles. Here is the exact positive odd-cycle correction and an independent census.

Let c3,c5 count directed triangles and directed five-cycles (rotation identified), t_v count triangles containing vertex v, λ_e count triangles containing edge e. The number d33 of unordered disjoint triangle pairs is
d33=binom(c3,2)−Σ_v binom(t_v,2)+Σ_e binom(λ_e,2).
Indeed a pair sharing one vertex is removed once, sharing two is removed twice and restored once. Thus for n=6, H=1+2(c3+c5)+4d33. In particular the multiset of all five-vertex induced tournament types suffices: c3 is counted in three cards, c5 in one, and each overlapping triangle-pair support of size4 or5 is counted in two or one cards respectively. Subtract these named overlap counts from all triangle pairs to obtain d33. This proof uses the whole five-deck, not a single small summary. More generally d33 is determined by the 5-deck at every n≥5 using binomial multiplicities.

Exact all-labeled n6 census (32768 boards): sorted score creates 22 bins; adding actual c5 creates 39, seven still ambiguous. In lexicographic pair-bit encoding with bit1 smaller→larger, ambiguous witnesses are:
score 122244,c5=4: masks20(H19,d0),81(H23,d1);
113334,c5=4:26(H19,d0),147(H23,d1);
222234,c5=9:88(H33,d0),148(H37,d1);
122334,c5=6:89(H25,d0),154(H29,d1),145(H33,d2);
222234,c5=7:156(H33,d1),152(H37,d2);
123333,c5=7:282(H33,d1),281(H37,d2);
123333,c5=9:377(H33,d0),313(H37,d1).
Every H was independently counted by checking all 720 permutations, c3 and d33 by literal triangle masks, c5 computed via the independently established OCF identity. (It may be checked directly by enumerating each five-subset and its 24 cyclic orders.) Squared within-score residual sum is 15108864/77. Squared within-(score,c5) residual sum=61440, so fraction remaining=6160/19673≈.3131195. Therefore c5 explains only 13513/19673≈68.688% of the score residual, not the archived 88.1% under this conditioning. The difference highlights the need to retain exact variable definitions and sampling weights. The OCF formula eliminates the remaining uncertainty using d33.

Replay: enumerate lex pairs, build row scores; list unordered triples cyclic by checking both orientations; d33 counts bitwise-disjoint masks; H by permutation test. Store each bin's N,sum H,sum H², sum residual Q−S²/N. This yields the table and rational totals above. This proof/census does not imply a universal finite deck bound at larger n, where longer odd cycles and larger packs contribute.