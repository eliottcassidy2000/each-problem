# S221: exact optimal Rule184 tournament-sorting depth and Brownian boundary law

[Archived S221 physical one-arc difference theorem](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session221_computation_to_construction_20261107/physical/PROOF.md) identifies finite closed-boundary Rule184 (parallel 10→01 swaps) with disjoint physical adjacent chain-arc reversals in a one-apex tournament, modulo explicit endpoint relabelings. It proves H strictly increases until the tape sorted and gives a quadratic upper bound on rounds. This pass obtains the exact trajectory and sharp minimum schedule depth, together with its random-word scaling law.

## Theorem 1: exact trajectory

Let x be a binary tape of length n, with r ones at zero-based positions p_0<...<p_(r-1). Sorted target position q_i=n-r+i. Put d_i=q_i-p_i, the number of zeros to the right of one i. These are nonnegative and nonincreasing, the Ferrers diagram of inversions. The one at position i after t parallel Rule184 rounds is

    p_i(t)=min { q_i, p_(i+j)+t-2j : 0<=j<=min(t,r-1-i) }.

The exact stabilization time (T=0 for empty or already sorted tape) is

    T=max_(i:d_i>0)(d_i+i).

This is the largest anti-diagonal coordinate of the literal inversion Young diagram. It differs from its area sum d_i, which is the exact total number of physical single-arc flips over the whole trajectory. In particular worst-case parallel rounds n-1 is sharp whenever 0<r<n (attained by 1^r0^(n-r)). For strong one-apex tapes x_0=0,x_(n-1)=1, the two boundary bits never move, and worst-case rounds n-3 for n>=4 (when both interior digit types are present).

Moreover T is the **least possible number of rounds of any scheduler** selecting subsets of disjoint legal 10→01 swaps, not just the time of the greedy parallel rule.

Proof. The simultaneous update obeys

    p_i(t+1)=min(p_i(t)+1,p_(i+1)(t)-1)
    p_(r-1)(t+1)=min(p_(r-1)(t)+1,n-1).

Every one moves if the neighboring position is empty, and does not otherwise. The displayed min-plus formula follows by induction: follow j forward-particle branches and t-j self branches, accruing t-2j. A target-position term propagates to q_i since q_(i+1)-1=q_i. For the last particle the explicit boundary gives the same formula. This proves the trajectory identity.

For the leftmost one, p_0(t)=q_0 iff for every j<=min(t,r-1), t>=d_j+j. Terms with d_j=0 are automatic. If there is a j>t with d_j>0, then d_t>=d_j>0 because the d's are nonincreasing; the j=t constraint already fails. Therefore leftmost completion occurs precisely at the stated T. Once leftmost reaches its target, all others must be at their own targets by ordering and capacity to its right.

Each one moves exactly d_i sites during the trajectory, so total adjacent swaps are sum d_i. Also d_i<=n-r and i<=r-1, proving the linear worst-time bound with equality at the packed unsorted word. Removing the fixed strong-tape boundary bits applies the same theorem to its length n-2 interior.

Every schedule of legal swaps has position at time t+1 bounded above by the displayed min of its own old positions, because it may elect not to move. The parallel update is coordinatewise monotone in old positions. Starting with equal tapes, induction proves the parallel positions dominate every other schedule at every time. Since q_i are upper bounds for all schedules, none can finish earlier. QED.

## Theorem 2: random tape limit

For iid fair bits, as n goes to infinity,

    (T - n/2)/sqrt(n) -> in law (chi with 3 degrees of freedom)/2.

For a uniformly sampled balanced tape of even length n with exactly n/2 ones, the limiting law instead is the maximum of the unit Brownian bridge, with CDF 1-exp(-2x²), x>=0.

Proof. Write s=n-r for the number of zeros and S_t=sum_(j<t)(2x_j-1) for the prefix walk. For a one at p_i, S_(p_i)=2i-p_i; if the one is not after the last zero, d_i>0. The exact time formula becomes

    T=s+max_{p_i before last zero} S_(p_i)

when there is at least one inversion. Let M_n=max_{0<=t<=n}S_t. The difference between the displayed eligible maximum and M_n is bounded in absolute value by the number of leading zeros plus trailing ones plus 2. If a positive maximum is attained before the last zero, it is attained at an up-step and its preceding eligible value differs by one; if the maximum is attained after the last zero, the trailing ones account for the extra rise. If no positive maximum precedes the last zero, the first eligible up-step bounds the deficit by the leading zeros. Already sorted words have negligible probability. Both boundary-run lengths are O(log n) with high probability, in either sampling model (for the balanced model the probability a given run of length j is all a specified bit is <=2^-j).

Thus T=s+M_n+o_p(sqrt n). In the fair case s=(n-S_n)/2. Donsker's invariance principle and continuity of the maximum give the Brownian limit M-W(1)/2. By reflection, the joint density of M=max_{[0,1]} W and X=W(1) is 2(2M-X) phi(2M-X) on M>=max(0,X), where phi is the standard Gaussian density. Substituting Y=2M-X gives density y phi(y) on -y<=X<=y; integrating X yields 2y² phi(y), the chi_3 density. Thus the normalized time is chi_3/2. For the balanced model S_n=0, and reflection of paths after first hitting a positive integer level a gives Pr(M_n>=a | S_n=0)=binom(n,n/2+a)/binom(n,n/2). With a=x sqrt n this tends to exp(-2x²), giving the claimed bridge maximum. QED.

These are time distributions over marked tapes, not distributions over distinct tournaments or Hamilton counts. Strong boundary conditioning changes only two fixed bits and leaves the same limiting laws on the interior (with the corresponding fixed-length shift).

## Exact checks

Independent JS literal parallel updates on every binary word of lengths1..15 (65,534 words) checked every particle position at every time against the min-plus formula and every finishing time against the anti-diagonal formula. Maxima at lengths1..15 were exactly 0,1,...,14. The all-order proof above uses only the local update, not this finite sweep.

## Historical bridges

- Prior Gilbreath Young-boundary first-hit models distinguish first crossing from a later meeting. Here the exact last clearing time of a literal directed tape is its Ferrers anti-diagonal reach, not its area, which counts individual moves. The identity does not prove a Gilbreath boundary law.
- The modular 1/8 wedge and Collatz ascent/first-drop problems similarly distinguish a parallel path clock from step count. Rule184's min-plus order gives a monotone optimal schedule absent in unrestricted Collatz.
- The old staircase Young diagram and triangular/tetrahedral axes acquire a precise length-versus-area distinction; the same physical flip tape realizes both.
- Cauchy's S183 shared-carry telescoping clock and Gauss's reverse-comb residue read retain actual particle labels before averaging. Here this retention produces two distinct probability laws according to whether total particle count fluctuates or is fixed.

No Rule30 universality, Collatz convergence, or absolute Chan-Pak spectrum claim.
