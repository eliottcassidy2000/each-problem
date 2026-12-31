# Exact protected capacity with a Hamilton-Walsh ideal detector

2026-12-31. Combines [Lagrange's exact row-code capacity theorem](https://github.com/eliottcassidy2000/each-problem/commit/25c77e072f09a6915afec7912dbe56d9b5d719c5) with Hadamard's degree-two Hamilton criterion. This gives a smaller protected bank than the earlier large balancing construction, especially on ternary trees.

Fix a poset P. Keep a regular protected bank of p=2ell+1>=3, one marked root, the two active names i+,i- for each poset element, and the row-code notation of Lagrange. Impose two additional restrictions:
- on each comparable **noncover** pair the upper pair is seen with opposite signs, i.e. the block is a checkerboard, just as on incomparable pairs;
- on each row i, all cover blocks have equal entries, with a common sign epsilon_i in {±1} across all its immediate successors. The common sign may vary independently between rows.

These restrictions are sufficient to make every nonideal pair deletion visible to the score register. They are not asserted necessary for every possible ideal detector.

## Exact capacity in this restricted family

For a strict upper set U, write d=|U|, c=|min U|, and m_U for its multiplicity. Define
    J_p(empty) = binom(2ell+1,ell),
    J_p(U) = 2^(d-c) binom(2ell+2,ell-c+1) - 1[d=c=1]    (d>0),
where out-of-range binomial coefficients are zero. The restricted family realizes exactly the named ideal lattice iff m_U<=J_p(U) for each U. With protected board, root and named pairs fixed, the exact restricted number of boards is
    2^(# unordered incomparable pairs) prod_U (J_p(U))_(falling m_U).
This follows from the earlier row-code hazards, which we retain rather than omit.

Proof of count. The plus row's root entry is -1; internal sign x_i is determined by 1 minus the sum of its protected nonroot entries and its strict-upper entries, which must have sum 0 or 2. For d=0 this is exactly the earlier capacity. For d>0, the d-c noncovers each have two freely chosen opposite-sign possibilities, no contribution to sum. If epsilon_i=+1, protected nonroot signs must sum -2c or 2-2c, giving binom(2ell,ell-c)+binom(2ell,ell-c+1) possibilities. If epsilon_i=-1, they must sum 2c or 2c+2, giving binom(2ell,ell+c)+binom(2ell,ell+c+1) possibilities. The choices are disjoint because c>0. By binomial symmetry and Pascal twice their sum is binom(2ell+2,ell-c+1).

From Lagrange's hazard classification: codes must be distinct within a common upper-set group, and if c=1 the one forbidden extension is the code of its unique cover j with two equal signs x_j appended on j. If d>1, then j is not maximal and its own code contains an equal-sign cover pair. That pair is now a strict noncover for i (since j was the sole cover). Hence the forbidden extension is automatically OUTSIDE our restricted row bank. If d=1, j is maximal and the extension is always in the restricted bank (the only cover can have either common sign), so subtract exactly one. There are no other hazards by the separating-witness argument. Choosing row codes injectively in reverse upper-set order and filling independent incomparable checkerboards gives the stated iff and product. In particular no extra factorial penalty accrues at deeper layers.

## Every residual pair subset is read by a Hamilton statistic

Let S be any subset of designated pairs removed, not necessarily legally reachable. On the residual board B with N=p+2(k-|S|) names, its protected scores are zero. At a surviving pair i the plus skew score is
    s_(i+) = -2 epsilon_i r_i,
    r_i = number of deleted immediate successors of i,
and s_(i-)=-s_(i+). This is because a deleted lower pair and an incomparable or noncover block both contribute zero to the surviving row sum; a deleted cover subtracts exactly 2 epsilon_i. Thus
    ||A_B 1||² = 8 sum_(i surviving) r_i².
The right side vanishes exactly when S is an order ideal (membership of an upper element forces membership of every immediate predecessor, hence all predecessors). In our restricted construction it is impossible for two missing covers to cancel in the same row.

Define the mean-normalized Hamilton polynomial
    P_B(t)=(1/N!) sum_permutations pi prod_(j=1)^(N-1) (1+t A_(pi_j,pi_(j+1))).
For t=1 it is the ordinary Hamilton path count divided by N!/2^(N-1). The t² coefficient is exactly
    1-||A_B 1||²/[N(N-1)].
Proof: any two selected disjoint path edges give zero after reversing one of their ordered two-vertex blocks. Adjacent selected edges give the sum over distinct ordered triples A_uv A_vw; collapsing the triple gives (N-2)! placements of each ordered triple. Summing first over the center yields N(N-1)-||A_B 1||². Divide by N!.

Accordingly [t²]P_B(t)=1 iff S is a genuine ideal, and the exact deficit is the squared Hasse-contact tariff above. This can also be measured as the coefficient of the expected normalized raw count under independent edge noise. It is not a claim that H(B) alone determines regularity or ideals.

## Sharp restricted ternary-tree thresholds

For rooted trees with children below parents, the strict upper set is the ancestor chain and a nonroot has one cover. With p=3 (ell=1):
- the maximal-element group has capacity 3;
- at depth 1 sibling capacity is 3;
- at depth d>=2 sibling capacity is exactly 4*2^(d-1).

Thus the same sharp three protected sites as the original theorem suffice for full ternary trees of arbitrary height AND the Hamilton detector. A fourth child at the root forces p=5 in the original theorem, so also here. At depth 2 the restricted capacity is 8 (original unrestricted 14); deeper capacities grow exponentially. This quantifies the exact price of the cover-only noncancellation restriction. It also applies to full forests with at most three roots and the same depth conditions.

For an explicit even simpler full ternary construction, choose the root of the poset to have protected nonroot signs (+,+), so x_root=-1. On every child use positive cover signs and the three distinct protected rows (-,-),(+,-),(-,+) among siblings; every noncover strict-upper pair uses (+,-). At depth 1 the forbidden extension would have negative cover sign, so it is omitted. At deeper depths the copied parent would have an equal noncover entry and is omitted. All incomparable checkerboards may vary independently. This explicit choice is valid at every height.

## Replay and scope

Literal score check on explicit positive-cover full ternary trees of heights 0,1,2 (1,4,13 elements): tested every pair-subset, 8,210 cases; the score squares always equal eight times the number of violated parent contacts. The exact ideal counts are 2,9,730, agreeing with the recursive ideal polynomial count I_h=1+I_(h-1)^3. The legality proof itself uses Lagrange's row-code theorem and is not an extrapolation from the replay.

Three archive lenses: [fourth-Walsh cancellation on the regular class](https://github.com/eliottcassidy2000/each-problem/commit/df3c2ae3a4468edd1f33616937b06c4a9d8e6c17), [rooted carousel repair](https://github.com/eliottcassidy2000/each-problem/commit/d672b44fac58ecce0486c7a8341e397ceed0202a), [marked good-vertex relative architecture](https://github.com/eliottcassidy2000/math/commit/f22f76c31092bfbf790d177a1c96917ef4ba75c6). Neményi's free checkerboard macro-arc example is compatible: marked block-contiguous raw Hamilton counts can vary while the ideal detector (degree-two noisy statistic) remains invariant. No unrestricted Chan–Pak theorem or Collatz proof follows.
