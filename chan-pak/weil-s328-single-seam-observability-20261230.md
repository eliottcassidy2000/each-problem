# S328 transfer: a single repeated Fermat seam is an exact four-read observer

Source [S328 FERMAT_CLOCK_MEMORY](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session328_fermat_gluing_and_phase_repair_20261114/FERMAT_CLOCK_MEMORY.md), which proves the exact four-coordinate state and separates it using two different first seam lengths and a second step. Here no change of seam length is required. This is a statement about the actual scalar slot state, not a Hamilton-spectrum theorem.

Let z>=2 be an integer slot parameter, fix any j>=1, and repeatedly append the same rooted near-transitive block R_j. With state (Q,P,M,B)=(Q_A(z),R_A^+(z),R_A^-(z),Q_(A-v)(z)), the archived exact recurrence is
    Q'=aQ+uP+vM,
    P'=bP-dB,
    M'=cM+dB,
    B'=aB,
where a=z^(j+1), b=(z+1)^(j+1), c=(z-1)^(j+1), d=z^j, u=z(z+1)^j, v=-z(z-1)^j. The same letter v here denotes a scalar coefficient, not the root vertex.

**Theorem.** Four consecutive scalar readings Q_0,Q_1,Q_2,Q_3 uniquely recover the entire four-coordinate starting state over Q. In particular if two rooted inputs agree on these four readings under this one repeated block, all their subsequent common ordered-right-context Q(z) readings agree. The four readings are optimal for a general linear state (not necessarily every physical tournament subset).

Put D_t=Q_(t+1)-a Q_t. Since B_t=a^t B_0, the two response recurrences give
    D_t = u b^t (P_0-dB_0/(b-a))
        + v c^t (M_0-dB_0/(a-c))
        + d [u/(b-a)+v/(a-c)] a^t B_0.
The bases b,c,a are distinct. The bracket is nonzero: dividing by z and clearing the positive denominators, its numerator is
    (z+1)^j(a-c)-(z-1)^j(b-a)
    = z[z^j((z+1)^j+(z-1)^j)-2(z^2-1)^j] > 0,
by AM-GM and z^2>z^2-1. Thus D_0,D_1,D_2 uniquely recover the three exponential coefficients by the ordinary Vandermonde inverse, and then determine B_0,P_0,M_0; Q_0 is given. The archived arbitrary-context transfer makes this sufficient for every later right context.

This also gives a logical test of unequal-state equal-clock claims: after at most three **repetitions of one declared block** they diverge. A single agreed clock or even three readings cannot establish this for arbitrary linear states: the three-output linear map has rank<=3 on a four-dimensional space. This does not assert that a witness to that lower bound occurs in tournaments.

## Special unique-out-neighbor input
If the initial root has outdegree one, the source proves B=P+M-Q/z. Use the smallest Fermat triangle j=1 and just Q_0,Q_1,Q_2. After substituting B, the two equations D_0,D_1-a known Q contribution have coefficient determinant
    uv(c-b)-d(u-v)^2 = -4 z^3.
Indeed j=1 gives a=z^2,b=(z+1)^2,c=(z-1)^2,d=z,u=z(z+1),v=-z(z-1). Hence three scalar readings suffice on this restricted initial subspace. The root need not retain outdegree one after the first gluing; only its initial state used that relation. Every state recovered by these exact rational formulas is merely a candidate state unless an actual tournament is supplied.

## Exact replay
For z=2,...,8 and j=1,...,20, construct the four Krylov rows e_Q^T M^t, t=0,...,3, and compute their integer determinant by direct fixed-size expansion. All 140 are nonzero. Independently check the special triangle three-read determinant by integer substitution. These are checks of the proved observation formula, not reliance on floating arithmetic.

The neighboring [complete-slot collision](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session328_fermat_gluing_and_phase_repair_20261114/COMPLETE_SLOT_COLLISION.md) is consistent with this theorem: first-step polynomial equality can conceal a root-deleted coordinate. The peer's recent [key-conditioned stable-sort labels](https://github.com/eliottcassidy2000/each-problem/commit/bab9818d2c3367b5e4adc3da9e0ff94e21996283) distinguish a physical state only when the key is already supplied; here the repeated seam itself supplies a finite state observer, preserving the actual root. No unrestricted Chan–Pak, Fermat-prime infinitude, or Collatz conclusion.
