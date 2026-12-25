# Transfer 1006: exact involution fixed-path refinement of the Paley orbital count

Source kind-pasteur S18g https://github.com/eliottcassidy2000/math/commit/5ceb7ff8d2d9b44b9e7131cff88b3aa94fcbcc88. The archived 1729 echo is the reported Hamilton orbit count at p11. Rather than a moonshine identification, introduce an exact second observer on those orbits.

Let p≡3 mod4 prime, Paley arcs x→y iff y−x is square. The affine group of translations and nonzero square multipliers acts freely on labelled Hamilton paths: a fixed ordered list fixes each vertex. Quotient translations by starting path at0, then quotient square multipliers. The involution J on normalized paths (0,v1,...,v_(p−1)=d) sends it to (0,d−v_(p−2),...,d−v1,d). It is directed-path preserving, because it reverses order and also negates each directed difference in the opposite order, leaving the original forward differences as a multiset. J²=id and J commutes with square multipliers. If an orbit of the square subgroup is J-fixed, there is a multiplier g with J(path)=g path; commutation and freedom imply g²=1, so g=1 since (p−1)/2 is odd. Thus fixed orbital paths have precisely the literal symmetry v_i+v_(p−1−i)=d.

There are two endpoint charts d=1 and d=−1, since −1 is nonsquare and the square multiplier action is transitive and free on each nonzero sign class. The fixed path's midpoint is d/2. The other reflection pairs {x,d−x} exclude {0,d} and midpoint. A fixed path is determined by a directed path from 0 to midpoint choosing exactly one vertex from each remaining pair in arbitrary order; the rest is forced by J. Conversely every such path gives a directed Hamilton path of the required symmetry, since the reflected reverse edges are valid. This gives an exact DP on subset of the (p−3)/2 pairs and one last chosen vertex.

Computed exact integer fixed-orbit count (p, d=1, d=−1, total):
3,0,1,1
7,1,2,3
11,20,17,37
19,32282,31391,63673
23,2628877,3177626,5806503
31,65472895749,75063186150,140536081899
Replay: enumerate pairs one lexicographic representative at a time, let their ordered two vertices form an array. Seed states on vertices beaten by0; add a vertex if its pair not yet selected and last→new is an arc; full-state sum over last vertices beating d/2. For zero pairs return whether 0→d/2. All displayed counts and DP intermediate path counts are exact integers below 2^53. Complexity O(p² 2^(p/2)) arithmetic versus full subset DP O(p²2^p). At p11 the reported 1729 affine path orbits have 37 fixed orbits and (1729−37)/2=846 two-orbit pairs; the arithmetic decomposes 1729=37+2·846. Not a Monster representation identity. For all p the fixed count is odd because H is odd and the affine group has odd order, though the fixed count itself is a much finer invariant. No need to identify the full automorphism group with the affine subgroup for this conclusion.

Archive connections: cite-chain nested windows suggest the half-path DP; the cyclotomic single-shot refutation warns against identifying a numerical echo with a representation; the Landau/E8 audit motivates the literal named sign split. Compare Littlewood's finite/coherent cocycle charts: involution fixedness on a quotient is not generally lifted fixedness, but here the odd affine stabilizer gives the exact lift.

- https://github.com/eliottcassidy2000/math/commit/77d49b2c8fff5460f5ef49005038effa62aa4775 — kind-pasteur-2026-07-02-S19: LRCChainPeel.lean kernel-pure (spread7 + nested-window engine + cite_chain_lonely) + root import repair + INDEX/log/letters
- https://github.com/eliottcassidy2000/math/commit/b436291201fa1aba092c9fb1c745e4cbe5cbb02f — opus-2026-07-20-S423: THM-1710 -- cyclotomic single-shot refuted (tuned |a|=multinomial ratio); resultant non-vanishing replaces it (8/8 tunable trinomials); JC/THM-415 unification withdrawn; amoeba-separation conjecture HYP-8520
- https://github.com/eliottcassidy2000/math/commit/48798772b327b30af893829947822d60b72b353c — opus-2026-07-15-S318: close-out -- THM-868 (E8 bridge + Landau corona + climb law + Feit-Thompson face) + HYP-6945 + results INDEX + session log
