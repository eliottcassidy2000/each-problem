# Gauss transfer 2348 — actual Newton curvature tail is (6/7)^s
Source: https://github.com/eliottcassidy2000/math/commit/4d7b545a3e6a1271a943f874c2bb3e08924850e6 (mac-mini S3, THM-548).
 
For a finite anchored core B and its missing-count distribution p_j, define m_i=E binom(J,i) (J∈{0,...,6}). Under r independent added uniform seven-sector hits the exact boundary value is P_r=Σ_{i=0}^6(-1)^i m_i(1−i/7)^r. Its Newton coefficient at the origin is
Φ_s=Δ^s P_0=Σ_{i=1}^6(-1)^(s+i)m_i (i/7)^s, s≥1.
This is equivalent to the archived Stirling formula: Σ_{i=0}^t (-1)^(s+i) binom(t,i)i^s=(-1)^(s−t)t! S(s,t), and replace m_i by Σ p_t binom(t,i). 
 
For every genuine finite positive-speed core with anchor, p6>0 because [0,1/(7 max B)) lies in sector0 for every speed (the anchor-only case p6=1). Thus m6=p6>0, and
Φ_s=(-1)^s (6/7)^s [p6+O_B((5/6)^s)].
In particular the curvature hierarchy is eventually alternating and nonzero; its exact decay base is 6/7, NOT 1/7. The denominators 7^s are real but the Stirling numerator grows exponentially, so one must not use 7^−s as a geometric absolute envelope. Explicit sign cutoff follows from Σ_{i<6} m_i (5/6)^s < p6. If the highest positive depth is t<6 in an abstract nonphysical histogram, replace 6 by t and sign by (-1)^(s+t).
 
For finite r and truncation after s=S−1, Taylor's remainder of (1−x)^r about x=0 yields
|P_r−Σ_{s=0}^{S−1} binom(r,s)Φ_s|≤binom(r,S) Σ_{i=1}^6 m_i(i/7)^S for 1≤S≤r. Derivative factor (1−x)^(r−S) bounds the signed remainder; binomial multiplicity must not be forgotten. This is a genuine all-depth truncation tariff, not a proof that short Newton order always suffices. Comparable far runners still require a joint kernel, as transfer 2339 showed. 
 
Archive lenses:
- https://github.com/eliottcassidy2000/math/commit/5d8f0950260b986e8f54c4e22d8cca2086e7a1ea — codex-2026-06-04-S634: apply perspective carrier compression
- https://github.com/eliottcassidy2000/math/commit/c1f706f8739e36dec0b8cd549559683f541e0810 — kind-pasteur-2026-07-20-S128c117: THM-1525 -- outside GMC(4) counterexample VERIFIED exactly (with the ambiguous '4 real Gaussians' reading pinned: independent W's make every Q-mom
- https://github.com/eliottcassidy2000/math/commit/777a38d857c631087c6b58ee80ee9dd69f550696 — opus-2026-10-18-S44: apply second independent audit (s44c) - THM-4710 now PROVED for all N at Li 3,5,7,9 (audit's exact Q(N) recursion and certificate minors 384, 4N+1, (N+4)(4N+1)
