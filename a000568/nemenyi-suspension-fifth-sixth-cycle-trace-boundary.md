# First repeated-walk correction of the suspended tournament boundary series

**PROVED** for every native suspension in S47 and, for the length-six trace correction, every finite tournament. Archive pass 15, index 5044. Source: [S47 two-port boundary generating function](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session47_resilient_native_wiring_20261024/suspension-obstruction/BOUNDARY_GENERATING_FUNCTION.md). It derived triangles and four-cycles, stopping before distinguishing repeated walks.

Let (K,H) be inner and suspended target matrices, (f,l) its distinct marked endpoints, and write (a_j,b_j,c_j,d_j) for the coefficients of the four formal response series defined in the source. Let (t(A)) be the number of directed cyclic triangles in a tournament (A), (t_v) their vertex incidence counts, (t_e) their edge incidence counts, and
[
 I(A)=\sum_v\binom{t_v}{2}-\sum_e\binom{t_e}{2}.
]
This is the number of unordered pairs of distinct intersecting directed triangles, since two different triangles share at most one edge. Put (Delta) for the difference H minus K and (C_j) for the number of simple directed j-cycles, modulo cyclic rotation. Then the exact new boundary formulas are
[
\Delta C_5=a_3+d_3+b_2+b_1c_0,
]
[
\Delta C_6=a_4+d_4+b_3-a_1d_1+b_1c_1+b_2c_0+
\binom{\Delta t}{2}-\Delta I .
]
Here (c_0=n-2) and (Delta t=a_1+d_1). In particular the six-cycle formula requires a marked pair-intersection correction, not merely the trace of a matrix power.

**Proof.** Every nonsimple closed walk in a loopless tournament splits into at least two directed closed subwalks, each of length at least three. Consequently all length-five closed walks are simple. At length six the only nonsimple walks are concatenations of two directed triangles sharing at least one vertex. Traversing the same triangle twice yields three rooted walks. Two distinct intersecting triangles yield exactly six rooted walks: if they share one vertex this is the unique join up to cyclic rotation; if they share two vertices they share their oriented connecting edge, so joining at either endpoint gives cyclic rotations of the same concatenation. Hence
[
\operatorname{tr}(A^6)=6C_6(A)+3t(A)+6I(A).
]
This identity passed 500 independent random small tournament checks (orders 3–7, exact integer matrix multiplication and direct simple-cycle enumeration). Inclusion-exclusion gives the incidence expression for I above.

Use the source determinant ratio (Q=1-z^2(a+d)-z^3 b+z^4(ad-bc)). Because (a_0=d_0=b_0=0), the first nonconstant coefficient has degree three. Its degree-five coefficient is (-a_3-d_3-b_2-b_1c_0); the degree-six coefficient is (-a_4-d_4-b_3+a_1d_1-b_1c_1-b_2c_0). The coefficient of degree six in (-\log Q) is the negative of the latter plus ((\Delta t)^2/2). Since the source trace identity gives that coefficient as \(\Delta\operatorname{tr}(A^6)/6\), subtract \(\Delta t/2+\Delta I\) to obtain the claimed sixth-cycle formula. All operations are formal; no convergence hypothesis.

Connections: S37's cycle-gas exclusion, S40's head/pair triangle incidence and S46's conservation over a shared cut vertex all explain why counting repeated triangles at just their individual vertex incidences would double-count a shared-edge pair. For comparison with Weil's odd-cycle intersection graph classification, the correction I is exactly its triangle-only overlap edge count. It says nothing about longer odd-cycle occupancy or Hamilton path counts. Next investigate a full square-free port expansion that retains both cycles' actual support rather than increasing the ordinary trace depth alone.
