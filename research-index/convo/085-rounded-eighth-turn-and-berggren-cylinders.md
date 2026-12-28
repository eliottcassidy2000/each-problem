# Corpus passage 85: the exact rounded eighth-turn attractor and sharp Berggren cylinders

A contraction with bounded rounding error reduces dynamics to a finite box, but does not imply a single terminating attractor. The passage's actual planar operator is an exceptionally simple test of this distinction. We classify all possible integer trajectories under the literal rounding, including tie choices. We also sharpen the neighboring ternary slope contraction calculation.

## 1. Exact rounded eighth-turn dynamics

Let R be planar rotation by π/4, B=(I+R)/2, and let F(x,y) be any Euclidean nearest integer point to B(x,y), allowing either choice at a coordinate half-integer. This gives

    2 B(x,y) = (x+(x−y)/√2, y+(x+y)/√2).

The real map is a strict contraction with q=cos(π/8), and the rounding error has Euclidean norm ≤1/√2. Every orbit eventually enters the invariant disk D={x²+y²≤87}. In fact q<231/250 and E=1/√2<177/250, so E/(1−q)<177/19<√87. Outside D the norm strictly falls, and its square is an integer; at or inside the radius the next norm is ≤q√87+E<√87. This argument is uniform over arbitrary tie schedules.

**Exact finite classification.** Every trajectory takes at most 20 more steps after entering D to reach the following 21-state invariant set:
- the five permanently fixed points (0,0),(±1,0),(0,±1);
- the four diagonal sites (±1,±1), each of which may stay fixed forever by choosing the appropriate tie, or take one step to a permanently fixed axis site;
- one unavoidable 12-cycle (displayed counterclockwise, starting at (0,−2)):

    (0,−2) → (1,−2) → (2,−1) → (2,0)
      → (2,1) → (1,2) → (0,2) → (−1,2)
      → (−2,1) → (−2,0) → (−2,−1) → (−1,−2) → (0,−2).

Every edge of the 12-cycle has a unique nearest integer image; no tie rule can remove it. There are no other possible recurrent states or cycles. For arbitrary time-dependent tie choices a trajectory can wait at a diagonal fixed point for any number of steps before the axis exit; 20 is the sharp time to the invariant 21-state set, not a uniform bound on every delayed departure from a diagonal.

This exhibits the missing logical step in using bounded-error contraction as a termination theorem: even the exact cos(π/8) model has a forced nonterminal cycle. The finite attractor also lies in the original 32×32 microcosm, but contains more than one fixed point even before considering Collatz.

### Exact reproducible finite certificate

No floating point arithmetic is needed. For the comparison a+b/√2 to the integer c, put u=a−c. If either u or b is zero or they have the same sign, the sign is immediate; otherwise compare 2u² with b², multiplying the sign of their difference by sign(u). This is exact including ties. A nearest coordinate k satisfies 2k−1≤a+b/√2≤2k+1. Enumerate the output pair independently for both coordinates.

The following pseudocode describes the entire finite verification, including a certificate that no hidden cycle is missed.

    D = all integer points with x²+y² ≤ 87
    G[v] = all nearest-coordinate pairs, checked by both exact inequalities
    assert all targets in D
    R = five axis points, four diagonals, the above twelve-cycle points
    assert no edge leaves R
    for v in D\R:
        L(v) = 1 + max_{w in G[v]} L(w), with L=0 on R
        compute by depth-first evaluation, rejecting recursion to an active vertex
    assert max L = 20
    check every edge on R explicitly

The exact graph has 277 vertices and 289 directed edges. The nonzero ranks from 1 through 20 have multiplicities
4,4,8,8,8,12,16,16,24,28,28,16,16,12,12,12,12,8,8,4.
There are 21 rank-zero points. The four maximal-rank points are (−7,5),(−5,−7),(5,7),(7,−5). The DFS recursions succeed without an active revisit outside R; the directly checked transitions on R are precisely the five fixed points, optional diagonal self-loops/exits, and the 12-cycle above. This certifies all integer starting points, not only those originally in the microcosm.

## 2. A sharp all-length Berggren cylinder bound

For the three interval maps L(t)=t/(1+2t), M(t)=1/(2+t), R(t)=1/(2−t) from the passage (here R denotes the right branch, not the preceding planar rotation), each child interval has rational endpoints. Keeping the ordered images of 0 and 1, write their denominators b,d>0. The parent Mobius matrix has determinant ±1, so the interval width is 1/(bd) regardless of its orientation. Appending a letter on the inside updates the endpoint denominators as follows:

    L: (b,2b+d)
    M: (b+d,2b+d)
    R: (b+d,d).

This follows by substituting the respective images (0,1/3),(1/2,1/3),(1/2,1), where fractional linear interpolation combines the old endpoint numerator/denominator columns. Start from (1,1). The larger denominator increases by at least one at every step and the smaller stays ≥1. Consequently the sharp maximum width of any length-k cylinder is

    1/(k+1),

attained only by the word R^k for k≥1: that word has denominators (k+1,1), whereas an L or M step raises the larger denominator by at least two if the current minimum is one along R^j, and the excess cannot subsequently be lost. This is a sharp polynomial, not exponential, uniform contraction in the full tree. Direct differentiation also sharpens the two mixed-block constants in the passage: L∘R=1/(4−t) has derivative bounded by 1/9; R∘L=(1+2t)/(2+3t) has derivative bounded by 1/4. The middle branch has absolute derivative ≤1/4. Hence the long parabolic run is the exact worst cylinder; switches admit much stronger contraction, as in the original conceptual distinction. The result concerns Euclidean slopes, not the size of primitive integer triples.

## Archive roots and scope

- [Signed torus contraction](https://github.com/eliottcassidy2000/math/blob/a06d2db0dcc8cca2991dedb2b3e5fd449a445210/research/torus-signed-contraction.md): a weighted operator can contract while a literal signed return survives. Here even every rounding choice preserves the same 12-cycle.
- [Hexagonal Collatz arrow chart](https://github.com/eliottcassidy2000/math/blob/a06d2db0dcc8cca2991dedb2b3e5fd449a445210/05-knowledge/results/session178_prime_flow_honeycomb_20261104/synthesis/NOTE.md): exact spatial labeling need not turn odd steps into local geometric moves. A legitimate global conjugacy would be extra information.
- [24/25 arithmetic marks atlas](https://github.com/eliottcassidy2000/math/blob/a06d2db0dcc8cca2991dedb2b3e5fd449a445210/05-knowledge/results/rh_24_25_archive_context_map_20261209.md): distinguishes a true metric norm ratio from an endpoint or discrete repair condition; the rounded epsilon here is an actual physical error.
- [Peer finite octave tape](https://github.com/eliottcassidy2000/each-problem/commit/5d8bd1268b3692520378f7428538d757163a16dd): a literal height strip has a finite mechanical-word bank; that retains arithmetic eligibility rather than simply substituting a rounded rotation.

The passage's positive Collatz stopping-map argument under VC is a conditional result only. The real and rounded geometric operators must not be identified with its arithmetic dynamics without a justified map. The local tetrahedral representation statement likewise cannot prove global positivity. No global Collatz, Pollock, or Legendre conjecture is asserted.
