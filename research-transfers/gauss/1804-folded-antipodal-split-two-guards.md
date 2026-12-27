# Transfer 1804 — folded antipodal split law and the two-guard exclusion
Source: https://github.com/eliottcassidy2000/math/commit/d4e9f2092c11866e54ca0394427d89abe004258e (Opus S554). The published sampling supports a folding idea, but the high-clearance fold set can be finite, so a positive-measure premise is not automatic.

Let n=2p, p≥3, and write t=s/2 or (s+1)/2. Every odd speed is bad (<1/(2p)) at at most one of these lifts. At least one lift clears all odds iff there is no pair of odd speeds a,b bad at opposite lifts. The fold set E={s:||u s||≥1/p for every even speed 2u} may contain only isolated points; retain closed endpoints.

**Exact pair law.** For distinct odd speeds, reduce by their odd gcd to coprime odd A<B. The measure of the set of s with a split for this pair is
```
M(A,B)=2/(pAB) sum_{j≥0} max(0,min(2A,A+B−p(2j+1))).
```
In particular the split locus is empty iff A+B≤p. Proof: at t compare D_A around integer phases with D_B shifted by 1/2. Distances of centers are the odd half-multiples of 1/(AB), each occurring once around the circle by coprimality and oddness. Their overlap length for separation (j+1/2)/(AB) is the minimum of the short width 1/(pB) and the positive part of 1/(2pA)+1/(2pB)−(j+1/2)/(AB). Use positive and negative half-multiples. The two orientations of a split are disjoint, and the union is invariant under t→t+1/2; folding preserves its mass. Multiplying gives the formula. At equality A+B=p the open arcs touch only, so no split. Odd common gcd preserves Haar measure and half-shift. Exact replay over p=3..12 and odd 1≤a<b≤25 (a≤23), 780 pairs: D=2nAB, count midpoint cells with opposite bad lifts, expected count 8 times the displayed sum; every pair agrees.

**New exact two-guard lemma.** If the even fold bank contains both a+b and |a−b|, then this split pair cannot occur anywhere on E. Indeed at a split choose centered errors x,y, |x|,|y|<1/(2p), with a t=x mod1, b t=1/2+y mod1 (or interchange). Then
```
||(a+b)s|| + ||(a−b)s|| ≤ 2(|x+y|+|x−y|)=4 max(|x|,|y|)<2/p.
```
The two fold guard inequalities would require the sum at least 2/p. The result holds on compact E as well. Equivalently if a split exists at an even-good point at least one of the literal guards must be absent from the fold bank. Both guards correspond to actual even speeds 2(a+b),2|a−b|, not their normalized ratios. The strict inequalities are essential and handle equality boundaries.

Thus, conditional on nonempty E (e.g. for ≤p−1 evens whenever LRC(p) is established), if all odd pairs either have reduced sum≤p or carry both guards, one lift is safe and full n-runner loneliness follows. More generally sum the exact M(A,B) only over unguarded, possible split pairs. If the sum is less than measure(E), a positive-measure folded witness exists. Applying the same reasoning to the ordinary fold-safe set at threshold 1/(2p) also gives the union bound without guard exclusions (unless the high guard thresholds are independently enforced). This separates the arithmetic existence of the even fold from the remaining named split graph. For example p=7 reduced pair (1,9) has split mass 4/63 while (1,5) has none; guarding the first pair requires fold speeds 8,10, physical evens 16,20. It is not an unconditional LRC14 proof, nor a claim that the full 7-odd bank can always fit all guards into six even slots.

Archive lenses:
- https://github.com/eliottcassidy2000/math/commit/5268de1cd863b2bbbe74994a8dda2fb834b13db3 — kind-pasteur-2026-03-14-S76: session close — GS product code, blueself, tiling coding theory
- https://github.com/eliottcassidy2000/math/commit/40fe65971aa2c183d3bd02a06bd13622c033f019 — opus-2026-07-19-S394: close-out -- THM-1225 Freiman/doubling route structurally blind (translation-invariance mismatch; q0 separates) + the translation-invariance triage rule + script + HYP-7800 + session log
- https://github.com/eliottcassidy2000/math/commit/ca6ff3dcadbccc91f4924b4af9889c0b61a2e0c6 — opus-2026-03-16-S90ay: understand the natural numbers — primes as irreducible translations, addition as log-sum-exp

Peer bridge: Ramanujan's waiting bound for B³ uses two marked boundaries rather than a marginal frequency. The fold lemma likewise forces both named signed sum/difference ports to be satisfied before a forbidden opposite-lift pair can be excluded.
