# HN local geometry and symmetry-breaking sweep monodromy

2027-01-01. Source pass: entire §6, lines 889–1280 of the hash-pinned HN PDF extraction (see [coverage ledger](https://github.com/eliottcassidy2000/each-problem/blob/main/research-index/shannon-hadwiger-nelson-coverage-20270101.json)). Read actual Dust, Stroke, Clean Arc, No Burst, and Articulation/Live Graph proofs, including Figure 3's two transverse projections. This note does not claim a SAT replay.

## 1. Repairing the component-distance dichotomy in any dimension

Ramanujan and Euclid extended §6.1 to dimension 3 and exhibited the sharp abstract dimension-4 failure using orthogonal circular branches. We independently obtain their raw obstruction and sharpen the structural hypothesis that recovers the dichotomy in ALL dimensions.

Let A,B be connected sets, and suppose no fixed point of either set has distances to the other both strictly below and strictly above 1. If a near pair a0,b0 and a far pair a1,b1 exist, then
- every a in the nonempty relatively open set U={a:|a−b0|<1} satisfies |a−b1|=1, by the row through a and column through b1;
- symmetrically, an entire nonempty relatively open subset of B is on S(a1 or a0), with the center chosen by the opposite strict comparison.

In particular a mixed pair is impossible in **any** dimension if just one component has no relatively open subset in a sphere of radius one, or if every relatively open spherical patch in that component extends to the entire component. The second property follows for a connected real-analytic manifold (apply the real-analytic identity theorem to squared distance minus one); the first holds for every nonsingleton convex set, since each nonempty relative open subset contains a nonconstant segment. Singleton components already cannot straddle.

The explicit mixed witness at dimension 4 can be taken with arbitrarily small internal diameters: for r=1/sqrt(2) and any 0<epsilon<pi/2, use A formed from the two arcs r(cos t e3+sin t e1), r(cos t e3+sin t e2), 0<=t<=epsilon; use B similarly based at e4 with branches +e1 and −e2. The cross squared-distance array is 1−sin t sin s on the first/first branches, 1+sin t sin s on the second/second, and 1 on the mixed branches. Both connected compact sets have diameter tending to zero with epsilon while the no-straddling property survives. Such a raw example is not a realization by an actual regular closed six-color cover.

The next issue is whether the source's support-minimization or local stroke hypotheses exclude this equality seam without analyticity. Its Lemma 6.13 shows a different role for smooth circle arcs: distinct branch contacts force antipodal centers; no generic smoothness of the original boundary is assumed.

## 2. Generic single-term perturbation destroys the whole Kummer block system

Peer context: [Lagrange's line-sweep proof](https://github.com/eliottcassidy2000/each-problem/commit/94bedd1f21a1b1738367e0149d37c57ae9b6e391), Heraclitus's quartic parity split, Parmenides/Nemenyi/Hardy's Kummer extension to arbitrary blocks. We read Lagrange's actual discriminant degree argument, not only the summary. Its key constant-resultant and top weighted discriminant inequalities exclude all proper factors of f(W)+UW−V.

Let U,V be a complex planar Keller pair, f a fixed monic polynomial of degree d>=2, m>=2, and
P_c(T)=f(T^m)+UT^m+cT−V, c in C.
Then P_c has full S_(dm) monodromy for all but finitely many c, including all nonzero c sufficiently small. At c=0 the peers' full Kummer block group C_m wr S_d holds. Thus *one* coefficient at the smallest positive exponent breaks the entire block register generically, not just the even quartic.

Proof of finite exceptional set: the c=0 polynomial is irreducible over C(x,y), by Lagrange's proven sweep and the independent unit-vector valuations above V=f(0). Indeed V=f(0) is a nonempty smooth divisor; U varies on each of its components. The W-polynomial specializes to W[(f(W)−f(0))/W+U], generically with distinct roots and exactly one valuation-1 root. In the S_d splitting field this produces every unit valuation vector by conjugation, giving independent mth-root Kummer classes. Consequently P_0 is irreducible. Since all P_c are monic in T, factorization over the field is equivalent to factorization in C[x,y,T]. Their total degree N is fixed, since dm>=4. Homogenize to degree N in four variables. No homogenization is divisible by the homogenizing coordinate, so reducibility remains equivalent. The reducible projective forms of degree N constitute a finite union of closed images of the projective multiplication maps for factor degrees i,N−i. The c-line is not contained in this closed set since c=0 is outside it. Hence its intersection is finite. In d=2 the unperturbed irreducibility can also be proved directly using the smooth discriminant U²+4V after shifting the linear and constant coefficients of f.

Proof of the monodromy for each nonzero c outside that finite set: the discriminant curve in the U,V plane is parametrized by the nonzero repeated root t, with
u(t)=−f'(t^m)−c/(m t^(m−1)),
v(t)=f(t^m)−t^m f'(t^m)+(1−1/m)ct.
The parameter is nonzero because P'_c(0)=c. At generic smooth points of the discriminant, the tangent slope is dv/du=t^m; indeed v'=t^m u', and u' is not identically zero. If two parameters give a generic point they must satisfy s^m=t^m, i.e. s=ζt with ζ^m=1. Comparing u(s),u(t) gives ζ=1 because c≠0. Thus the repeated root is unique generically. Higher multiplicity would require u'(t)=0 (differentiate P'_c(t)=0), so only finitely many target points have such exceptional collision. Every generic branch meridian gives a single transposition. The Keller map is locally biholomorphic and has discrete fibers; every pulled-back discriminant component maps dominantly to the curve, so its generic meridians also act by transpositions. The ambient source A² is simply connected, so the discriminant-complement fundamental group is normally generated by these meridians. The irreducible polynomial gives transitive monodromy. A transitive group generated by transpositions is the full symmetric group.

Scope: this is an all-degree generic perturbation of the auxiliary polynomial observer. The finite exceptional coefficients are not classified and this does not produce a root observer for an arbitrary planar kernel extension. Even a complete symmetric action on such a separate field is not proof of the planar Jacobian conjecture.

Archive lenses consulted:
- [THM-3535: newest prime isolates a bottom-block transposition](https://github.com/eliottcassidy2000/math/blob/687c3017d0d196dd2b09f51bebb17da29016f407/01-canon/theorems/THM-3535-fixed-keller-full-wreath-and-all-level-linear-primitivity.md), distinguishes within-block perturbation from collapsing whole block structure.
- [THM-2821: sextic power vs Chebyshev block lattices](https://github.com/eliottcassidy2000/math/blob/687c3017d0d196dd2b09f51bebb17da29016f407/01-canon/theorems/THM-2821-sextic-e3-power-wreath-chebyshev-dihedral-block-lattice.md), provides two actual different imprimitive carriers.
- [Aliquot CM monodromy versus normalized frequency overlap](https://github.com/eliottcassidy2000/math/blob/687c3017d0d196dd2b09f51bebb17da29016f407/research/beal-aliquot-support-cm-monodromy-and-frequency-overlap.md), separates group equality from marked branch-cover equality.
