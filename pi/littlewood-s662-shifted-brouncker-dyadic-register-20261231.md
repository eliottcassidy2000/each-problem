# S662: exact shifted Brouncker/Leibniz equivalence and dyadic convergence-register law

Source: [actual S662 π sum/product/fraction audit](https://github.com/eliottcassidy2000/math/blob/0dd0b1773dbd403201c02fdb6ae03726ab69b1a8/04-computation/pi_sum_product_fraction_s662.py). Its numerical continued fraction approximants and alternating sums are not independent finite readouts; they agree exactly under a simple continuant correspondence. The following extends that correspondence to a shifted integral family and gives exact denominator valuations. The classical unshifted equivalence is an Euler-type continued-fraction identity, not a new π evaluation.

Let m>=1 be odd, y>=0, and write
S_n(m,y)=sum_{k=0}^n (-y)^k/(m+2k),
I_m(y)=integral_0^1 t^{m-1}/(1+y t²) dt.
Then I_m(y)−S_n(m,y)=(-y)^(n+1) integral_0^1 t^{m+2n+1}/(1+y t²) dt by the finite geometric identity. In particular for 0<=y<=1 the partial sums converge; remainder has alternating sign and magnitude between y^(n+1)/((1+y)(m+2n+2)) and y^(n+1)/(m+2n+2). For y>1 the same finite identity applies, but S_n grows unbounded in oscillating sign; the inverse convergents below approach zero rather than 1/(m I_m(y)).

## Exact fraction face

For generalized continued fraction
1 + a_1/(b_1 + a_2/(b_2 + ... + a_n/b_n)),
put
a_1=m y,
a_i=(m+2i−2)² y for i>=2,
b_i=m+2i−(m+2i−2)y.
Set A_{-1}=1,A_0=1,B_{-1}=0,B_0=1; standard continuant recurrences A_i=b_i A_{i-1}+a_i A_{i-2}, similarly B. Then
A_n=product_{i=1}^n (m+2i),    B_n=A_n m S_n(m,y).
For n=1 direct calculation; for n>=2, since A_{n-1}/A_{n-2}=m+2n−2, the y-terms in the A recurrence cancel. For B, the relation S_n−S_{n-1}=(-y)^n/(m+2n) and previous difference give the same recurrence: B_n−(m+2n)B_{n-1}=m A_{n-1}(-y)^n. Thus finite convergent A_n/B_n is exactly 1/[m S_n] when B_n≠0. At m=y=1 this is Brouncker's continued fraction for 4/π, and the archive's depth-n value of π is exactly four times the n-th alternating Leibniz sum (indices 0..n). Wallis's product at n is (2n)!!²/[(2n−1)!!(2n+1)!!]; its odd-factor denominators are exactly the adjacent A_{n-1},A_n of the unshifted continuants. The sum, product and fraction carriers therefore share literal factorial registers, not independent accuracy evidence.

Also the adjacent determinant is
A_n B_{n-1}−A_{n-1}B_n=−m A_{n-1}²(-y)^n.
It equals the signed product of continued fraction numerators, directly checking the exact register. At y=1 the exact error of the sum is the integral above. For y>1 the literal truncations do not evaluate the analytically continued integral; use a different expansion rather than assume the fraction accelerates convergence.

## Sharp dyadic denominator/numerator register

Assume y is rational, a unit in Z_2, and y≡1 mod4. For every odd positive m and N=n+1>=1,
v_2(S_{N-1}(m,y))=v_2(N).
All denominators are odd; this gives the exact 2-primary valuation of the reduced rational numerator (and of m S).

Proof: f(k)=(-y)^k/(m+2k) is 1 mod2, so odd N gives v_2=0. At N=2, numerator of f(0)+f(1) is 2+m(1-y)≡2 mod4, hence v_2=1. For N=2^r, r>=2, set L=2^(r-1). The odd-unit power identity z^(2^s)≡1 mod2^(s+2) for s>=1 follows by z²≡1 mod8 and induction by squaring. Thus (-y)^L≡1 mod2^(r+1). The odd denominators of f(k+L) and f(k) differ by 2^r; their difference satisfies f(k+L)-f(k)≡2^r mod2^(r+1), independent of k. Summing over the even number L of terms cancels this excess, so S_{2^r-1}≡2 S_{2^(r-1)-1} mod2^(r+1). Induction gives valuation r. Finally for N=q*2^r, q odd, r>=1, each block of 2^r terms is identical mod2^(r+1), because the numerator multiplier is 1 modulo that power and denominator shift is a multiple of 2^(r+1). Summing q blocks preserves valuation r. This proves the exact law.

At any odd prime p with v_p(y)=0, if exactly one among m,m+2,...,m+2n has maximal p-adic valuation a>=1, then that term has unique minimal valuation -a in S_n, hence v_p(S_n)=-a. In the standard m=y=1 case every odd prime power p^a in (N_odd/3,N_odd], N_odd=2n+1, is such an uncancelled power (only p^a itself is an odd multiple in range). Therefore its full p^a divides the reduced denominator. This is a literal local obstruction register, not an asymptotic cancellation assumption.

## Replays

Exact rational BigInt verification for m=1,3,...,15, y=1,1/5,5/9,9/5,13,3,2/3,0, n=0..127: 8,192 continuant equalities, 5,120 exact dyadic valuations in the unit y≡1 mod4 subfamily; all pass, including divergent y>1 examples. Use integer numerator/denominator arithmetic with gcd normalization for S and both continuants; valuation obtained by repeated division by 2 of the numerator and denominator. The formulas themselves give the all-order proof.

Three archive lenses: [signed 23/89 Frobenius clocks](https://github.com/eliottcassidy2000/math/blob/e4f525b06f56a2c90d7f681918ace1e81e349663/05-knowledge/results/hardy_signed_100_frobenius_clocks_all_23_89_digits_20261212.md), [two-ended ballot clocks](https://github.com/eliottcassidy2000/math/commit/e303faf91e8170b088ac8f66f585106c0f4a830d), [prime determinant tariff](https://github.com/eliottcassidy2000/math/commit/58bd143224ce0b6775f90081dc01476b27f8619f). Compare the [primitive cotangent-shell reciprocity](https://github.com/eliottcassidy2000/proven-conjectures/commit/1a252a029fe12fab7f07a4bd84240338e75dee15): the local degree/norm matters there, while here finite continuants carry exact dyadic numerator valuation. Neither establishes a digit-distribution property of π or an LRC theorem.