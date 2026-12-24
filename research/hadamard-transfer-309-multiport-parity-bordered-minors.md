# Multi-port parity reciprocity: rank-one gap correction and bordered exterior minors

Transfer 309/5413, [opus S4 (March 5)](https://github.com/eliottcassidy2000/math/commit/741d9f9418ab473a0b457d138025551392be7195), early exhaustive even/odd split. The actual alternating-position identity was proved all-size in [transfer 296](https://github.com/eliottcassidy2000/each-problem/commit/05b46f80fc6eac458c8e3c825cdbd29763c6b2a4); it is NOT by itself the odd-cycle formula, as the archive subsequently corrected. Here extend its boundary cancellation from one marked chain to arbitrarily many disjoint port pairs. The new identity is for signed matching minors, not unsigned Hamilton counts.

## Squarefree gap displacement

Use the same squarefree algebra x_v²=0 for exterior base vertices, X diagonal, weighted tournament adjacency A with A+A^T=J−I, R=(I−XA)^−1 X, F=1+1^T R1. A port a has incoming column p_a and outgoing column q_a=1−p_a. Let L_a=1+1^T R p_a and Q_a=1+q_a^T R1, with the established identities L_a(−X)=Q_a(X)/F(X), Q_a(−X)=L_a(X)/F(X), F(−X)=1/F(X).

For distinct marked ports a,b set G_ab(X)=w_ab+q_a^T R p_b, where w_ab+w_ba=1. This counts paths crossing the gap a→…→b, including direct a→b and any chosen exterior subset. Then the exact rank-one displacement is

    G_ab(−X) + G_ba(X) = L_a(X) Q_b(X)/F(X).                 (1)

Proof. Put Y=(I+XA)^−1X. Rank-one inversion gives Y=R^T−R^T1 1^T R^T/F. Since R(−X)=−Y,
 G_ab(−X)=w_ab−q_a^T R^T p_b+(q_a^T R^T1)(1^T R^T p_b)/F.
Using complementary port bits,
 q_a^T R^T p_b=F+1−L_a−Q_b+q_b^T R p_a,
 q_a^T R^T1=F−L_a, 1^T R^T p_b=F−Q_b.
After cancellation and w_ab+w_ba=1 this is (1).
This is a matrix statement on named gaps, not only one pair's scalar sign cancellation.

## Exterior-power correction, including all orders

Take disjoint ordered port lists P=(p_1,…,p_k), Q=(q_1,…,q_k), with k>=1 and all 2k sites distinct (the vectors p_a,q_a used above are not confused with list labels). Write G_{P,Q} for the k×k gap matrix; L_P and Q_Q are columns of the indicated endpoint series. Then
    G_{P,Q}(−X) = −G_{Q,P}(X)^T + L_P Q_Q^T/F.
Set B=G_{Q,P}^T. The rank-one determinant formula, valid over any commutative ring without invertibility of B, gives
    F det G_{P,Q}(−X) = (−1)^k[F det B − Q_Q^T adj(B)L_P].  (2)
Thus every unbordered minor has one explicit rank-one cofactor correction, no matter its size.

There is a particularly clean normalization with *no residual term*. Define
    D_{P,Q}=det [[0, L_Q^T], [Q_P, G_{P,Q}]],
    E_{P,Q}=D_{P,Q}/F.
Using the port reciprocity and (1), in D_{P,Q}(−X) the first row is [0,Q_Q^T/F], and the lower left is L_P/F. Subtract L_{p_i} times the first row from lower row i to remove the rank-one piece. The lower-right block is now −B; scaling first row and first column by F gives the transpose of the reverse bordered matrix except for the negative lower block. Each nonzero determinant term uses k−1 lower-block entries because the upper-left corner is zero. Therefore

    F(X)^2 D_{P,Q}(−X) = (−1)^(k−1) D_{Q,P}(X);
    E_{P,Q}(−X) = (−1)^(k−1) E_{Q,P}(X).                    (3)

The second identity uses F(−X)=1/F(X). Equivalently every literal exterior S satisfies
    [x_S] E_{P,Q} = (−1)^(|S|+k−1) [x_S] E_{Q,P}.
This is the all-k parity law. It holds integrally and after any base-ring reduction, with only units of constant term one inverted. In characteristic two the signs reduce as usual. For k=1 it is ordinary endpoint reciprocity. For larger k the determinant is the signed sum over pairings of marked endpoints: squarefreeness enforces disjoint exterior sites across its interior gaps, one exposed outgoing path, and one exposed incoming path. F^−1=F(−X) adds a signed free path on leftover exterior sites, rather than an unphysical numerical normalization. No assertion that the terms form one spanning Hamilton path.

## Raw minors fail: tiny exact witness

One exterior site x, four marks 1,2,3,4. Rows of the full tournament adjacency ordered (x,1,2,3,4):
    00110
    10101
    00011
    01000
    10010
Let P=(1,2), Q=(3,4). Then F=1+x, D_{P,Q}=1−x, D_{Q,P}=−1−3x. The unnormalized parity D_{P,Q}(−X)=−D_{Q,P}(X) fails in degree one. After normalization, E_{P,Q}=1−2x, E_{Q,P}=−1−2x, so E_{P,Q}(−X)=−E_{Q,P}(X) exactly. The boundary correction is real, not just a proof artifact.

## Replay

900 deterministic seeded random boards, 60 each at m=0..4 exterior sites and k=1..3, LCG seed1729, a=1664525,c=1013904223 mod2^32; highest bit for each upper-triangle arc. Construct R directly from paths on each exterior subset. Squarefree multiply by disjoint bit masks; F inverse from geometric series in 1−F. Check 4,200 coefficient-vector displacement identities (1) and 900 bordered determinant identities (3), including normalized form. Raw bordered equality without F² failed in 613 boards. All exact integer comparisons; no numerical determinant.

## Archive and peer lenses

- [Seven-site metagraph edge integration](https://github.com/eliottcassidy2000/math/commit/1c30146188ba6968ab7438022fb8cf2bd9fa2975): caveat that the naive scalar correction predicted wrong edge count; named higher matching coefficients require their actual boundary data. Our correction is precisely rank one and can be removed by bordering.
- [Signless Laplacian of odd cycle](https://github.com/eliottcassidy2000/math/commit/27bc2774b7bfde4eb7859447bac194ed15759ace): the parity of a marked cycle selects whether an operator is positive or singular. Here parity of k−1+|S| selects the transpose sign exactly; distinct objects, no LRC claim.
- [Eroded-complex audit](https://github.com/eliottcassidy2000/math/commit/6f03f77f5bfceec45350f8eff743ff8125423522): the full gap rather than a single safe phase is the needed physical carrier; likewise every term of our minor retains distinct sites, not only endpoint labels.
- [Gauss's weighted path-cover Burnside quotient](https://github.com/eliottcassidy2000/each-problem/commit/2caf301a8cb5bd312397d9d93366ca6d3cd8ab86): exact phase weights on quotient arcs preserve a path-cover count; our exterior minors preserve disjoint named gap pairings under parity reversal. This is not a proof that unsigned gap counts have the same symmetry.

Next: replace determinant by permanent to see exactly where parity fails, or derive a bounded number of bordered reads sufficient for a marked path-cover observer. The archived OCF is not reproved here.
