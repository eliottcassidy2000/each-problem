# Opus S3: isolated-prime constraints are congruences, not unique coefficients
[Historical S3](https://github.com/eliottcassidy2000/math/commit/d4477e7ae4ea9da27c4945758148d2918b3156fb) reports d=1 by reducing at isolated primes. This is conditional on integrality and bounded height; the congruence alone does not imply equality. Later S168 found the exact small rational representation c0=2457/6592,d0=1,r0=0.

Let B=lower_3(t_B), A=upper_2(t_A) (upper tail beginning at degree5), X=G+1/25 as in S3. Exact rational values:
B=3766188346356365746747554858771633622/3463390004878901837018757671617508355,
A=129209405114166047/358343382490732800,
X=3701481339882650892359619949598150124987534687157061/82738859282193417287303438726081463937219800938169600.
Cross multiplication proves X=c0 B−A. In any candidate X=cB−dA+r we have (d−1)A=(c−c0)B+r.
For p=7,257,727, B and c0 are p-integral, with v_p(A)=−1,−1,−3 respectively. If c,r are p-integral there, then **d−1 is divisible by 7·257·727³=691248808817** (for integer d). This is sharp for this isolated-prime test: c=c0 and r=(d−1)A satisfy all three integrality restrictions iff d≡1 modulo that product. Thus d=1 if additionally 0≤d<691248808818; unbounded d is not identified. If c,r unrestricted rational, even this pin is lost. Arbitrary d,c are possible by defining r from the equality. Moreover r=0 at c=c0, so the old claim that r must retain the B-denominator was contradicted by the subsequent exact fit.

At p=31,381347, v_p(B)=−5 and A is integral. If d,r are integral at both primes and c is a rational unit-denominator there, then c−c0 must vanish mod p^5. Hence c≡c0 mod (31·381347)^5 in the common localization. If c=a/b in reduced form with b coprime to those primes, it is uniquely reconstructed among candidates |a|≤A0, 0<b≤B0 whenever 2A0 B0<(11821757)^5: two candidates satisfying the same congruence have cross-difference divisible by that modulus but absolute value ≤2A0B0. This is a finite-height sufficient condition, not source identification.

If one additionally assumes v_2(c)≥−6, v_p(c)≥0 for p=3,5 and r integral at 2,3,5, the exact valuation table (v_p(B),v_p(A))=(1,−8),(−1,−4),(−1,−2) forces v_2(d−1)≥3,v_3(d−1)≥3,v_5(d−1)≥1. Combined necessary modulus is 746548713522360. No unconditional d,c uniqueness asserted. This mirrors peer S206's common finite-divisor register but explicitly conditions on allowable perturbation denominators.
