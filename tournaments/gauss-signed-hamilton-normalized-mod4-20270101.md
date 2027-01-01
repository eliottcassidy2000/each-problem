# Normalized signed Hamilton sum modulo four: exact cycle and double-cycle register

2027-01-01. Extends Weil's sharp 2-adic content theorem (1398f2b8e422adc1459b662463d4bd7a57f45b8b), using its exact tangent-weighted physical pack transform. All results concern the signed sum S, not raw Hamilton H.

Let n>=3 be odd, r=floor(log2(n-1)), A=n-v2(n+1), B=n+1-r, g=min(A,B). Define C_j to be the number of directed simple j-cycles (cyclic rotations identified), zero outside odd j>=3 and j<=n; D_l the number of unordered vertex-disjoint pairs of directed odd cycles of total support l, likewise zero outside the feasible range.

## Exact formula

If n=2^(r+1)-1 is a Mersenne order, for EVERY tournament
 S/2^g = -1 mod 4.
In particular its 2-adic valuation is always exactly g, even on highly irregular boards.

At all other odd n (so r>=2), g=B and
 S/2^g =
 E - C_(n-2^r+2)
 + 2[C_(n-2^(r-1)+2) + C_(n-3*2^(r-1)+2) + D_(n-2^r+3)] mod 4,
where E=1 if v2(n+1)=r-1, E=2 if v2(n+1)=r-2, and E=0 otherwise.

The formula is literal: one named length modulo 4, two other lengths modulo 2, and one two-cycle packing total modulo 2. All higher pack counts disappear. A negative/too small or too large index means zero, not another wrap.

## Proof

For odd m, let tau_m=m![z^m]tanh z. The Bernoulli expansion gives
 tau_m/2^(m-v2(m+1)) = (2^(m+1)-1) (2B_(m+1)) / oddpart(m+1).
For every even j>=4, 2B_j=1 mod4 in the 2-adic integers. To prove it, base j=4 follows directly from B_4=-1/30, with 2B_2=1/3=3 mod4. Induct using the Bernoulli recurrence sum_{i=0}^j binom(j+1,i)B_i=0. Multiply by 2. The i=0,1 terms are 2 and -(j+1); the sum of all even binomial coefficients is 2^j. The prior even terms therefore add 2^j-1-(j+1)+2 binom(j+1,2) mod4, since only 2B_2 differs from 1. Thus (j+1)2B_j=1-2 binom(j+1,2)=1-j=j+1 mod4 (j even). Divide by the odd number j+1. It follows that the normalized tangent unit equals -oddpart(m+1) mod4 for m>=3 (odd units invert to themselves modulo 4); at m=1 it equals 1.

Weil's pack formula: a physical pack with c cycles of total support l contributes 2^(n+c-m) tau_m, where m=n-l+c is odd. Its valuation is n+c-v2(m+1); the empty term is tau_n. For any c>=1, m+1<=n-2c+1<=n-1, so c>=3 gives valuation at least B+2 and drops out modulo 4 after normalization.

Since 2^r+1<=n<=2^(r+1)-1, A<B only when n+1=2^(r+1), in which case B=A+2. All nonempty terms then vanish modulo 4 and the normalized empty tangent unit is -1. (There is no case B=A+1.) Otherwise g=B and the empty term enters at valuation gap A-B=r-1-v2(n+1). At gap zero n+1 must equal 3*2^(r-1); its tangent unit is -3=1 mod4. At gap one its contribution is 2 times any odd unit. Larger gaps vanish.

For c=1, valuation gap = r-v2(m+1). Gap zero requires m+1=2^r, hence l=n-2^r+2, and normalized unit -1 because r>=2. Gap one requires m+1=2^(r-1) or 3*2^(r-1), yielding the other two possible cycle lengths, each with coefficient 2 mod4. For c=2, valuation gap = 1+r-v2(m+1), so only m+1=2^r survives and gives coefficient 2, total support l=n-2^r+3. This proves the formula.

## Checks and examples
At n=5, r=2, E=1, formula is 1-C_3+2C_5 (pair support 4 impossible). At n=7 all tournaments have normalized residue 3 (g=4). At n=9, r=3, E=2 since v2(10)=1, so 2-C_3+2C_7; no feasible pair of support 4. At n=11 r=3 E=1, formula 1-C_5+2(C_9+D_6). In particular n=11 sees precisely disjoint triangle pairs in addition to single-cycle counts. At n=15 Mersenne all normalized signed sums again equal 3 mod4.

The result gives a family-wide exact modular residue rather than only attainability of minimum valuation. It does not determine raw H residues or solve Chan–Pak/P5.
