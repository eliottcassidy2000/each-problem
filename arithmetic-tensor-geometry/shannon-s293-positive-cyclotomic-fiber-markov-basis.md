# S293 transfer: optimal positive moves for the mass-plus-primitive 2p clock

Source: [S293 sixfold transport, sections 6–7](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session293_cycle_returns_20261113/six_history/PROOF.md). The source gives the integer kernel and some nonnegative replacements, but explicitly leaves connectivity of every nonnegative fibre open. We close it for q=2p, p an odd prime, including the minimum universal move degree and minimum number of reversible moves. No claim of a physical tournament realization.

## Exact parameterization and cardinality

Index the 2p hidden states by a sign (+,-) and j in Z/p, using CRT so their primitive-root observations are +zeta^j and -zeta^j for zeta primitive pth root. A hidden state is an array A=(A^+_j,A^-_j) of nonnegative integers. The observer is total mass M and sum_j(A^+_j-A^-_j)zeta^j. Fix one representative A.

A second array B has the same observer iff for integers a,v_j

    B^+_j=A^+_j+a+v_j,
    B^-_j=A^-_j-a+v_j,
    sum v_j=0.

Indeed the difference polynomial in zeta has degree <=p-1, hence is a constant integer multiple of 1+X+...+X^(p-1). Thus the two row differences differ columnwise by a constant c. Equal total mass implies pc is even; p odd forces c=2a. The displayed form follows, with sum v=0. The reverse implication is immediate.

Set L_j(a)=max(-A^+_j-a,-A^-_j+a), S(a)=-sum L_j(a). The admissible a are precisely the integers satisfying S(a)>=0. They form one finite interval, since sum L is convex in real a and row sums require -sum A^+/p <= a <= sum A^-/p. The number of arrays at a is binom(S(a)+p-1,p-1), by nonnegative weak compositions of S into p slots. Thus the entire fibre size is the sum of these binomials; the formula also describes every legal positive array.

## A sharp universal move bank

A move is a reversible signed integral change of array preserving the observer, applicable iff the result stays nonnegative. Its degree is its positive mass, equal to negative mass. Use the following moves:
1. Transfer one opposite pair (+,- at column j) to another column. Degree 2. It suffices to use the edges of any connected tree of the p columns, since intermediate columns can temporarily receive a pair then pass it on.
2. For every eta in {-1,0,1}^p with sum eta=0, take the move a=1,v=eta: its upper increment is 1+eta_j, lower increment -1+eta_j. Its degree is p and all positive mass is in the upper row, negative mass in the lower row.

**Theorem.** Every nonnegative fibre is connected under these moves. The best possible maximum degree of any universal reversible move bank is p. The smallest possible cardinality of such a bank, even allowing unlimited move degree, is

    (p-1) + [x^p](1+x+x^2)^p.

Proof. At fixed a, all v_j-L_j(a) are a nonnegative composition of S(a), so pair transfers connect the layer. It remains to bridge successive feasible layers a,a+1. Put L=L(a), L'=L(a+1), U=max(L,L') coordinatewise. Both L,L' have nonpositive sum, and their coordinate differences belong to {-1,0,1}. If sum U<=0, choose v=v'=U with the same nonnegative slack to make sum zero. Otherwise let m=sum U>0. At least m coordinates satisfy U_j=L_j+1 (because sum L<=0); likewise at least m satisfy U_j=L'_j+1. The two sets are disjoint. Lower any m coordinates of the first set by 1 to construct v>=L of sum 0; lower any m of the second set by 1 to obtain v'>=L' of sum 0. Then eta=v'-v has components in {-1,0,1} and sum 0. The corresponding degree-p move is legal between these arrays at adjacent layers. Layer connectivity plus the finite interval proves the claim.

For any change with nonzero a, sum_j |a+v_j|+|-a+v_j| >= 2p|a|, so degree >=p. A mass-p array with one token in every lower column and its upper-row counterpart are in one fibre with different a. Thus no bank of smaller maximum degree connects all fibres.

Every degree-p move of type 2 is indispensable: take A to be its negative part (lower row 1-eta_j), B its positive part (upper row 1+eta_j). Both have mass p. By row sums possible layer indices from A are only a=0,1. At a=0, L_j=0, hence unique; at a=1, L_j=eta_j, hence unique. The fibre has exactly two arrays, forcing this literal move in any universal bank. There are [x^p](1+x+x^2)^p such eta. Separately, the mass-2 zero-primitive-observation fibre consists exactly of p opposite pairs: the difference polynomial must have constant coefficients, and p>=3 rules out a nonzero constant given two tokens (for p=3 as for larger p). Connecting these p arrays requires at least p-1 degree-two transfers. These forced moves are distinct from type 2, and the stated tree plus all type-2 moves attain the bound. QED.

The first three banks of minimum cardinality are 9,55,399 at p=3,5,7; p=11 gives 25663. At q=6 the old three-token move and its rotations are part of a finite exact universal bank; opposite-pair moves alone cannot change row mass.

## Exact controls
Enumerate all compositions of total mass 0..8 on 6 states, 0..5 on 10 states, 0..4 on 14 states. Group by the vector of row differences modulo its last coordinate (the primitive polynomial quotient) and mass. For each group verify the layer interval, stars-and-bars counts, and the adjacent-layer bridge algorithm. All 9066 arrays, 4957 fibres and 688 bridges pass. Enumerate all balanced eta for p=3,5,7,11 and check the forced two-point fibres: 7,51,393,25653 cases, all pass. The all-order proof does not depend on these controls.

## Connections and limits
- [Early real-rootedness counterexample](https://github.com/eliottcassidy2000/math/commit/a02268bf7df0254ad3c54342fe1f11656c09b33d): a small obstruction can rule out a proposed global shape. Here two-point fibres force individual moves, in contrast to sampling a candidate bank.
- [S40 phase-packet tax](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L53945-L53961): keep packetwise maximum rather than a coarse scalar envelope. Here the max lower bounds on two rows literally encode the layer constraints, with convexity proving a gapless feasible interval.
- [S117 consecutive spread rigidity](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/agents/broadcast/MSG-2491-from-boxeph-2026-07-18-boxeph-s117-ad-rigidity----t.md): consecutive feasible positions are simpler than all allowed spread patterns. The consecutive a-layers here are genuinely certified; this is not a Lonely Runner proof.
- [Peer's prime-step Smith law](https://github.com/eliottcassidy2000/each-problem/commit/f4e74424817d834991cff482ad5bcb4560ddd98f): an exact lattice invariant is only one part of a constrained positive realization problem. Here we prove the additional nonnegative connectivity and the minimal move bank, which a Smith calculation alone cannot certify.

Next: q=p r for two odd primes. The analogous CRT array has row and column shifts with separately zero sums after an integral gauge change. The feasible layer space then has dimension >1; the adjacent-layer convex-interval proof no longer supplies connectivity automatically. This is a hidden nonnegative inventory theorem, not a Chan–Pak target construction or a Collatz periodicity statement.
