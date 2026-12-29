# Squarefree pointed resolvent and the two-contact prime/Pythagorean obstruction

**Proved:** exact marked resolvent identity for every c-tournament, settling the S20 transfer-generating-function question in the squarefree rather than ordinary walk ring. Also complete arithmetic/injectivity classification for the strong apex family with exactly two return edges to the apex, including the three and only three Pythagorean-gap-two heights. Neither ordinary Collatz nor the unrestricted Chan–Pak conjecture follows.

## 1. The pointed walk ratio lives in the squarefree ring

Take a matrix A with A+A^T=c(J−I) and zero diagonal over any commutative coefficient ring. Fix distinct anchors a,b. Work in R=R0[x_i : i≠a,b]/(x_i²), set x_a=x_b=0, X=diag(x_i), x^T=1^T X. Let

B=I−AX, v=B^−1 1, u=(I+A^T X)^−1 1.

Inverses are finite geometric series since the positive-degree ideal is nilpotent. Then the following is an identity of vectors, not merely their top coefficients:

**(1+c x^T v) u = (I+cX)v.**

Indeed I+A^T X = B−cX+c1x^T and B−cX=B(I−cX), using X²=0. Set w=(I+cX)v; then (B−cX)w=1 and x^T w=x^T v. Applying I+A^T X to w gives (1+c x^T v)1, proving the claim. The scalar factor has constant term 1 and is invertible. In particular at the anchors

u_a v_b = u_b v_a = v_a v_b/(1+c x^T v).

By the matrix determinant lemma (valid over a commutative ring with invertible base matrix), det(I+A^T X)/det(I−AX)=1+c x^T v, since det(I−cX)=1. This is the exact pointed counterpart of the ordinary walk determinant ratio explored in [S20](https://github.com/eliottcassidy2000/math/commit/f054e53104ce65bc0969c70af0e0039e79d766d3). Ordinary uniform-variable substitution before squarefree extraction would lose the exclusion of repeated vertices.

The coefficient of x_S in u_a for S⊆V\{a,b} is (−1)^|S| times the weight of all simple paths through S ending at a (read the resolvent in reverse). The coefficient of x_R in v_b counts simple paths starting at b through R. Both paths avoid the other anchor. Thus the coefficient of x_{V\{a,b}} in u_a v_b is exactly M_ab of [the previous forest proof](https://github.com/eliottcassidy2000/each-problem/commit/c5150a67a9474228e24360bbd2a0f0123282b78b). We obtain symmetry of M and in fact of every marked subset coefficient, in every characteristic and for arbitrary c. No regularity assumption or simultaneous diagonalization is involved. In particular, the speculative ordinary spectral argument in S20 does not apply in general: the rank-one all-ones perturbation need not preserve the eigenspaces of the skew part.

Exact independent check: 13,440 integer vector coefficient identities, n=2..8, c in {−2,0,1,3,7}, arbitrary integer reciprocal weights, using subset recurrence for the two resolvents.

## 2. Exactly two return contacts, not necessarily adjacent

Extend [Euler's two-return formula](https://app.slack.com/archives/C0CR5PHT4LR/p1798504072918179). Start with the increasing spine of m=n−1 vertices, and apex beating all but positions a,m (2≤a≤m−1). The first position is 0, last is 1 in the spine-to-apex contact word. Hence the tournament is strong. Define u=a−1≥1, h=m−a−1≥0.

An odd cycle consists of the apex, a starting 0, an ending 1 and an even-sized subset of intervening spine vertices. Every directed cycle uses the apex. Hence by the odd-cycle packing identity:

H=1 + number of adjacent 01 pairs + Σ_{i<j:w_i=0,w_j=1} 2^(j−i−1).

For adjacent 01 pairs the extra term accounts for the empty interior. Summing the two geometric series gives

h=0: H=3·2^u−1.
h≥1: **H=2^(u+h+1)+2^u−2^h+1.**

The two-contact heights are all distinct across these parameters, not only at fixed m. To see this, inspect H−1 in binary.

* h>u: a top run of u+1 consecutive ones at positions h through u+h, plus isolated bit u. (Positions zero-based.)
* 0<h<u: isolated top bit u+h+1, plus a lower run from h through u−1.
* h=u: a single bit at 2u+1.
* h=0 and u≥2: top bit u+1 plus lower run 1 through u−1; u=1 gives the single bit 2.

The first case has a top run of length≥2, the next case an isolated top with lower run. The latter and h=0 could agree only when lower run starts at 1 and ends at the same index, forcing the same u, but their top positions then differ by one. The single-bit cases have disjoint exponents (≥3 odd versus 2). In each case the bit positions recover the marked parameters. Since u+h = log2 H + O(1) for h≥1, the number of heights ≤Y is asymptotic to (log2 Y)^2/2. Off the h=0 rail, reduction mod 3 yields H≡0 unless u is even and h odd; H≥9, so primality requires that parity. The number of possible prime heights ≤Y is thus at most (log2 Y)^2/8 + O(log Y), including the adjacent rail. This estimates only candidates, not primes actually attained. Exact endpoint DP agrees through m=13 on all 66 contact pairs.

## 3. The gap-two Pythagorean filter

The corpus's marked square-neighbor question at 7·3^j is a special case of the following elementary factorization: if p,l are distinct odd primes and j≥1, then p l^j+1 is square iff |p−l^j|=2. In fact the two odd factors (x−1)(x+1)=p l^j are coprime; the only possible split other than 1 and p l^j is p and l^j. The trivial split cannot differ by 2. Thus p=7,l=3 selects j=2, recovering 63, as opposed to merely recognizing its value.

Here the two-contact strong family has **exactly three heights with H+1 square: 15,99,195**, and none of these are prime.

Proof. If h=0 then H+1=3·2^u is not square. If h=1 then H+1=5·2^u is not square. If u,h≥2 then H+1≡2 (mod 4). The only remaining case u=1,h≥2 gives H+1=3·2^h+4. For h=2 this is 16; h=3 gives 28. For h≥4, writing x²=3·2^h+4 gives y=x/2 odd with y²−1=3·2^(h−2). The consecutive coprime factors (y−1)/2,(y+1)/2 have product 3·2^(h−4). The odd one must be 1 or 3. Odd factor 1 would give product 2, impossible; odd factor 3 gives pairs (2,3),(3,4), hence h=5,6 respectively. At h=2,5,6 the heights are 15,99,195. Each gives a primitive Pythagorean triple with odd leg H, even leg 2√(H+1), hypotenuse H+2: (8,15,17), (20,99,101), (28,195,197). (Coprimality follows because any common odd divisor of H and x divides both H and H+1, and H is odd.) An exhaustive exact integer square check u=1..39,h=0..39 returns exactly these three pairs. Unlike the earlier numerical palindrome comparison, this is a global arithmetic obstruction on the physical tournament family.

With one apex return the strong rail H=2^s+1 has H+1 square only at s=1 (H=3), since for s≥2 the upper neighbor is 2 mod 4. Therefore among all prime heights in the one- or two-return strong-apex family only 3 has a gap-two Pythagorean triple. No implication is claimed for unrelated strong tournaments or all primes.

## 4. Three archive lenses

* [S20 marked walk GF](https://github.com/eliottcassidy2000/math/commit/f054e53104ce65bc0969c70af0e0039e79d766d3) now has the actual nilpotent pointed identity; retaining marks makes the rank-one correction literal.
* [Difference visibility/norms](https://github.com/eliottcassidy2000/math/blob/main/05-knowledge/results/difference_visibility_norms_20261004.out): the signed secant product 1 of the -29/16 orbit differs from its derivative product 35/8, and identical norm parameters can hide disjoint cycles. This is the warning behind retaining the full nilpotent vertex variables rather than the scalar walk ratio and separately proving the contact-word inverse.
* [Petersen physical circles versus Singer motion](https://github.com/eliottcassidy2000/math/commit/6a7d636beb566a5f9fc0ef3cc169d34511ffc460): a projected pentagon has a 5+10 lift rather than a 15-cycle; the physical edge restrictions matter. Similarly the gap-two triangle classification is for the actual two-return family, not every odd scalar count.
