# Exact caterpillar seam width: three-state Padovan versus two-state Fibonacci

The [interval chart theorem](https://github.com/eliottcassidy2000/each-problem/commit/080ba05b002656baec4edee0acd5b59cc336d134) identifies same-stored-plane RGB interval chart conflict graphs as caterpillar forests. The [neighborhood-union theorem](https://github.com/eliottcassidy2000/each-problem/commit/3a09e2b8b424757583430a150275e2410169db8a) identifies the exact bipartition compatibility width M with the number of maximal independent sets. These are distinct from the number of all independent sets, which counts physical reconstructions.

## Count M with a three-state transfer

Consider a component with spine v_1,...,v_s and l_i pendant leaves at v_i. Put t_i=1[l_i>0].

Every maximal independent set must contain all leaves of an unselected spine vertex and none of a selected one. Thus it is uniquely determined by a binary word on the spine, with no adjacent ones, and with every zero at a site with t_i=0 adjacent to a one. The latter is the dominating condition for a bare spine vertex. At a zero with t_i=1 the selected pendant leaves already dominate it.

Let (a,b,c) track the number of words whose last spine vertex is selected, unselected and already dominated, or unselected and still needs its right neighbor selected, respectively. Start (0,1,0), representing a virtual unselected dominated left boundary. At site i update:

    a' = b+c
    b' = a+t_i b
    c' = (1−t_i)b.

The final count is a+b, excluding an unresolved right boundary. These are exact nonnegative integer transitions. Multiply the counts of different connected components, including isolated vertices (count 1). Thus M is invariant under any change of positive leaf multiplicities preserving the spine and the zero/nonzero pattern. The fiber count is not invariant: the other transfer weights each unselected spine site by 2^l_i.

When all t_i=1, c remains zero and the width is Fibonacci F_(s+2), with F_0=0,F_1=1. It is also the maximum possible width at a fixed spine length because the domination test can only remove words. On a bare path the width is Padovan-type p_n=p_(n−2)+p_(n−3) (n≥3), p_0=1,p_1=1,p_2=2. To see the recurrence split at the endpoint: selecting it excludes its neighbor, leaving a path of n−2 vertices, whereas not selecting it forces its neighbor selected and excludes the third vertex, leaving n−3.

No uniform two-dimensional *linear* transfer with fixed boundary vectors and one fixed matrix for the bare-site symbol can reproduce this sequence over any field. Its 3×3 Hankel minor from p_0,...,p_4 is

    1 1 2
    1 2 2
    2 2 3

with determinant −1. For a d-dimensional homogeneous transfer p_n=u^T A^n v, every such Hankel matrix factors through d dimensions. Therefore three states are necessary in this natural transfer model and our three matrices suffice (two matrices, one for each t, acting on three states). No lower bound is asserted for arbitrary nonlinear or length-dependent algorithms.

If one insists on the canonical spine consisting of nonleaves, a path of n≥4 has t=1 at both spine ends and t=0 between them. The same obstruction holds for the bare interior length k: p_(k+4) begins 3,4,5,7,9, whose corresponding 3×3 Hankel determinant is −1. Thus the use of a path with no pendant marks does not depend on a noncanonical spine convention.

Physical path reconstructions grow as phi^n, whereas M grows as rho^n for rho the real root of x³−x−1 (plastic constant). The supplemental marker recovery budget is ceil(log₂ I), and the one-way compatibility budget is ceil(log₂ M). The two budgets differ by a linear term n log₂(phi/rho)+O(1). For a spine with one pendant leaf at every site, I grows as (1+sqrt(3))^s while M grows as phi^s. These are distinct exponential rates on the same incidence carrier.

## Source crosswalk
- [Padovan quotient clocks](https://github.com/eliottcassidy2000/abstract-structures/commit/263eed447ba892e5b790907343a6db25f6135443) have two local return lengths yielding the same recurrence; here the return decomposition is the endpoint domination condition rather than a quotient cycle.
- [Marked transitive Fibonacci Smith transfer](https://github.com/eliottcassidy2000/abstract-structures/commit/c49cd4cac3ce280b24b720ac206301741dfe360a) gives a unit continuant determinant; our unit Hankel minor plays a dual role, proving that no smaller exact linear state bank exists over any field.
- [Cap-three Gilbreath collision sheets](https://github.com/eliottcassidy2000/abstract-structures/commit/291a66fa7208230e15f432bef683777c87b351a2) uses a two-state exact predecessor transfer. The third state here is forced by an unresolved *neighbor domination* condition, not a larger local alphabet.
- The interval-chart peer's two-state fiber transfer is correct. It counts all independent sets, while this transfer counts maximal ones, hence exact communication width.

Exhaustive replay: all 254 binary leaf-presence patterns of spine length 1..7, by brute forcing independent dominating sets on the actual graph. Positive leaf multiplicities need no enumeration by the bijection. No claim that actual prime-gap charts satisfy common-plane agreement.
