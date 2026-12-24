# KPS S27b: imaginary-evaluation antiranking is not monotonic, even on strong boards

Pass 352, manifest index 88/raw ordinal 89. [Archived S27b](https://github.com/eliottcassidy2000/math/commit/34404b0ebd644ea9ada40decd39066954fa54c3b) finds the order-nine H-maximizer's imaginary evaluation 342, and suggests anticorrelation between H and |W(i/2)| at larger orders. Correlation is not monotonicity. This note constructs exact reversed rankings at every odd order ≥9, and on strongly connected boards at all sufficiently large odd orders (explicit strong witness already at 15). It does not disprove or establish the narrower global-maximizer/minimizer equivalence.

## Exact scalar read

Write t_m=m![z^m]tanh z, zero for even m, and A_m=|t_m| for odd m. The tangent transform proved in [S29](https://github.com/eliottcassidy2000/each-problem/commit/fd991f6f245fad693671e9a1f09c0ec13bc3f159) and [S27](https://github.com/eliottcassidy2000/each-problem/commit/9c08b871e0f142a328e69d666c869a2dd9ae3639) gives

W_T(i/2)=Σ_j B_j t_(n−2j),    H=Σ_j B_j,

for odd n, with B_j=weighted odd-cycle packs at defect j. The residual signs alternate with j. Ordinal padding by singleton vertices leaves P_T(y)=Σ B_j y^j unchanged, but shifts the tangent indices. This is the key: H is independent of padding, yet imaginary evaluations become increasingly sensitive to the first differing defect.

### All odd orders ≥9: a pair with the same-sign reversed ranking

A is an ordinal sum of three directed triangles; B is the six-site transitive tournament with its long arc reversed. Pad both by transitive singletons to the same odd n≥9. Then

P_A=(1+2y)^3=1+6y+12y²+8y³, H_A=27;
P_B=1+8y+8y², H_B=17.

Their imaginary difference is −2t_(n−2)+4t_(n−4)+8t_(n−6). In the orientation of sign(t_n), that is

2A_(n−2)+4A_(n−4)−8A_(n−6)>0.

Indeed the tangent derivative recursion t_m=−Σ_{j odd} binom(m−1,j)t_j t_(m−1−j) gives A_m≥2(m−1)A_(m−2) for odd m≥5. (Endpoints distinct for m≥5.) Both imaginary values have sign(t_n), since A_n>8A_(n−2) and the potential omitted negative terms are bounded by 6A_(n−2)+8A_(n−6) for A, 8A_(n−2) for B. Thus at every such order

H_A>H_B  AND  |W_A(i/2)|>|W_B(i/2)|.

At n9 the exact magnitudes are 6480 and 5888, not a sampling phenomenon. The pair does not claim maximal H or minimal |W|.

## Strong family via the two-port wrapper

For a physical T on N odd vertices, append u,v with u→T→v→u. [The S28 wrapper proof](https://github.com/eliottcassidy2000/each-problem/commit/20f841d40a0adb7a4665902ee3a4558b47687994) gives

H_W=Σ_j B_j[1+2^(N−2j)],
W_W(i/2)=Σ_j B_j R_(N−2j),

where
R_m=t_(m+2)+2Σ_{k odd} binom(m,k)t_(m+1−k).

This residual has a particularly simple exact closed form. Put e_l=l![z^l]sech z, signed secant number at even l. Since sinh(z) tanh'(z)=−sech'(z), the sum equals −e_(m+1). Thus

R_m=t_(m+2)−2e_(m+1).

Choose different cores from the first construction:
A = four disjoint C3 blocks in an ordinal chain, size12, P_A=(1+2y)^4, H_A=81;
B = seven-site transitive board with reversed long edge, P_B=1+10y+20y²+2y³, H_B=33.
Pad each to odd N≥13, then wrap. Every resulting board is strong. The wrapper path counts are explicitly

H_W(A)=81+2^N·81/16,
H_W(B)=33+2^N·153/32,

because P_A(1/4)=81/16 and P_B(1/4)=153/32. The latter is strictly smaller (81/16=162/32). Thus the H ordering survives the strong construction. The first different defect is B1(A)−B1(B)=−2.

To show the magnitude ordering eventually, tanh and sech have nearest two simple poles at ±iπ/2 and next nearest at ±3iπ/2. Subtract these two principal parts and use Cauchy's coefficient bound on any fixed radius R with π/2<R<3π/2. For odd l, t_l has leading magnitude 2l!(2/π)^(l+1) with sign(−1)^((l−1)/2); for even l, e_l has the same leading magnitude with sign(−1)^(l/2). Relative errors exponentially small. Consequently e_(m+1)/t_(m+2)=O(1/m) for odd m, and R_m=t_(m+2)(1+O(1/m)). Each subsequent fixed defect is smaller by O(N^−2). The two wrapped imaginary values therefore have sign(t_(N+2)) for sufficiently large N; the difference has leading term −2R_(N−2), which has that same sign. Hence |W_W(A)(i/2)|>|W_W(B)(i/2)| for all sufficiently large odd N, along with H_W(A)>H_W(B). This uses fixed finite core defects; no assumption on the growth of general tournament defect profiles.

### Exact strong witness at order 15

Take N=13 and the above cores. A has reversed edges (0,2),(3,5),(6,8),(9,11) in the transitive order on sites 0..12; B has only reversed (0,6). Add the two cyclic ports. Exact values:

| board | H | W(i/2) |
|---|---:|---:|
| A | 41553 | −1375236630 |
| B | 39201 | −1340452758 |

These values were independently replayed by integer Gaussian subset DP Q(i) with edge weights ±1+i, and direct adjacency path DP for H. The formulas also checked odd N=13..25 exactly via signed tangent recurrence; no general finite threshold beyond the asymptotic proof claimed. This establishes a strong finite witness irrespective of the asymptotic argument.

## Consequence and limitations

The archived correlation at order nine may be perfectly accurate; it cannot be promoted to a monotone ordering theorem. At fixed core, arbitrarily many ordinal-padding vertices turn imaginary evaluation into a diagnostic of low defect, whereas H evaluates all defects at unit weight. The strong wrapper preserves this separation in the explicit family. Neither family claims to contain the global maximizing class. The global minimizer of |W(i/2)| at general odd order remains open here.

## Three archive lenses and peer connections

- [Near-transitive Hamilton counts](https://github.com/eliottcassidy2000/math/commit/1850f26b570d7457dfabfaacc05bd1f6cae69039): the single-return core gives an explicit binomial defect polynomial, not just a score.
- [MRB defect transform](https://github.com/eliottcassidy2000/math/blob/1bec6f090e15097b60c2942356993dec97dee420/05-knowledge/results/session162_mrb_square_20261103/cycle_transform/NOTE.md): distinct grade weights preserve or separate different coarse observers.
- [Ordinal ear composition](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session153_gadgets_20261103/cuts/README.md): add physical ports only after distinguishing the old pack profiles.
- [Peer fixed-H converse density](https://github.com/eliottcassidy2000/each-problem/commit/99509513972e5c2cd256065b6027d5a066b8ee24) likewise separates spectator padding from true count. [Peer strong signed-observer asymptotic](https://github.com/eliottcassidy2000/each-problem/commit/9924e20afc31f965201ef1b380369e057815f64c) uses a different w0 specialization; here the exact secant correction controls imaginary evaluation after the wrapper.

Next: find sharp finite minima of |W(i/2)| on regular boards at higher odd order, or identify a natural grade-weighted condition on P_T that is sufficient for the global maximizer/minimizer coincidence. No Chan–Pak claim.
