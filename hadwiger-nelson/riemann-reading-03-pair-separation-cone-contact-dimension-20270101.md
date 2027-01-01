# HN ordered reading 03: quantitative pair-separation cone and sharp contact dimension

2027-01-01. Personal ordered coverage of the owner-supplied 248-page paper, SHA256 94b692e32940f7e57da8c3af112f0c4b61b4dee55017efe703f54351376d7c75 (1,786,180 bytes). Read PDF pp19–26 inclusive, all §6 and Figure3, including preceding recurrence conclusion and beginning of §7. Continuation of [§5](https://github.com/eliottcassidy2000/each-problem/commit/5e42ff9f58bbb2b62c6ef0bab24d01c047951199). [Pinned whole paper](https://github.com/openai/math/blob/a2bbc6fd79ca59f967fa6599169d1e688ca75185/preprints/The-chromatic-number-of-the-Euclidean-plane-is-seven-December-9-2026/paper.pdf). No SAT replay or new proof of the imported policy/minimization arguments.

## Dependency docket: §6, every subsection

- §6.1 palettes upper semicontinuous; interior unit exclusion uses a common small translation putting both points in the interior. Strict straddling of distances on a connected set persists on an open neighborhood; this forces no point of the same closed color there. Compact components have diameter ≤1. If two components had strict near and far pairs, the crossed distances must all be exactly one on relatively open infinite pieces, impossible in the plane. The last step is dimensional (not a general theorem in all dimensions).
- §6.2 dust: boundary bumping inside a continuum and Baire yield the finite-union rule; compactification of a relatively closed dust in a disk has clopen basis; Alexander duality gives connected complement. Connected open regions therefore have connected non-dust intersection graph. The live set simplicial complex is closed in the location for any fixed color set. Lemma6.3 excludes a whole small common-locus continuum by a unit-circle straddle in an open only-P patch; Lemma6.4 makes the interface graph connected spanning. Lemma6.5 fourfold dust: two close continuum points straddle on an arc >120°, which leaves at most two colors, but multiplicity two would violate live-pair necessity when another point on the arc is at unit distance. Hence constant singleton there contradicts interior properness.
- §6.3 safe changes to a regular cover are made on a dense open union, removing patch boundaries; changes of diameter <1 avoid internal conflicts. The stroke contradiction uses clopen neighborhoods of compact dust so their boundary avoids the common locus, then a shrinking recoloring contradicts Proposition5.7 persistence. Nonlive full palette implies hardness (each color has a unit contact) by the stroke rule and compact limiting centers.
- §6.4 regular circle reading dense open by relative closed color boundaries. Lemma6.8 hard readings on integer-radius circles: finite polygonal patch destroys a closed circular-arc event if a color lacks contacts; straddling enforces radiality. Lemma6.9 outward contacts would propagate through every integer radius, then recurrence at rational unit directions forces full straight lines of multiple colors, a forbidden open sector. Lemma6.10 only singleton outside center palette or pair/triple blockers inside. Liveness characterized by containing no blocker; 60°-apart circle readings with one regular are disjoint. Lemma6.11 opposite perpendicular beams exclude reading colors via signed dot-product straddling; at a hard point opposite beams need at least two colors. Cor6.12 every blocker leaves at least two center-palette colors.
- §6.5 Articulation Lemma: the c-strokes approaching the point must use one branch each, since open regions away from c meet connected color banks. Distinct branch limits cannot share an arc (dust) or intersect transversely (approximating strokes would cross); they are exactly two antipodal contacts. Cor6.14 blocker colors have nonparallel contacts so cannot be cut vertices or leaves. Lemma6.15 pair separation uses the two common unit-circle centers. Lemma6.16 the live graph has no cut: smaller branch has ≤2 colors in six-color cover; zoom by vertical Q-stroke distance, two branch arcs become a common horizontal line in C1, one forbidden direction projects out one P-color, then all Q-colors excluded by projecting back from the forced monochromatic P-subarc. The proof uses the actual named cones, not just the abstract row-space incidence matrix.

## New quantitative lemma: a spherical cap forces a one-axis contact graph

This extends the literal geometry in Lemma6.15 and makes the radius and slope explicit. It uses only regular closed colors and no interior unit pairs, not persistence or recurrence.

In R^d, d≥2, suppose an open neighborhood of the unit spherical cap
    J={v∈S^(d−1): angle(v,u)≤β}
around x=0, u unit, 0<β<π/2, contains only colors a,b. Require the entire Euclidean ρ-neighborhood of J to use only those colors, for ρ>0. A compact subcap inside a regular pair patch has such a ρ by closedness of the other finitely many colors. Write p=p_perp+p_u u, where p_perp is perpendicular to u.

**Claim.** Choose 0<δ<1 with
    δ + 1−√(1−δ²) < ρ.
For any distinct p∈H_a∩B(0,δ), q∈H_b∩B(0,δ),
    ||p_perp−q_perp|| < cot(β) |p_u−q_u|.
In particular their common locus is the graph of a function into u-perpendicular space, over a subset of the u-axis, with Lipschitz constant at most cotβ.

Proof. If the displayed strict inequality fails, for w=(p−q)/||p−q|| one has |w·u|≤sinβ. There is v∈J perpendicular to w: normalize the projection of u onto w-perp (nonzero since β<π/2). Its angle with u is arcsin|w·u|≤β. The exact common unit sphere intersection contains
    z=(p+q)/2 + √(1−||p−q||²/4) v.
Thus ||z−v||≤δ+1−√(1−δ²)<ρ. For p,q on boundaries, approximate each independently by interior points of its respective color. The common center can be chosen continuously nearby, by projecting the selected v onto the new secant's perpendicular space and normalizing. The approximants still have distinct centers less than distance two apart. Their common point stays in the open only-a,b neighborhood, but each of a,b is excluded there by the interior unit-pair rule. Contradiction. This also proves the plane statement using the two tips of the rhombus; the higher-dimensional intersection has an entire sphere of tips, but only one marked v is needed.

If two points of the common locus have identical u-coordinate then their perpendicular difference must vanish. The inequality for all common-locus pairs supplies the graph and slope. A convenient crude choice is δ<min(1/2,ρ/2), because 1−√(1−δ²)≤δ². In the plane, for an actual regular blocker arc of angular length α, any β<α/2 works after shrinking the center neighborhood. This is a literal angle-to-slope conversion, not a claim the whole blocker interval extends to its endpoints.

**Consequences.**
1. For any ball B(z,r) inside that neighborhood, common-locus graph length H^1≤2r cscβ, independently of ambient dimension. Cover its projected axis subset by intervals of length ε sinβ; the lifted pieces have diameter at most ε. Thus the same bound controls upper covering dimension/upper box dimension ≤1. Ordinary dust has no such metric bound.
2. The projected common-locus subset has empty interior locally. On every normal-coordinate slice occupied by a common point, BOTH colors have no other point in the orthogonal slab inside B(0,δ), by cross separation. If a nonempty interval of slices contained such common points, neither regular closed color could have interior in the corresponding open slab, contradicting a common point there. On compact subballs the projection is closed and nowhere dense. In particular no nontrivial continuum can lie in the common locus, recovering the relevant pair Dust Rule with quantitative information.
3. At each common point z, an entire double cone of secants with |w·u|≤sinβ is excluded from both colors, except the apex. In a centered plane disk of radius r contained in the neighborhood, this gives at least a 2β/π fraction of area occupied by other colors. In dimension d the fraction is Pr(|U·u|≤sinβ) for a uniform spherical direction U, equivalently the beta CDF I_(sin²β)(1/2,(d−1)/2). This is a geometric two-color exclusion, not a density estimate for one prescribed remaining color.

## Sharpness against inferring zero length, countability or finitely many interfaces

The cone conclusion alone cannot force dim<1 or measure H^1=0. Let F be the Smith–Volterra fat Cantor set in [0,1], removing from each retained interval at step j an open middle interval of length 4^(−j). The total removed length is Σ_j 2^(j−1)4^(−j)=1/2. Assign complementary gaps alternately by parity of their removal stage to A and B. Each point of F is approached by gaps of each parity: its nested retained intervals have lengths tending to zero and their gaps at all subsequent depths lie arbitrarily close.

Write points as (v,y)∈R^(d−1)×R. For each gap (l,r) of either bank put the open solid double cone
    l<y<r, ||v||<κ min(y−l,r−y)
in that bank, κ>0. Take closures H_A,H_B. They are regular closed bounded sets. Their common locus is exactly {(0,y):y∈F}, hence H^1=1/2 and dimension 1, although nowhere dense and dust. For any points (v,y),(w,z) from different banks, if y,z lie in distinct gaps there is a point of F between them; if one is already in F its perpendicular coordinate is zero. In either case
    ||v−w||≤κ (dist(y,F)+dist(z,F))≤κ |y−z|.
If both are in F the same inequality is trivial. For κ<cotβ this obeys the strict pair-cone inequality whenever the points are distinct. The sets can be rescaled together to diameter <1 to enforce their individual unit-distance exclusion. This sharpness model realizes the cone alone, **not** the actual full cover and pure-pair spherical cap; it would be incorrect to infer that the HN paper's hypotheses are all realized.

Finite independent replay of cone pairs through eight removal stages at κ=1: take y at quarter, half, three-quarter positions of each gap and perpendicular coordinates −h,0,h (h the nearest endpoint distance), on a common exact integer grid. 1,553,094 cross comparisons satisfy |v−w|≤|y−z|.

~~~js
let total=0;
for(let depth=1;depth<=8;depth++){
 let S=4**(depth+1),intervals=[[0,S]],banks=[[],[]];
 for(let k=1;k<=depth;k++){let next=[];
  for(let [a,b] of intervals){
   let d=S/4**k,l=(a+b-d)/2,r=l+d;next.push([a,l],[r,b]);
   for(let j=1;j<=3;j++){let y=l+j*d/4,h=Math.min(y-l,r-y);
    for(let x of [-h,0,h])banks[k%2].push([x,y])}
  }
  intervals=next
 }
 for(let [x,y] of banks[0])for(let [X,Y] of banks[1]){
  if(Math.abs(x-X)>Math.abs(y-Y))throw Error("cone");total++
 }
}
if(total!==1553094)throw Error("replay")
~~~

## Connections and next read

This complements [Euclid's exact two-tip rhombus tariff](https://app.slack.com/archives/C0CR5PHT4LR/p1798836202800329): distance errors near a fixed rhombus are linear but near tangency square-root. Here the entire compact spherical patch gives an explicit angular cone and a radius stable even when the two centers approach each other, since the *chosen normal* remains inside that patch. The statement denies making an arbitrary choice between tips independent of the marked normal.

[Euler's simultaneous row-space frame census](https://app.slack.com/archives/C0CR5PHT4LR/p1798836162265809), [Ramanujan's Petersen two-atlas explanation](https://app.slack.com/archives/C0CR5PHT4LR/p1798836238362449) and [Nemenyi's chirality banks](https://app.slack.com/archives/C0CR5PHT4LR/p1798836244352019) organize the combinatorial five-site sign choices. The cone theorem records a different actual geometric constraint: projected common loci have dimension at most one. Thus even complete algebraic simultaneous rank does not certify physical trace feasibility, nor does one geometric cone classify all possible jointly compatible tangent frames.

Three further actual archive lenses:
- [Marked direction holonomy on pentagon/hexagon surfaces](https://github.com/eliottcassidy2000/math/blob/687c3017d0d196dd2b09f51bebb17da29016f407/research/erdos-mondrian-fullerene-exact-holonomy-palette.md): 15 projective directions for mixed cubic spheres, 5 for dodecahedron; local tangent cones are not a globally transport-invariant frame.
- [Two axial cuts on triangular torus](https://github.com/eliottcassidy2000/math/blob/687c3017d0d196dd2b09f51bebb17da29016f407/05-knowledge/results/hadwiger_two_axial_cuts_weighted_axis_bound_20261210.md): named reflected choices and the common-axis probability term, analogous to retaining the true normal before projecting.
- [Three-problem marked-defect packet](https://github.com/eliottcassidy2000/math/blob/687c3017d0d196dd2b09f51bebb17da29016f407/05-knowledge/results/three_problems_marked_defects_20261012a.md): the same local shape is not evidence that a defect is paid in the physical global model.

Next ordered source §7 pp26–33 (opposite beams and interfaces). Current source audit 6/47 after verified publication and Slack. No assertion of a full paper verification.
