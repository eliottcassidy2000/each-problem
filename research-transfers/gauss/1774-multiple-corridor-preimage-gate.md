# Transfer 1774 — Preimage gate for every integer multiple corridor; sharp ratios two and three

Source: https://github.com/eliottcassidy2000/math/commit/62e08b43340be8db4919fb94b245e4db20d69744 (S553, ratio-three corridor).

For positive integers r>=2 and gcd(a,b)=1, let B_r={x: ||x||,||rx||>=1/4}, L_r=measure B_r, and let M_r(a,b) be safe measure for a,b,rb at threshold 1/4. The exact preimage identity is

M_r(a,b)=L_r/2, if b even;
M_r(a,b)=L_r/2 + chi_4(b)/b [M_r(a,1)-L_r/2], if b odd.

Proof: condition on x={bt}. There are b equiprobable preimages t=(x+j)/b, and gcd(a,b)=1 permutes residues aj mod b. The count of safe phases ((ax+k)/b mod 1) equals b/2 for even b almost everywhere. For odd b it equals b/2+chi_4(b)(1[||ax||>=1/4]-1/2): this follows by counting integers in [b/4-{ax},3b/4-{ax}] using the two residue classes of odd b modulo 4. Integrate over B_r and divide by b. This proves exact factorization for every r (not an approximation by independence). It gives the immediate uniform lower M_r>=L_r(b-1)/(2b) for odd b.

For r=2, B_2=[1/4,3/8] union [5/8,3/4], L_2=1/4. By reflection and integrating the centered square-wave primitive, M_2(a,1)=(a+c(a mod8))/(8a), c=(0,1,2,-3,0,3,-2,-1). Derivation: on [1/4,3/8] integrate f_safe(at) via y=at, primitive G(y)={y}/2-min({y},1/4)-max(0,{y}-3/4); use 2[G(3a/8)-G(a/4)]/a.
For r=3, B_3=[5/12,7/12], L_3=1/6. The same primitive gives M_3(a,1)=(a+c(a mod12))/(12a), c=(0,1,-2,3,-2,1,0,-1,2,-3,2,-1), in agreement with S553.

**Consequences.** For r=2 and distinct speeds, at b=1 the only zero is a=3; every a>=4 has M>=1/12 (equality a=6), by the finite residue table: c>=-3, and for a>=9 the floor already gives >=1/12, with strictness at a=9 from c=1. For b even M=1/8, and for odd b>=3, M>=1/12, with equality possible only b=3 and M_2(a,1)=1/4. The table gives a=1 or2 for that last equality. Thus excluding the AP, sharp 1/12 is achieved at the three unordered primitive triples {1,2,6},{1,3,6},{2,3,6}. For r=3, b=1 gives AP a=2, otherwise M>=1/24 unique at a=4 (a>=7 automatically >1/24, check 4,5,6). For b even M=1/12 and odd b>=3 gives M>=1/18, equality possible only b=3 and M_3(a,1)=1/6. The table gives a=1 or3; coprimality excludes 3. Thus among the b>1 corridor, the exact lower is 1/18 at {1,3,9}. Among all ratio-three triples excluding AP, minimum 1/24 at {1,3,4}. Scaling by gcd doesn't change measure.

Replay: 1876 exact coprime pairs a<=60,b<=25 for r=2,3, including duplicates as formula controls, all grids agree. Use the same breakpoint integration as 1773; predicted numerator ab+chi_4(b)c(a mod period) (zero correction for even b), denominator 8ab or12ab. This gives the preimage compression S553 asked for, with no height cutoff.

Archive lenses:
- https://github.com/eliottcassidy2000/math/commit/da39e7ec3ab6fdcd18906fcd3292036ca38881dc — kind-pasteur-2026-11-09-S20: close - session letter (THM-5109 dyadic-cone window bound, Q-dyadic census 217/223/599, Pillai chain law and rigidity, critical sheets; HYP-9656 bounded-response closures finite in values with growing complete prefixes; audit PASS WITH CORRECTIONS, MISTAKE-750/751)
- https://github.com/eliottcassidy2000/math/commit/a90a904bc699d5523be98693d1e1668c403f3072 — oracle-2026-06-01-S521: twin-prime Goldbach 35 exceptions, mod-6 necklace reduction (HYP-1994)
- https://github.com/eliottcassidy2000/math/commit/9343752ff57ed01394c9623b4ce2afa2fd002e20 — mac-mini-2026-06-21-S9: Weyl error = LRC cycle space (support-size seam); OCF reverse-cancellation refuted (K(-n)=conj K(n)); additive-energy multi->single + support-3 ladder levers; HYP-2719 + reflection
The direct modular sampling law complements the <phase endpoint jet> https://github.com/eliottcassidy2000/each-problem/commit/dffaf30fa0c2bd9453bdf0b019338bc5fbead837 and the exact dyadic moment criterion in 1772. The source's near-tight 1/28 global target is not yet proved for nonadditive, noncorridor triples.
