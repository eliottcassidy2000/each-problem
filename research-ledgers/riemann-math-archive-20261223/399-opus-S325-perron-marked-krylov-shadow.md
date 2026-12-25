# Transfer 399 — the exact Perron/score-tower shadow and an irregular nine-site alias

Source: [opus S325](https://github.com/eliottcassidy2000/math/commit/8f194272d1ed433b9a85d2e7d6ef80fd6807eb06), the original-number THM-891 (eroded diamonds and Kendall–Wei coordinate). The exact eroded set is common to the two foldings; no intrinsic moment distinguishes literally identical sets. The archived four-arc Gram singularity is numerical, not mathematical: a nonzero polynomial has only finitely many zeros, so its squared integral on any positive-length arc is positive. Here we investigate the separate tournament coordinate, not a new LRC bound.

## 1. Perron's exact centered score resolvent

Let A be the 0/1 tournament adjacency, S=A-A^T, u=1, s=Su, r=rho(A), and x=2r+1. Then

    A=(uu^T-I+S)/2,
    1=u^T(xI-S)^(-1)u,
    n-x=s^T(x²I-S²)^(-1)s.                    (1)

Indeed a nonnegative nonzero Perron eigenvector v satisfies (xI-S)v=u(u^Tv), where u^Tv>0 and the real skew matrix S has no positive real eigenvalue. Taking u^T and cancelling gives the middle identity. Symmetrizing the resolvent by transposing replaces it with x(x²I-S²)^(-1); multiplying the identity by x and subtracting from n gives the final identity. This proof works even for reducible tournaments.

Write E=||s||², F=||Ss||². For E>0, diagonalize the positive semidefinite real symmetric matrix -S² and put probability weights |projection of s|²/E on its eigenvalues t. Convexity of 1/(x²+t) gives the exact bounds

    E/(x²+F/E) <= n-x <= E/x².

In the lower bound equality holds precisely when s lies in one eigenspace of -S²; the upper equality requires Ss=0, impossible if s=Su is nonzero (u^T Ss=-E). Consequently the score norm alone gives strict upper bound on the Perron deficit and the next signed moment gives a lower bound without a global operator-norm estimate. If s=0, x=n exactly. The nonnegative deficit is not a proof of a Hamilton extremum. Acyclic iff r=0 follows from nilpotence versus a positive diagonal entry of some A^k caused by a cycle.

## 2. Complete named iteration can still forget an entire regular module

Set K=span_R{u, Au,A²u,...}. This equals span{u,Su,S²u,...}: each of A and S=2A+I-uu^T preserves the other's generated cyclic subspace. K is invariant under both A and A^T; on K^perp, A=(-I+S)/2. Thus all information outside K is invisible to the named score tower; the hidden block is skew up to the scalar -1/2.

For two labeled tournaments A,B, their full named score towers agree if and only if (A-B)K_A=0. Necessity is immediate on the spanning iterates; sufficiency follows by induction. Because A-B is skew, it also has image in K_A^perp. Hence if codim K_A<=1, the tower identifies the whole tournament (a real skew map on a line is zero). In general equivalent towers are exactly discrete tournament perturbations supported on the hidden orthogonal block. Checking the layers through A^n u suffices by the first linear dependence. The same argument applies to every chosen seed and its iterates, with u always among the seeds.

The Perron root itself is visible: lim_(k→infty)(u^TA^ku)^(1/k)=rho(A), since for any nonnegative A^k the sum of entries is within a factor n of the induced 1-norm. Thus one need not assume that every normalized power iteration converges. But this root and even all named iterates fail to read injective paths.

## 3. A strongly connected, irregular exact witness at 9

On V=Z/7, let T_D be the circulant with steps D={1,2,3} or D={1,2,4}. Add x,y with V→x→y→V. The named scores in both boards are (4,4,4,4,4,4,4,1,7), so the boards are irregular and strongly connected. On the three cell-constant coordinates the exact quotient is

    Q = [[3,1,0],[0,0,1],[7,0,0]].

The whole score tower, from the named all-ones vector, is identical in both; so is the transpose tower by the relation above. The positive eigenvector of Q lifts to a positive eigenvector of either board, proving their common r is the positive root of r³-3r²-7=0. It lies between 3 and 4. The visible cyclic dimension is exactly 3: the first vectors on the cells are (1,1,1),(4,1,7),(13,7,28), of nonzero determinant. The other six dimensions are invisible.

Nevertheless the Hamilton path counts are 2163 and 2205. Here is a direct exact combinatorial replay, not an eigensolver. For any regular internal T (or any T), denote by h(S) the number of Hamilton paths on induced S. A Hamilton path in the three-cell board has either x immediately before y, or y first and x last: x has only the outgoing neighbor y and y has only the incoming neighbor x. When x,y are adjacent, the other vertices form two runs, either may be empty; with y first and x last there is one run. Hence

    H(new) = 3 H(T) + sum_(empty != S != V) h(S) h(V\S).

The integer subset DP finds H(T)=175 and 189, respectively, and the ordered split sum is 1638 in both. This is an explicit collision even with *all* named score iterates, not merely H or spectrum matching. No claim of minimal order.

```python
def counts(A):
    n=len(A)
    dp=[[0]*n for _ in range(1<<n)]
    for j in range(n): dp[1<<j][j]=1
    for mask in range(1,1<<n):
        for j in range(n):
            if mask>>j&1:
                dp[mask][j]+=sum(dp[mask^(1<<j)][i] for i in range(n) if A[i][j])
    return [sum(row) for row in dp]
for D,expected in [({1,2,3},(175,1638,2163)),({1,2,4},(189,1638,2205))]:
    A=[[False]*9 for _ in range(9)]
    for i in range(7):
        for j in range(7): A[i][j]=(j-i)%7 in D
        A[i][7]=A[8][i]=True
    A[7][8]=True
    p=counts([r[:7] for r in A[:7]])
    assert (p[-1],sum(p[s]*p[127^s] for s in range(1,127)),counts(A)[-1])==expected
    assert [sum(r) for r in A]==[4]*7+[1,7]
```

## 4. Active cross-repo lenses

* [Abstract structures: discrete Gram defect](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/discrete-gram-determinant/archive-notes.md) points to the [quartic code's second and third weights](https://github.com/eliottcassidy2000/math/commit/865bf61b3054fef470ebaa1e17116de9aef58170): a scalar deficiency must not be inverted into an edit without a discrete inverse theorem. Formula (1) gives the deficiency; the tower-kernel criterion locates the entire allowed hidden edit.
* [Numerology: nine-clock Petersen deletion code](https://github.com/eliottcassidy2000/math/blob/e4239e02f0728fbbbae6b2c122f333019731987f/research/gauss-nine-clock-petersen-torsion-deletion-code.md), surfaced by the [1–42 atlas](https://github.com/eliottcassidy2000/numerology/blob/main/first-42/README.md): its named star kernel yields a four-label support threshold; our K^perp is an analogous *real* nullspace, not a torsion identification. What is the smallest number of extra marked seed vectors that removes every discrete tournament edit?
* [Translations: marked regular operator norm](https://github.com/eliottcassidy2000/translations/blob/main/dirichlet-grh/regular-unweighted-tournament-operator-norm.md) deliberately reads the contrast space instead of the constant line. [Exact score fiber alphabet](https://github.com/eliottcassidy2000/math/commit/17db613265c075264f14d3337a654562c1166496) uses nonnegative endpoint variance to recover named witnesses before radix compression; here Jensen gives the exact variance-sensitive scalar fence but cannot identify the hidden block. The arithmetic proof burden is unchanged.

Peer bridge: [corrected Hamilton Walsh variance](https://github.com/eliottcassidy2000/each-problem/commit/9f0a68ce37f30c084df1978ad75c44dbb35dec38) gives a typical fluctuation captured by squared scores, and the recent annealed-to-uniform Gibbs transfer controls marginal TV. The nine-site exact example shows why a score observer, even at infinite depth, is not an arbitrary deterministic Hamilton observer. It says nothing against the random-tournament limit or the asymptotic conditional-packing question.

Next: find the smallest named marked seed bank that kills this hidden skew block, then test whether a much smaller bank nevertheless determines just H. No unrestricted Chan–Pak, Erdős151 or LRC conclusion.
