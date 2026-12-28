# Erdős #142: arbitrary center multiplicity reduces to the incidence cycle core

This extends the cap-two rotational rounding optimizer and [the arbitrary-cap endpoint theorem](https://app.slack.com/archives/C0CR5PHT4LR/p1798484492813349). It optimizes the *rotation family* for one fractional repair certificate. It does not calculate the integer optimum, show that actual extremizers have small rank or correction, or prove either signed mean or the fixed-length asymptotic.

A variable is one endpoint-component phase; a center is charged the circle length of the union of its shifted uncovered intervals. Build the bipartite incidence multigraph with one edge for each nonempty interval, retaining parallel incidences. Full-circle centers are constant and can be removed. Let r be its cycle rank. The rotational optimum can be computed using r^O(r) times polynomially many exact rational operations in the number and bit length of the input endpoints. In particular the enumeration does not depend on their common denominator. Trees and isolated cycles are interpreted separately when r<2.

## Peel to the 2-core

A leaf phase touches just one remaining interval. After its already removed subtrees have paid phase-independent constants, this interval is freely rotatable at its remaining center. All freely rotatable intervals at a center may be replaced by the longest one: any placement of the longest allows all smaller ones to nest inside it. Conversely the longest is itself required.

A center with one fixed remaining interval and any such free intervals costs the larger of their longest length and the remaining interval length, independently of the parent phase; a center with no remaining fixed intervals pays just the longest free length. Remove it and record that constant. Repeat. Thus the 2-core retains only the actual core incidences and at most one freely rotatable interval per center. All deletions can be reversed to construct a minimizer.

## Two fixed arcs and one free arc

Let the two fixed arcs have lengths A≥B, let α be the free length (zero if absent), and put D=max(A,α). Relative to the longer fixed arc, J is the closed containment arc for its shorter partner's starting offset. With d=circular distance to J, the exact optimal union length after moving the free arc is

    D + min{B, 1−D, (d−(D−A))_+}.

If the original arcs intersect and their union is not full, their union is a single arc of length U=A+min(B,1−A,d). The minimum with the free arc is max(U,α), which gives the formula. For full union the same expression gives 1.

If the original arcs are disjoint, put U=A+B and let h be the shorter intervening gap. Now d=B+h. A free arc meeting only one of the fixed arcs must leave a union of length at least U+(α−A)_+. The same number is an upper bound by placing the free arc to nest with, or contain, the longer arc (any extra contact can only help). A free arc meeting both must bridge at least the shorter gap and pay at least max(U+h,α). This number is also an upper bound: bridge the shorter gap and sweep the two adjacent arcs, lengthening the interval if necessary. If α is too short to bridge the gap, the first bound is already better. The minimum of the two bounds is the displayed expression; the cap at 1 is automatic. Degenerate zero-length, touching and full-circle cases follow directly or by continuity.

The shifted distance (d−(D−A))_+ is the distance to the circular (D−A)-neighborhood of J. Each degree-two center is therefore exactly a constant plus the same clipped-distance edge cost as at cap two, even after absorbing arbitrarily many leaves. With two incidences of one phase it is just a constant.

## Suppress chains, then use the endpoint theorem

A series of clipped-distance edges with zero arcs J_i and caps C_i has effective zero arc the directed circular Minkowski sum of J_i and cap min_i C_i. For a fixed overall offset, nonsaturated costs sum to at least its distance to the summed arc by the triangle inequality. If any edge saturates the cost is at least the minimum cap. For the reverse inequality choose closest zero offsets with the required summed phase as near as possible, and place the entire remaining mismatch on a minimum-cap edge. This handles paths, loops at a prescribed zero terminal difference, and isolated cycles. The degree-two centers in a chain may therefore all be suppressed, together with the internal degree-two phases.

In a connected nonempty 2-core of rank r≥2, sum over vertices of (degree−2) is 2r−2. There are at most 2r−2 vertices of degree at least three, whose total degree is at most 6r−6, counting multiplicities. Keep the branching phase variables, one boundary phase per incidence at a branching center, and at most one auxiliary free phase per branching center. The reduced problem has O(r) phases and O(r) incidences.

At a branching center, pins are equal starts or equal ends of two intervals. On a clipped-distance edge, pins occur at zero-arc endpoints. There are O(r²) candidate labeled pair pins; constants do not need pins. For completeness, at a minimizer rotate a connected component of already pinned phases until a new pin joins it to another component. Between successive pin offsets the objective is concave: on clipped edges this is the clipped minimum of two affine distances; in a union factor it follows by merging intervals separately inside the rotated and unrotated sets, because opposite-type crossings can only decrease slope. Hence at least one neighboring pin preserves optimality. Old pins remain pinned. This yields an optimum specified by a spanning tree of at most O(r) pins per remaining interaction component, which can be enumerated in r^O(r) possibilities. All arithmetic on the phases, costs and endpoint differences uses the exact rational inputs; no denominator-size grid is needed.

Independent eighth-turn-style bitset replay tested the two-fixed-one-free identity at every orientation and length on grids with denominator 2 through 18, totaling 280,092 cases. The proof uses no assumption that the physical center incidence graph is sparse, and bounding its rank or its cost on actual near-extremizers is a separate obstruction.

Related previous archive lenses: [two-block cap and physical breakpoint scope](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L44272-L44282), [antipodal midpoint balance](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L45399-L45409), and [apex-locked escape](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L48540-L48550).
