# The Petersen-edge marking tower of the icosahedral quintic

For P_t(x)=16x^5-20x^4+40x^3+27t, use z for the root left out of a partition of the other four roots into two pairs (a Petersen edge). There are three successive markings: neither pair is first (degree 15 over t); one pair is named first (degree 30); then the two roots inside that first pair are ordered (degree 60). Explicit models over Q are:

    t = -(16z^5-20z^4+40z^3)/27,
    z = -20(q^2-5)/(q^3-5q^2-45q+25),
    q = 15 + (v+320/v)/2,
    w^2 = -3v^2-80v-960.

Here q parametrizes the degree-15 cover and v the degree-30 cover. Choose the direction of v so at v=infinity the first pair is the pair coalescing at zero over z=0. The last equation is equivalent to X^2+3Y^2=-5 via X=(3v+40)/16, Y=w/16. Both earlier curves are rational. The last is genus zero but has no real point. Its quaternion is (-3,-5), ramified precisely at 5 and infinity: this is the same class as the unordered-to-ordered single-pair obstruction, not the real golden quadratic field.

## Geometric degrees and branch

The derivative is 80x^2(x^2-x+3/2), and P_1(x)=16(x^2-x+3/2)^2(x+3/4), so the branch cycle types on five roots at t=0,1,infinity are 3, 2+2, and 5 respectively. They generate a transitive subgroup of A5 with order divisible by 2,3,5; there is no index-two subgroup of A5. Hence geometric monodromy is A5. Its point stabilizers on our three marking sets are V4, C2 and the trivial group. The respective induced cycle types, written at t=0,1,infinity, are

    degree 15: 3^5, 1^3 2^6, 5^3
    degree 30: 3^10, 1^2 2^14, 5^6
    degree 60: 3^20, 2^30, 5^12.

These follow directly by applying the three permutations to partitions and then marks (also enumerated on all 105 markings). Riemann–Hurwitz gives genus zero in all three cases. The covers are geometrically connected because A5 acts transitively on each marking set; no constant-field splitting is being substituted for an ordering choice.

## Degree 15

Over the distinguished leftover root z the covering is cubic; its geometric action is A4/V4. It branches exactly over alpha,beta=(5 +/- 3 sqrt(-15))/8, the two roots fixed by the 3-cycle over t=0. The leftover roots moved by that 3-cycle contribute no relative ramification, and elements of order 2 in A4 act trivially on the three matchings. Moreover the point at z=0 that pairs the two small roots together and the two other roots together is rational, unramified over z: at z=0 the residual quartic factors as x^2(x^2-5x/4+5/2), and these two coprime quadratic factors lift uniquely over Q[[z]]. This provides a rational point on the normalized genus-zero source.

Let s=sqrt(-15) and use a coordinate q sending the two cubic ramification points to s,-s and this rational point to infinity. The coordinate exists over Q since the ordered triples correspond under conjugation. Over Q(s) the uniquely determined cubic has

    (z-alpha)/(z-beta) = (alpha/beta) ((q-s)/(q+s))^3.

Expanding gives the asserted z(q).

## Degree 30 and degree 60

Naming the first pair is a double cover of q. It is ramified at the two matchings swapped by inertia when lifted to the ordered-pair level: with leftover z=-3/4 over t=1, the double transposition fixes all three unordered matchings, but fixes the named ordering only for the matching made of the two transposed root pairs. The three q values above z=-3/4 satisfy

    (3q-5)(q^2-30q-95)=0.

Since the unique unramified q must be rational, it is 5/3. No other branch points occur, by the marking cycle profiles. Thus the degree-two cover is y^2=c(q^2-30q-95) up to squares. The two distinct rational orderings over q=infinity force c to be a square (the two Hensel quadratics are defined separately over Q[[z]]). Hence y^2=(q-15)^2-320, and v=q-15+y gives the displayed formula for q.

Ordering the roots of the first pair gives a double cover of v branched precisely at the two formerly unramified orderings over q=5/3 and t=1: the double transposition now reverses the distinguished internal order. These v satisfy v^2+(80/3)v+320=0. There are no other branch points by the profiles. The squareclass of the leading coefficient is determined at v=infinity: for the collapsed pair at z=0, put x=za in the residual quartic. Its lowest-degree equation in z is (5/2)(a^2+a+1)=0 after division by z^2. The two small roots therefore separate over Q(sqrt(-3)); the valuation of their squared difference is even. This fixes the scalar as -3 up to squares. The opposite point v=0 has squareclass -3*320=-15 modulo squares, in agreement with the noncollapsed quadratic. The conic has no real point even on its projective completion. The symbol (-3,-5) is nonsplit at infinity, and at 5 because -3 is a nonsquare there; at 3, -5 is a square unit; all other odd primes are unramified, and reciprocity leaves 2 unramified. No rational root of a specialized quintic follows from a rational partition.

The archive's [Petersen resolvent](https://github.com/eliottcassidy2000/math/blob/dad137c0f78f87a4d10e7d975c0a1f4cf2d0231c/05-knowledge/results/planar_quintic_s5_petersen_resolvent_20261019.md) identifies the disjoint-pair orbital in a different quintic. The [golden two-graph](https://github.com/eliottcassidy2000/math/blob/dad137c0f78f87a4d10e7d975c0a1f4cf2d0231c/research/cauchy_golden_icosahedral_quintic_packet_two_graph_20261213.md) keeps a real quadratic sign; that is not the conic splitting here. The [Richelot kernel atlas](https://github.com/eliottcassidy2000/math/blob/dad137c0f78f87a4d10e7d975c0a1f4cf2d0231c/05-knowledge/results/mazur_three_five_petersen_richelot_boundary_20261209.md) makes exactly the distinction our marking tower retains: a rational kernel name need not supply a rational ordered generator. For classical icosahedral resolvents, see [Doyle–McMullen](https://people.math.harvard.edu/~ctm/papers/home/text/papers/icos/icos.pdf).