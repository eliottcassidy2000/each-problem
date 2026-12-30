# One-shot five-coordinate points for singular ambient codimension ≤3; nine-point rank fence

2026-12-30. Strengthens the [all-arity codimension-four compiler](https://github.com/eliottcassidy2000/proven-conjectures/commit/36f35e9b6099b6ff1ec2fba07a91249c6cbff35d) in a large subband, and gives an independent exact linear-algebra obstruction to the remaining nine-site fourfold configurations after [Euler's Gale-conic decoder](https://github.com/eliottcassidy2000/each-problem/commit/cedbaf9fff0cfee2a301beb637fae4cdfd798761).

## I. Every nonisolated singular cubic threefold has a geometric PR seed, without local arithmetic

Let X in P^4 be a cubic over a characteristic-zero field, with positive-dimensional geometric singular locus. If geometrically reducible, then a rational linear factor gives a point, or the only alternative is three conjugate linear factors whose common intersection in P^4 is a rational nonempty linear space. If a cone, its rational polar kernel supplies a vertex. These two cases include multiplicities.

For geometrically integral noncone X, use the complete geometric nonisolated classification, stated explicitly in the [2025 Cheltsov–Marquand–Tschinkel–Zhang paper, pp. 1–2](https://zhijiazhangz.github.io/singcube3.pdf), citing Yokoyama Prop. 4.2. The maximal-dimensional components of the geometric singular locus are one plane; one line; two intersecting lines; a smooth conic; or the smooth rational normal quartic (the chordal cubic). Additional isolated points in the line/conic strata do not change the canonical positive-dimensional carrier.

- Plane or line: the unique component descends as a rational subspace.
- Two intersecting lines: their intersection is a rational point even when the lines themselves are exchanged.
- Smooth conic: its rational plane lies in X, since every line joining two conic points lies in X (two double contacts), and their secants cover the plane. No conic rational point is necessary. This is an explicit plane, not just a genus-zero curve with unknown splitting.
- Chordal quartic: use a nonzero descended vector field on the genus-zero quartic, as in the [eight-site rank-three Gale closure](https://github.com/eliottcassidy2000/each-problem/commit/5ac97a2f2a479bf3a0c9aba2a8ccea0f2a3ed5e9). Its zero scheme has degree two because the tangent line bundle is O(2) geometrically. Then the quadratic point or its rational chord gives a rational point on X. This is not a claim that the singular quartic itself has a ground-field point.

Computing reduced singular components, their maximal-dimensional union, its span, intersecting lines and the chordal chart is fixed-degree elimination and field arithmetic in five variables. In the chordal stratum, a fixed-degree conic or vector-field descent can be computed over a bounded extension: pick a bounded-degree closed point of the quartic by intersecting a generic rational hyperplane, parametrize over a field where the genus-zero curve has a point, and use the induced PGL2 action on its three-dimensional vector-field space to descend. Thus all the displayed operations have PR bounds over Q. One can alternatively use the fixed-format rational-function atlas on this all-fields positive statement. No local arithmetic, no Hasse theorem, and no global point search is needed. For marked nonconical inputs the previously proved ambient escape still applies.

## II. A one-shot arbitrary five-coordinate theorem

Let Y in P^m, m>=4, be any geometrically integral cubic over Q with

    dim Sing(Y) >= m-3,

that is, ambient singular codimension at most three. Unlike the codimension-four case, these inputs are automatically soluble over Q.

Choose **any rational P^4** W in P^m, without any genericity, local tests, or pencil. Projective dimension theorem gives

    dim (Sing(Y) intersect W) >= (m-3)+4-m = 1.

If the restricted cubic is zero, choose any vector in W. Otherwise the entire displayed intersection lies in the singular locus of its restricted cubic, since all ambient derivatives vanish there. The classification/degenerate cases of I apply directly, giving a rational point on W. In particular choose W to be the span of any five coordinate axes. A rational point supported in those five coordinates is guaranteed. This is a stronger marked support theorem than existence in some adaptively chosen hyperplane. Preprocessing only computes the geometric singular dimension; after obtaining any five-coordinate restriction all algebraic complexity is in fixed dimension. For a conical marked chart that annihilates the radical, the prior exact smooth-quotient caveat remains: the projective witness may lie entirely at infinity.

For arbitrary fourfold singular-orbit work, this also strengthens the proper-span gate: whenever the invariant P^4 restriction acquires a positive-dimensional singular locus, it supplies an unconditional geometric point independently of any local solubility of the parent or section. If the section has a finite singular locus, the separate isolated case table still applies with its local caveats.

## III. Nine sites in P^5: a necessary rank drop, even on nongeneric configurations

Let Z be any nine distinct points of P^5 over an algebraic closure of a characteristic-zero field. Form the 54 by 56 linear matrix J_Z of the six projective homogeneous first-partial evaluations at each of the nine named points on the 56 cubic monomials. Its kernel is exactly the cubic forms double at those points (Euler identity in char 0). The rank is at most 54. **If rank is 54, no nonzero kernel form has only isolated singularities.** Thus every nine-subset of actual isolated singular sites on any cubic fourfold has rank at most 53. No transitivity or general-position test is needed for this criterion.

Proof: the configuration space of ordered distinct nine-tuples in P^5 is irreducible. Its open rank-54 locus U carries a rank-two vector bundle of double cubics and hence an irreducible projective-line bundle P(K) over U. On a dense open of configurations the nine points belong to the unique elliptic normal sextic, and the entire double-cubic pencil consists of cubics singular along that curve; see [Chiantini–Ottaviani–Vannieuwenhoven, section 2, exceptional cubic rank-nine case](https://arxiv.org/pdf/1504.00547). The pencil dimension two follows from Alexander–Hirschowitz in their argument. On P(K), the universal projective singular scheme has a proper morphism to the parameter bundle. The set of parameters with positive-dimensional geometric singular fibre is closed by upper semicontinuity of fibre dimension for proper morphisms. It contains a dense open and therefore the entire irreducible parameter bundle. This propagates the general-position contact theorem to all configurations of rank exactly 54; it does **not** automatically propagate across the rank-drop locus where the kernel expands.

So an isolated nine-site full-span orbit needs at least three linearly independent cubic forms singular on the nine names. This is an exact finite test in addition to the recent simple rank-three Gale plane / no four-collinear restrictions. If the input already has ten or more isolated singularities, all of its nine-subsets must satisfy the same deficiency, not just one chosen subset. It is not an assertion that the deficient loci are impossible or that their extra cubics have rational points.

## Connections

The archive [source padding](https://github.com/eliottcassidy2000/math/commit/f222bb745fc93a3a421032c3a88b43aeed984e76) motivates extracting a witness with unrestricted spectator coordinates set to zero: the five-axis theorem does literally that for every named choice. [Exact anchored-cell extraction](https://github.com/eliottcassidy2000/math/commit/6c0586d1a59a06021f6de69aad369024165a8848) separates support selection from the limiting argument; here the dimension theorem is strong enough to remove the selection entirely. [Degree-dependent moment detection](https://github.com/eliottcassidy2000/math/commit/0c76311af1051674bd37327f0042f53b247db033) is a reminder why openness of the rank-two pencil matters: a proof on the fixed-rank bundle does not control extra directions when the kernel jumps. The rank-jump sector, including the nonconic rank-three Gale cases, remains a genuine frontier. No unrestricted cubic solubility or IΣ1 theorem follows.
