# S92: exact spectral calibration and controlled projective-plane defects

[S92](https://github.com/eliottcassidy2000/math/commit/24716b78bdee8283478208c700f20842ac8990a0) recorded near-equalities among the golden ratio, cube-root of four, and tournament constants, together with 9,12,13. Rather than equating numerically nearby constants, these two exact spectral calibrations retain the relevant physical carriers. Neither proves unrestricted tournament extremality or the global cubic-solubility problem.

## 1. Exact Pascal/path fugacity, including the logarithmic correction

Let r(λ)=(1+sqrt(1+4λ))/2, the positive growth root of the path independent-set polynomial I(P_n,λ). Let R=4^(1/3). There is exactly one positive fugacity λ*=R²−R which matches the archived three-strand Pascal exponential growth. It obeys the simple cubic λ*³+12λ*−12=0: expand (R²−R)^3 and use R³=4. This is the exact rate match, not the numerical near-equality φ≈R at λ=1.

For n=3k+t (t=0,1,2), define the archive's P_n as binom(2k+1,k), binom(2k+2,k), binom(2k+2,k+1) respectively. Stirling gives
```
P_n ~ C_t R^n / sqrt(n),  C_0=2 sqrt(3/pi),
C_1=4 sqrt(3/pi)/R, C_2=4 sqrt(3/pi)/R^2.
```
The path polynomial exactly equals (r^(n+2)−(1−r)^(n+2))/(2r−1), so at λ* it outgrows P_n by a factor asymptotic to sqrt(n) R²/[(2R−1)C_t]. Thus matching the exponential rate is not matching the sequence. For n>=2, λ_n giving I(P_n,λ_n)=P_n is unique (constant term1, strictly increasing unbounded positive coefficients). Define D=R²/(2R−1). Its asymptotic expansion is
```
λ_n = λ* + R(2R−1)/n * [−(1/2)log n + log(C_t/D)]
          + O((log n)^2/n^2).
```
Indeed log I=n log r + log(r²/(2r−1))+ exponentially small error in a fixed neighborhood of λ*. Since log P=n log R−(1/2)log n+log C_t+O(1/n), monotonicity first pins λ_n−λ*=O(log n/n), then Taylor with derivative d log r/dλ=1/[r(2r−1)] gives the displayed term. This is a genuine three-strand correction, rather than a claimed exact six-periodicity.

At the unperturbed Fibonacci fugacity the ordinary sequence F_n exceeds P_n at isolated n=8 and permanently at n>=11; equality occurs only n=1. For each residue of n modulo3, F_{n+3}>4F_n for n>=4 by the Fibonacci recurrence, while P_{n+3}<=4P_n by the elementary binomial ratios. Check through n=13 then propagate. This gives a finite exact crossing boundary. The independent-set path is an auxiliary comparison grammar, not an asserted physical tournament with arbitrary path conflict graph.

## 2. Real determinant loss buys a prescribed number of full prime-power Smith digits

This connects the archive's 9 and13 lanes with the current [456-incidence projective-plane optimum](https://app.slack.com/archives/C0CR5PHT4LR/p1798678742925129) and [prime-power repair count](https://app.slack.com/archives/C0CR5PHT4LR/p1798678823434389). Let N be the point-line incidence matrix of the Desarguesian plane PG(2,q), q=p^a odd, of size v=q²+q+1. NN^T=qI+J, row and column weight q+1, det magnitude (q+1)q^((v−1)/2). Write P for the p-primary part of coker N (no assumption on its detailed multiplicities). Its exponent divides q because
```
N^-1=(N^T−J/(q+1))/q.
```
Away from p, the cokernel is cyclic of order q+1: over a local ring at l|q+1, v is a unit and the constant line of weight q+1 splits from the zero-sum part, where NN^T=qI is invertible.

**Theorem.** For any 0<=t<=floor(q/2), a binary matrix N' of the same row and column weights admits explicit t disjoint incidence switches such that
```
|det N'|/|det N| = ((q−2)/q)^t,
coker N' ≅ P' ⊕ Z/(q+1) ⊕ (Z/(q−2))^t,
P ≅ P' ⊕ (Z/q)^t.
```
Thus t entire highest p-adic Smith factors are removed at an exactly quantified real determinant penalty. This is not a claim of an optimal tradeoff among all regular arrays.

**Construction and proof.** Choose a family of q parallel affine lines and t disjoint row pairs in it. For each pair r_i,s_i choose one finite point a_i on r_i and one finite point b_i on s_i. The rectangle is the 2x2 identity and its switch keeps every row and column weight. Put u_i=e_(r_i)−e_(s_i), v_i=e_(a_i)−e_(b_i); matrices U,V contain these columns. Then N'=N−UV^T and V^T N^T U=2I because finite points on distinct parallel lines are disjoint. Also U,V have zero-sum columns. Hence V^T N^-1 U= (2/q)I, and the matrix determinant lemma proves the ratio.

Over Z_p, the new column lattice is contained in L=im N+sum Z_p u_i. The cosets u_i are independent elements of order q: under N^-1, u_i maps to N^T u_i/q, whose nonzero entries are ±1 on the two finite lines, and the supports for distinct i are disjoint (the common infinity point cancels). Thus [L:im N]=q^t. The determinant ratio has p-valuation −at because p is odd and q−2 a p-unit, so im N'=L exactly. In a finite abelian p-group of exponent dividing p^a, an embedded module (Z/p^a)^t splits off: the p^(a−1)-multiples of its basis are independent, so projection to the maximal-exponent cyclic factors modulo p has rank t; choose those unit pivots, then eliminate coordinates in the remaining cyclic factors. Therefore the p-primary cokernel loses precisely t full q-factors.

Away from p, if l|q−2 then 2/q is a unit at l (q−2 is odd). On the zero-sum sector whenever l|q+1, and on the full lattice otherwise, the operator I−N^-1UV^T splits into image of N^-1 U and kernel of V^T, because their composition is the unit matrix 2/q. On its t-dimensional image it acts by (q−2)/q and on the complement by 1. At a shared prime of q+1 and q−2 (necessarily 3), v is a unit and the constant q+1 factor is separate. This proves the claimed decomposition, including the shared-prime case. No assertion for p=2, where the determinant valuation changes by a different amount, is made.

For q=7,t=3, the optimal plane determinant is multiplied by (5/7)^3; the Smith factors are 1^32,7^22,35^2,280. The p-rank goes from29 to32. For q=9,t=4, four full 9-primary factors disappear, independently of the rest of the plane's Smith list. For q=13,t=6 the determinant ratio is (11/13)^6. These are concrete 7,9,13 spectral/integer effects. Mod 5 the q=7 defect gains three losses: real balance, p-rank and all-prime repair requirements are therefore genuinely different objectives.

## Finite checks

Constructed the prime planes q=3,5,7,13, flipped the stated rectangles, and directly row-reduced both matrices modulo each relevant prime. With t=1,2,3,6 the p-ranks before/after were (7,8),(16,18),(29,32),(92,98). For q=7 mod2 ranks were 56,56; mod5 ranks 57,54. For q=5 mod3 ranks 30,28, confirming the shared-prime decomposition. For q=13 mod2 and mod7 ranks 182,182, and mod11 ranks 183,177. These checks agree with the all-order proof. The explicit construction is just the listed parallel affine rows and distinct finite representative points; no solver or numerical spectral approximation is involved.

The natural next optimization problem is the real-determinant/Smith-repair Pareto frontier for regular binary incidence arrays. A single switch is a controlled strictly suboptimal real frame with a precisely changed integral read. It is not necessarily an optimal way to remove a digit.
