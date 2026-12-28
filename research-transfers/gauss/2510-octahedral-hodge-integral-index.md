# Transfer 2510 — the octahedral Hodge split has an integral index

Source: https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L49406 (codex S103). Transfer 2507 identified the octahedral filtration before reading this detailed geometric session; S103 indeed already identified L(K4). The new extension is the complete Hodge spectrum and the integral obstruction to a cut/curl decomposition.

Orient the 12 edges of the octahedron and all eight triangular faces coherently. Let ∂1 and ∂2 be the signed boundary operators, and H=∂1^T∂1+∂2∂2^T on real edge currents. Since ∂1∂2=0, the two images are orthogonal. The octahedron is a sphere, so the dimensions are 5 (cuts),7 (face curls),0 (harmonic). The nonzero cut spectrum comes from primal K222 graph Laplacian: 4 three times,6 twice. The nonzero curl spectrum comes from face Laplacian ∂2^T∂2, which has diagonal3 and off-diagonal −1 for faces sharing an edge (coherent orientations). The dual graph is Q3, so nonzero eigenvalues 2 three times,4 three times,6 once by cube characters. Hence H spectrum is 2^3,4^6,6^3 and
2||j||²≤||∂1j||²+||∂2^Tj||²≤6||j||².
Both sharp. The exact projections are ∂1^T L_primal^+∂1 and ∂2 L_dual^+∂2^T, with + mean-zero inverse. No residual harmonic mode can hide from both complete boundary reads; this is a statement about oriented currents, not arbitrary symmetric raw reciprocal sums.

Integrally, all integral cycles are face boundaries (H1=0 over Z), but an integer current need not split into an integral gradient plus integral curl. The quotient of Z^12 by cut lattice plus cycle lattice identifies via ∂1 with Λ/L_primal Z^6, where Λ is all zero-sum vertex vectors: connectedness makes ∂1 surjective onto Λ, and the kernel is the face-boundary lattice. The reduced primal Laplacian has determinant 384=4³6²/6. Exact gcds of all k×k minors are 1,1,2,16,384, giving Smith factors 1,1,2,8,24. Therefore the obstruction is Z/2⊕Z/8⊕Z/24, and multiplying any integer current by 24 makes the integral decomposition possible. This differs from Transfer 2508's weighted critical group Z/267147; neither real Hodge splitting nor unweighted topology settles the actual weighted reciprocal defect.

Replay uses L_ii=4 and L_ij=0 for opposite pairs, −1 otherwise; remove first row and column, compute determinant/gcds by row/column index subsets. A six-vertex sphere may have no harmonic one-current yet a nontrivial 384-element integral cut/curl glue. This is the appropriate local analogy to the user's prior rhombic/truncated-octahedral gluing and parity work.

Archive lenses:
- https://github.com/eliottcassidy2000/math/commit/4a16e8f9b4a2f7832ceb26cd2d0d8a4257d99063 — fold algebra correction: exact mod-two cancellation does not necessarily give an integral decomposition
- https://github.com/eliottcassidy2000/math/commit/83bac831b138c007bca47154d80fb9e314093145 — rigid circulant orbits: group quotient can hide orbit-length information
- https://github.com/eliottcassidy2000/math/commit/99aebf0d5daa2230fd53db70039675e9ce2c3a3e — overnight binary/ternary synthesis: preserve the exact rank before treating it as a numeric analogy
