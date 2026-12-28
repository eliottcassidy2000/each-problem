# Transfer 2511 — the complete same-frequency packet is rational

Source: https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L49351 and https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/04-computation/lrc14_gamma_frequency_tail_codex_s104.py. Its numerical series admits a closed exact value; accept the archived bounded residual scans without rechecking.

Let ζ=e^(2πi/7), and Q_a=Σ_{|A|=a,A⊂F7*}|Σ_{j∈A}ζ^j|^4. Multiplication by any nonzero residue permutes A at fixed cardinality, so the normalized quartic constant is independent of frequency unit. Expand the fourth power as Σ_{i,j,l,m∈A} ζ^(i+j−l−m). Aggregate the counts by exponent r mod7 across all subsets of size a. The six nonzero bins are identical. Since Σ_{r=1}^6ζ^r=−1, Q_a equals the zero exponent count minus any nonzero count. Exact table for a=0,…,6:
zero = 0,6,90,348,636,558,186;
each nonzero = 0,0,25,212,534,532,185;
Q = 0,6,65,136,102,26,1.
This is 64 subset enumeration with literal four-index loops, no floating arithmetic.

Put P_k=Σ_a(-1)^a Q_a(7−a)^(k−4). Then for m not divisible by 7,
Γ_k(m)=P_k sin^4(πm/7)/(7^(k−4) π^4 m^4).
Sum m>0 using the paired residue classes r,7−r. The elementary partial-fraction expansion Σ_{n∈Z}(n+x)^−4=π^4(2+cos(2πx))/(3 sin^4(πx)) follows by differentiating Σ(n+x)^−2=π²csc²(πx) twice and dividing by 6. Thus the full packet is **Γ_k^sf=11P_k/(6·7^k)**, because Σ_{r=1}^3(2+cos(2πr/7))=11/2.
For k=8..13 exact rationals:
220/117649, 220/117649, 65824/40353607, 52008/40353607, 12948100/13841287201, 8598260/13841287201. Thus there is no numerical tail uncertainty in the first two equal rungs.

The analytic sign actually changes: P_4=P_5=0; P_6…P_16 = 48,672,5880,41160,251328,1390032,7062600,32829720,135358608,444636192,580845720, all positive. P_17=−7982858520; for k≥18 write m=k−4≥14, divide by 6^m and discard negative 4^m and 2^m terms. The remaining upper bound −6+65(5/6)^m+102/2^m+6^−m is already negative at m14 and decreases. Hence the same-frequency packet is negative at every k≥17. This is a formal extension of the coefficient formula beyond the archived runner range, not a physical covering theorem or a new residual sign. The residual-leak inequality still requires control of other frequency packets.

Archive lenses:
- https://github.com/eliottcassidy2000/math/commit/4e316fbd768afc8a93c8a72768ad48e449a98ea1 — square-root peel deviation: isolate the leading coefficient rather than treat the whole residual as a scalar
- https://github.com/eliottcassidy2000/math/commit/805d99e7e3654376b7ebcf48143ee020a6e1bb2a — smooth versus sharp grid error: removing the analytic sum exactly still leaves sharp boundary data
- https://github.com/eliottcassidy2000/math/commit/d27cf232cd0ffb805df4e52efe2f06235eb8544f — Delsarte/Krawtchouk moment LP: unit orbit averaging makes a coefficient exact
