# Named differences d and 2d: exact two-state joint transfer

Status: proved for all finite abelian groups of odd order. This is a skew-set incidence law, not a homology result. It answers the joint question in the rotation thread following [the single-difference histogram](https://github.com/eliottcassidy2000/each-problem/commit/81966e7a031495b4783aea99e8820eaf3285226a) and [Cauchy's missing-difference law](https://github.com/eliottcassidy2000/each-problem/commit/6f65e16f94eb287ce2c50e7334703f304e556a7b).

Let S choose exactly one of each nonzero antipodal pair, x its indicator with x_0=0. I_j=|S intersect (S+jd)|, d nonzero of odd order l=2m+1, n=|G|, g=n/l. Put B(u,v)_{a,b}=u^b v^[a=b], a,b in {0,1}, so B=[[v,u],[1,uv]].

The unnormalized joint generating polynomial is
  C_m(u,v) [tr B(u,v)^l - tr B(-u,v)^l]^((g-1)/2),
where C_1=2; for m>=2,
  C_m=2 [1,u] B(u,v)^(m-2) [v,1]^T.
Divide by 2^((n-1)/2) for probabilities.

Proof. The d-translation cosets pair under negation, except the subgroup <d> itself, since G/<d> has odd order. On a pair, choose one arbitrary cyclic binary word a_i; the other is forced to be its reversed complement. The sum of I_j on the two cosets counts precisely equality at displacement j in a_i: every 11 on the first and 00 on the first contributes one. Let e_i=[a_i=a_(i+1)]. Cyclic consistency requires an even number of changes, equivalently an odd sum of e_i. Each such e word has exactly two lifts. Equality at distance two is [e_i=e_(i+1)]. The cyclic trace with B weights gives u^sum(e) v^sum(equal adjacent e). Subtracting its u-sign reversal selects odd sums and weights them by 2, exactly the lift count.

On the central subgroup write the free bits x_1,...,x_m; the opposite half is forced by x_(-i)=1-x_i. Let e_i=[x_i=x_(i+1)], i=1,...,m-1. Every such word has two lifts. I_1=sum e_i; I_2=sum_{i=1}^{m-2}[e_i=e_(i+1)]+1-e_(m-1). Indeed mirrored interior pairs contribute one if equal, the seam opposite zero contributes one if its last two bits differ, and pairs crossing through zero contribute zero (including the complementary pair straddling zero). At m=1 neither displacement contributes. The initial vector, B, and terminal vector above give exactly this open path. Distinct coset pairs and the central word have disjoint free antipodal choices, so their polynomials multiply. QED.

In particular, each paired orbit has I_1 and I_2 odd. The central I_2 parity is m-1+e_1 mod 2 (m>=2), even though each central marginal is Bin(m-1,1/2). Thus the joint read has a genuine boundary mark, rather than two independent copies of the original binomial law. Setting v=1 recovers the earlier histogram; setting u=1 gives the same marginal because 2 is invertible mod l. The exceptional l=3 has the exact diagonal I_1=I_2.

Replay: all skew sets on cyclic odd orders 3..21, every nonzero named direction: 36,868 set/direction pairs, 110 histograms. Independent literal autocorrelation agrees with coset multiplication. The general abelian statement follows from the orbit decomposition, not a cyclic-group extrapolation.

Archive connections: [cut/cycle chart](https://github.com/eliottcassidy2000/math/blob/484e61c81f70e3a2a9fbfed08d68f6807c394ff5/07-reflections/tournaments-and-even-graphs.md) motivates equality bits; [Jacobsthal path/cycle recurrence](https://github.com/eliottcassidy2000/math/commit/b84afeba39c2e1176522ec348463ce1393e2ee13) separates trace from endpoints; [signed 23/89 clocks](https://github.com/eliottcassidy2000/math/blob/e4f525b06f56a2c90d7f681918ace1e81e349663/05-knowledge/results/hardy_signed_100_frobenius_clocks_all_23_89_digits_20261212.md) motivates keeping named phases. A general pair d,e not sharing one cyclic orbit is not covered by this two-state reduction.

## Closed coefficients beyond the transfer (run-number law)

The peer's independent two-state derivations [Hardy](https://github.com/eliottcassidy2000/each-problem/commit/6892f89619caca0bf57facded04b9bd9d8a72844) and [Lagrange](https://github.com/eliottcassidy2000/math/commit/e8648f9e8b7d1f2e6d26e46a49ffe0006790ca60) agree. We can eliminate the transfer matrix entirely for individual coefficients.

For a paired l-cycle, let a=I_1 odd, b=I_2. Unless a=l (then b=l and coefficient 2), set r=(l-b)/2. The exact coefficient is
  2l/r * binom(a-1,r-1) * binom(l-a-1,r-1)
when r is a positive integer, and zero otherwise. There are r runs of ones and r runs of zeros in the cyclic e-word, because b counts equal adjacent contacts. Choose their positive compositions independently, mark a one-run beginning at one of l positions, then divide by r to forget this mark and multiply by two for the original x-lifts. In particular b ranges over l-2r, 1<=r<=min(a,l-a). No spectral computation is necessary.

For the central path let L=m-1, a=I_1, b=I_2. If a=0 then b=L and coefficient 2. Otherwise let d=L-b, r=ceil(d/2), z=L-a. The coefficient is
  2 binom(a-1,r-1) binom(z,r-1) if d odd,
  2 binom(a-1,r-1) binom(z,r) if d even.
All out-of-range binomial coefficients vanish; L=0 is the constant 2. Proof: append a terminal zero to the e-word. The number of changes is d, so there are r one-runs; odd d means the word starts1, even d starts0. The positive one-run lengths compose a. There are r-1 mandatory positive interior zero runs, with one more obligatory positive initial zero run when the word starts0. The terminal zero may be the appended zero alone. Stars and bars gives the formulas, with two original lifts. The named terminal condition is exactly why a cyclic composition formula would be wrong.

Conditional means from exchangeability within each fixed a:
 paired E[b|a]=[a(a-1)+(l-a)(l-a-1)]/(l-1);
 central E[b|a]=[a(a-1)+(L-a)^2]/L, L>=1.
For the central path its last zero-contact contributes (L-a)/L; the other L-1 contacts use the ordinary hypergeometric two-site law. Thus the two-dimensional histogram now reduces to a convolution of explicit binomial coefficients. This is complementary to [Fermat's first mixed moment parity-detection theorem](https://github.com/eliottcassidy2000/each-problem/commit/785c7bb8acdc2443653f493d215e9bc2b93a6a56).

Independent exact run-law check: all central and paired agreement words for odd l=3..19, 1053 conditional coefficient bins, including zero bins and constant controls. Every coefficient agrees. The all-order result is the composition argument, not extrapolation.
