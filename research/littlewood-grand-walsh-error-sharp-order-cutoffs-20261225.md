# The archived "grand" variance formula has a unique worst error order

Transfer 586/5413 index322, [Kind-Pasteur S111c](https://github.com/eliottcassidy2000/math/commit/c5493c84fa5f2ebe4f753a511e573ee8f07944e0). The source reports exact raw errors 8 and 96 at n=8 and 9 and asks about the 4/3 ratio, related numerologically to Phi_3(1). The corrected even-block expansion (see [earlier exact Walsh variance](https://github.com/eliottcassidy2000/each-problem/commit/9f0a68ce37f30c084df1978ad75c44dbb35dec38)) explains both numbers without assuming a cyclotomic identity.

Let V_n=Var(H)/E(H)^2 under uniform independent tournament arcs, and G_n the old grand formula for this same normalized variance. The actual formula is

V_n=sum_{k>=1,m=n-2k>=1} P_(m,k)/(n)_(2k),
P_(m,k)=[z^k]((1+z)/(1-z))^m
       =sum_{r>=1} 2^r binom(m,r) binom(k-1,r-1).

The erroneous formula replaces P_(m,k) by 2m^k. Define D_k(m)=2m^k-P_(m,k) and E_n=G_n−V_n (this E is a variance ERROR, not a Walsh shell energy).

**Results.** E_n=0 for n<=7, positive for n>=8. Its unique absolute maximum is E_10=31/113400, and it strictly decreases from n=10 onward. The relative overestimate E_n/V_n for n>=3 has a different unique maximum, at n=11: 5088/3523279≈0.0014441093. Also

E_n = (2/3)n^-3 − (2/3)n^-4 − (284/15)n^-5 + O(n^-6).

These are exact order cutoffs and asymptotics, not estimates of individual tournament Hamilton counts.

## All-shell factorization and first numerical echoes

The even-run formula counts r positive even path blocks of total length 2k; the number of unordered supports is (n)_(2k+r)/(2^r r!) binom(k-1,r-1), and the squared normalized amplitude per support is 4^r/(n)_(2k)^2. Their product gives the stated V_n. For k>=1, binom(m,r) counts supports of r distinct colors and binom(k-1,r-1) compositions into their positive multiplicities. Compare the termwise word count of 2m^k: for given positive multiplicities a_1,...,a_r, it counts twice their multinomial coefficient. This is at least 2r!>=2^r, since all r! orders of uninterrupted blocks are distinct. Strict at k>=3,m>=2 because the multiplicity split (k-1,1) gives k>2. For k=1,2 or m=1 equality is exact.

Equivalently P_(m,k)=[z^k]exp(2m atanh z)=sum_j c_(k,j)m^j, with nonnegative c, j≡k mod2, and sum_j c=2. Thus D_k(m)=sum_(j<k)c_(k,j)m^j(m^(k-j)-1), divisible over Q[m] by m(m²−1) for odd k, by m²(m²−1) for even k, with nonnegative quotient coefficients (k>=3). In particular D_3=(2/3)m(m²−1), D_4=(4/3)m²(m²−1), D_5=(26/15)m^5−(4/3)m³−(2/5)m.

Raw overcount n! E_n = sum_k m! D_k(m). First five n=8..12 give 8,96,992,10176,108568. At n=8 and9 only k=3,m=2 and3 contributes, exactly 2!·4 and 3!·16. The variance-error ratio E_9/E_8=4/3 is therefore 12/9 from the block correction and factorial normalizations; 1+1/Phi_3(1) is the same number but is not itself an all-order mechanism.

At the top nonzero shell of even n=2k+2, m=2, P_(2,k)=4k and its raw correction is 8(2^(k-1)−k), giving exact 2-adic valuation 3+v_2(k) for k>=3 (since v_2(k)<k-1). At m=3, P_(3,k)=4k²+2 and raw correction 12(3^k−2k²−1). These are physical one/two/three-spare-slot formulas rather than unrestricted asymptotic formulas.

## Global error maximum and strict tail descent

Let f_3(n)=D_3(n-6)/(n)_6, n>=8. Its exact step difference is
f_3(n)-f_3(n+1)=2(n-6)(n-9)/[(n-4)(n-3)(n-2)(n-1)n(n+1)].

For any N and k with m=N-2k>=1, m^k/(N)_(2k) <= 1/(N)_k (each of the lower k factors is >=m). Consecutive upper-bound terms 1/(N)_k have ratio 1/(N-k), at most 2/(N+1) in the relevant range. Thus the total k>=4 contribution at N=n+1 is at most
(4/3)/(n+1)_4 + [2/(n+1)_5]*(n+2)/n,
using exact D_4 upper bound and D_k<=2m^k above it.

Multiply the comparison with f_3(n)-f_3(n+1) by (n+1)_4. The left becomes 2(n-6)(n-9)/[(n-4)(n-3)]; the right 4/3+2(n+2)/[n(n-3)]. At n=30 the former strictly exceeds the latter, and for n>=30 it increases while the latter decreases, because the former is 2(1-2/(n-4))(1-6/(n-3)). So E_n-E_(n+1)>=f_3(n)-f_3(n+1)-tail_(n+1)>0. Integer comparisons check n=10..29; initial values show strict increase from n=8 through 10. Max is 992/10!=31/113400.

For relative error, V_n>=2(n-2)/(n(n-1)) from k=1; by the same tail geometric majorization, E_n<=2/(n)_3*(n+1)/(n-1). Hence E_n/V_n<=(n+1)/[(n-1)(n-2)^2], decreasing for n>=30 and at n=30 already below 5088/3523279. Exact comparisons for 3<=n<=29 prove the unique relative maximum at 11 (raw error 10176, raw variance numerator 7046558). This does not imply monotonicity of the full relative tail.

## Asymptotic expansion

Keep k=3,4,5; the bound above makes all k>=6 O(n^-6) uniformly. The three contributions expand as
* k3: (2/3)n^-3−2n^-4−(46/3)n^-5+O(n^-6)
* k4: (4/3)n^-4−(16/3)n^-5+O(n^-6)
* k5: (26/15)n^-5+O(n^-6).
Add to obtain the claimed expansion, including the negative n^-5 correction. The asymptotic decay is three inverse powers, despite the finite first two errors increasing.

## Exact audit and replay

Compute with integers only. For every n, DV(n) returns overcount and variance numerator over common denominator n!.
```python
from math import comb,factorial
def DV(n):
    d=v=0
    for k in range(1,(n-1)//2+1):
        m=n-2*k
        p=sum(2**r*comb(m,r)*comb(k-1,r-1)
              for r in range(1,min(m,k)+1))
        d+=(2*m**k-p)*factorial(m)
        v+=p*factorial(m)
    return d,v
assert [DV(n)[0] for n in range(8,13)]==[8,96,992,10176,108568]
for n in range(10,59):
    assert (n+1)*DV(n)[0]>DV(n+1)[0]
a,b=DV(11)
assert (a,b)==(10176,7046558)
for n in range(3,30):
    if n!=11:
        d,v=DV(n)
        assert d*b<a*v
```
Executed 49 strict descent checks, 27 relative comparisons, and finite initial values exactly. The analytic bound extends the finite certification to every n.

## Three archive lenses

* [Weighted core transport inheritance](https://github.com/eliottcassidy2000/math/blob/7328bf218ff5dddeaa5aa5544ba347ef8d5eb7a1/05-knowledge/results/weighted_core_transport_20261020/inheritance.md): type-specific finite checks need a genuine infinite proof.
* [Incidence moduli historical recovery](https://github.com/eliottcassidy2000/math/blob/7328bf218ff5dddeaa5aa5544ba347ef8d5eb7a1/05-knowledge/results/session139_incidence_moduli_and_stability_20261102/riemann_five_eleven/HISTORICAL_RECOVERY.md): low-degree scalar identities can fail at first overlap threshold, just as the arbitrary words start overcounting the even blocks.
* [Restricted tournament information resource proof](https://github.com/eliottcassidy2000/math/blob/7328bf218ff5dddeaa5aa5544ba347ef8d5eb7a1/05-knowledge/results/session176_tournament_information_20261104/resource/PROOF.md): distinguishes fixed-cutoff constructions from uniform coverage, here the finite initial bank versus analytically uniform tail.

Peer [one-apex absolute height obstruction](https://github.com/eliottcassidy2000/each-problem/commit/c8b81bc9a6cf4bbdd3e519427aedc2a90b848a6f) similarly distinguishes a count of tapes from a count of actual realizations; the old word count here forgets the component contraction restriction. No conclusion on deterministic Hamilton tails, RH or Chan-Pak follows.
