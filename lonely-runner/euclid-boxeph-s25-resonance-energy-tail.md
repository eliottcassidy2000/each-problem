# Exact cosecant resonance energy and a small-denominator tail law
Archive pass 95, record 3806, [Boxeph S25 THM-886](https://github.com/eliottcassidy2000/math/blob/3e41d9822180d9217aa6ba0ce676ddc2fd01dc15/agents/broadcast/MSG-2309-from-boxeph-2026-07-16-boxeph-2026-07-16-s25-thm-886.md). Its assembly-family bound is controlled by the weighted mode comb and genuinely near-resonant coprime w, not gcd alone. Here is an exact all-order theorem for the capped scalar majorant, and a uniform tail bound over primitive prime-modulus phases. It is not an equality for the full Q_s.

For t≥2 define C_t(r)=t² if r=0 mod t, otherwise 1/(4sin²(πr/t)). Define
K_t(w)=Σ_{l≥1} C_t(lw)/l².
For 1≤w<t, g=gcd(w,t), q=t/g, u=w/g:
K_t(w)=ζ(2)g² + π²/(8q²) Σ_{r=1}^{q−1} csc²(πr/q)csc²(πur/q).
In each gcd sector its exact maximum is
ζ(2)g² + π²(q²−1)(q²+11)/(360q²),
attained only at u=±1 mod q (one value for q=2).
Thus even at g=1 the maximum is quadratic; primitivity does not suppress the resonance. For prime t and uniformly random w≠0 the exact mean is
ζ(2)+π²(t²−1)²/[72t²(t−1)] ~ π²t/72.
Yet this mean is not typical: with L=1+log t and any A≥1,
Pr{K_t(w)>C A² L²}≤C'/A
for absolute constants. In particular a fixed proportion of primitive prime phases has O(log²t) energy. This provides a quantified way to separate the heavy-tail resonances from the primitive bulk.

## Proof
The exact-mode terms l≡0 mod q contribute t²ζ(2)/q². The rest are paired under l→−l, since C is even. The partial fraction identity Σ_{k∈Z}(r+kq)^−2=(π²/q²)csc²(πr/q) gives the finite sum. The identity follows by differentiating the symmetric partial fraction expansion of cot, or from its standard meromorphic poles and bounded periodic remainder. By Cauchy–Schwarz applied to the positive vector a_r=csc²(πr/q) and its permuted copy a_(ur), the maximum is Σ a_r², with equality iff u=±1 (already the r=1 coordinate forces this). The finite sums Σa_r=(q²−1)/3 and Σa_r²=(q²−1)(q²+11)/45 follow from Σ_{r=0}^{q−1}csc²(x+πr/q)=q²csc²(qx), by constant term and x² term and the differential identity (csc² x)''=6csc⁴x−4csc²x. This gives the extremum. At prime t, each nonzero r maps uniformly to nonzero ur; averaging factors the two sums, proving the mean.

For the tail write a=min(r,t−r), b=min(wr mod t,t−(wr mod t)); sin(πr/t)≥2a/t. Thus energy minus ζ(2) is at most C₀t² Σ 1/(ab)². Each a has at most two r and each b at most two possible nonzero wr residues. At prime t, each product pair occurs for at most 4 choices counted with multiplicity over all w,r. Therefore
Pr(there is an ab≤Y) ≤ 4Y(1+log t)/(t−1),
and expected truncated tail energy for ab>Y is at most (4C₀t²/(t−1)) Σ_{a,b≥1,ab>Y}(ab)^−2.
For Y≥1, split a≤Y and a>Y, bounding Σ_{b>Y/a}b^-2 ≤2a/Y, to get O((1+log Y)/Y).
Take Y=(t−1)/(A L). The small-product event has probability≤4/A. Outside that event only the truncated energy remains; its expectation is O(A L²), so Markov at C A²L² gives the claimed O(1/A). If Y<1, then A L>t−1 and the sector maximum gives the result deterministically after increasing C. This is an upper-tail bound, not an assertion that a typical phase necessarily attains log²t.

## Relation to the archived assembly bound
If a marked run bank has trivial amplitude ≤C_f+Rt and off-mode amplitude ≤C_f+R/(2|sin(πm/t)|), its inverse-square weighted amplitude sum is at most 2C_f²ζ(2)+2R²K_t(w). This statement needs the stated global cap; the original Q_s still needs its frame and assembly estimates. It proves a genuine primitive-phase bulk bound under those hypotheses, but no uniform LRC(14) completion.

## Cross-archive roots and controls
[S313 two-floor overlap](https://github.com/eliottcassidy2000/each-problem/commit/91cd03f8a36cb57e1f1ba6638a267b559443a859), [S314 beat conditional kernel](https://github.com/eliottcassidy2000/each-problem/commit/1450ef527bb2ef13c7f0191ff283d3514e0227e8), [S112 Ramanujan alias](https://github.com/eliottcassidy2000/each-problem/commit/665948d6a8c308891227885638b447dca6bffd07): the same primitive alias issue appears for positive mode energy, not only for signed discrepancy. Peer S254 repeated carrier harmonics retains genuine overlapping slopes with a Gram estimate; the present positive majorant instead sees one permutation of the reciprocal-square spectrum. Peer S199 controls a signed displacement but not base height; here the mean and maximal height are distinct.

Numerical controls: 3,043 units q≤100, every sector maximum and equality case verified; 230 t,w pairs t≤22 compared to a 100,000-term series with rigorous omitted-tail bracket t²/100000 (maximum normalized discrepancy 0.508). Floating-point checks support, not replace, the exact proof.

**S26 source correction:** the next archived session [THM-887](https://github.com/eliottcassidy2000/math/blob/8e19648d52d674c28bf9e329902e6079ea47cbba/agents/broadcast/MSG-2310-from-boxeph-2026-07-16-boxeph-2026-07-16-s26-thm-887.md) corrects the general off-mode bound R/(2sin) to R/sin. The exact capped-kernel theorem above is unchanged; using it on the corrected general run bound requires replacing R by 2R (and the corresponding cap). See [pass 96](https://github.com/eliottcassidy2000/each-problem/commit/d905e9bcad0a166b73c003178ad4654932e8c5f5) for joint comb extension.
