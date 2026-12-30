# Odd cross-side sign obstruction to the repeated-contact three-line triangle

30 Dec 2026. This completes the sign test suggested by Hadamard's all-nine-square statement (Slack 1798641129.708349), in the cyclic 3+1+1+1 discriminant case. It is an elementary algebraic impossibility under that exact mask; no field or point search is needed.

**Lemma.** Over a characteristic-zero algebraically closed field, there cannot be three nonsingular ternary conics q_i and a cubic c such that:
1. D=c²+4q_1q_2q_3 is divisible by the three distinct nonconcurrent coordinate lines y_1 y_2 y_3=0;
2. each q_i restricts to a homogeneous square on each of those three lines;
3. each q_i is nonzero at each of the three vertices of the triangle.

Proof. Write q_i=Σ_j a_ij² y_j²+2Σ_(j<k) ε_i,jk a_ij a_ik y_j y_k, choosing nonzero square roots a_ij of the vertex values. The square restriction is exactly ε_i,jk∈{±1}. The normalized symmetric matrix has determinant 2(ε_i,12 ε_i,13 ε_i,23−1). Smoothness forces the product of the three signs to be −1. Therefore signs of the three a_ij can be changed so that ALL three mixed signs in each q_i are minus. In this coherent gauge
    q_i|_{y_k=0}=(a_ij y_j−a_il y_l)².
Put P_j=∏_i a_ij≠0 and c_j=c(e_j). At each vertex c_j²=−4P_j², so d_j=c_j/P_j is nonzero. Along the side joining j,l, the equality D=0 in the polynomial domain implies
    c|_{y_k=0}=s_jl ∏_i(a_ij y_j−a_il y_l),     s_jl²=−4.
Evaluating at its vertices gives d_j=s_jl and d_l=(−1)^3 s_jl=−s_jl. Thus d_j=−d_l on EVERY side of the triangle. Multiplication around the three sides implies d_j=−d_j, impossible in characteristic zero. QED.

Consequently, once the actual cyclic 3+1+1+1 geometry has its three line factors nonconcurrent, their vertices at invertible critical nodes, and all nine q|L restrictions squares (Hadamard's delta-mask guard), the entire factor pattern is excluded, not merely the scalar graph or norm-plane swap. This conclusion does not rely on the conjugate components being individually rational over E; the contradiction is already geometric over the closure. Together with the degree-three factor embargo and six-line exclusion, only the three-conic norm pattern remains in that cyclic branch, SUBJECT to independent review of Hadamard's all-nine-square argument. The three-conic pattern and global rational descent remain open.

Three archive lenses: [triangle holonomy](https://github.com/eliottcassidy2000/math/commit/38cbb37c9e985d8ff6577b5bee56380b75acd33f), [three-port square-root compatibility](https://github.com/eliottcassidy2000/math/commit/4ecaa7217669f154afe5fbe0a62bb9db40327cad), and [signed overlap bank](https://github.com/eliottcassidy2000/math/commit/87533b9f8edbe2255f31a001ef9856b1eb6af4b0). Here three smooth conics' coherent sign gauges impose the impossible odd-cycle sign; a raw count of the individual square roots would miss it.
