# Transfer 748 — The 42/6174 staircase has an exact modular clock and no implied fixed-point ladder

Source https://github.com/eliottcassidy2000/math/commit/aeceda67edda23d2314ee6e32188760677abd1c5. Define L_d=2·3^d·7^(d(d+1)/2), d≥1, following its chosen interpolation (rather than claiming the next integer is intrinsically a fixed point). The exponents are named Pascal columns and L_(d+1)/L_d=3·7^(d+1). We can give a complete scalar modular period law.

For a modulus M coprime to 42, put r=ord_M(7), C=3^r 7^(r(r+1)/2) mod M. The least positive period of the full sequence L_d mod M is

T=r·ord_M(C).

Proof: L_(d+t)/L_d=3^t7^(td+t(t+1)/2). If this is 1 for every d, adjacent d ratios imply 7^t=1, so t=rm. The remaining constant is 3^(rm)7^((rm)(rm+1)/2)=C^m because the exponent difference from m*r(r+1)/2 equals r² m(m−1)/2 and is a multiple of r. Conversely C^m=1 makes the ratio unity throughout. For odd r the 7 factor in C disappears; for even r it is 7^(r/2), an involution. The formula retains the exact parity seam.

For arbitrary modulus M=2^a3^b7^c M_0, gcd(M_0,42)=1, CRT gives eventual period as follows. The 3-adic coordinate vanishes exactly from d≥b, the 7-adic coordinate exactly from d(d+1)/2≥c. Prior valuations strictly increase where not saturated, so no earlier d than max(1,b,ceil((sqrt(1+8c)−1)/2)) can belong to a periodic tail. The 2-adic coordinate has fixed valuation one (or is zero if a≤1); divide by 2 and use the preceding unit argument for 3^d7^tri mod 2^(a−1). Combining this modulus with M_0 is equivalent to using the unit formula on N=2^max(a−1,0)M_0 (define trivial modulus order1). This determines both exact preperiod and least eventual period, including p-adic valuation shores.

Exact period is a property of the constructed staircase, not of scalar Kaprekar or Hurwitz fixed functions. It parallels the peer's tanh-squaring local functional graph https://github.com/eliottcassidy2000/each-problem/commit/a1c57df89a55f50aec4fb94f95a6b12997323d3c: both separate unit order and valuation saturation, but this sequence includes quadratic exponents and a parity seam; no claim of a deterministic Collatz map.

Three archive lenses:
- https://github.com/eliottcassidy2000/math/commit/f6910d1d3b58144d05d51f8107b979fbf7d9abbb — opus-2026-07-14-S309: THM-810 wiggly dictionary (F1 degree; F2 stationary law H/|Aut|/2^m; F3 upset law; F4 unit cuts; F5 margin identity Sum(s_w-s_l) = x/2 + exact drift 8 - 4x/C(n,2), sampled-exact n<=20) + n=8 level-mean verdict HOLDS (mean law survives, pointwise dead) + S308 close-out (concordance decision, E_n dual, reciprocity negative) + HYP-6870 executed + boxeph THM-801 composition + indexes + session log
- https://github.com/eliottcassidy2000/math/commit/f559c2ee57ce591fb553a0f0b328c31cbf3cc9ba — mac-mini-2026-07-03-S35: GAP-A reduced to finite check (HYP-4070) - forced residues (odds) rigorous, GW unique single-swap, coverer-bound PROVED via opus THM-611 ({1..11,13,X} tight <=> X in {12,24}); ceded HYP-4069 to klein + SESSION-LOG
- https://github.com/eliottcassidy2000/math/commit/8bff16bd0301502e62896bb642cf30043fd9c09c — opus-2026-03-20-S92q: NEWTON'S IDENTITY OVERNIGHT — forbidden 7=p_3 and 21=p_5 of tribonacci, p_5=p_3*p_2=7*3=21 ONLY for k=3, e_3=+1 gives 7=1+3+3 (identity+virtual_2cycle+real_3cycle), Fibonacci p_4=7 but 21 NOT a Lucas number (tribonacci-specific)
