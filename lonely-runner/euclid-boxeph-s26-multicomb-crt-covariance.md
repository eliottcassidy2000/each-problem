# Multi-comb CRT covariance: exact shared-divisor phase and weighted merger
Pass 96, record 3807, [Boxeph S26 THM-887](https://github.com/eliottcassidy2000/math/blob/8e19648d52d674c28bf9e329902e6079ea47cbba/agents/broadcast/MSG-2310-from-boxeph-2026-07-16-boxeph-2026-07-16-s26-thm-887.md). The archive explicitly corrects S25's general off-mode coefficient from R/(2sin) to R/sin. The previous scalar-energy theorem remains exact for its defined kernel; to apply it to the corrected archive profile use 2R in place of R. Here is a new exact pairwise compound-hit calculation.

Put C_e(x)=e² if e|x, and 1/(4sin²(πx/e)) otherwise (the capped kernel of pass 95). Fix e,f≥2 and harmonic l≥1, write d_e=gcd(e,l), d_f=gcd(f,l), E=e/d_e, F=f/d_f, h=gcd(E,F), a=E/h,b=F/h, u=l/d_e, v=l/d_f. For uniformly sampled w modulo lcm(E,F), define
A_0=e²/a+(a²−1)/(12a), B_0=f²/b+(b²−1)/(12b).
For nonzero r mod h, let A_r=a C_h(ur), B_r=b C_h(vr). Then
M(e,f;l)=E_w[C_e(lw)C_f(lw)]=(A_0 B_0 + ab Σ_{r=1}^{h−1} C_h(ur)C_h(vr))/h.
The two marginals are (A_0+a(h²−1)/12)/h and (B_0+b(h²−1)/12)/h. The covariance is **zero exactly if h=1, strictly positive otherwise**. Among arbitrary unit twists in the nonzero common-residue bank, the joint moment is maximal exactly when u=±v mod h. Shared-divisor size alone does not determine compound energy; the twist matters.

## Proof
Condition on w≡r mod h. CRT makes the two effective residues conditionally independent, uniform among the a or b appropriate lifts. Multiplying by u (a unit mod E) permutes the lifts while changing the common residue to ur. The finite cosecant-squared identity on a equally spaced phases gives their conditional mean a C_h(ur) for r≠0. At r=0 the exact mode contributes e²/a and the nonzero lifted parts total (a²−1)/(12a). Thus the conditional means are as stated; multiply and average. The identity Σ C_h(r)=(h²−1)/12 over r≠0 is the sine-product identity. For h=1 the residues are directly independent. For h≥2, put U=(h²−1)/12. The covariance times h² is
(h−1) A_0B_0 − (A_0 b+B_0 a) U − ab U² + h ab Σ C_h(ur)C_h(vr).
Since A_0≥a h², B_0≥b h², the first three terms are increasing in A_0,B_0 and bounded below by ab[(h−1)h⁴−2h² U−U²]>0 (use U<h²/12). Cauchy–Schwarz gives maximal dot product for aligned lists, and the minimal nonzero distance at r=u⁻¹ forces v=±u for equality. This includes h=2, where every unit is already aligned.

## Exact all-harmonic merger
L=lcm(e,f). M(e,f;l) depends only on D=gcd(l,L), not the full residue of l. Indeed d_e,d_f are determined by D, and l/d_e=(D/d_e)(l/D), l/d_f=(D/d_f)(l/D); l/D is a unit modulo h, so permuting r removes that common factor. Consequently
Σ_{l≥1} M(e,f;l)/l²
= ζ(2) Σ_{D|L} M(e,f;D) D^(-2) Π_{p|L/D}(1−p^(-2)).
This is a finite divisor-bank evaluator with no harmonic cutoff. The factor follows by writing l=Dk and gcd(k,L/D)=1. (When D=L, both effective moduli are 1.) It can be used for exact mean-square cross-products of squared profiles; for a genuine absolute-amplitude bound of sums of sqrt(C), Jensen gives E sqrt(C_e C_f) ≤ sqrt(M). It is an upper-bound input, not equality for the archived signed Q_s. The archive's corrected run weights must be respected.

## Controls and conceptual roots
13,872 (e,f,l) with 2≤e,f≤35, 1≤l≤12, full uniform residue scans; relative discrepancy ≤5.7e−15. The naively unmarked version (same common r with no u,v) first failed in this scan at e=5,f=10,l=2: effective moduli 5 and 5 but twists 2 and 1.
- [S24 minimum lift and nested multiplicity](https://github.com/eliottcassidy2000/each-problem/commit/37a60f7d9e4bb39f8648d701b0640a49f7908610): common residue is not enough until the inverse chart is aligned.
- [S112 Ramanujan grid](https://github.com/eliottcassidy2000/each-problem/commit/665948d6a8c308891227885638b447dca6bffd07): divisor grouping now lifts to paired combs.
- [S316 integral staircase](https://github.com/eliottcassidy2000/each-problem/commit/ddbcdcd648d2292ec8c4e015b04d4d3becd074ed): the quotient period and carried phase are separate registers.
- Parmenides' seven-vertex two-incomplete-seam alignment counterexample (one versus two physical repairs at identical named degrees) is analogous to the need to keep the twist; the graph counting problem is not asserted equivalent to this harmonic bank. Peer S255's pure ternary semisimple collapse is another instance where shared frequencies alone do not predict mixed terms.

No proof of LRC(14), Collatz, or full Q_s closure is implied.