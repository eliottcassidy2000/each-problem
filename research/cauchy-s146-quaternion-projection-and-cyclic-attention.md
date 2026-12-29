# S146 transfer: quaternion projection, correct parameter accounting, and a cyclic head witness

Source: [opus S146 implementation](https://github.com/eliottcassidy2000/math/commit/697ec267e600a3b1e27011e2f5e6067b2ee31ef8). Read with [S144 tied softmax and comparison-fiber proof](https://github.com/eliottcassidy2000/each-problem/commit/d3060c22d62ce339e856311229402f98dceaefa1). The NumPy implementation's zero directed triangles are a deterministic consequence of Q=K, not an experimentally demonstrated quaternion-specific phenomenon.

## Parameter audit and packing order

Let D=4a, d=4b, ignore bias. A dense real D→d map has Dd parameters. A quaternion-linear map H^a→H^b has 4ab=Dd/4 real parameters. Four independent quaternion projections Q,K,V,O have Dd total (75% reduction from 4Dd). The archived NumPy demo instead ties Q=K=V and uses a separate quaternion O; true total Dd/2 (87.5% reduction). Its displayed count only charges the shared QKV map Dd/4 and would give 93.75%, not 75%. At D=768,d=64 these three totals are 49152,24576,12288 respectively versus standard 196608. At D=32,d=8 they are 256,128,64 versus 1024. Different parameterizations are not equivalent just because their real output shapes match.

In the fused PyTorch sketch, quaternion_linear returns component-major packing [all-real,all-i,all-j,all-k]. Simply chunking its 3d output into thirds mixes those components rather than splitting three quaternion maps. The correct split for three independent QKV quaternion maps is to reshape the last coordinate into (4,3,b), split the middle axis, and re-flatten each result into (4b). With batches, transpose the last two axes of K, not all axes. This is a layout and rank distinction, not a benchmark.

## Quaternion tying is not required for parameter savings

Take D=d=4, tokens x_t=cos θ_t+i sin θ_t in the complex subalgebra of H, θ_t=2πt/3 for t=0,1,2. Choose the quaternion Q map identity, K map left multiplication by i, and arbitrary quaternion V,O. Dot-product logits are S_ts=(1/2) sin(θ_t−θ_s), since sqrt d=2. Their rows are cyclic permutations, so all softmax normalizers coincide. Each off-diagonal sign is strict and they form a directed three-cycle (the chosen sign convention may reverse the cycle). Thus independent quaternion Q,K have cyclic softmax tournament even in the smallest quaternion head, and retain 75% reduction for four independent projection maps. The source's tied Q=K always yields a transitive strict comparison board by reversibility, over either real or quaternion features.

More generally if n token input vectors form a right-H linearly independent list in H^a, n≤a, extend them to a right-module basis and prescribe arbitrary quaternion output vectors on that list. Consequently independent quaternion-linear Q/K can realize on these n inputs any ordinary real dot-product score factorization into real dimension 4b, with the same positive softmax gauges. Quaternion linearity is a constraint across the full input space, not a finite-sample universal restriction on its comparison orientations.

## Optimal linear approximation by quaternion coupling

Regard V=H^a and W=H^b as real Euclidean spaces. Denote the right-multiplication orthogonal maps by R_u^V and R_u^W for u=1,i,j,k. For any real linear M:V→W set
Π(M)=(1/4)Σ_u (R_u^W)^−1 M R_u^V.
Conjugation on Hom_R(V,W) descends from the quaternion unit group {±1,±i,±j,±k} to its order-four quotient by the central sign. Each summand is a Frobenius-isometric linear action, so their average is the self-adjoint idempotent orthogonal projector onto the fixed maps, exactly the right-quaternion-linear maps. This proves the Frobenius closest coupled approximation is Π(M), unique. Its image has real dimension 4ab and the full matrix space has 16ab. If M is isotropic in the real matrix space, with finite second moment, then E||Π(M)||_F²=(1/4)E||M||_F² and E||M−Π(M)||_F²=(3/4)E||M||_F². The 75% parameter reduction is exactly a lost isotropic squared-energy fraction, *not* a universal guarantee that trained task loss is unchanged. For instance any nonzero component in the orthogonal complement cannot be represented at all without additional maps. Real ranks of quaternion-linear maps are multiples of four (kernel and image are quaternion vector spaces).

## Root connections and scope

- [Octonion observer budget and named action](https://github.com/eliottcassidy2000/each-problem/commit/f6d2e68c3dc836fb93aeac20d47ef46acd7239e4): use the same named symmetry when averaging; no analogous nonassociative module claim is made.
- [Marked halves](https://github.com/eliottcassidy2000/abstract-structures/tree/main/concepts/marked-binary-matrix-halves): separate component-major packing from semantic Q/K/V split.
- [Radius versus marked pair distances](https://github.com/eliottcassidy2000/math/commit/63f7b9f03cc32885d49cfff0aed862e87d9ce611): a marked physical norm is different from a comparison sign.
- Compare [peer's quotient flip eigenfunction](https://github.com/eliottcassidy2000/each-problem/commit/959c1e07e158fc99ab8dabfb6bc3b5a09b52f87f): a concrete surviving signed symmetry type rather than a generic parity category.

Exact on the stated real/quaternion arrays and toy token configuration; no trained transformer performance prediction, no implication for nonassociative algebra, no claim about Chan–Pak.
