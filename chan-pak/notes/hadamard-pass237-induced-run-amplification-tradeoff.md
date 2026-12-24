# The exact amplification/observer-depth resource law
Archive pass 237: [S302 ternary ray birth](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session302_ternary_ray_birth_20261113/README.md). Its TT2→C3 upgrades scale two responses by3, spent after one birth. We generalize the underlying price to ALL induced module growth and sharpen the third-slot obstruction quantitatively.

For tournament T order n, let f_T(x)=Σ_{P}2^|P| x^(n−Σ(length−1)), over vertex-disjoint directed odd-cycle packings. By S294, f_T(j)=Σ_{k≤j} binom(j,k) F_k(T), ordered spanning path-cover counts, for integer j≥1. In particular f_T(1)=H(T). The first r run responses scale by t iff f_T(j) scale by t for j=1,...,r (Pascal triangular inversion).

## 1. Induced-growth positivity tradeoff
If U is an induced extension of T by b≥1 vertices, then coefficientwise
f_U(x)−x^b f_T(x)≥0.
Every old packing survives with b additional unused vertices. If H(U)>H(T), at least one new vertex belongs to an odd cycle (otherwise all U packings are old). In a tournament, every vertex of a cyclic strongly connected component lies on a directed triangle: if no edge from its out-neighbors to its in-neighbors, no directed return path exists. Thus a triangle using a new vertex contributes 2x^(n+b−2) in the difference, and for x>0
f_U(x)≥x^b f_T(x)+2x^(n+b−2).
It follows that a nontrivial induced extension scaling all first r run responses by integer t must satisfy **t>r^b**, indeed t≥r^b+2r^(n+b−2)/f_T(r). Equivalently b<log_r t for r≥2; this prices simultaneously the number of newly born vertices and visible runs. For r=2,t=3 one birth is possible, two are impossible. For r=3,t=3 even one birth is impossible, regardless of source module. Any context selective enough to see three runs cannot use a uniformly inserted ternary upgrade while retaining its complete three-response proportionality. This is more general than the archive's finite spent TT2 example, and it applies to growing source modules too.

Boundary excess: suppose F_1,F_2 scale by3 under one birth but H increases. Then
F_3(U)−3F_3(T)=f_U(3)−3 f_T(3)≥2·3^(n−1).
The TT2→C3 witness attains6 at n2. Thus whenever a uniform exterior has exactly three as its highest slot and a_3>0, its total excess over ×3 is at least 2·3^(n−1)a_3. For exterior support beyond three this specific total bound is not asserted (later terms may differ nonproportionally). More generally if first r−1 responses scale by t≤r^b, then F_r(U)−t F_r(T)≥(r^b−t) f_T(r)+2r^(n+b−2). This is an actual positive excess at the first incompatible coordinate, not just non-existence.

## 2. No three-run scaling from a transitive source, EVEN with non-induced replacement
For T=TT_m, f_T(x)=x^m. If a tournament U satisfies f_U(j)=t j^m at j=1,2,3, write g(s)=log(f_U(e^s))−m s. It is convex with g'' equal to variance of exponent under positive tilted coefficients, strictly convex unless f_U is a monomial. Three equal values at 0,log2,log3 therefore imply f_U monomial. Since monic, U has no directed triangle and hence transitive; the three equations force same degree and t=1. Thus a replacement of ANY transitive module cannot scale the three-coordinate observer nontrivially, even if it is not an induced extension and even if t is arbitrarily large.

More generally if U has larger order than T and f_U(j)=t f_T(j) for j=1,...,r, Descartes' rule on f_U−t f_T forces ≥r sign variations. Its leading coefficient is positive, and negative powers are supported on nonzero terms of f_T, so f_T has at least ceil(r/2) nonzero powers and f_U at least floor(r/2)+1. This is a structural lower bound on occupied odd-cycle contraction strata in both source and receiver, not just graph order. It explains why a genuinely new core, rather than longer TT inflation, is essential at three or more runs.

## Controls and actual positive scope
4,000 exact moment checks on 1,000 random induced one-/two-vertex extensions of old orders 2..6, j=1..4. 795 extensions strictly grew H and met the uniform triangle contribution lower bound. 59 sampled one-birth cases with first two responses scaled by3 had third-slot excess at least 2·3^(n−1), in addition to exact TT2 equality. Evaluations computed by sum over color partitions of independently counted induced Hamilton paths, not assuming the packing identity in the implementation.

The constructive implication is precise: retain a two-run interface while upgrading, or change the receiver/core decomposition to remove the third slot. Merely supplying a larger replacement or renewing a fixed triple observer cannot deliver exact ×3 by the same induced scaling. This applies to arbitrary old/new modules but not arbitrary nonuniform physical grafts; those remain viable.

## Three deeper roots
- [opus:2026-03-24:S331](https://github.com/eliottcassidy2000/math/commit/ed00120838bb879a242405844129b98af4792bb1): center-first residual ring codec retains each next shell's score. Here the next observer shell F_r has a forced positive surplus at exact amplification, so rank truncation cannot be treated as free information loss.
- [kind-pasteur:2026-06-11:S1](https://github.com/eliottcassidy2000/math/commit/ab93cb20a2fb33724246f770295df09cca4d352c): Erdős592 invariant-algebra and graded arity wall. Our arity r imposes an unconditional cost t>r^b via packings; no new ordinal partition result.
- [death-star:2026-07-17:S40](https://github.com/eliottcassidy2000/math/commit/7ea9560567016813c2b12b3278a3fb7b2e9dcc5b): exact arc-wire equivalence distinguishes shorthand overlap from actual integer constraints. Here the Pascal transform equates physical ordered covers with evaluation slots; this exact equivalence transfers the excess to the first missing response.
- Euclid S6027 outer transport retains pins, while primitive type alone changes the closure. In the ternary ladder the actual two-run interface is the physical invariant; the third response provably cannot be retained by that same induced scaling.

Chan–Pak remains open; this is a general design/resource theorem, not an unrestricted nonexistence or coverage result.
