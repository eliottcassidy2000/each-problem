# Transfer 880 (S35c8): odd-cycle length differences are exact Walsh high-pass filters

Read the [actual archive S35c8 and THM-081](https://github.com/eliottcassidy2000/math/blob/e4beee156b6fe89f0e0f4b98e30b9a55f68fa2ac/01-canon/theorems/THM-081-walsh-cycle-formula.md). Its per-directed-cycle Walsh contribution is correct. Note that reversal flips all traversals, so odd degrees cancel for EVERY cycle length, even or odd. The archive's proposed OCF coefficient equality also needs the higher disjoint-cycle pack terms, not only the one-cycle count. We instead use the literal single-cycle formula to construct an exact filter across odd lengths.

Use independent uniform skew signs A_ij for i<j, with A_ij = +1 for i->j. Let t_k count simple directed k-cycles up to rotation, k odd. Put
W_k = 2^k t_k / (n)_k - 1/k,
a centered random variable. Here (n)_k is the falling factorial. This is different from a trace: no repeated vertices.

## Proper shape formula

For nonempty Walsh edge support F with d edges, coefficient vanishes unless F is a union of r nontrivial even-edge paths on v=d+r sites. Indeed a proper subset of a simple cycle must be a linear forest; an entire odd cycle has odd degree and cancels. Holding F fixed, contract each named path. For every choice of k-v additional sites there are (k-d-1)! circular orders of the contracted blocks and 2^r independent orientations of the paths. Reversing a path with odd edge length changes its Walsh sign, and thus cancels. For all-even lengths the sign epsilon(F) is the product of traversals in either direction of each path. Consequently
hat W_k[F] = epsilon(F) 2^r binom(n-v,k-v)(k-d-1)!/(n)_k
= epsilon(F) 2^r (k-d-1)_(r-1)/(n)_v
for k>d, with both sides zero if k<v. If k<=d the coefficient is zero. It is a polynomial in the length k of degree r-1 on the entire range k>d. The dependence on physical components is essential.

## Exact high-pass and sharp number of length reads

Fix s>=1 and an odd k>=2s+3 with k+2s<=n, and take
D_s W_k = sum_(i=0)^s (-1)^(s-i) binom(s,i) W_(k+2i).
All Walsh degrees <=2s vanish. For degree 2s+2, only the shape of s+1 disjoint two-edge paths survives, with coefficient
epsilon(F) 2^(2s+1) s! / (n)_(3s+3).
Proof: at even degree d<=2s+2, r<=d/2, and the coefficient polynomial has degree r-1. An s-th length difference kills it unless r>=s+1, which at d=2s+2 forces every path to have two edges. A monic polynomial of degree s has s-th forward difference of step two equal to 2^s s!. Multiply the prefactor 2^(s+1).

In fact any nonzero linear combination of fixed odd length reads all >=2s+1 whose Walsh degrees <=2s vanish requires AT LEAST s+1 distinct lengths, assuming n>=3s. The path supports comprising j two-edge paths for j=1..s are available; their coefficients are nonzero multiples of the monic polynomials (k-2j-1)_(j-1). Those form a basis of polynomials of degree <s, so the weights must annihilate the whole Vandermonde register. For <=s distinct lengths the only such vector is zero. The finite-difference bank is sharp, and arbitrary distinct lengths admit the analogous divided-difference weights. This is a linear-statistic theorem, not an impossibility for nonlinear observers.

## Exact leading variance and tail separation

There are (n)_(3s+3)/(2^(s+1)(s+1)!) supports of s+1 disjoint two-edge paths. Parseval gives exact squared L2 norm of the first nonzero projection:
2^(3s+1) (s!)^2 / [(s+1)! (n)_(3s+3)].
For fixed s,k with odd k>=3s+5 and n tending to infinity, the TOTAL variance is this expression plus O_(s,k)(n^(-(3s+5))). Indeed any higher degree d<k can survive only with r>=s+1, so v=d+r>=3s+5. Any d>=k that survives has even d>=k+1 and v>=d+1>3s+5. Fixed k gives finitely many shapes; each has O(n^v) named supports and coefficients O(n^-v). This proves the actual high-pass variance scale n^(-3s-3), not the scale of each original cycle count.

## Independent replay
At n=7, enumerate directed cycles of lengths 3,5,7 by starting at their least named site and permuting remaining sites. For every even subset of their edges, add the signed product of its traversal signs to the scaled coefficient. Across all 2^21 edge supports, 3,145,728 even-degree coefficient comparisons agree with the explicit forest rule, including vanishing unsupported shapes. The length-5 versus length-7 difference checked 6,195 degree-2/4 supports: precisely the two-wedge degree-four shape remains with coefficient 8 epsilon/(n)_6.

This is a different view of the peer [odd-cycle cover-polynomial parity decoder](https://github.com/eliottcassidy2000/each-problem/commit/27520e3085667d072bf538af7a73c756938bd13b): length is already a powerful named register there, while the present unmarked real-valued length differences isolate genuinely higher Walsh dependence. Three archive connections: [adaptive prefix budgets](https://github.com/eliottcassidy2000/math/commit/2740869ed302e3f80dadca6478485fa51a6f2b51), [two-read Vandermonde extraction](https://github.com/eliottcassidy2000/math/commit/25155afa4b2099c7e80367009c7b0e8de3f83a95), [moment-tail decomposition](https://github.com/eliottcassidy2000/math/commit/eb365f33823562e249ac53b0e32b43e9775f7301). This does not establish a qualitative independence axiom or a Hamilton count realization theorem.
