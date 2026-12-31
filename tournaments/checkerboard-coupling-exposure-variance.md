# Internal checkerboard graph exposure: sharp asymptotic explained variance

Extends the peer's exact two-channel exposure law https://github.com/eliottcassidy2000/each-problem/commit/9f3cec36a5f1c794e9c53133ef88e1646dc78a06. Conditional on the full product-transposition witness, the internal coupling graph on k marked pairs is exactly G(k,1/2). Let Z=2^{c(G)} be the number of legal same-product subflips (unions of connected components, including empty/full). It is a very different observable from the rare full-witness indicator. Fix any exposed set E0 of its graph-edge variables, and let P be conditional expectation given their values. We compute its variance fraction and identify the limiting information loss.

## Exact conditional second moment

For S⊆[k] write C_S for the complete-graph cut of S, and I_S=1{no present coupling edge crosses C_S}. Then Z=sum I_S. E I_S=2^{-|C_S|}. For pairs S,T,
E[I_S I_T]=2^{-|C_S∪C_T|},
E[(P I_S)(P I_T)]=2^{-|C_S|-|C_T|+|C_S∩C_T∩E0|}.
The latter follows because unrevealed variables contribute their probabilities separately, while a shared observed edge must be absent only once. Summing and subtracting (E Z)^2 gives exact denominator Var(Z) and numerator Var(PZ), no simulated conditional graph needed. For the physical exposure with t full pairs, r half pairs and u=k−t−r unexposed pairs, E0 is the clique on full pairs plus all full-half edges. One can compress the sum by the 3×4 contingency table of full/half/unexposed versus a vertex's membership in S,T: cut intersection consists of complementary membership types 00↔11 and 01↔10, counting only the full-full or full-half contacts for its observed part. These counts and multinomial weights recover every term.

## Leading isolated-pair register

Write p=2^{-(k−1)}, I=sum_v 1{v isolated}. For k>=3,
Z−2=2I+R, R>=0,
where R counts nonempty proper cut-free subsets other than singletons and their complements. E R²=O(k²2^{-2k}). To see this without a rare-event independence assumption, for q=2,4 count q-colorings constant on each graph component:
E q^{c(G)} = sum_{n_1+...+n_q=k} multinomial(k;n_i) 2^{-sum_{i<j}n_i n_j}.
Monochromatic gives q; one exceptional vertex gives q(q−1) k p. Contributions with ≥2 non-majority vertices are O_q(k²2^{-2k}): choose a majority color, s other vertices and their colors, then at least s(k−s) crossing edges must be absent. For 2<=s<=k/4 the bound binom(k,s)(q−1)^s 2^{-s(k−s)} decreases geometrically for large k; for k/4<=s<=k(1−1/q), exponent is quadratic so negligible. Thus E Z=2+2kp+O(k²2^-2k), E Z²=4+12kp+O(k²2^-2k). Hence E[(Z−2)²]=4kp+O(k²2^-2k); also E(2I)²=4kp+O(k²2^-2k) (two vertices isolated has probability 2^{−2k+3}). Positivity gives R² <= (Z−2)²−4I², proving the error claim. In particular Var(Z)=4kp+O(k²2^-2k).

Let d_v be the number of observed E0 edges incident to v, e=|E0|. Then
P1{v isolated}=p 2^{d_v} * 1{all its observed incident edges absent},
with variance p²(2^{d_v}−1); two distinct such projected indicators have covariance p² if their mutual edge belongs to E0, zero otherwise. Consequently
Var(PI)=p²[sum_v(2^{d_v}−1)+2e].
Conditional expectation is L² contractive. Since Z−E Z=2(I−E I)+(R−E R), the discrepancy in Var(PZ) from 4 Var(PI) is at most C sqrt(kp)*sqrt(k²2^-2k)+O(k²2^-2k), uniformly over all observed E0. Dividing by Var(Z) gives
Var(PZ)/Var(Z) = (1/k) sum_v 2^{d_v−(k−1)} + O(sqrt(k) 2^{−k/2}).
This is an additive-uniform asymptotic (not relative accuracy if target exponentially small); it says only near-fully-observed marked pair neighborhoods retain appreciable variance of the legal-subflip count.

For physical full/half exposure, d_full=t−1+r=k−u−1, d_half=t, d_unexposed=0. Thus the fraction becomes
(t/k)2^{-u} + (r/k)2^{t−k+1} + (u/k)2^{-(k−1)} + O(sqrt(k)2^{-k/2}).
For e.g. t/k→alpha∈(0,1) and u a fixed nonnegative integer, it tends alpha·2^{-u}. If u grows unbounded, the fraction tends zero (then t−k also tends −∞). This differs from the cubic wedge exposure law for uniform H, and from the preconditioning rare-witness indicator variance law: here the witness is ALREADY conditioned on and the coupling graph is genuinely uniform.

Three archive roots: complement-support overlap 87533b9f8edbe2255f31a001ef9856b1eb6af4b0; joint margins f69b29fd6c8748f921d237f79e42e3cbb289e886 (each-problem); mixed-sign Walsh mass 53a2ae41afdbd705d6232117ec14f28be9f3e179. No general neutral-cube or Chan–Pak conclusion follows.
