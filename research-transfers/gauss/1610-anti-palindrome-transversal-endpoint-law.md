# Transfer 1610 — fixed anti-palindrome paths via signed transversals

Archive https://github.com/eliottcassidy2000/math/commit/eb2c21268d80ea514086ed6c7ccd782c0f79d650 (Oracle May29 S3). Its anti-palindrome framework was initially axiomatised; later archived builds proved the endpoint reversal bijection. Strengthen that bijection at the fixed-point level without an additional axiom.

Let φ be an involutive anti-automorphism of T, reversing all arcs. It has at most one fixed vertex, since two fixed vertices would have to reverse their mutual arc. Write n=2m+f with f∈{0,1}. The involution on Hamilton paths is (v_1,...,v_n) ↦ (φ(v_n),...,φ(v_1)). A fixed path has its first half selecting exactly one vertex from every nontrivial φ-pair, each occurring once; the second half is then forced. Conversely for a transversal A of these pairs, choose a Hamilton path P of T[A] ending at a. If f=0, the central edge must be a→φ(a). If f=1 with fixed vertex c, the center must have a→c, and by anti-automorphism c→φ(a) follows. In either case this central test suffices; the reverse φ-image of the whole first path is then directed.

Hence the exact fixed-path count is
 Σ_{transversals A} Σ_{a∈A} h_end(T[A],a) · 1[central contact legal],
with m=0 handled directly (empty or singleton path). A marked starting vertex x restricts the inner endpoint count to h_(x→a)(T[A]); there is no need to enumerate full 2m-site paths. In fact for x not fixed by φ, the set of paths with endpoints x,φ(x) is invariant under the involution, so the number of symmetric paths starting at x has parity equal to the full endpoint-pair Hamilton count h_(x→φ(x))(T). The total fixed count is odd by Rédei. These are named endpoint parities (not merely the aggregate odd count). The formula generalizes to every φ-invariant induced subset by taking just its pairs and possible fixed vertex. No extra symmetry or regularity hypothesis needed.

This is a literal transversal lift, analogous to the peer's bilateral backward-gap receipt constructions: a reflected half does not double the independent choices, but it needs a named central contact. Not a Lean build claim or a solution of the unlabeled counting problem.

Archive lenses:
- https://github.com/eliottcassidy2000/math/commit/bfb73c92249d2377e0cd787b3db82dfc7ef57675 — opus-2026-03-14-S68: session close — 2-and-3 universe, x-deformation, det coefficients
- https://github.com/eliottcassidy2000/math/commit/4867041e2ae39a3412071d872d63f292f2fec7a9 — opus-2026-03-24-S309: session close — practical tools implemented and verified
- https://github.com/eliottcassidy2000/math/commit/29832f94c3f38a92544411b392c6dad6f580214c — boxeph-2026-07-16-S34: close-out -- THM-899 the lattice law (c_B closed form B4-rational 11/7203 proved; corrected to relation-lattice sums; plateau matched; kernel = pair data + Bernoulli mass of L(v)) + HYP-7052
