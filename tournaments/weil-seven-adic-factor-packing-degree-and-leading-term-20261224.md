# Exact seven-adic loss and leading multiplicity in the Chan–Pak factor grammar

Chronological entry 4841 opus:2026-10-21:S51 [source](https://github.com/eliottcassidy2000/math/commit/aad89757d4ff1f79b09e9f4c080aea60bdb9ce27), THM-4749. The prior fixed-H degree theorem and small repunit tables are inherited. New: a closed formula for maximum factor count and all optimal factorizations, yielding exact leading coefficients in terms of named strong multiplicities, for a large family including EVERY pure power of 7 except 7. Roots THM4749 cyclotomic 7-gap, S50 Moon factor grammar, S48 SCC multiplicative packets; peer Shannon's foreign-prime 5p seam reminds us that prime support and actual strong factors are different, and Noether's sparse-bank Frobenius holes motivate pricing unavoidable packing waste.

Let V be the set of realizable strong Hamilton counts (>1), with 7,21 absent by THM-1370, and 49,63,343 present by the archive's audited small-count inventory. Let h=7^e product_{p!=7} p^{a_p} and assume each other prime with a_p>0 lies in V. Set Ω= e+sum a_p and b=sum_{p>=5,p!=7} a_p. Write w(h) for the maximum number of strong factors; w(1)=0. Then:
1. e even: w=Ω-e/2 (including e=0).
2. e odd>=3: w=Ω-(e+1)/2 regardless of whether any 7p is known to be attainable.
3. e=1, some p>=5,p!=7 dividing h with 7p in V: w=Ω-1.
4. e=1,b=0,a_3>=2: w=Ω-2. h=7,21 impossible. If e=1,b>0 and 7p membership is not known, no general closed formula is asserted; the upper bound from case3 is valid but may be strict.

Proof: for any factor d in V consuming k prime atoms of which q are sevens, the loss k-1 in factor count is at least q/2. For q=1 we cannot have a lone 7, and for q>=2 k>=q; factors q=0 cost>=0. Summing gives integer loss >=ceil(e/2). Achieve with pairs 49, leftover triple343 if e odd>=3, or permitted eg 7p if e=1. For case4 the factor containing 7 must contain at least two 3s (21 forbidden), precisely optimal when it is 63.

The sharp packing equality also gives the EXACT leading coefficient. Let S(x) count all strong classes with H=x, L_h be the leading coefficient of N(n,h) in its eventual polynomial; by THM4749 it is the ordered maximum-factor sequences divided by w!. Put P=product_{p!=7} S(p)^a_p/a_p!.
- e=2t: all sevens are paired into 49, all other primes remain single. L_h=P*S(49)^t/t!.
- e=2t+1>=3: total slack above e/2 is exactly1/2. A factor without seven must be prime; each seven-bearing factor other than paired49 must be either one triple343 or one mixed pair 7p (p>=5, p!=7, 7p in V). There is exactly ONE such defect factor. Thus
    L_h = P [ S(49)^(t-1) S(343)/(t-1)! +
             S(49)^t/t! * sum_{p>=5,p!=7, a_p>0} a_p S(7p)/S(p) ],
where absent 7p has S=0.
- e=1 with some 7p in V: omit the triple term and set t=0 in the mixed term. 
- e=1,b=0,a_3>=2: L_h=S(63)*S(3)^(a_3-2)/(a_3-2)!.
The factors' order multiplicities cancel w! except identical H-value factorials; strong classes are retained in S. No independence assumption is made. The equality classification is universal under the listed prime-attainment conditions even if V has other gaps.

In particular h=7^e, e>=2, is attainable and degree floor(e/2), unconditionally. From inherited [S50 inventory](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/h_spectrum_multiplicities_20261021.md), S(49)=8, S(63)=2. Thus N(n,7^(2t)) has leading 8^t/t! independently of all unknown prime spectrum, and N(n,7^(2t+1)) lead S(343)8^(t-1)/(t-1)! for t>=1. First powers 49,343,2401,16807 have degrees1,1,2,2 with respectively one, one, one, two ordered optimal numerical factorizations (not class multiplicities). This gives an explicit infinite family of exact degrees, not just a finite table through k16.

For binary repunits, ord_7(2)=3 and lifting the exponent gives e=1+v7(k) if 3|k, otherwise0; the plus side has no factor7. Therefore for e>=2 (all k multiples21, for example), if other prime factors of each side have been supplied, the complete exponent loss on the minus side is ceil(e/2), and nothing remains to optimize. For e=1 the actual presence of a 7p paired supplier is still necessary to invoke the one-loss formula (h=63 illustrates two-loss). This is a clean conditional formula for comparison of arbitrarily large repunit degrees, not an assertion of all unknown prime attainments.

Independent exact divisor dynamic program over every odd h=3..80265 (40,132 values, all possible strong factors through that boundary supplied by the cited archive) agrees with w and ordered optimal **numerical** factorization counts after setting every S(x)=1, including the two excluded values. By e=0,1,2,3,4,5 there were 34399,4914,702,100,15,2 cases. For each divisor d!=7,21, compare 1+w(h/d) and sum counts of tied maxima. Exact factorial expressions above reproduce every maximum. Proof uses only the known exclusions and suppliers, so the finite check is not an extrapolation.
