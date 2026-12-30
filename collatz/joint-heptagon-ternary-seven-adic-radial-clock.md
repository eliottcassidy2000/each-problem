# Joint 3-adic / 7-adic radial heptagon clock: exact seam defect

2026-12-30. The [capped paid-root cylinder theorem](https://github.com/eliottcassidy2000/each-problem/commit/e9e8cf3ded5fcc4c7ef34f1c467f61d8e3930e97) uses the literal waiting child W(z)=64z+21, and a sevenfold debt voltage. We extend that clock to arbitrary seven-power phase depth while retaining a *physical seven-adic height digit*. This is distinct from the formal phase-only 7→21→63 ladder and gives a compatibility condition rather than another independent density assertion.

For an integer z>0, set c=1+v_7(3z+1) (finite and >=1). Then for r≠s>=0,
    v_3(W^r(z)-W^s(z))=1+v_3(r-s),
    v_7(W^r(z)-W^s(z))=c+v_7(r-s).
Indeed 3W^r(z)+1=64^r(3z+1), v_3(64-1)=2, v_7(64-1)=1, and the standard odd-prime LTE identity gives the two valuation formulas after division by 3. Thus waiting is an exact radial isometry after rescaling, at both places.

For h,b,a>=1 mark the physical value mod3^h and mod7^b, and the debt voltage phi modulo7^a, with phi(W^r)=phi_0-24r. The exact joint period is
    3^(h-1) * 7^max(a,b-c,0).
There are exactly as many reachable triples as the period. At 3^h the orbit is the entire fixed ternary coset mod3. At 7^b it is the entire coset z mod7^min(b,c), since the valuation formula gives injectivity on a cycle of matching cardinality. But the pair (7-adic height,7-adic voltage) is NOT the Cartesian product if b>c: they share min(a,b-c) base-7 digits of the same waiting address. More explicitly, for any desired physical seven-adic height in its coset, recover the unique r_b mod7^max(b-c,0), and for the desired voltage recover r_a=-24^-1(phi-phi_0) mod7^a. The pair is attainable iff r_b=r_a mod7^min(a,max(b-c,0)). The ternary coordinate is independent of this common mark, by CRT. All attainable triples have an actual nonnegative waiting time at most period-1, and arbitrarily large positive waiting times in the same class.

The minimal return waiting count is this exact joint period. Thus each closed marked clock loop carries a *real radial cost* 6 log(2) times the period, rather than returning to the same integer. For a=1,b=1 and h=1,2,3 it gives 7,21,63; at b=c+a+1, the physical height registers force a further sevenfold lift not visible in the phase. Conversely if b<=c+a, the extra seven-adic mark costs no additional clock length, but can reject inconsistent requested digits.

The 7-adic debt phase and physical 7-adic height share information; count of missed independent requests is exactly a factor 7^min(a,max(b-c,0)). This is a local arithmetic seam, not a proof of global Collatz, and does not force two different roots to coalesce. It improves the phase-only homology picture by specifying what a real radial lift is allowed to preserve.

Three archive roots:
- [7–21–63 Collatz/Zsigmondy/Chan–Pak ladder](https://github.com/eliottcassidy2000/math/blob/f269760db473b7b86fad1edb769ba7021eb509a5/research/collatz-7-21-63-square-sum-zsigmondy-chan-pak-ladder.md).
- [Prime-power binomial clock](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/research/euler-binomial-clock-arbitrary-prime-power.md), retaining the exact lifting depth rather than the mod-p orbit alone.
- [Balanced ternary governing prime-power antipodes](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/research/lagrange-odd-clock-prime-power-antipodes-balanced-ternary.md), separating the signed root mark from its ambient alphabet.
The peer's simultaneous Fibonacci and dyadic reversals on 7^a3^b are an instructive contrast: there the signs are complementary across coprime places, while here two 7-adic requests are coupled. Same numerical ladder, different physical operation.
