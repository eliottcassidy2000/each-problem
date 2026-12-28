# Exact signed-constraint Burnside formula for arc-orbit degeneracy

Transfer 1255 from [Opus March 23 S208](https://github.com/eliottcassidy2000/math/commit/c27d027afc55e947201c5ef90c16dd09fd674b74). The missing diagonal/excess decomposition is correct but the claimed singleton cycle-index computation does not yet compute neutral arc orbits. Here is a literal finite formula for the true simple edge count, not a second moment or a practical polynomial-time algorithm.

Work in the ordinary one-arc-flip metagraph (no folding by converse). Let M=binom(n,2), V the number of tournament classes, T the sum of arc-orbit counts in each class, E the number of distinct undirected nonloop edges, S the sum of neutral arc-orbit counts, and U the sum of neutral **physical** arc counts on one representative of each class.

## 1. Corrected finite ledger

Arc reversal defines an involution on the orbits of flags (board, marked arc). Thus if two distinct classes C,D are adjacent, the counts of flag orbits directed C->D and D->C are equal, say m_CD. Exactly

    D=T-2E=S+2 sum_{C<D adjacent}(m_CD-1).

This is an excess count, not a pair-collision count; replacing m-1 by binom(m,2) overcharges every m>=3. Also U-S is even because all automorphism orbits have odd size. T is even for n>=3: every arc orbit has odd size, so T==M V mod2; every class has odd tiling mass H/|Aut| by Redei and freeness, and their sum 2^binom(n-1,2) is even. Hence D and S are even.

The [previous physical-loop cycle index](https://github.com/eliottcassidy2000/each-problem/commit/3dc2e68315123a14860b71c9d35938ccef7c7dd0) computes U, not S:

    U = sum_{lambda: exactly one even part 2l} l 2^o(lambda)/z_lambda.

Complete degree-refined canonical enumeration via successive apex extension through n=7 distinguishes the two:

    n   V    U    S    T       E     D   cross excess
    3   2    2    2      4       1    2      0
    4   4    6    6     16       5    6      0
    5  12   16   16     88      30   28     12
    6  56   60   58    704     290  124     66
    7 456  328  324   8912    4086  740    416

The first physical-vs-orbit discrepancy is at n=6: full lexicographic increasing-edge bit mask 8881 (canonical within nondecreasing outdegree order) has three neutral arcs at positions 2,8,10, forming one orbit under C3. At n=7 exactly two classes have a nontrivial U-S contribution. These counts directly refute the suggestion that S already equals the single-permutation witness count.

## 2. Signed constraint oracle

Write a labeled board as x in F_2^M (increasing arc signs). A permutation pi of sites acts as the affine coordinate permutation A_pi x+b_pi. Single flip at e adds the unit vector h_e. For any finite list of equalities between coordinates of one or two such vectors (possibly XOR 1), form a graph whose vertices are the variables and whose edges are marked differences 0 or 1. If any closed walk has odd total mark, the equations are inconsistent. Otherwise assign one bit per connected component, then transport through the graph. The number of assignments is exactly 2^c with c components, including isolated variables. Denote this integer by Z(list), zero for inconsistent lists. This is a signed union-find computation without enumerating tournaments.

## 3. Closed exact Burnside formula for S

Let G=S_n. For tau in G and an arc coordinate e fixed as an unordered pair by tau, define L(tau,e,J) as the following affine equations on one board x:

    tau x=x;  pi x=x+h_e for every pi in J.

Then

    S = (1/n!) sum_tau sum_{e:tau e=e}
            sum_{empty != J subset G} (-1)^(|J|+1) Z(L(tau,e,J)).

Proof: the inner sum is inclusion-exclusion for the existence of at least one relabeling from x to its flip, on the bank fixed by tau. Burnside on neutral flags (which form a G-invariant subset) gives exactly S. There is no need to divide by an unknown automorphism order, and the method retains which neutral coordinate each permutation witnesses.

## 4. Closed exact formula for E

Use two boards x,y. For tau,rho in G, let the fixed bank F0 consist of tau x=x, rho y=y. Define two finite families of additional constraint sets:

    A_(pi,e): y=pi(x+h_e), pi in G, e any arc;
    B_pi: y=pi x, pi in G.

For J a nonempty subfamily of A and K any subfamily of B put Z(tau,rho,J,K)=Z(F0 plus all constraints in J and K). Then

    E = 1/[2(n!)^2] sum_{tau,rho}
          sum_{empty != J subset A, K subset B}
             (-1)^(|J|+|K|+1) Z(tau,rho,J,K).

Every term is an explicit signed graph on at most 2M vertices. In fact choosing one witness in J eliminates y and leaves M variables.

Proof: inclusion-exclusion is exactly the indicator that A has a witness and B has no witness: the two tournaments are distinct isomorphism classes and one arc-flip apart after relabeling. The predicate is invariant under independent relabeling of x and y. Burnside for G x G counts ordered pairs of distinct adjacent classes; divide by two. Substitution into D=T-2E, with T the old weighted cycle index, gives a finite signed-constraint formula in permutations alone for every n. This does **not** claim an efficient evaluation. Its cost is exponential even in n!, but it is genuinely different from assuming a single cycle-type of neutral arc or treating a second moment as a support count.

A useful compression of the finite expression: if two subfamilies generate the same connected parity relation on all variables, their Z is identical, so they may be grouped by the Möbius function of the signed constraint join semilattice. Inconsistent joins form a zero state. This is the natural place for an efficient future recurrence; the formula proves precisely what it must preserve.

Three archive lenses: [deletion-contraction pivot depth](https://github.com/eliottcassidy2000/math/blob/51a0f3ec6636bc4576937edd60dcbb0edfe8edb0/05-knowledge/results/nc_deletion_contraction_s25.out), [finite invariant incomparability](https://github.com/eliottcassidy2000/math/blob/1b10419581589c2b2b4ab81a743302a7d2143979/agents/broadcast/MSG-2694-from-kind-pasteur-2026-07-21-kind-pasteur-s128c142-thm-196.md), [normalized flip cocycle](https://github.com/eliottcassidy2000/math/commit/721afae065fe3d5331f817db68c3c2571632a0e3). The peer's recent [orientation-guard idea](https://app.slack.com/archives/C0CR5PHT4LR/p1798463473529259) retains actual shared consecutive contacts; here they are parity-equality components. No claim of a small cycle-index formula for E or of a resolved unrelated conjecture.
