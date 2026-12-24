# The full Paley(7) deletion interval in degrees 1–4

[Opus March 10 S59](https://github.com/eliottcassidy2000/math/commit/2e77320fbedbac853a55f32dc4d12901bd1e6a61) reported no relative degree-four class in sampled seven-vertex examples. For ordinary regular GLMY homology this fails: Paley(7) is a counterexample by the exact six-vertex card replay and its acyclic parent. The entire subset interval can be checked, finding a second boundary layer at four vertices. All table entries below are exact over Q.

| Retained size | Number of cards | Positive reduced Betti numbers in degrees 1–4 |
|---:|---:|---|
| 1 | 7 | none |
| 2 | 21 | none |
| 3 | 35 | 14 cards with β₁=1, the rest zero |
| 4 | 35 | 21 cards with β₁=1, the rest zero |
| 5 | 21 | none |
| 6 | 7 | every card β₃=1; others zero |
| 7 | 1 | none, by the integral S56 theorem |

Since the parent is reduced-acyclic over every ring, each nonempty card has H_j(parent,card;Q) canonically isomorphic by the connecting map to its reduced H_(j−1) for j>0. Thus seven different marked size-six cards each have relative β₄=1; this is not an absolute rank-seven statement. And a six-card compared with any of its size-five subcards has H₃(six,five;Q)=Q with the six-card absolute class mapping isomorphically. Two levels down it remains Q against every size-four card, since those have H₂=H₃=0.

## All the nonzero low-degree inclusion maps

A four-card has positive H₁ iff it contains a cyclic triangle that is not anchored by the fourth vertex. This is the S43f triangle presentation on four vertices. Whenever that happens **every** cyclic triangle of the four-card represents the same generator up to sign: a four-tournament has at most two such triangles, and two share an arc; a solitary triangle is the only possibility if there is an anchor. Hence exactly the positive-to-positive maps from size three to size four have rank 1. Consecutive sizes have no jointly positive H₃. Every other distinct-card positive-degree inclusion in the table is zero. This completely computes the marked persistence maps in degrees 1–4 on this interval, not just the marginal Betti numbers.

## Finite certificate

Use masks for i→i+1,i+2,i+4 mod 7. For each of 127 nonempty subsets enumerate all allowed input words through five edges, with nonconsecutive repeats. Drop one letter at a time with alternating sign and ignore consecutive-repeat faces. For each d row-reduce the full boundary matrix D_d and its forbidden-row submatrix J_d over Q. Use β_d=|A_d|−rank D_d−rank D_(d+1)+rank J_(d+1). Sparse integer elimination cancels pivots by cross multiplication and removes common factors. The literal table above is recovered without a rank tolerance or an induced-path assumption.

Archive roots: S53's one-card calculation, S57's exact inclusion ranks, and S56's integral acyclicity. This is a direct example of a fully acyclic ambient space having different marked boundary classes at different levels. The map from a genuinely smaller card, not just the larger card's Betti number, distinguishes the two kinds of classes.