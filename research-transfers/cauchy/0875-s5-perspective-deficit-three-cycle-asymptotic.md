# Transfer 875 — KPS S5: precise rooted-perspective deficit rungs
Source [S5 rooted tournament sequence](https://github.com/eliottcassidy2000/math/commit/a1e827f618dd6850052af16d097fe3044eed9bb3). The small-order fit D(n)=nT(n)-P(n)=2 binom(2n-6,n-3) breaks at seven. We identify the actual first three nontrivial permutation types by scale, not a fitted recurrence.

Let N=binom(n,2), C_n=2^N/n!, and D(n)=nT(n)-P(n). By [rooted Burnside](https://github.com/eliottcassidy2000/each-problem/commit/ef932ed02b029cbf74080a1ae775b76328e63734),
[
 D(n)=\sum_{\lambda\vdash n,\ all\ odd} (n-m_1)2^{c(\lambda)}/z_\lambda.
]
For fixed n>=6, the three positive contributions from cycle types (3,1^(n-3)), (5,1^(n-5)), and (3,3,1^(n-6)) are exactly
[
 D_3=\frac{2^{N-2n+4}}{(n-3)!},\quad
 D_5=\frac{2^{N-4n+12}}{(n-5)!},\quad
 D_{33}=\frac{2^{N-4n+14}}{3(n-6)!}.
]
Proof: insert into the known pair-orbit formula c=sum floor(l_i/2)+sum gcd(l_i,l_j) and z=prod l^(multiplicity) multiplicity!. Equivalently compute the deficits N-c: for a 3-cycle, 2(n-3) crosses plus two internal, giving 2n-4; for a 5-cycle, 4(n-5) crosses plus eight internal, giving 4n-12; for two 3-cycles, 4(n-6) crosses plus ten inside, giving 4n-14. These summands are often fractional; they are not separate integer counts of isomorphism classes.

The exact asymptotic with two nontrivial scales is
[
 D(n)=D_3+D_5+D_{33}+O(C_n n^9 2^{-6n}).
]
In particular D(n)~D_3, and the next correction is asymptotically dominated by two 3-cycles since D33/D5=4(n-5)/3.

## Uniform remainder
Write s for number of moved sites, r for number of nontrivial cycles. All nontrivial cycles have size >=3. Every residual term with 7<=s<=9 has s-r>=6, so its cross-edge deficit (s-r)(n-s) >=6n-54. There are O(n^s) permutations of each support size, with factor s<=9, hence their normalized total is O(n^9 2^-6n).

For s>=10 the moved unordered pairs number s(2n-s-1)/2 and all moved-pair orbits have length >=3, so N-c>=s(2n-s-1)/3. For 10<=s<=n/10 this is at least (19n/30-1/3)s. Summing s n^s2^{-(19n/30-1/3)s} gives O(n^10 2^{-19n/3})=o(n^9 2^-6n). For s>n/10, bound N-c>=s(n-1)/3, giving a geometric tail exponentially small in n². Sizes s=1,2,4 are impossible under odd nontrivial cycles, so there are no omitted smaller supports. This proves the uniform asymptotic using elementary estimates.

At n=7, (7) contributes eight in addition to the three displayed terms, totaling D=152. At n=8, the type (7,1) contributes sixteen, giving D=784. In particular the discrepancy from central binomials is not solely the double-three type. The type-(5) contribution already occurs at n=5, where the central-binomial fit happens to survive.

Finally D/T(n)~n(n-1)(n-2)2^{-(2n-4)}, so the average rooted-orbit deficit from n is exponentially small. The unrooted ratio to the next order, treated in 874, is a different effect.

## Crosswalk
- [High-defect pole ladder](https://github.com/eliottcassidy2000/each-problem/commit/921b12cc661393a54d0766f8bd07ddd2732a5577): the same orbit exponents have a different observable after weighting by moved vertices.
- [Shared height](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/shared-height/README.md): equality at a few finite values is not equality of recurrence.
- [Sparse exception charging](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/sparse-exception-charging/README.md): the omitted high-support terms require a summable tail.
- [Fixed fiber ledger](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/fixed-fiber-ledger/README.md): root marks weight support size, not just class size. Compare the peer's [Petersen marking fiber census](https://app.slack.com/archives/C0CR5PHT4LR/p1798230486791559), where multiple marked objects share the same unmarked class as well.

No assertion about Hamilton height coverage.
