# Transfer 2001 — exact saturation tariff for balanced three-site relation anchors

Source: https://github.com/eliottcassidy2000/math/commit/5c7b64643fa52d20319457f330edd6a903473f94 (S579o). The historical Lean build was unverified; this note provides a standalone mathematical extension, not a Lean build claim.

For distinct integer speeds v_1,...,v_n, n>=3, set g=gcd_i(v_i-v_1)>0, w_i=(v_i-v_1)/g. Fix any second anchor distinct from the first; assume w_2=d>0 by ordering the two anchors. Let L0={c∈Z^n:Σ c_i=0,Σ v_i c_i=0}, the balanced relation lattice. The three-site rows
R_i=(w_i-d)e_1 - w_i e_2 + d e_i, i=3..n,
span L0 over Q. Integrally their span B has exact quotient
L0/B ≅ (Z/d)^(n-3).

Proof: eliminate c_1 via augmentation and c_2 via the moment. Coordinates (c_3,...,c_n) identify L0 with the integer vectors satisfying Σ_{i>=3}w_i c_i≡0 mod d; the rows R_i project to d e_i. Because gcd(d,w_3,...,w_n)=1, the map (Z/d)^(n-2)→Z/d given by the coefficient vector is onto and has a split free kernel (localize at each prime power dividing d, pick a unit coefficient, then CRT). This is exactly the claimed quotient, including d=1 and n=3. The index d^(n-3) measures the integral gap left by a rational basis: choosing a pair with small normalized difference is optimal for this specific anchored construction. This is not a universal minimum over arbitrary relations.

Any speed vector u satisfying every named R_i lies in span_Q{1,v}, i.e. u=αv+β1, even if only the unsaturated basis is retained. One additional named unbalanced relation v_2 e_1-v_1 e_2 (for positive distinct v_i) satisfies the v-moment and has augmentation v_2-v_1≠0, so imposing it on u forces β=0. It follows that n-2 balanced three-site checks plus one two-site relation recover the rational projective speed profile. A primitive positive integer profile is then completely determined. If the final relation is dropped, translation remains invisible. The integer torsion budget is distinct from the rational reconstruction budget. The result connects the older augmentation-index law to a literal small-support relation matrix; no measure or general LRC proof. 

For (1,4,8,13,19) the gcd of differences is 1; anchor (1,4) yields d=3 and defect (Z/3)^2, despite full rational recovery with three balanced rows. Anchor (4,8) has d=4, defect (Z/4)^2. No need to assert a Lean compile success on unsupported environment.

Archive lenses:
- https://github.com/eliottcassidy2000/math/commit/72d71f0d76ed092f7ba59cf67735b1ec3ac0d173 — mac-mini-2026-06-28-S75d: the A..G recursion modes are CYCLOTOMIC FACTORS (HYP-3233) -- EVEN=(x-1)^2, FULL=(x-1)^3, ODD=(x-1)^3*Phi_2; mode=(x-1)^depth*Phi_d (depth=moment-order=(p+1)/2, Phi_d=character chi_2/chi_3/chi_7); extension=cyclotomic factorization x^14-1=Phi_1*Phi_2*Phi_7*Phi_14; apex Phi_7=de Moivre cubic=the irreducible hardness; verified sympy; NOT a proof
- https://github.com/eliottcassidy2000/math/commit/b23e83fc4797c2f0996f61055bb23f37a89795dd — opus-2026-07-06-S126: HYP-4596 -- SYNTHESIS: (C) is now a FINITE COVERING SYSTEM of rational-point certs (case1 mod-25 non-blockers GREEN + case2 q<=39 covers non-AP blockers + case3 easy + AP exception), not analytic rigidity; rewrote proof-map (C) section cleanly; residual = height-uniform covering (Erdos-flavored) + assembly wiring; no new Lean (synthesis+map)
- https://github.com/eliottcassidy2000/math/commit/3baa6c7dd5db9b93316050ecef1c6174eaf965bb — boxeph-2026-07-09-S13: HYP-5862 REFUTED -- 3a-ruler/anchor incompatible with covering (mod-3 duty = kill set; 20% rulers dead, exact 2650-set bank); hB5 doubling-rich arm is measure-route-only; script+out+log
