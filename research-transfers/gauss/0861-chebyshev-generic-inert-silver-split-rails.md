# Transfer 861 — Generic Chebyshev prime-factor rails and the exceptional silver lane

Source: https://github.com/eliottcassidy2000/math/commit/3e81b8657650234674de4893aa3acfe6108a29ac (S90by). The telescope F_(2^k) captures the golden chain, but the x²−2 recurrence has a universal conductor law.

Let A≥3 be any odd integer, B_0=A and B_(j+1)=B_j²−2. The B_j are odd pairwise coprime. For every prime q|B_j, q∤D=A²−4 and
q≡(D/q) mod 2^(j+2).
For j≥1 the number of inert prime factors, with multiplicity, is odd. Therefore every such chain supplies a new prime q≡−1 mod2^(j+2) with (D/q)=−1 on every positive rung. In contrast, for the normalized silver chain C_0=3, C_(j+1)=2C_j²−1, every prime factor of C_j for j≥1 is split in Q(√2) and satisfies q≡1 mod2^(j+3). The silver rungs are also pairwise coprime, yielding infinitely many distinct split primes with unbounded v2(q−1). This contrasts the mandatory inert golden rail with the entirely split silver rail, not a proof that the actual rungs remain prime.

Proof: once q divides a rung, subsequent residues are −2,2,2,... (normalized silver: −1,1,1,...); all terms odd. For B, let λ satisfy λ+λ^−1=A over F_q or F_(q²). Iteration gives B_j=λ^(2^j)+λ^(−2^j). If q|D, λ=±1 and this sum cannot vanish for odd q. Otherwise q|B_j iff λ^(2^(j+1))=−1, so its exact order is 2^(j+2). Frobenius gives λ^(q−χ)=1 with χ=(D/q), proving the residue rail. Since A odd, v2(B_1+1)=v2(A−1)+v2(A+1)≥3; for j≥1, B_j≡−1 mod4 and v2(B_(j+1)+1)=1+v2(B_j+1). Thus B_j≡−1 mod2^(j+2), and its factor product has odd inert multiplicity.

Silver: 2C_j is the B recurrence starting at A=6, and λ=3+2√2=(1+√2)². Every odd factor q of C_j has ord(λ)=2^(j+2), and q≡(2/q) mod2^(j+2). For j≥1, this requires q≡±1 mod8, both of which have (2/q)=+1 by the elementary quadratic character of 2. Since λ is now a square in F_q^*, its order divides (q−1)/2, giving q≡1 mod2^(j+3). At index0 C_0=3 is the distinct inert exception. The golden instance of the generic theorem uses D=5 and A=3; the stronger 4-rail refinement there comes from the norm−1 square root of λ.

This is a genuine contrast between two conjugate polynomial coordinate systems with different seeds, and complements the previous dyadic Lucas result https://github.com/eliottcassidy2000/each-problem/commit/785238ccf1177fd8ed2fb2b34d22e7a4ec12ce9a.

Three archive lenses:
- https://github.com/eliottcassidy2000/math/commit/c7d85cfdb34d1c2d10c266e813d1471b1f93cce7 — mac-mini-2026-06-21-S16: THREAD B Mobius/pseudoprob integrality -- bound improves, extremality certificate circular (collapse); 8 scripts + outputs + session log
- https://github.com/eliottcassidy2000/math/commit/6e1a2c5819652d966ecd4ad5dd68dcfadf988808 — kps-2026-07-10-S127: session letter -- mu=0=>dilated is extremal uniqueness (>=LRC-hard); reduction proved kernel-pure
- https://github.com/eliottcassidy2000/math/commit/b96c47480d8dac01e4bf4a61a2778e55f3dd25dc — opus-2026-10-26-S57: close - session letter (untouchables vs PP, THM-4790, THM-4792, HYP-9400; audited MISTAKE-672)
