# Complete-coordinate cube: exact all-order one-small-factor gain

Source [Dec22 coordinate-cube anisotropy threshold](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/sessions/2026-12-22_coordinate_cube_anisotropy_threshold/README.md) proves sharp failure of last parity when multiplicities are (m−2,R,...,R), and observes in finite controls that its exhibited local flip attains the optimum. We close that equality at every order, and broaden it to two small-factor regimes.

Use n=m−1 common coordinates of integer multiplicity a≥n and one exceptional coordinate b≥max(1,n−2). In the source's support cube upward edge ending at T has weight w(T)=∏_{i∈T}r_i; Good is the parity bank consisting of edges whose head height has parity m. Then the actual optimum saved marks exceeds the Good bank by exactly
```
max(0,(n−b)a^n − n(n−1)a^(n−1)).
```
In particular b=n−1: gain=max(0,a^(n−1)(a−n(n−1))), proving the archived local threshold formula is the exact optimum on that whole family. For b=n−2 it is max(0,a^(n−1)(2a−n(n−1))). This is a new complete anisotropy regime, not a formula for arbitrary a,b or all asymmetric coordinate profiles.

## Constructive upper bound through conflict capacities

Recall the source conflict graph on upward marks; Bad incoming at a vertex T conflicts with every Good outgoing from T, and also with Good entering its own tail. A capacitated fractional matching between Bad and Good of total weight M proves maximum saved weight ≤W−M (each conflict pair must lose at least its paired amount from any satisfiable set). Such a matching can distribute a mark's capacity across several conflicts; weights here are integers.

Let T* be the set of all n common coordinates, omitting exceptional coordinate. It is a Bad head of size n. Name P_j=T*\{j}, its n predecessor vertices of size n−1 and Good parity. Let R_jk=T*\{j,k}, size n−2 and Bad parity. Reserve **every Good edge entering any P_j**: these originate at precisely the R_jk. There are n(n−1) reserved directed edges, each weight a^(n−1), hence total C=n(n−1)a^(n−1).

For all Bad heads T other than T*, allocate their incoming weights to Good outgoing from T as follows:
- If T=R_jk, allocate entirely to the outgoing edge adding the exceptional coordinate. Its capacity b a^(n−2)≥(n−2)a^(n−2), the total incoming Bad demand. Leave both outgoing edges toward P_j,P_k completely untouched.
- Every other Bad head T omits at least one common coordinate and |T|≤n. Its outgoing weight is w(T) times the sum of omitted multiplicities, which is at least a w(T)≥|T|w(T), its incoming Bad demand. Allocate locally by this sufficient capacity argument.

No Good outgoing bank from one Bad head shares any actual edge with another. All reserved edges remain unused.

At T* its n incoming Bad edges P_j→T* each have weight a^n. Pair each with the n−1 reserved Good edges entering its tail P_j, using total (n−1)a^(n−1)≤a^n because a≥n. Its remaining unmet demand is a^n−(n−1)a^(n−1). All n can then share the only outgoing Good edge T*→full set of weight b a^n. This completes the fractional matching except for the exact positive residual
```
D=max(0,n a^n−C−b a^n).
```
The matching has total Bad weight minus D. Every satisfied mark set is independent in the conflict graph. Counting its complement against the fractional matching gives optimum saved weight≤weight(Good)+D. This is an explicit dual certificate, not a numerical flow extrapolation.

## Matching primal

Keep the Good parity bank if D=0. Otherwise flip the bits at T* and all P_j simultaneously. The old Bad incoming edges P_j→T* become satisfied, gaining n a^n; the formerly satisfied Good outgoing T*→full is lost (b a^n), as are all the reserved Good edges entering P_j (C). No other Good edge changes from satisfied to unsatisfied, because a changed vertex otherwise only had Bad incident edges of the relevant orientation. The net gain is exactly D. Primal and dual meet at every n. Cases b≥n are automatically zero-gain from the original sufficient condition.

## Exact independent controls

Use the archived 2 by (n+1) ladder after symmetry over common coordinates: at height k the bits are u_k (exceptional off) and v_k (on), vertical weight b C(n,k) a^k, horizontal weights n a C(n−1,k) a^k and b times it. Four-state max-plus DP costs every transition using these actual edge weights. Comparing to the formula for n=2,...,15, a=n,...,n(n−1)+5, b=max(1,n−2),...,n+2 gave 5,419 exact comparisons, all agree. In particular b=n−1,a=n(n−1)+1 gives the earlier five sharp example gains as a^(n−1).

Three archive roots: the source Hall conflict dual, S170 integral voltage forest decomposition, S335 paired local budgets versus global closure. Shannon's exact BEST seam count and Euclid's joint-window capacity similarly require conserving the named bank; this argument explicitly frees two edges per rank-(n−2) head, rather than claiming that a scalar height suffices. No implication to π or any unrestricted repair model.
