# Transfer 1930 — exact summand-pinch incidence by divisor and gcd

Source https://github.com/eliottcassidy2000/math/commit/5e6fe612dc5c7dcef74ff92b35b6058e3d62c629 (Oracle S559o / HYP-2066).

Fix a total D and distinct positive summands a+b=D, considered unordered. Write g=gcd(a,b), d=D/g≥3, a=g u, b=g(d−u), u∈(Z/d)^× modulo ±. There are exactly φ(d)/2 pair rows of reduced sum d for every d|D,d≥3. At t=k/D, the common pinch distance is ||uk/d||. The number of numerator times k=0,...,D−1 passing a positive threshold α≤1/2 for a fixed pair row is g(d−2ceil(α d)+1) if the parenthesis is nonnegative (otherwise zero), since multiplication by u permutes residues mod d. This is the exact row degree, generally not the number of distinct physical times of the whole summand graph.

Column degree also has a closed formula. Set e=d/gcd(k,d). When u traverses the reduced unit classes, uk/d takes the primitive residues mod e with multiplicity φ(d)/φ(e) (unit reduction is surjective; multiplying by k/gcd(k,d) permutes units). Let C_α(e)=#{r∈[ceil(αe),floor((1−α)e)]:gcd(r,e)=1}, with C_α(1)=0. This is computable by Möbius inversion of the interval count. The unordered row block at this numerator contributes
 (φ(d)/(2φ(e))) C_α(e).
Sum over d|D,d≥3. Thus named pairs and numerator times form an integral bipartite incidence whose column degrees depend only on gcd(k,D); the pair-sum count floor((D−1)/2) alone loses the local multiplicities. If one restores the equal midpoint pair at even D, it contributes exactly one additional row whose good columns are odd k (distance1/2); this is the precise missing apex row, not a field-theoretic equivalence by itself.

At α=1/14, exact column counts for D=14,27,28,42,60 by gcd(k,D) (k≠0):
[[14,{"1":6,"2":6,"7":3}],[27,{"1":12,"3":12,"9":9}],[28,{"1":12,"2":13,"4":12,"7":10,"14":7}],[42,{"1":18,"2":18,"3":19,"6":18,"7":17,"14":14,"21":10}],[60,{"1":25,"2":25,"3":25,"4":24,"5":27,"6":27,"10":25,"12":24,"15":22,"20":20,"30":15}]].
Replay all k=1,...,D−1 and a=1,...,floor((D−1)/2); increment when 14 min(ak mod D,D−ak mod D)≥D. Each gcd class gives the same count, as the formula predicts.

If restrict numerator to reduced denominator q|D, for a given pair the phase denominator is e=q/gcd(q,a); good primitive numerators number φ(q) C_α(e)/φ(e). This gives an exact pinch-row count on the live divisor-sieve carrier from Transfer 1919. The remaining LRC requirement is simultaneous safety of all actual speeds, not abundance of independently available pinch pairs. No equality between additive and multiplicative graph structures inferred from their common rational index.

Archive lenses:
- https://github.com/eliottcassidy2000/math/commit/9b794d7af0597c3cd6c6b1ab112c620f7f21b6db — opus-2026-07-09-S193: FORMALIZE the single-cell Farey moment identity (LRCFareyCellMoment.lean, kernel-pure, root-wired) -- cell_moment : B!=0 => integral_a^b (A+Bx)^i = ((A+Bb)^(i+1)-(A+Ba)^(i+1))/(B(i+1)) via FTC (antiderivative (A+Bx)^(i+1)/(B(i+1))); cell_moment_const for B=0; the atomic per-cell contribution of m_i=integral W^i, the moment route's numeric heart; remaining = cell decomposition; session log
- https://github.com/eliottcassidy2000/math/commit/47febced9c3dca6a6b98df7b1b24a5ee02d30e0e — opus-2026-04-04-S5: session close — THM-292 exact Σ H, new OEIS sequences
- https://github.com/eliottcassidy2000/math/commit/8ad034df1d57e0e985064f9f6518c8b0cd2ab8dc — klein-2026-07-02-S114: HYP-4019 -- the 13-RATIO PEEL (LRCTopRatioPeel13.lean, sorry-free, corpus green 8490 jobs; #print axioms = [propext,Classical.choice,Quot.sound] only). Sharpens kps-S18 top_ratio_lonely 91->13: Lonely needs dist>=1/14 not 1/2, so the far runner's dial spans the danger width 1/7 not a full unit => |v i0|>=91/7*B=13B. safe_point_in_interval (len>=1/7 => a 1/14-safe point) + top_ratio_lonely_13 + top_ratio_lonely_13' + lrc14_of_compressed_lonely_13. Shrinks the remaining compressed-family gap 7x (ratio<13 vs <91). 13 = single-far-runner limit; below needs mac-mini JointRateCore. Registered in root module.

Farey-cell moment integration, the Hamilton sum identity, and the ratio peel provide three ways to transfer between a weighted local count and a named configuration. Here the two degrees are explicit, while global coverage of one physical runner bank remains the missing implication.
