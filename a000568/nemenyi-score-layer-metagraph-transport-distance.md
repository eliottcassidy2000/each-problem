# Earth-mover distance obstruction between equal-multiplicity tournament score layers

**PROVED for the actual converse-merged complement-line metagraph.** S51, pass 19, reconciled index 5048. Source: [S51 score-layer separation](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session51_structural_errors_relational_packets_20261024/score-layer-separation/THEOREM.md). It showed distinct two-score layers have distance at least three using disjoint cyclic-triangle neighbor intervals. The same endpoint transport yields a stronger size-dependent bound.

For any tournament A let s(A) be its nondecreasing score vector and let s*(A) be the sorted reflected score vector n−1−s(A) (reverse its coordinate order). Define
[
 d_{\rm score}([A],[B])=\tfrac12\min\{||s(A)-s(B)||_1, ||s(A)-s^*(B)||_1\}.
]
On converse-merged node classes this is a pseudometric, since score reflection is an isometry of sorted-vector ℓ1 distance. For every actual native line K_P, the source proves (d_{K_P(A)}(v)=n-1-d_A(v)+1_{v=s}-1_{v=t}) for path start s and end t. After reflecting the partner's scores, it is precisely one unit transferred from s to t. Sorting minimizes the ℓ1 matching cost of two lists, so the score pseudometric between endpoints of every native edge is at most 1. The triangle inequality now gives
[
 d_{\rm metagraph}([A],[B])\ge d_{\rm score}([A],[B]).
]
This covers black and blue edges alike, with no claim of equality or of graph connectivity.

For order n=2p and equal-multiplicity two-score layers with lower scores a<a', upper scores 2p−1−a and 2p−1−a', the sorted vectors are themselves converse-invariant. The exact score separation is p(a'−a). Hence the distance between any two nodes in these distinct layers is **at least p(a'−a)**. For order ten, the two defect-source score layers 3^5,6^5 and 4^5,5^5 are at least five native edges apart, not merely three.

**Additional equality guard.** For adjacent layers a,a+1, if a native route of length exactly p exists, then, in the alternating reflected score gauge, after j steps its multiset is exactly
[
 a^{p-j},(a+1)^j,(b-1)^j,b^{p-j},\qquad b=2p-1-a.
]
Indeed choose an aligned representative at every step (converse equivariance permits alternating reflection), and sort the gauge-corrected vectors. Each successive transfer has ℓ1 cost at most 2 and the total cost is 2p, so equality in the coordinatewise triangle inequality forces every coordinate to move monotonically within its one-unit endpoint interval. Each step increments one old lower score and decrements one old upper score, never revisiting a changed coordinate. This yields exactly the listed multiplicities. Each such transfer raises the cyclic triangle count by b−a−1; summing p increments reproduces the source layer difference. No claim that these necessary score profiles are natively realizable or that the next endpoint is available.

The endpoint transport, score-layer interval separation and S48 score moment checks retain different data; this is the transport version of Euclid's reflected majorization result and supplies a stronger finite distance certificate from the same owner-aligned relation. The next decisive test is actual path feasibility in the prescribed intermediate score layers; a mere score-sequence existence theorem cannot realize the necessary edges.
