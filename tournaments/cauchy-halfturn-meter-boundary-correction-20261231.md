# Half-turn H=1 meter: exact boundary tie correction

Actual archive [codex S26b](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L59082-L59093) and [actual code](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/04-computation/H_loneliness_meter_s26.py). Its sample records are continuous random sorted positions, so they do not test the exact antipodal boundary at all. The assertion H=1 iff max gap≥1/2 after index tie completion is false there.

Small counterexample using even the sorted labels: positions (0,1/4,3/4). The source orients 0→1, 1→2 (antipodal tie, lower index wins), 2→0. Thus H=3 but max gap=1/2. This is not a floating-point issue.

## All degeneracies classified

Use the source's convention: positive clockwise separation <1/2 points forward; collisions and antipodal pairs point from lower to higher label. Let G be the largest circular gap, counted with multiplicities, n≥2. H=1 iff transitive (Rédei or the ordinary triangle characterization plus path insertion).

* If G>1/2, all sites lie in an open semicircle. The angular order, breaking within-position collisions by label, is a transitive order. H=1.
* If G<1/2, no closed semicircle contains all sites, so no vertex can have outdegree n−1: its out-neighbors must lie in the closed forward semicircle. Hence the tournament is nontransitive and H>1. This argument works even at collisions and antipodes.
* If G=1/2 and only two distinct positions occur, they are antipodal. Every arc is a tie, and label order is transitive, H=1.
* Otherwise G=1/2 has a unique empty semicircle, with the points contained in the complementary closed semicircle [a,a+1/2]. Denote the initial endpoint class A, final endpoint class B, intermediate class I nonempty. The non-tie arcs go A→I→B and internally angular forward. The board is transitive iff every antipodal A/B tie points A→B, i.e. max label(A)<min label(B). If not, let b∈B,a∈A give a backward tie; any i∈I gives the directed triangle a→i→b→a. All directed triangles are of exactly this type, because A∪B is itself label-transitive and the rest is angular-transitive. In particular c3=|I|·#{(a,b):label(b)<label(a)}.

For distinct sites at G=1/2, there is just one antipodal pair. If forward, H=1. If backward, the board is the transitive angular order with its extreme arc flipped. Every nontrivial directed cycle contains this one return edge; it is formed by choosing a nonempty subset of the n−2 intermediate sites in increasing angular order. Odd cycles correspond to odd subset sizes, and no two cycles are disjoint. The full odd-cycle expansion gives
H=1+2^(n−2) (n≥3).
Equivalently use the [single-flip transitive span theorem](https://github.com/eliottcassidy2000/each-problem/commit/6e0b5282010bb8e3d25deed46c7e03be6c6e84c1). Thus arbitrary index tie completion can introduce an exponentially large false reading at the very boundary the source intended to treat as bunched. At fixed geometry with |A|=a, |B|=b and random uniform labels, probability of H=1 in the nontrivial boundary case is exactly 1/binom(a+b,a). For distinct sites it is 1/2.

The tie-independent detector is H_min=minimum over all orientations of antipodal ties (keep collision classes label-forward). H_min=1 iff G≥1/2, since at the closed semicircle boundary the tie orientations can be chosen angular-forward, while G<1/2 forbids a source for every orientation. Better for the physical speed trace: report G directly or keep both one-sided limits of H when a real phase wall is crossed. Neither arbitrary tie completion nor its minimum is an anchored 1/n detector.

For nondegenerate triples, cyclic iff their three successive circle gaps are all <1/2 (if any exceeds 1/2 they lie in an open semicircle). At an equality triple, the endpoint tie criterion above is exact. This completes the source's requested missing triple formula including degeneracies.

Archive lenses: [binary cut/cycle charts](https://github.com/eliottcassidy2000/math/blob/484e61c81f70e3a2a9fbfed08d68f6807c394ff5/07-reflections/tournaments-and-even-graphs.md), [principal self-converse paths](https://github.com/eliottcassidy2000/math/commit/1f59048a8255dcf3cd1959aeb40ff839cc37979c), [tangent versus actual deformation](https://github.com/eliottcassidy2000/math/commit/61efa9fb4fcd0fde9e071f4e4f3ff7bc0c317b35). Compare the peer's marked Hamilton deletion tests: a count preserving nondegenerate geometry is not entitled to assign the actual value on a wall.

Exact grid replay: all 55,980 labeled configurations of 2 through 6 sites on Z/6 (including repeated positions) agree with the classification by literal directed-triangle detection; 13,584 of them have G=1/2 and nontransitive tie completion. The continuous sample missed an entire boundary stratum.
