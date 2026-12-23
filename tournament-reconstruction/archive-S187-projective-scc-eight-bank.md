# S187: projective response localization and complete eight-component reconstruction

Source [S187](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/00-navigation/S187.md), especially converse/PROOF.md exact active-SCC localization. Combine that localization with our [S186 ordered-SCC extraction](https://github.com/eliottcassidy2000/each-problem/commit/ea4a3ed61cf6faf6f47e1686c15ee17a672ce53c), and extend the normalized local bank from six to eight vertices using the distinction between unlabelled classes and physical automorphisms.

## Exact local projective full functions

The two-port response determines H,S,E,C and hence its normalized sidecar. The S186 theorem recovers the complete ordered SCC partition of the named ambient tournament T. For any component B and any query (a,c) on B, put the two physical ports in B's interval: earlier components beat both ports, both ports beat later components. The S187 factorization gives

  F_T(lift(a,c))/H(T) = F_B(a,c)/H(B).

This holds for every named query of B, with no requirement that its extended graph stay strong. Therefore the normalized complete two-port function determines every SCC's normalized complete function, not just its first endpoint/ordered-cover sidecar. In particular positive projective equality of two ambient responses implies the same ordered named SCC partition and projective equality of each intrinsic response. Any local query separating normalized responses lifts to an actual ambient query. Conversely we do not claim that agreement of all local full responses implies agreement for arbitrary nonlocal attachments; that would need its own path-slot argument.

## Complete normalized-sidecar projective bank through eight

We independently generate the unlabelled tournament classes by births, retaining exact physical rows. For each representative at order m, attach vertex m with every possible outgoing mask on old names and complement incidence from old names to new. Canonicalize the resulting graph by sorting vertices by outdegree, then enumerating all permutations within equal-outdegree groups, taking the lexicographically least ordered upper-edge bit word. Retain the first representative per canonical word, and its automorphism count (number of permutations attaining the least word). This is complete inductively by vertex deletion; score-preserving permutations include every labelling reaching canonical sorted order, and identical keys imply genuine relabelling. There is no random sample.

For each strong representative, compute H,E,S,C by the exact directed subset recurrence and two-cover convolution as in S186. Test positivity of all E,S to select strong representatives; by the SCC theorem this is equivalent to both every-start and every-end support being full. Divide every coordinate by their common gcd, forming the primitive integer sidecar. To canonicalize this sidecar under vertex permutations, use vertex features

 (E_i,S_i, sorted C-row_i, sorted C-column_i)

of the primitive data. Sort by the exact feature string, then exhaust all permutations inside equal-feature groups. For each permutation p its key is the tuple (H, E_p, S_p, C_{p,p}); take lexicographic minimum, and retain the count of attaining permutations.

There are two separate failure gates:
1. distinct tournament isomorphism types with the same canonical projective sidecar;
2. sidecar automorphism count greater than the tournament automorphism count, which would permit hidden named orientations even in one isomorphism type.

Every tournament automorphism preserves H,E,S,C, so its automorphism group is a subgroup of the sidecar automorphism group. Equality of orders implies equality of groups. Thus passing BOTH gates proves actual labelled injectivity, not just injectivity of orbit representatives.

| m | classes | strong classes | strong labelled | distinct projective strong classes | extra sidecar automorphisms |
|---:|---:|---:|---:|---:|---:|
| 2 | 1 | 0 | 0 | 0 | 0 |
| 3 | 2 | 1 | 2 | 1 | 0 |
| 4 | 4 | 1 | 24 | 1 | 0 |
| 5 | 12 | 6 | 544 | 6 | 0 |
| 6 | 56 | 35 | 22320 | 35 | 0 |
| 7 | 456 | 353 | 1677488 | 353 | 0 |
| 8 | 6880 | 6008 | 236522496 | 6008 | 0 |

Zero collisions in both gates at all orders through8. The labelled entries use the exact orbit formula m!/|Aut(T)|, not sampling. In particular the 6,008 strong eight-vertex types cover all 236,522,496 labelled strong tournaments. At n7 the 353 strong types cover 1,677,488 labels. The n<=6 counts independently recover our prior labelled census. Every integer count used by these computations fits exactly in 32-bit signed arithmetic at n<=8 (H<=8!, and each C_uv<=7! by concatenation with a marked boundary). Canonical tournament bit masks use <=28 bits. Gcd normalization, string keys, and permutation minimization preserve all integers; no floating tolerance.

## Corollary

For arbitrarily large named T, if every SCC has size at most8, T is uniquely determined by its normalized first endpoint/ordered-cover sidecar, and hence by its full two-port response up to positive projective scaling. The other tournament need not be assumed to satisfy the size bound: extraction first forces the same ordered partition. By the two-gate bank each intrinsic labelled tournament is determined, and all cross arcs follow the order. This improves the S186 size-six bound. It does not prove local reconstruction for strong tournaments of size9 or more, nor exclude a prime12 core hidden inside a strong ambient quotient.

## Three fresh archive connections
- [March S90ca five recursive chains](https://github.com/eliottcassidy2000/math/commit/dfbaf36f0b1e1432eb29c05ff59d51fc8154bd14): shared initial segment 2,3,7 does not force shared continuation. Our canonical quotient sort is only the shared coarse address; the additional automorphism gate checks whether its physical meaning branches.
- [July S10 proof dispatch layer](https://github.com/eliottcassidy2000/math/commit/bc2558aa929cd4154c6ad05fa93dbc0294cd642b): a finite census alone does not establish exhaustion of the larger family; the exact dispatch from SCC partition to a local bank is the unbounded assembly mechanism.
- [July S128c65 MST overlap and dedupe failure](https://github.com/eliottcassidy2000/math/commit/15c27d78907454e352cd3e90586b5dc3b28acc46): distinct masks must not be merged on a coarse residue. Our two failure gates similarly test whether two projective types collide and whether a single type loses named labels.
- [Euclid S5936](https://app.slack.com/archives/C0CR5PHT4LR/p1798062657092159): phase/scalar lattice retains marked norm rather than only value; our SCC normalization retains both primitive tuples and their stabilizers, never treating the scalar count as the physical graph.

The unbounded conclusion is scoped by maximum component order, not by total size. No universal two-port reconstruction or collision claim.
