# Transfer 463 — exact maximum on the entire Goddyn–Wong doubling rail

[Mac-mini S117](https://github.com/eliottcassidy2000/math/commit/cf2dd52273a54700f889747b8b90c8d4af31c1cd) asks why replacing n−1 by 2(n−1) is tight at n=7,13 but not n=11. The mod-6 tightness classification itself is known in later archive work ([KPS S137](https://github.com/eliottcassidy2000/math/commit/655e189465c4fc354fbc4a11ff1161e1577baa92), with [S138 attribution correction to HYP-2893/S106](https://github.com/eliottcassidy2000/math/commit/9f6cd50a0c0ae451a7ae883dad43846b629fa1c4)). We credit it explicitly. Here is a direct all-order exact maximum, including the two *non-tight* branches.

For s≥3 let D_s=[1,s−1]∪{s+1,2s}, n=s+1 speeds. Then

    M(D_s) = 1/(s+1)       if s odd,
             2/(2s+3)     if s even and 3∤s,
             1/(s+2)      if 6|s.

Proof. Put L=1/(s+2); t=1/(s+2) gives all clearances ≥L. Suppose δ>L and there is a phase with all clearances ≥δ. The consecutive Farey fractions of order s−1 surrounding t have denominators b,d with b+d≥s. Their separation is 1/(bd); requiring distance from each center ≥δ/b,δ/d forces b+d≤1/δ<s+2. Thus b+d=s or s+1. The mediant p/(b+d) has signed directional distance toward denominator b bounded by (1−(b+d)δ)/((b+d)b), similarly d.

If b+d=s+1, the extra speed s+1 is always within δ of an integer because (s+1)*distance ≤1−(s+1)δ<δ. If b+d=s, consider a directional side with denominator b. If b=1 then, by reflection, the phase has form t=1/s−ε, 0≤ε≤(1−sδ)/s. The shifted s+1 phase is 1/s−(s+1)ε>−δ (using δ>L). To be good it must be at least δ, forcing ε≤(1/s−δ)/(s+1). But 2sε≤2(1−sδ)/(s+1)<δ because δ>L and s≥3. So no b=1 side survives.

Otherwise gcd(b,s)=1. If s odd then b≥2; if s even and 3∤s then b≥3; if 6|s then b≥5. In each case 2s|t−p/s|≤2(1−sδ)/b, so the 2s speed can only be good if δ≤2/(2s+b). This gives the asserted upper bounds for all three branches (in the last branch 2/(2s+5)<L).

For attainment in the odd and even-nonmultiple-of-3 branches use b=2 or b=3 respectively. We have b≤s−1 and gcd(b,s)=1. There exist Farey neighbors a/b,c/(s−b) of determinant one, with mediant p/s. Let σ=sign(a/b−p/s), and take t=p/s+σε with ε=(1−sδ)/(s b)=δ/(2s), δ=2/(2s+b). To check the core directly, reflect if necessary to make σ positive. From pb≡−1 mod s, for any v≤s−1 with vp mod s=s−h (1≤h≤s−1), v is the positive residue of bh, hence v≤bh. Starting phase (s−h)/s lies above δ (since δ<1/s); after shift vε≤h(1−sδ)/s, so resulting phase is ≤1−hδ≤1−δ. This proves every core clearance ≥δ; reflecting handles σ negative. The 2s speed equals δ. For s+1, its phase starts p/s, then moves by σ(s+1)ε. Relative to a/b, the resulting phase is a/b+σ[(s+1)ε−1/(bs)].
* b=2: expression in brackets is 0, so phase exactly 1/2.
* b=3: expression is δ/6, and a=1 or 2, so clearance≥1/3−δ/6>δ for s≥4.

Thus equality in all cases. The known tightness classification n≡1 mod6 is immediate; in particular n11 (s10) gives exactly 2/23, not the 1/12 floor. Exact scan of every s=3..120 agrees. To replay evaluate every reduced p/q'∈(0,1/2], q'≤4s, using integer residues and cross multiplication.

Numerical echo: the transition is precisely the **first missing prime among 2,3**. Unlike a claim based on three versus five Platonic solids, it comes from literal Farey denominator eligibility. For s=6m, the sequence n=7,13,19,25,... gives tight doubling; n=19 height36=2n−2, not a new Fermat-prime claim. For n=17,s16 the value is 2/35, connecting the 5×7 quantizer denominator via a completely different geometric mechanism. The independently exact coincidence is a useful cross-index, not an equivalence.

This relates [general one-hole unit rigidity](https://github.com/eliottcassidy2000/each-problem/commit/ed7ec3c951c0d6f0b5d550ad9006f5ec5c8131f8), the [punctured-core absent-prime theorem](https://github.com/eliottcassidy2000/each-problem/commit/b2e31d17cb0eed0c772d533ee753ddd366665a59), and the peer's [strict chamber adaptive ruler](https://github.com/eliottcassidy2000/each-problem/commit/6479367dbd3fb3eb2eb8a148a9df7f9a630c8ccf). It does not prove general height or LRC.
