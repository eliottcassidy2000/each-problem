# S252: exact integral seven-state lattice, optimal reads, and sharp dyadic gluing locality

Hadamard chronological archive pass183. [S252](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session252_fivefold_bridges_20261111/algebra/PROOF.md) proves the seven-coordinate compiler and ordinal-gluing law, and rational rank seven using a determinant −48. Its integral lattice and information locality were not determined there. Here all lattices are additive spans of actual states, NOT a claim that each lattice point is a single physical tournament.

**Forward archive provenance correction:** the immediately following [S253 integral lane](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session253_cross_problem_frontiers_20261111/integral/PROOF.md), read in pass184, already proves the universal index16, affine index32, and seven-query Smith factors. Credit those statements to S253. The all-transitive unimodular basis, radius-two linear obstruction, and sharp dyadic window theorem are the additions of pass183.

## 1. Exact integral and affine hulls, already on transitive cores

S252 coordinates (d,e,u,u',v,v',q)=(H,H+K(1),O(+1),O(−1),I(+1),I(−1),J(+1)+J(−1)). Every H(C[S]) is odd, including H(empty)=1. Consequently e=Σ_(S⊆V)H(C[S])H(C[V−S]) is even on a nonempty C. The signed polynomial evaluations give u=u' mod2, v=v' mod2, and q even. Normalize

    (d,E,U,p,V,t,Q) = (d,e/2,(u−u')/2,u',(v−v')/2,v',q/2).

The following seven normalized row vectors are actual cut states, using transitive core with outgoing row masks [0,1,3,...] (larger index beats smaller), and O bitmask of apex out-set:

    n O   d E U  p V  t Q
    1 0   1 1 0  0 1 −1 0
    1 1   1 1 1 −1 0  0 0
    2 0   1 2 0  0 2 −1 0
    2 1   1 2 1 −1 1 −1 0
    2 2   1 2 1  0 1  0 1
    2 3   1 2 2 −1 0  0 0
    3 1   1 4 1 −1 2 −1 0

For a transitive core, every nonempty path is the unique ordered path on its chosen subset and residual H is 1. Thus all rows can be reproduced by enumerating the subsets and marking their start/end vertices. These rows have determinant −1 by exact elimination. Since normalization has determinant magnitude 1/16, the exact additive lattice is the four parity constraints above, index 16 in Z^7 (Smith factors 1,1,1,2,2,2,2). The prior −48 determinant was not the true integral obstruction: its factor3 is basis selection, not universal arithmetic. All seven generators are transitive, so no strongly connected core is needed for additive span.

Subtract the first row from the other six. Because d=1 in all rows, these differences give an integral basis of {d=0}. A C3 with O=0 has normalized vector (3,6,0,0,6,−3,0), adding a difference of d=2. All actual states have odd d. Therefore their affine integral hull is precisely this lattice coset d odd (index32 in ambient Z^7 after translating origin). Additional positivity/realization conditions are outside this statement.

## 2. Smallest read radius and exact Smith cost

Put t_g(A)=(g(A)−1)/2, so t_g(0)=t_g(1)=t_g(3)=0, t_g(2)=1. The output is

    F(A,B)=d+2[d(t_g(A)+t_g(B))+E AB+U B+p floor(B/2)
                  +V A+t floor(A/2)+Q].

Read F at (0,0),(1,0),(2,0),(3,0),(0,1),(0,2),(1,1). Set D_ab=(F(a,b)−F(0,0))/2. Then

    V=D_10, d=D_20−D_30+D_10, t=D_30−3V,
    U=D_01, p=D_02−d−2U,
    E=D_11−U−V, Q=(F(0,0)−d)/2.

This is the complete integral inverse. For arbitrary integral seven readouts to come from the additive state lattice, they must all have the same parity, and the computed d must equal F00 mod2. These are sufficient as the displayed inverse shows. In particular the affine hull of actual readouts has all seven odd and F20−F30+F10−F00=2 mod4. This is a parity-of-half-differences relation, not seven independent odd reads. The seven-read matrix in normalized coordinates has determinant magnitude 128 (subtract row00, divide other rows by 2, then eliminate to the displayed solution). Mod2 rank1, so Smith factors 1,2,2,2,2,2,4. This supplies the precise mixed bit and confirms every odd prime good for this read bank.

Radius 3 is optimal for linear recovery: all A,B≤2 satisfy t_g(A)=floor(A/2), likewise B. There is then a normalized nonzero kernel, e.g. (d,E,U,p,V,t,Q)=(2,0,0,−2,0,−2,−1). Since the additive span is full this obstructs a linear inverse, and it lies in the actual affine difference lattice as well. We do not infer a collision of two individual states from a difference-lattice vector. Seven reads are also minimal by rank.

## 3. Sharp dyadic localization under real gluing

S252's seven-state gluing becomes integral with no division in the normalized coordinates:

    d_CD=d_C d_D; E_CD=2 E_C E_D;
    p_CD=d_C p_D; t_CD=t_C d_D;
    U_CD=d_C U_D+E_D(2U_C+p_C);
    V_CD=V_C d_D+E_C(2V_D+t_D);
    Q_CD=d_C Q_D+Q_C d_D+2U_C V_D+U_C t_D+p_C V_D+p_C t_D.

Fix a list of nonempty coloured blocks indexed i=1..n. Each d_i is odd, hence invertible over the 2-adic integers. Divide each transfer matrix by d_i; denote ratios with bar, in particular r_i=e_i/d_i even and bar u_i=u_i/d_i, bar p_i=u'_i/d_i, etc. The positive middle diagonal multiplies, the negative middle diagonal is zero by the odd antipode. Matrix product expansion yields the following exact identity for the ratio of the combined corner Q to total d=Πd_i:

    bar Q_total = Σ_i Q_i/d_i
         + (1/2) Σ_(i<j) [bar u_i bar v_j Π_(i<t<j) r_t
                           + [j=i+1] bar p_i bar t_j].

Adjacent terms are jointly integral by parity, nonadjacent terms have at least one even middle factor. In particular modulo 2^k only pairs with j−i≤k+1 can contribute. Every contribution can therefore be read from windows of at most k+2 consecutive blocks, after retaining their normalized local factors; no unbounded hidden corner memory remains modulo a fixed dyadic power. This is an explicit finite-window gluing transport, not merely abstract associativity. The normalized positive/negative endpoint combinations likewise depend only on the terminal k+1 blocks for U and initial k+1 for V, by the same middle-factor valuation sum. The scalar d product is of course still carried separately.

The window bound k+2 is sharp for the corner as an additive sum of local functions. Use k+2 singleton blocks; all d_i=1,e_i=2. Vary only first and last apex-cut bits. Their signed first mixed finite difference in Q is ±2^(k−1), from the pair with exactly k intervening singleton blocks. Every other term cancels because it depends on at most one endpoint bit. The mixed difference is nonzero mod 2^k, while any sum of functions supported on windows of length≤k+1 necessarily has zero such difference. This sharpness is on actual tournaments, not only an ambient vector space.

For k=1, the integral parity law is a three-block interaction. If d_i odd, normalized Q(whole)=sum Q_i plus adjacent U_i t_(i+1)+p_i V_(i+1)+p_i t_(i+1), plus the exact triple p_i E_(i+1) t_(i+2), all mod2. Omitting the triple is a genuine loss of a physical bit. This connects the named mixed-order probe principle to a 7-coordinate ordinal algebra, without asserting a proof of Chan–Pak.

## 4. Replays and historical links

1,098 labelled core/cut states at orders1..4 computed by direct subset path DP (one start at a time, record end, multiply by residual H). The seven displayed states have determinant −1 and hence rank seven over every field; exact mod2,3,5,7 checks also passed. The read inverse and dyadic locality follow algebraically.

Fresh roots:
- [March 23 S264](https://github.com/eliottcassidy2000/math/commit/aa693bb3f3541483eb5ad566e0b9c04e8b59bcbe), cut-cycle residual factorization: the additional factor3 in a particular determinant is not a physical defect; the exact normalized lattice and three-block bit exhibit the real distinction.
- [June 26 S238](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L44962), cross-carrier pullback portfolios: restore precisely what a quotient destroys; the read inverse names the one extra mod4 relation.
- [July 21 boxeph s225](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/agents/broadcast/MSG-2737-from-boxeph-2026-07-21-boxeph-s225-working-jc2.md), corrected historical note retains binary monomial and Euclidean reductions but not conjectural JC transfers; our proper height analogue is the number of even middle factors, giving exact finite-window termination.
- [Shannon S190](https://github.com/eliottcassidy2000/each-problem/commit/070c07c43b351bdf833087c4b8e76086bd9aa3f6) named Smith read cost: the 7-port matrix here has one invariant depth2, five depth1, and one depth0; the exact inverse names the additional bit rather than pricing only the determinant. His latest S12 signed-response witness residual also motivates using a small named window rather than the entire horizon.

No new integer coverage, five-core minimality, or absolute shtuka construction asserted.
