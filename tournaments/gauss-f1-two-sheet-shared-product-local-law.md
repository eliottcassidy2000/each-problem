# Two-sheet F1 joint local factors: the shared-product seam

Transfer Opus S91, [THM-5128](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/01-canon/theorems/THM-5128-f1-by-value-local-densities-first-order-class-law.md). The source gives separate marginal local factors. Here two different sheets read the *same* ordered word pair; their joint law is a pair of products, not a product of the two marginals.

For fixed s,t>=0, write a=2^s,b=2^t, and remove the common known sheet corrections: C=N_s+[s=0], D=N_t+[t=0]. The underlying formula is
    C=X+aY, D=X+bY,
    X=x(h1)x(h2), Y=y(h1)y(h2).
At fixed odd modulus m use the source's proved digit-cell equidistribution (B2,B4) and reflected product chart. First consider independent uniform state vectors in (Z/m)^2.

## 1. Exact joint kernel

For prime p and a!=b mod p, invert to X=(bC-aD)/(b-a), Y=(D-C)/(b-a). X,Y are independent products of two uniform scalars. Their common mass f(z) is (2p-1)/p² at zero, (p-1)/p² elsewhere. Therefore
    Pr(C=c,D=d)= f((bc-ad)/(b-a)) f((d-c)/(b-a)).
There are two named enhanced lines d=c and bc=ad, with one double-enhanced point (0,0). The marginal for either sheet is the rank-two bilinear law of THM-5128: 1/p + p^-2 (1[c=0]-1/p). The shared lines are invisible to that scalar bias. If a=b mod p the two outputs coincide exactly after the correction, not independently.

At prime power p^k define f_k(z) for v=v_p(z)<k by (v+1)(1-1/p)/p^k, and f_k(0)=(k+1-k/p)/p^k. Proof: partition the first scalar by valuation j; for j<k with j<=v the second has p^j solutions, while first-valuation mass is (1-1/p)p^-j; add the first-scalar-zero mass when z=0. Let l=min(k,v_p(b-a)). Then
    Pr(C=c,D=d)= sum_(Y mod p^k : (b-a)Y=d-c) f_k(Y) f_k(c-aY).
The sum is empty unless p^l divides d-c. If compatible it has p^l terms, and reduces to the product formula when l=0. For a=b mod p^k it is the exact diagonal law. CRT gives the product across prime-power components for uniform residues. With three or more sheets, all corrected logits lie on one affine line in the coefficient 2^s with the same X,Y. This is an exact shared-word register, not an independence assertion.

## 2. The actual fixed-sheet height limit

Fix s,t and odd modulus m. Among ordered word pairs with N_s<=H and H->infinity, the two residue vectors converge jointly to independent uniform states in (Z/m)^2. Here is a direct use of the source's digit-cell lemma that does not assume the two physical words have independent heights.

In binary octaves h_i in [2^(n_i-1),2^n_i), the state satisfies y~2^n_i, x/y in [1/2,1]. Thus N_s<=H forces n1+n2<=log2 H+O_s(1) and is automatic below log2 H-O_s(1). There are Theta_s(H log H) pairs (sum the complete octaves at a fixed admissible sum). For any fixed L, octave pairs with min(n1,n2)<=L have O_s(L H) pairs, negligible. Those with n1+n2<log2 H-K have O_s(2^-K H log H) pairs. Words equal to zero are likewise O_s(H).

On the remaining octaves partition each into cells with j leading and j trailing bits prescribed. The resulting chart in the scaled real word and radical-inverse coordinates consists of equal rectangles of mesh O(2^-j). The normalized height gate is, up to vanishing errors from (B3), a monotone smooth inequality U1 U2(2^s+rho1 rho2)<=constant on a bounded domain with U1,U2>=1/2 and rho_i in [1/2,1]. Its boundary passes through O_s(2^-j) proportion of cells (solve for U2; derivative bounds uniform on the remaining finite range of octave sums). The discarded boundary cells contribute O_s(2^-j H log H). All full included cells contain independent uniform residues of each word up to relative o(1) by (B2) while min(n1,n2) grows. For fixed j and K discard the small octaves, then let L grow; let j,K grow last. This proves the limiting joint uniform residue bank on the actual fixed-height samples. It uses no uniform-in-m mixing and makes no claim about microscopic collision correlations or a growing sheet range.

Consequently the exact joint kernels above are the limiting by-value laws under N_s<=H for the two *shared-word* outputs, including at every fixed odd prime power. This is different from the marginal prime-power result of the next archive session, and does not require assuming independence between different sheets' counts.

## Archive lenses
- [F1 by-value local densities](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/01-canon/theorems/THM-5128-f1-by-value-local-densities-first-order-class-law.md), rank-two marginal bias.
- [Separate zero-mode register](https://github.com/eliottcassidy2000/math/commit/ef15f82a6575f8c2ad51d8022699ca2365f4b06c), joint line identity is not determined by marginal zero.
- [CRT coordinate splitting](https://github.com/eliottcassidy2000/math/commit/a757bfbbfd7762b3a52615bde414203d767aeb23), p-adic determinant valuation prices the exact seam.
- [Shannon's shared size phase](https://github.com/eliottcassidy2000/each-problem/commit/14e7b044e7f953fcbe9741aa91f2323019c70fd0) similarly distinguishes marginal legal tuples from a joint physical address. No density of distinct H values follows.
