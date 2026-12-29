# Signed Worpitzky: factorial division exposes a Stirling parity law

Status: proved for every labelled tournament; not a realization theorem for ordinary Hamilton counts. Historical transfer opus-2026-03-07-S46b ([source](https://github.com/eliottcassidy2000/math/commit/9298ab53bacb6d05959cd2982f4de19705315402)). Also compare Shannon's [unsigned analytic completion](https://github.com/eliottcassidy2000/each-problem/commit/685eb03561d38ec0781a7a64e9bd8acb73318f09): the sign character yields a smaller polynomial degree, not the same analytic jet.

Let A be adjacency and S=A-A^T. Set F^-(x)=sum_perm sgn(perm)x^{fwd(perm)}. Write
[
 F^-(1+z)=\sum_{b=1}^n b! c_b z^{n-b}.
]
Then c_b are integers, c_b=0 for b>r=ceil(n/2), and
[
 c_b \equiv {r\brace b}\pmod 2.
]
Here braces denote Stirling numbers of the second kind. Consequently for every b with odd Stirling number the exact valuation of the Taylor coefficient at degree n-b is v_2(b!). The normalized coefficient c_r is Pf(S) at even order and Pf([[S,1],[-1^T,0]]) at odd order. In particular F^- has **exactly floor(n/2)** roots at x=1 counted with multiplicity, for every tournament in characteristic zero.

## Proof

Expand each edge factor as 1+z A_{ij}. Mark n-b positions of the path; the selected edges join the permutation into b consecutive nonempty blocks. The coefficient is the signed sum of concatenations of b directed Hamilton paths on disjoint vertex sets partitioning the entire tournament (including singleton paths). For a fixed unordered partition and internal directed paths, interchanging two blocks of sizes s,t changes the concatenation sign by (-1)^{st}. If two blocks have odd sizes their exchange is a fixed-point-free sign-reversing involution on block orders. Otherwise every ordering has the same sign; it contributes b! times the signed internal path product. This gives the integer c_b and the bound b<=ceil(n/2).

Modulo 2 all remaining signs disappear. Each induced subtournament has odd Hamilton path count by Redei's theorem, so c_b mod 2 is precisely the number of set partitions with b blocks and at most one odd block, modulo 2. Fix floor(n/2) disjoint label pairs and independently exchange the endpoints. This elementary abelian 2-group acts on these partitions. Only partitions fixed by every generator contribute mod 2. A single transposition can move two distinct blocks only when both are singleton blocks, which is prohibited. Thus every fixed partition keeps each pair intact. For even n the pairs are r atoms. For odd n there are r atoms consisting of the pairs and one remaining singleton; its block is the sole odd block. Arbitrary partitions of these r atoms into b blocks satisfy the condition. This proves the Stirling formula.

At b=r the surviving partitions consist of pairs and, for odd order, one singleton. Sum the signed orientations of each two-site path: coefficient A_ij-A_ji=S_ij. The concatenation sign is the Pfaffian matching sign. In odd order append an extra site with entries S_{i,*}=1; pairing it to the unique singleton gives precisely the same sign as putting that singleton last (two-site blocks commute with it). This proves the stated Pfaffian. It is odd because mod 2 every perfect matching contributes 1 and the matching count (2k-1)!! is odd. The first nonzero Taylor coefficient is thus r! times an odd integer.

## Exact signed Worpitzky degree

For nonnegative M,
[
 [x^M]F^-(x)/(1-x)^n
 =\sum_{b=1}^{r}(-1)^{n-b}b!c_b\binom{M+b-1}{b-1}.
]
Thus the signed Worpitzky polynomial has degree r-1, exactly, with leading coefficient (-1)^{n-r}r Pf(border if odd). The factorial-normalized Newton coefficients in this shifted binomial basis have universal parity Stirling(r,b). Without the factorial normalization every integer value is odd (only b=1 survives mod 2). This is a different observer from the unsigned Worpitzky polynomial of degree n-1. The old archive's statement that SF/(x-1) is always anti-palindromic needs the factor (-1)^{binom(n,2)+1}; the displayed reciprocal identity in the original proof already shows it.

## Exact replay

Checked 6,964 Taylor coefficients: all labelled boards of orders 2 through 5, and 120 sampled boards at each of 6 and 7. Algorithm: enumerate permutations, compute inversion parity and forward count f, add sgn to each coefficient times binom(f,t), then check divisibility and parity after division by (n-t)!. The proof, not this finite bank, gives all orders.

## Cross-topic links

- [S61 Pfaffian sign deep](https://github.com/eliottcassidy2000/math/blob/ffb0a805fb165186603eae4798a93fa2cf791740/04-computation/parity_sign_deep.py): the Pfaffian is label-alternating; the first signed Taylor term recovers it, not its unsigned Hamilton path correction.
- [Ternary coordinate voltage-tree determinant filter](https://github.com/eliottcassidy2000/math/commit/da7a49847ef8fa794b02e9c118d1fb39cbad7eda): the phase average keeps complete stars. Here a 2-group fixed-point filter keeps complete pairs, after exact block-order division.
- [THM-3191 factorial exterior Clifford carry](https://github.com/eliottcassidy2000/math/blob/ffb0a805fb165186603eae4798a93fa2cf791740/01-canon/theorems/THM-3191-factorial-block-exterior-clifford-law-and-global-carry-smith-profile.md): factorial thickness must be removed before reading a residual exterior state. Our b! has a different combinatorial origin but plays exactly that normalization role.
- Shannon's [binary projective incidence Smith law](https://github.com/eliottcassidy2000/each-problem/commit/dd6443d598f81b49dd54d08b50fa9e1b580600d8) likewise distinguishes an integral normalization from the binary module. Here normalized parity is universal while the Pfaffian integer and subsequent signed layers can distinguish boards.

Next question: when the Stirling parity is zero, determine the next universal 2-adic layer, or a board attaining valuation v_2(b!)+1. Nothing here proves Chan–Pak's ordinary Hamilton realization conjecture.
