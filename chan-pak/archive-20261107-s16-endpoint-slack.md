# First creators: an endpoint correction to the orphan bound

Source: [kind-pasteur S16, THM-4922](https://github.com/eliottcassidy2000/math/blob/14b2ae1f253c02246ffd9f05b5d2bdfa846cd41f/agents/broadcast/MSG-3334-from-kind-pasteur-2026-11-07-kind-pasteur-2026-11-07-s16-f.md). The source reports that 63 is the only deletion orphan through order ten; no new census is claimed here.

**Exact identity.** Let A_v(a) and B_v(a) count paths of T-v starting and ending at a, respectively. Put
D_v = sum over a→v of A_v(a) + sum over v→a of B_v(a).
Then
H(T) = sum over v of H(T-v) − (1/2) sum over v of D_v.
Indeed, among the two attempts to attach v at an end of each path, D_v attempts fail. A full directed Hamiltonian path is counted exactly twice in the successful attempts, once from each endpoint. This prices the slack in the existing ancestry inequality, rather than replacing the deletion count by a new statistic with no gluing law.

**Endpoint-support bound.** Let B_first(v), B_last(v) be the first and last strong components in the condensation order of T-v. Every vertex of the first can start a spanning path and every vertex of the last can end one: use a rotation of a Hamiltonian cycle within a nonsingleton strong component (Camion's theorem), or its unique vertex if a singleton, and concatenate in condensation order. Thus
D_v ≥ |N⁻(v) ∩ B_first(v)| + |N⁺(v) ∩ B_last(v)|.
If T-v is strong for every v, summing gives H(T) ≤ sum_v H(T-v) − binom(n,2).

**Orphan test.** If an order-n first creator has no first-creator deletion, each H(T-v) is at most M_(n−2), the maximum at order n−2 (pad any smaller representative with source vertices). Consequently a deletion-robust strong orphan must satisfy H(T) ≤ n M_(n−2) − binom(n,2). For merely strong or nonstrong orphans the displayed component-support bound gives an instance-specific correction. Passing the bound does not exhibit an orphan, and neither this correction nor the source census settles Chan–Pak.
