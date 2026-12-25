# S157: exact all-length path/cycle covariance by even-run contraction

Chronological receipt 86/5413, index 887, opus 2026-03-22 S157 [actual archive](https://github.com/eliottcassidy2000/math/commit/dbaa4af3c8b823cda9ec7ab194d9b4a28e6374f8). Read source sequences_formulas_s157.py and saved output. The output's n=5 correction histogram 480,360,144,40 is consistent with 2c5, but the prose that only PoS score class has correction is false: (1,1,2,3,3) has correction 2 and regular (2,2,2,2,2) correction 4. The base 1+Σ k² is not the H of the regular tournament; one subtracts S₂ and adds cycle and packing terms. Source's n=6 actual H maximum is 45, not 189 (the latter is a later size). This pass extends the score part to the full path/cycle covariance, rather than redoing preceding cycle census.

Let orientations of K_n be independent fair bits, H count directed Hamilton paths, c_k count directed simple cycles of length k up to cyclic rotation, 3<=k<=n, μ=n!/2^(n−1). Then

Cov(H,c_k)/μ = 2^(-k) Σ_(r=1..floor((k−1)/2)) Σ_(c=1..r)
  binom(r−1,c−1) binom(n−2r,c) binom(n−2r−c,k−2r−c) (k−2r−1)! 2^c.

In particular Cov(H,c3)/μ=(n−2)/4, and Var(c3)=3 binom(n,3)/16, so the exact least-squares coefficient of c3 in H is 8μ/[n(n−1)]. This is a linear projection, not the conditional expectation on the full score sequence or evidence of a Hamilton maximum.

Proof. By label symmetry, size-biasing uniform tournaments by H is precisely conditioning on all edges of one fixed Hamilton order 1→2→...→n. Thus Cov(H,c_k)/μ equals the difference of the conditional and unconditional means of c_k. For each directed k-cycle C in the complete bidirected graph, conditional probability it occurs is 2^(-k) times the product over shared path edges of (1+sign_C(e)), with sign +1 for forward and −1 for reverse. Expand; the empty term yields the unconditional mean. A selected path-edge subset F must have runs of consecutive edges. A k-cycle containing F as an undirected subgraph traverses every run contiguously in one of two directions, independently. For any run of odd length its reversal changes the monomial sign, hence cancellation; only runs of even length survive and all their signed products are +1.

Write their total length 2r and number c. The even lengths have binom(r−1,c−1) positive compositions after halving. These runs fit in n−1 path edges with a mandatory separating absent edge, giving binom(n−2r,c) placements. They occupy 2r+c vertices, and the cycle selects k−2r−c further vertices among n−2r−c. Contract each run to its oriented block; there are k−2r blocks, hence (k−2r−1)! cyclic orders and 2^c choices of run directions. When k−2r=1 there is only one spanning run, closed by its last-to-first edge, valid since k>=3, and the same formula with 0! is correct. This proves the sum. Distinct triangle indicators are independent even when sharing one arc, by conditioning on that arc; their variance is 3/16 per triangle. Substitute k=3 to obtain the linear regression coefficient.

The shared-path spectrum in [the all-order Walsh forest theorem](https://github.com/eliottcassidy2000/math/commit/303f028595ff2aa44b4f64b585e5b8e8acab59e6) explains the exact selection: here a single marked cycle uses that forest, and contracting the runs determines its entire cross-covariance. Compare [even-occupancy runs in abelian two-group shore listings](https://github.com/eliottcassidy2000/math/commit/077b68192e745a371c44b881534400b8dfc2599b): parity survives a projection, although there it is a translation invariant and here a signed cancellation. [Reflected contraction of binary matrix tilings](https://github.com/eliottcassidy2000/math/commit/6bd96bd98291163aaede1303b3d333abf4eb9f4f) provides the related distinction between an open run (independent reversal) and closing a cycle (fixed boundary registration).

Exact full-cube enumeration n=3..6, 33,864 boards, every k including even lengths. Each row n,k,sum c_k,sum H*c_k, nonempty-correction numerator before scaling by 2^(-k):
3, 3, 2, 6, 2
4, 3, 64, 288, 4
4, 4, 24, 120, 4
5, 3, 2560, 24960, 6
5, 4, 1920, 20160, 12
5, 5, 768, 9120, 14
6, 3, 163840, 4423680, 8
6, 4, 184320, 5253120, 24
6, 5, 147456, 4515840, 52
6, 6, 61440, 2027520, 56

Replay algorithm: enumerate binary orientations lexicographically in upper-triangle edge order, compute H using dp[S,v]=Σ_(u∈S-v, u→v)dp[S-v,u] with dp[{v},v]=1, enumerate ordered k-tuples of distinct vertices with smallest vertex first, and count those with every cyclic arc present. Accumulate the two integer columns. For N=2^binom(n,2) boards, predicted sum H*c_k is N*n!/2^(n−1+k) times [binom(n,k)(k−1)! + correction numerator]. All 10 checks agree exactly.

The formula is for uniform orientations, unlike a fixed-degree or fixed-isomorphism sampling model. It does not settle Chan–Pak or a fixed-board Hamilton extremum.
