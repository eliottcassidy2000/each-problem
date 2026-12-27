# S51l: universal reading surjectivity fails outside the zero-H1 premise

Source [S51l](https://github.com/eliottcassidy2000/math/commit/5c0950213cc47eb2920c9ce0219c975d557667ea). The previous zero-parent proof of real harmonic reading surjectivity uses the sharp three-bad theorem. The archival extension of rank=#bad to all tournaments is false.

Let T be C3 cyclic substitution with three nonempty transitive blocks A,B,C of sizes a,b,c. Every deletion preserving all three blocks has integral H1=Z; deleting singleton block gives ordinal join and H1=0. Let r be number of nonsingleton blocks, M=sum of their sizes (the number of retained nonzero cards). If r>0, the harmonic reading map on Z1(T;R) has rank exactly M−r+1. If r=0 rank0.

## Proof
On a card with sizes a',b',c', orient its harmonic generator positively and scale it to value 1/(a'b') on A→B, 1/(b'c') on B→C, 1/(c'a') on C→A, zero on all interior arcs and the removed star. This is a nonzero multiple of the harmonic of energy abc/(a+b+c) for the corresponding card, previously derived; scaling does not alter rank. Let λ_v be coefficients of a dependence. Compare the value of the sum on two arcs from two distinct x,x' in the same nonsingleton block A to any fixed y in B. Every lift except those deleting x or x' has equal value on both arcs. The difference therefore gives (λ_x'−λ_x)/[(a−1)b]=0. Hence λ is constant on each nonsingleton block. Similarly for B,C by cyclic comparison.

Write these constants λ_A,λ_B,λ_C, setting constants for singleton blocks to zero. On any A→B arc the contributions from A-deletions sum to (a−1)λ_A/[(a−1)b]=λ_A/b when a≥2, zero otherwise. B-deletions contribute λ_B/a and C-deletions cλ_C/(ab). Thus multiplying by ab gives aλ_A+bλ_B+cλ_C, and the other two lanes have the same expression. The relation space is exactly the r−1 dimensional subspace where this weighted sum vanishes. Rank M−r+1 follows. All calculations use rational scalings of actual harmonic lanes.

## Explicit smaller-than-claimed rank
a=b=c=2 gives six nonzero deletion cards yet rank **4**, not 6. Sum of the two scaled lifts deleting vertices in A equals sum of the two deleting vertices in B, and also equals the sum for C. Every N≥6 admits a,b,c≥2 and rank N−2 with all N cards retaining H1. This is the exact same three-block carrier as the positive current proof, but parent is nonzero. It defeats the archival universal rank assertion, not the proved zero-parent case. No claim about arbitrary nonzero-parent ranks.
