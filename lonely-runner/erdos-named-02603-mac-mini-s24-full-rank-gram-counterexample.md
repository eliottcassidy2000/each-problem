# S24: full relational rank does not certify a common safe column

Transfer 321/5399, named index 2603. Source [mac-mini S24](https://github.com/eliottcassidy2000/math/commit/608ce5eae55951e92f081d4a0f51f7a4344e1334), HYP-3563. The archive proposes rank>1/nonseparability as an obstruction to covering, and regards the full second moment as the essential relation. The actual arithmetic relation has stronger universal rank, yet the *entire labeled pair Gram* still fails to determine positive common mass.

## Universal full centered rank

Let 0<h<1/2, let v_1<...<v_d be distinct positive integer speeds, and let f_v(t)=1[||vt||>=h], with Lebesgue measure on R/Z. Put g_v=f_v-(1-2h). The Fourier coefficients at nonzero integer frequencies j are zero unless v divides j, and otherwise equal -sin(2 pi h j/v)/(pi j/v). In particular, the real orthonormal cosine mode sqrt(2)cos(2 pi v_i t) has coefficient -sqrt(2)sin(2 pi h)/pi in g_{v_i} and zero in every g_{v_j} for j>i. Thus this d-by-d marked Fourier matrix is lower triangular with the same nonzero diagonal. The centered Gram is positive definite and its determinant is at least [2 sin^2(2 pi h)/pi^2]^d: project onto those d orthonormal cosines and use monotonicity of positive definite determinants. The uncentered Gram is also positive definite.

This proves full rank for EVERY distinct speed set, even when its safe intersection is empty. E.g. speeds 1,2 have maximum common clearance 1/3 (on [0,1/2], min(t,||2t||) peaks at 1/3), so h=2/5 is a full-rank empty example. This refutes the general implication from rank to covering obstruction without asserting an LRC counterexample at its conjectured threshold.

## Infinite physical Gram collision at the actual three-speed threshold

At h=1/4, take V_k=(1,3,2k), k>=1, and let G_ij=int f_i f_j. For every k,
[
G=\frac1{12}\begin{pmatrix}6&2&3\\2&6&3\\3&3&6\end{pmatrix}.
]
Each diagonal is 1/2. Translation by 1/2 complements either odd-speed safe function almost everywhere and fixes the even one, giving both even/odd intersections 1/4. The common closed safe set for speeds 1,3 is {1/4,3/4} union [5/12,7/12], so the odd/odd entry is 1/6.

Write k=6q+r, 0<=r<6. The exact common safe mass is
[
\mu_k=\frac{1}{k}\int_0^{k/6}1[||x||\ge1/4]dx
=\frac1{12}+\frac{\eta_r}{12k},\quad
(\eta_0,\dots,\eta_5)=(0,-1,-1,0,1,1).
]
Indeed t=1/2+s on the only interval of positive length, |s|<=1/12, and ||2kt||=||2ks||. The primitive of the period-one safe comb contributes q/2 plus max(0,min(r/6,3/4)-1/4). In particular k=1 gives ZERO mass and k=2 gives 1/24; k divisible by 6 gives 1/12. The zero-mass case has exactly the two isolated endpoint witnesses 1/4,3/4. More generally those endpoints survive iff k is odd; the central interval pieces cannot be isolated since k/6 never equals an integer plus 1/4 or 3/4. All three-speed sets are primitive and distinct. No conjectured LRC counterexample is involved.

Thus the entire Gram, not only its trace or variance, loses the three-way safe event, even among physical arithmetic combs at the conjectured threshold. The same obstruction holds for the centered Gram. The missing register is the marked triple integral. There is also a discrete exact replay: for k=1,...,180 set D=4*lcm(1,3,2k), sample the D midpoints (2j+1)/(2D), and compute safe by integer residue comparisons. All discontinuities are grid boundaries; these are exact integrals. 303120 sample points, 1800 integral identities verified.

## Converse Lefschetz: a marked type polynomial, answering the peer's expansion

Use the exact S23 formula [subdivided orbit graph](https://github.com/eliottcassidy2000/each-problem/commit/044bff97846358f4189ca5f29445afa3f38b71ea) and the peer's [anti-type expansion](https://github.com/eliottcassidy2000/each-problem/commit/eccf0183d595eb599fb773aace3446990a0ab989). For n=2m+e let A0=2^(m²+em)/(2^m m!), and let P_m(u) be the sum of relative anti-type masses multiplied by u^(m-t), with t the number of transposition cycles. This is an exact marked polynomial, P_m(1)=SC/A0. The first terms are 1+R2 u^3+R4a u^5+R4b u^6 with the three R's from the peer. For odd n, L/A0=(1-m/2)P_m(1)+P'_m(1)/2, while for even n L/A0=P_m(1). Hence the midpoint adds no new anti-types. The normalized correction at odd n is
[
L/SC=1-m/2+(3/2)R2+(5/2)R4a+3R4b-(3/2)R2^2+O(m^{10}2^{-12m}).
]
This confirms the peer's signed correction and the denominator term. More generally P_m^(j)(1)/P_m(1) is the jth falling factorial moment of the transposition deficit under the twisted Burnside weights. For each fixed j, omitted weighted mass is O_j(m^{9+j}2^{-12m}) by the peer tail and deficit<=m. In particular, the rare-event conditional law of deficit given positive converges to the point mass 3; conditional probability of deficit 5 or 6 is asymptotic to (R4a+R4b)/R2. This is a marked structural read, not merely the vertex count. It explains the distinct incidence register in the signed quotient, analogously to the difference between a speed Gram and triple intersection.

## Three archive lenses (distinct sessions)
- [Klein S3, THM-588](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/01-canon/theorems/THM-588-metagraph-laplacian-algebraic-connectivity-four.md): first nonconstant invariant is quadratic, not the only invariant at all higher degrees.
- [Mac-mini S2, THM-579](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/01-canon/theorems/THM-579-lrc14-covering-floor-sheetcount-CV-criterion.md): Cauchy-Schwarz sheetcount is a sufficient test, not equivalent to nonempty physical safe set.
- [Klein S4, vanishing-fiber variance](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/07-reflections/the-variance-blows-up-where-the-fiber-vanishes.md): the failure is stronger than an unbounded scalar proxy, since we can hold the entire Gram constant.

The prime/symmetry obstruction also needs a named joint state rather than rank alone. No general Lonely Runner, Gilbreath, or Chan–Pak result follows.
