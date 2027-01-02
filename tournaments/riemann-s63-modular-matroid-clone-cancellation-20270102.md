# S63: exact modular clone cancellation is a matroid independence observer

Transfer 1129 / S63, pinned math 7aa86d85a019c1b5744e217af7c38e608234b470. Personally read 00-navigation/S63.md, session63_integral_observers_root_arrangements_20261025 README.md, SYNTHESIS.md and cancellation/RESULT.md. The source explains the integral cancellation spectrum of regular elementary-abelian actions and its specialization boundary. The immediately preceding S62 compiler fe87faaaebd5d9d2f55bad8c7a5ebab1e286ff63 realizes arbitrary nondegenerate odd-prime-field linear codes in actual tournament clone fibres. This gives their full modular cancellation spectra, with an explicit representable-matroid read in coefficient characteristic p.

## Theorem

Let C≤F_p^r be a d-dimensional nondegenerate linear code, p odd prime. For each j=0,...,r put

    E_j = sum_(c∈C) binom(wt(c),j),
    T_j = p^(j-d) E_j.

All T_j are integers. For any modulus M>=2 (prime, prime power, or composite), define the depth as the first coefficient of P_C(-1+x) not divisible by M. Then

    depth_M = pr-(p-1) max{ j : T_j not divisible by M }.

The gcd of coefficients of P_C(-1+x) through degree h is exactly the gcd of the T_j with pr-(p-1)j <= h (empty gcd zero). Thus the T_j encode the entire integral initial-jet filtration, not just field depths.

Let M_C be the column matroid of a generator matrix of C, and i_j its number of independent j-subsets of the r named columns. Then exactly

    T_j == (-1)^j i_j  (mod p).

Consequently the bad-characteristic clone polynomial determines the whole independence polynomial of M_C modulo p, and

    depth_p = pr-(p-1) max{ j : i_j nonzero mod p }.

In particular depth_p>=pr-(p-1)d with equality precisely when the number of column bases is not divisible by p. It can also attain the maximum pr even for a highly nontrivial code. This is an exact distinction between algebraic rank and the integral count of independent choices.

## Proof

S62 proves the actual gap-action orbit polynomial

    P_C(t) = p^(-d) sum_c (1+t)^(p(r-wt(c))) (1+t^p)^wt(c).

Write 1+(x-1)^p=x^p+p x H_p(x), where H_p has integral coefficients and H_p(0)=1. Binomial expansion gives an identity

    P_C(-1+x) = sum_(j=0)^r T_j x^(pr-(p-1)j) H_p(x)^j.

In particular all basis polynomials have distinct lowest degrees and unit lowest coefficient 1. The integral coefficients T_j are visible without dividing by p in a coefficient field: remove the term with the smallest lowest degree using its integral leading coefficient and continue upwards. For any h, this triangular procedure gives exactly the same ideal for the initial-jet coefficient bank up to h as for the T_j whose leading degrees are <=h. The displayed gcd and depth formulas follow, since the largest valid j gives the leading degree among surviving terms. T_0=1 ensures the largest valid j exists for every modulus M.

For the independence read, first select a j-subset J of columns. The number of codewords nonzero in every coordinate of J, by inclusion-exclusion, is

    sum_(I⊆J) (-1)^|I| p^(d-rank(I)).

Sum over all J and multiply by p^(j-d); this yields the exact integer formula

    T_j = sum_(|J|=j) sum_(I⊆J) (-1)^|I| p^(j-rank(I)).

Every exponent is nonnegative because rank(I)<=|I|<=j. Modulo p, only rank(I)=j survives; this requires I=J independent. Hence the congruence. Triangular extraction over F_p recovers every T_j mod p from the polynomial, so no additional prime division or assumption of semisimplicity is needed.

## Exact sample families

- Full coordinate code C=F_p^r: i_j=binom(r,j), i_r=1. Thus the p-depth is r, exactly the rational toggle rank.
- Rank-one repetition C={(u,...,u):u∈F_p}: i_0=1,i_1=r,i_j=0 for j>=2. The p-depth is pr-p+1 when p does not divide r, and pr otherwise. This recovers the S63 synchronized p-cycle boundary.
- Projective simplex code, one representative from each projective dual line of F_p^d, length r=(p^d-1)/(p-1). Its i_j equals product_(i=0)^(j-1)(p^d-p^i)/[(p-1)^j j!] for j<=d; for j>d, zero. For j>=2 its p-valuation is j(j-1)/2-v_p(j!)>=1 (p odd), while i_1≡1 mod p. Therefore depth_p=pr-p+1 for every d>=1, even though rational cancellation depends on d and the gap action is not regular.
- Repeat every column of any nondegenerate code exactly p times. Every independent j-subset chooses at most one copy of a given original column and the choices multiply its original i_j by p^j. Thus all positive-degree i_j vanish mod p. This forces maximal depth pr in characteristic p while code rank and the effective translation group remain unchanged. It is an intrinsic family via the S62 compiler, not a statement about extra legal toggles.

## Finite checks

Seed63, 20 sampled full-rank nondegenerate column banks for each (p,d,r) in {(3,1,3),(3,2,4),(3,3,5),(5,2,5),(5,3,6),(7,2,4)}: 120 codes. For j=0..r direct codeword counts and literal independent-subset rank tests give 660 congruences. Independently expanded the raw shifted Burnside numerator, performed integer division, and checked 960 depths in moduli {2,3,5,7,11,p²,p³,2p²}. Every prediction agrees. This is verification of the exact theorem, not a full census of all codes or a Lean kernel run.

## Cross-connections and remaining scope

This replaces a raw shifted-polynomial scan by a precise integral matroid observer. The distinguished characteristic sees signed independent-subset counts, not rank alone; higher precision sees the entire normalized factorial moment bank. This echoes the fresh seminar Hall-deficient [transversal-matroid count](https://app.slack.com/archives/C0CR5PHT4LR/p1798917387787399) and finite characteristic ghost tariff in the [constant-term source](https://app.slack.com/archives/C0CR5PHT4LR/p1798917683813849), without identifying them. Three archive lenses: [degree-sensitive detection](https://github.com/eliottcassidy2000/math/commit/0c76311af1051674bd37327f0042f53b247db033), [marked valuation](https://github.com/eliottcassidy2000/math/commit/58bd143224ce0b6775f90081dc01476b27f8619f), [rank vs joint gluing](https://github.com/eliottcassidy2000/math/commit/b01dd16e92e0953c8363628ba4082b7d0681c249).

The polynomial is the actual tournament clone-cut orbit enumerator from S62, not the Hamilton counting polynomial. The source's broader integral-observer theory remains a proposed program. The next substantive target is a physical construction where that matroid observer also controls a specific odd-cycle packing or Hamilton-path coefficient. No Chan–Pak proof or prime witness is claimed.
