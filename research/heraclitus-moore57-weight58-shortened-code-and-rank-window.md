# Conditional Moore-57 weight-58 support: exact shortened projection, switched spectrum, and 1045..1462 rank window

Extend Fermat's [S6130 codeword matching board](https://github.com/eliottcassidy2000/each-problem/commit/58c9b8e03a3921d1f30a17ac84d29c6a4521456e), actual proof read. Assume a degree-57 diameter-two Moore graph exists, and its adjacency null code mod2 has a word S of weight58. Neither hypothesis is established by this note.

By Fermat, S independent, Y two-contact sites are edges of K58 (1653), Z remaining zero-contact sites (1539). With M point/edge incidence, K Y adjacency, C Y–Z incidence, D Z adjacency, the adjacency matrix and equitable quotient are
```
A=[[0,M,0],[M^T,K,C],[0,C^T,D]],
quotient=[[0,57,0],[2,28,27],[0,29,28]].
MM^T=56I+J, MK=J−M, MC=J.
```
The named incidence geometry is as in S6130. We give three new necessary constraints.

## 1. Two-sided real rank window (strict lower endpoint)
Moore identity A²+A=56I+J and degrees give real eigenvalues 57^1,7^1729,(−8)^1520. Constants on the three cells use one copy of each. The centered S-space and its M^T image give 57 copies of each of 7,−8: in a corresponding two-dimensional block A acts with polynomial x²+x−56 (MK=J−M, MM^T centered 56I, C^TM^T zero). Orthogonal complement is ker M in Y (dimension1595) and centered Z (1538). It has eigenvalues 7^1671 and (−8)^1462. There
    CC^T=56I−K−K², KC+CD=−C.
For every eigenvalue λ strictly between −8 and7 on ker M, C^T transports its eigenvectors bijectively to the matching −1−λ space on Z, and every paired 2×2 block has one 7 and one −8 eigenvalue. Conversely the only unpaired vectors are endpoint λ=7,−8. Write m for rank(C^T restricted to ker M), and let a,b count unpaired 7,−8 in Y and c,d in Z. Then
    a+b=1595−m, c+d=1538−m, a+c=1671−m, b+d=1462−m.
In particular a=d+133≥133 and c=b+76≥76. **At least 133 Y endpoint-7 modes** are forced, upgrading S6130's ≥57 unspecified endpoints; m≤1462.

For the lower bound, C has row sum27 and column sum29, and any two rows share at most one column by girth. On ker M the positive eigenvalues μ_i of CC^T have sum and square sum
    Σ μ_i =1653·27−783=43848,
    Σ μ_i² =1653·27²+1539·29·28−783²=1841616.
The constant eigenvalue is 783, the centered M^T image is killed. Exact Cauchy–Schwarz gives m≥43848²/1841616=1044, with equality iff every μ_i=42. At equality all corresponding K eigenvalues solve λ²+λ−14=0, roots (−1±√57)/2. Because ker M is rational and K integral, their multiplicities agree, 522 each, and their trace is −522. But tr(K|ker M)=−28+57=29, requiring endpoint counts a+b=551 and 7a−8b=551, i.e. 15a=4959, impossible. Therefore
    1045 ≤ m ≤1462,
    1046 ≤ rank_Q C ≤1463.
This is an exact arithmetic correction to the Cauchy equality case, not a rounding or sampled spectral bound.

## 2. Binary shortener is itself a named alternating projection
Over F2, A²=A+J, A J=J, J²=0. Put E=I+A+J. Then E²=E, E A=0, E is symmetric alternating (zero diagonal), and E acts identically on ker A because a null word has even weight (sum rows of A odd). Thus im E=ker A. The characteristic polynomial mod2 contains x^1520(x+1)^1730; A(A+I)²=0 makes the zero-primary factor semisimple, so rank E=1520. The support code has a nondegenerate alternating dot product, because the image of a symmetric projection is orthogonal to its kernel and their intersection is zero.

E_SS=I+J_58, an involution over F2. Let R=Y∪Z and P=E_{:,S}(I+J_58)E_{S,:}. This symmetric idempotent projects onto the 58-dimensional span of the named columns at S, and EP=P. Thus E−P is the symmetric projection onto the shortened code (words in ker A zero on S), of rank 1462, with S rows/columns zero. Its R block is the exact Schur complement
    F=I+J+A_R+[[M^TM,0],[0,0]]  (mod2).
Indeed the E column restricted to S is 1+M_y for y∈Y and 1 for z∈Z; all have even weight, so multiplication by I+J_58 fixes them. Their inner products are M_y·M_(y') in Y and zero otherwise. No actual independent choice of orientations is hidden here.

The line graph L(K58) has adjacency M^TM−2I over integers (no loops), and no edge of K can join two labels sharing an endpoint. Therefore the new *ordinary* graph on R is simply A*=A_R+diag(L(K58),0). Its complement-plus-identity mod2 projection I+J+A*=F exactly, rank1462, alternating. In particular A*²=A*+J mod2, rank A* mod2=1730, and its adjacency null words are precisely the shortened original words (zero extension). Their minimum nonzero weight is at least58. On F's image A*=0; on its complementary 1730-dimensional space A*=I+J, invertible since J²=0. This is an exact named shortening rule, not a new Moore graph.

The removed nondegenerate 58-dimensional direct summand itself has a closed weight enumerator: take u∈F2^58 of weight h, and codeword E_{:,S}u. For even h its S positions are u, Y positions form the K58 cut with h(58−h) edges, and Z is zero. Weight=h(59−h). For odd h all these positions are complemented and Z all one; weight=3250−h(59−h). Multiplicity binom(58,h). In this summand S is the unique weight58 word. This pins the entire named puncture summand rather than only its dimension.

## 3. Real switched geometry and exact local common-neighbor counts
The switched graph A* has degrees 167 on Y and 57 on Z. Its two-cell quotient is [[140,27],[29,28]], eigenvalues 84±√3919. The centered M^T image has eigenvalue53, mult57, since M^TM acts by56 and K by−1 there. On ker M, line-graph adjacency acts by −2, so each paired block becomes
    [[λ−2, √(56−λ−λ²)],[√(56−λ−λ²), −1−λ]].
Its eigenvalues are (−3±√(225−8λ))/2. For λ∈(−8,7) these lie respectively in (5,7) and (−10,−8), with sum−3. Unpaired Y endpoints become 5 and−10 (multiplicities a,b); unpaired Z endpoints remain7 and−8 (c,d). This is the full real-spectrum parametrization with the rank and multiplicity window above.

Common neighbors in A* for distinct vertices:
- Two Y labels sharing a K58 endpoint (now adjacent): originally no common neighbor in R; L(K58) contributes 56 and each cross K/L term contributes 1 (K neighbors form a perfect matching on the remaining56 points). Total58.
- Two disjoint Y labels adjacent in K: old common count0, L² contributes4, cross terms0 because each is the other's actual matching edge. Total4.
- Two disjoint Y labels not adjacent in K: old common count1, L² contributes4, cross terms2 each. Total9.
- Y,Z adjacent: common count0 and line-graph cross0 (Z matching contains that edge); if nonadjacent, old common count1 and line-graph cross2, total3.
- Z,Z untouched: 0 if adjacent,1 otherwise.
All counts include named physical edges; they witness the binary identity without pretending the switched graph has girth five.

Archive bridges: Fermat's actual K58 matching records; earlier [six-site closed windows and mod-two boundary](https://github.com/eliottcassidy2000/math/blob/d6130663c36966f79d1f543ac772f9669e74f989/05-knowledge/results/simplex_tournament_mod18_20261205/MOORE-WINDOWS-ORDINAL-DEPTH.md) distinguishes null Gram from null coupling; [Ramanujan's signed critical group layers](https://github.com/eliottcassidy2000/math/blob/d6130663c36966f79d1f543ac772f9669e74f989/05-knowledge/results/moore57_signed_critical_group_layers_20261210.md) motivates retaining nondegenerate pairing. Our prior residual opposition work also keeps both endpoint eigenspaces. Exact numerical checks: 43848²=1044·1841616, 4959 mod15=9, and all multiplicity relations above. No Moore existence/disproof or minimum-codeword existence is claimed.
