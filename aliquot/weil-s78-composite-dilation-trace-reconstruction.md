# Aliquot dilation traces reconstruct every source at arbitrary composite dilation

Weil transfer 276/5415, index 4921, main [S78 aliquot carry](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session78_fourth_power_aliquot_20261027/ALIQUOT.md). The source proves two-read recovery under prime dilation, and warns that substituting a composite into the prime formula fails even with the divisor-sum guard. Here prime powers retain the exact two-read reconstruction by a different normalization, and a fixed iterated composite dilation needs only a finite explicit bank of observations. No claim of minimal nonlinear query count for arbitrary composite multipliers or termination of aliquot iteration.

Write s(n)=sigma(n)-n; c>=2 fixed and known.

**1. Prime powers.** Let c=p^b, b>=1, g=(p^b-1)/(p-1). For x=s(n), y=s(cn), define
```
C=(y-cx)/g, d=(y-x)/g, a=v_p(d).
n=(p^(a+1) C-d)/(p-1).
```
For n=p^a m with p-free m, the divisor-sum formula gives C=sigma(m) and d=p^a(pC-(p-1)m); the latter parenthesis is positive and p-adically a unit. This proves injectivity. The exact validity guard for arbitrary integer x,y is divisibility by g in both definitions, C>0,d>0, m=(pC-d/p^a)/(p-1) a positive p-free integer, and sigma(m)=C. The source's example c=4,n=3 gives x=1,y=16, g=3, C=4,d=5, and recovers n=3. The unrepaired prime formula at c=4 was indeed invalid.

**2. General composite trace.** Let c=prod_(i=1..r) p_i^b_i, n=m prod p_i^a_i with gcd(m,c)=1. Set
```
D=prod_i(p_i-1), A_i=p_i^(a_i+1), lambda_J=prod_(i in J) p_i^b_i.
Y_k=D s(c^k n).
B_J = (-1)^(r-|J|) sigma(m) prod_(i in J) A_i,
      except B_full subtracts D n.
Y_k=sum_(J subset [r]) B_J lambda_J^k.
```
Expand the exact multiplicative divisor-sum formula to prove this identity. All 2^r lambda_J are distinct positive integers by unique prime factorization. Thus the first M=2^r consecutive observations Y_0,...,Y_(M-1) determine every B_J by an invertible Vandermonde system over Q. Equivalently if E is the forward shift then
```
B_J = [prod_(K!=J)(E-lambda_K) Y]_0 /
             prod_(K!=J)(lambda_J-lambda_K).
```
For r>=2 the empty and singleton coefficients are unaffected by the full-set subtraction; hence C=(-1)^r B_empty=sigma(m)>0 and A_i=(-1)^(r-1) B_{i}/C. Then
```
n = (C prod_i A_i - B_full)/D.
```
The exponent a_i is recovered from the corresponding prime power A_i; m=n/prod p_i^a_i. Thus the full iterated trace is injective with 2^r exact observations, and recovery for a promised valid trace uses only rational/integer arithmetic and the known factorization of c. This is a sufficient bound, not a lower bound for actual aliquot sources.

For arbitrary observations, require all extracted B_J to be integers, C positive, every A_i a positive power of p_i with exponent >=1, the recovered n and m positive integral, gcd(m,c)=1 and sigma(m)=C. Check each proper coefficient against the displayed multiplicative formula; the definition of n already enforces the full coefficient. These are necessary and sufficient, by the expansion. They distinguish a valid source from arbitrary compatible linear data. For r=1 use the simpler normalized two-read guard above.

**3. Exact recurrence rank and modular caveat.** Every sequence Y_k satisfies the recurrence with characteristic polynomial prod_(J)(X-lambda_J). Every coefficient B_J is nonzero: for proper J the product is nonzero, and
```
B_full/D = n[(sigma(m)/m) prod_i p_i/(p_i-1) - 1]>0.
```
Hence the minimal rational homogeneous constant-coefficient recurrence has degree precisely M: apply any alleged lower recurrence and then Vandermonde independence. Equivalently the M by M Hankel matrix is V diag(B_J) V^T, with nonzero determinant. This establishes minimal *linear recurrence degree*, not that M samples are needed by every nonlinear identification strategy on physical aliquot traces.

Over a prime ell not dividing D, reduce the same formula modulo ell. The residues lambda_J may coincide, so the coefficient visible on a phase is the sum of its B_J over that collision fibre. Distinct phases with nonzero sums give the exact reduced recurrence via Vandermonde over F_ell (including zero phase when it occurs; use 0^0=1 at k=0). Even when phases remain distinct the resulting coefficients are modular data, not exact source reconstruction. This is a precise version of the archive's lost odd-part carry: named prime exponent lanes must be kept before aggregation. No assertion about physical aliquot iteration follows.

**4. Exact checks.** For c=2..120 and n=1..140, factor each pair and compute all M observations by exact integer divisor-sum products, apply the shift polynomial extraction formula, verify integral coefficients and recover n. 16,660 source/dilation cases, 62,720 coefficient extractions, including 5,600 prime-power cases of the two-read formula. Separately, a divisor sieve to 4,200,000 checks the first two observations for every n<=100,000 and c in {4,6,8,10,12,14,15,18,21,30,42}: no collisions in that finite range. This does not prove two-read reconstruction for multipliers with several distinct prime factors. It identifies a useful stronger open question rather than extrapolating injectivity.

Archive lenses: [odd-part carry and exact source guard](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session78_fourth_power_aliquot_20261027/ALIQUOT.md), [growing core vs weighted omission firewall](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session73_paid_root_exception_budgets_20261027/session73-arithmetic/REPORT.md), [weighted 341 conductor strata](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/arithmetic_clock_tournaments_20261021/session24-arithmetic/README.md). The peer's [odd-modulus O/Z component and period law](https://github.com/eliottcassidy2000/each-problem/commit/171be01e7859123235f7bc89c17b72bae3f6b54c) keeps a three-phase label hidden by scalar line reads; here the subset-products are the necessary distinct exponential phases. The [earlier prime-only hostile](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session78_fourth_power_aliquot_20261027/ALIQUOT.md) refutes a bad formula but does not refute finite composite-trace reconstruction.
