# Transfer 1919 — divisor-normalized complete pinch bank

Source https://github.com/eliottcassidy2000/math/commit/cf65f4057f67adad02aea6baa6fbec295d58b335 (Opus S562b / HYP-2075).

For distinct positive integer speeds V with at least two entries, put F(t)=min_v ||vt|| on the circle. At a global maximum below 1/2, at least one increasing and one decreasing active affine branch meet: if all active branches slope in the same direction, a sufficiently small motion increases F. None is at its own apex since F<1/2. Thus (a+b)t is integral for two distinct speeds a,b. If F=1/2, all phases are half-integers and every pair sum again gives a clock. Hence the full pair-sum grids suffice to compute the maximum. The singleton case uses its own half-period.

Important distinction: scanning only numerators coprime to the ORIGINAL pair sum can lose pinch times. Instead form the downward divisor closure Q={d≥2:d divides a+b for some distinct a,b}. The union of the grids is exactly the disjoint union of reduced fractions j/d with d∈Q, 1≤j<d, gcd(j,d)=1, plus 0. Every d dividing some v is dead (at every fraction of denominator d that runner hits zero); remove these d to obtain Q_live. The reduced numerator test is exactly n min(r_i,d−r_i)≥d for r_i=jv_i mod d. Reflection pairs j↔d−j, so the candidate count is exactly (sum_{d∈Q_live} phi(d)+1[2∈Q_live])/2, before that residue test. This pruning preserves the maximum since the maximum is positive (small positive t has all vt nonzero). No independent sampling assumption.

Among grids indexed by Q_live, its maximal elements under divisibility are the unique minimum subfamily whose union contains every live reduced fraction (possibly also dead smaller fractions); necessity follows from the primitive point 1/d for each maximal d. This is a minimal *complete grid carrier*, not a minimum set to find one witness.

For the AP V={1,...,k}, k≥2, pair sums cover [3,2k−1]. All d≤2k−1 occur in Q except d=2 at k=2. All d≤k are dead. Thus Q_live=[k+1,2k−1], an antichain. Exact reflection-reduced count is (sum phi(d))/2, k+1≤d≤2k−1. No fixed small modulus claimed sufficient for arbitrary sets.

Exact fixed computation on primitive subsets of {1,...,11}, size n−1 for n=3,...,8: 1,773 boards, 72,289 reduced reflected candidates, 16,556 dead by a named speed multiple, 55,733 survive the cheap test and require the literal residues. Enumeration: form divisor union, loop a=1..floor(d/2) with gcd=1, count before and after divisibility rejection. Not an unrestricted LRC result.

Archive lenses:
- https://github.com/eliottcassidy2000/math/commit/7218dce9acc4524384b2b2d5d12029e8b1497e58 — klein-2026-07-11-S255: extremal-candidate evaluator + reflection (algebraically-special extremals) + session log + hill-climb guard
- https://github.com/eliottcassidy2000/math/commit/359afa6d014d3fd0f559712c15fb9e972a1f4b81 — opus-2026-07-09-S178: dissociated looseness UNIFORMLY Riesz-certifiable DECOMPOSITION-FREE -- sup_dissociated inf_R int(M*R)/int(R) <= 0.55 < 1 (45 adversarial sets, margin >= 0.45) => inf L>0 dissociated, no two-scale/drift (sidesteps mac-mini r>=7 impossibility) + no Mertens; margin governed by additive energy SUM|S-hat|^4; HYP-5670 + reflection + script
- https://github.com/eliottcassidy2000/math/commit/05b62aad837de36dd0d41aa1f4e26373809d8cee — opus-2026-07-06-S94: HYP-4226 -- END-TO-END DEMO GREEN (LRCClearRows: certs -> descent surface -> strict lonely time; corpus 8684) + T-sweep bars 52/58 + l>=9 box [14,52] CLEAN (10.88M, unique exception = non-primitive tight dilate) + SAT-hardness note; my section closes

Extremal candidate evaluation, decomposition-free dissociated tests, and the explicit clear-row pipeline suggest the precise separation: remove a denominator only with a literal certificate, not because it is absent from a scalar sample.
