# S236 continuation: complete modular functional graph of the ternary tower

Source [S236/orbit/PROOF](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session236_chanpak_offsets_orbits_20261109/orbit/PROOF.md) has T=[[1,3,0],[0,0,1],[1,1,0]], v=(3,1,2), ell=(1,2,1), T³=I+v ell^t, Tv=2v, ell^t T=2ell^t. It proves exact ray rigidity for the physical orbit; this note classifies EVERY modular state of the tower letter itself.

Fix modulus M≥2, M=2^a q with q odd. For a formal state s=(h,E,O), put x=h-3E,y=O-2E and L=h+2E+O. Use ord_1=1, v_2(0)=infinity. Two cases:

* If x=0 and 3y=0 mod M, put w=O-E, q'=q/gcd(q,w). Preperiod is max(0,a-v2(w)) and eventual period is ord_(q')(2).
* Otherwise put w=L, q'=q/gcd(q,w). Preperiod is max(0,a-v2(w)) and eventual period is 3 ord_(7q')(8).

These invariants are independent of integer representatives. They classify entry time and exact return period, not the number of cycles of each type (which could be counted by inversion). On the actual seed s0=(1,0,1), quotient is nonfixed, L=2, so preperiod max(0,a-1), period 3 ord_(7q)(8). At 7^e the period is 3*7^e, not just the order of 2 mod7^e.

## Proof
The quotient forms transform by A=[[1,-3],[1,-2]], with A³=I and A unimodular. Its fixed equations are precisely x=0,3y=0. Hence the quotient cycle length is either 1 or 3 and is unchanged by progressing the tower. The quotient kernel is exactly the span of v, even over Z/M, since the second coordinate of v is 1.

In the fixed-quotient case directly Ts-s=w v mod M. Therefore T^r s-s=(2^r-1)w v. Comparing any pair of times u and u+r, the difference is 2^u(2^r-1)w v. Since 2^r-1 is odd, return requires u≥a-v2(w) (if positive). At the odd part the exact condition is q'|2^r-1. This gives BOTH the least entry time and minimal eventual period.

In the other case equality of two times forces their difference a multiple of3. For r=3k>0 the source rank-one identity gives
T^(u+3k)s - T^u s = 2^u ((8^k-1)/7)L v.
The quotient (8^k-1)/7 is an odd integer. At the odd part the necessary and sufficient congruence is 7q'|8^k-1, including when q' has factor7; this yields the asserted formulas. For q=7^e, the binomial lifting identity v7(8^k-1)=1+v7(k) gives ord_(7q)(8)=7^e. The marked 7 in denominator is a genuine extra order digit.

## Scalar observer
The first three H reads are rows (1,0,0),(1,3,0),(1,3,3), whose Smith factors are (1,3,3). The characteristic polynomial T is z³-z²-z-2, so every later scalar row satisfies the integral three-term recurrence. Thus two formal states have identical scalar futures modulo M iff their differences satisfy Δh=0,3ΔE=3ΔO=0. There are exactly gcd(3,M)^2 indistinguishable formal states per scalar-future fiber. This is not a physical orbit-collision theorem. Notice the observer loses only 3-adic precision, whereas the full state period has an exceptional 7-adic digit; the two roles are distinct.

## Replay
Direct repeated-state census for every formal s in (Z/M)^3 and every M=2..26, 123,200 exact orbits, all preperiods and periods match. For seed s0 tested every M=2..512 (511 further checks). At M=2,4,7,9,14,27,49,343,64,448 the (preperiod,period) pairs are (0,3),(1,3),(0,21),(0,6),(0,21),(0,18),(0,147),(0,1029),(5,3),(5,21). Analytic proof covers arbitrary moduli (no primality assumptions on M).

Archive roots: S220 ordinary versus ramified ribbon lifts, S228 factorial precision collars, KPS S18 three-coordinate block transfer. Shannon S131's Zeckendorf equality-return versus full-return clocks and Fermat S5993 factorial shell blindness are closely related but differ in the hidden register. Cauchy S13 exact modular intensity mixing requires the other generators; a single tower letter has only cycles/transient, not that mixing. No statement of cofinite first-coordinate reachability.
