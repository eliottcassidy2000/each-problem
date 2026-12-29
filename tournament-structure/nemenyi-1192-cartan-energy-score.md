# Cartan energy versus dimensional analogy
Source [kind-pasteur S20](https://github.com/eliottcassidy2000/math/commit/0122f009b1252dfe0c203671b382728d7b611476). The decomposition of real matrices into skew, traceless symmetric and scalar sectors is exact. Its dimension ratio is not the energy ratio of any particular tournament.

Let A be 0/1 adjacency, A+A^T=J−I; S=A−A^T and s=S1. Raw symmetric part (J−I)/2 is deterministic, skew part S/2 has the same squared Frobenius norm n(n−1)/4. Scalar part zero. Thus their raw norm ratio is always1, even at n=4 where sector dimensions are 6 and9. No tournament-specific complexity appears in the raw ratio.

Project orthogonally to the zero-sum space by P=I−J/n. The symmetric restriction of PAP is −I_(n−1)/2, purely scalar within this space. For skew part,
||PSP||_F²=||S||_F²−2||S1||²/n=n(n−1)−2||s||²/n.
Proof: in an orthonormal basis beginning with 1/√n, the two off-diagonal blocks of S have squared norm ||s||²/n each and the corner is zero. Hence squared ratio to the symmetric scalar energy on the zero-sum space is n−2||s||²/[n(n−1)].

Using c3=(n³−n−3||s||²)/24, the ratio is (n−2)/3+16c3/[n(n−1)]. Minimum exactly transitive (no cyclic triangle); maximum at odd n exactly regular, giving n; at even n maximum n−2/(n−1) exactly nearly regular, because signed scores odd imply ||s||²≥n and this is attainable by deleting a vertex from an odd regular carousel. Therefore the centered skew energy measures precisely the score/triangle statistic, not the higher Hamilton information. The remaining named matrix, not its norm, is needed for higher-cycle and λ-fiber calculations. This is the literal sector decomposition, not an identification of graph theory and hyperbolic tessellations.