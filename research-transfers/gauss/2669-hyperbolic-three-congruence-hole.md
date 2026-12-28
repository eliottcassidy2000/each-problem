# Transfer 2669 — The sharp hyperbolic three-congruence hole density is 1/8

Source https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L45484, S222, asks for an actual role for 1/a+1/b+1/c<1 and triangle group threshold. Here is a rigorous elementary arithmetic sieve analogue. Let a,b,c>=2 integers satisfying that strict reciprocal inequality. For arbitrary residues A mod a, B mod b, C mod c, the complement of their three congruence classes has natural density **at least 1/8**, with equality only (up to order) at moduli (2,4,8) and mutually disjoint classes. This is substantially stronger than the minimal hyperbolic union-bound slack 1/42. It is about one residue per modulus, not a global LRC danger union or Fermat-Catalan.

Proof: sort a<=b<=c. If reciprocal sum<=7/8, union bound suffices. Equality needs sum=7/8 and disjoint classes. The only sorted solutions are (2,3,24) and (2,4,8): if a>=3, b>=4 sum<=5/6; b=3,c would need 24/5, impossible. If a=2 then b>=3; b=3 forces24, b=4 forces8, b=5 forces40/7, b>=6 sum<=5/6. The (2,3) classes always intersect by CRT, ruling out first equality.

If reciprocal sum in (7/8,1), the only possibilities are (3,3,4), (2,3,c) for 7<=c<=23, (2,4,c) for 5<=c<=7, and (2,5,5). Check:
- (3,3,4): first two classes cover at most2/3, and mod4 independent of mod3, leftover >=(1/3)(3/4)=1/4.
- (2,3,c): first two classes leave1/3 by CRT, third removes <=1/7, leftover >=4/21>1/8.
- (2,4,5) or (2,4,7): first two leave at least1/4, c coprime to4; leftover >=(1/4)(1−1/c)>=1/5.
- (2,4,6): if first two overlap, mod4 class is inside mod2, leaving1/2, and third removes <=1/6. If disjoint, leftover is one class mod4, intersected with mod6 class in at most1/12 by CRT. Thus leftover >=1/6.
- (2,5,5): the latter pair removes at most2/5, independent of mod2, leaving >=3/10.
Finally exclude 0 mod2, 1 mod4, 3 mod8, leaving 7 mod8 exactly1/8. This demonstrates the old twin-prime sandwich {2,4,8} as a true extremizing congruence signature under the hyperbolic reciprocal condition, not merely an equal integer motif. The Hurwitz (2,3,7) signature has actual hole density (1−1/2)(1−1/3)(1−1/7)=2/7 for every choice of residues, because the three moduli are pairwise coprime.

We have not modeled the full LRC safe inequality by a single congruence class per owner, nor proved finite Fermat-Catalan or Beal. The lesson is that raw reciprocal curvature can be a very weak lower bound once actual CRT overlaps are retained.

Fresh archive lenses:
- https://github.com/eliottcassidy2000/math/commit/e9c4fbf8b242f97c19373a8f0c14d81b983710c7 — 12/24 vs 7/21 structural exception: distinguish literal equality from role.
- https://github.com/eliottcassidy2000/math/commit/97dde7273bb7289bf47825db75251c15e6e769a8 — Composite-14 moat: an actual covering condition needs more than density.
- https://github.com/eliottcassidy2000/math/commit/aeceda67edda23d2314ee6e32188760677abd1c5 — Hurwitz dimension ladder: the 42 margin and 1/8 realized hole have separate exact origins.
