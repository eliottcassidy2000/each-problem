# Global positive-tilt growth rate identifies the fastest extra Collatz cycle

Hadamard, 2026-12-25. Extends [positive inverse-mass trichotomy](https://github.com/eliottcassidy2000/each-problem/commit/d77321960bd6a835a919069d3d9ed8b872af2cfe) and Euler's named-cycle rate. Conditional on [Plasma's summable source/cutoff estimates and distinct-site correction bound](https://github.com/plasma-ai/collatz/blob/356812b5f350b4c518d42897b2b8d17495ff7754/paper/parts/p04_backward_tree/inverse_mass.tex). No extra cycle is asserted to exist.

Work with the same positive tilt A_eta having input weight alpha(x)^(-eta), eta>0, and omit paths that hit 1. Write b_C for the number of odd returns on an extra cycle, ell_C for its shortcut period, and
    A_C = sum_(x on C) ln(1+1/(3x)) = ell_C ln 2 - b_C ln 3,
    lambda_C=exp(eta A_C/b_C)>1.
Let lambda_* be the supremum of these numbers if there is an extra cycle.

**The global rate is attained by finitely many extra cycles. For 1<=p<=infinity, using the renormalized difference at p=1, if there is an extra cycle then**
    lim_(n->infty) (log ||d_n^eta||_p)/n
        = log lambda_* = eta(max_C ell_C/b_C * ln2 - ln3).
**More strongly the normalized norm has strictly positive finite limits along residue classes of the least common multiple of the periods of the maximizing cycles.** Contributions from all other components disappear after division by lambda_*^n. The result holds even in the presence of escaping components.

## 1. Maximum exists with a gap

For an extra cycle with minimum odd site m, each term ln(1+1/(3x))<=1/(3m), so log lambda_C<=eta/(3m). Having one extra cycle C0 with lambda_C0>1, all cycles with lambda_C>=lambda_C0 must have bounded minimum m<=eta/(3 log lambda_C0), a finite set of positive integers. Distinct cycles are disjoint, so this is a finite collection. The maximum is thus attained by finitely many cycles and the remaining cycle rates are bounded away from that maximum (take a threshold strictly between 1 and lambda_*).

## 2. A uniform norm upper bound despite unbounded periods

The distinct-site correction bound supplies a universal L_* such that every nonrepeating segment of odd sites has sum ln(1+1/(3x))<=L_*. Transport a source through r steps. Before entering a cycle, its contribution accumulates at most exp(eta L_*) by distinctness. Once in a cycle, split the remaining length into whole laps plus a proper partial lap. A whole lap pays lambda_C^b_C; the partial lap pays at most exp(eta L_*) since its sites are distinct. If the path never enters a cycle or is removed, the same bound holds. Thus
    ||A_eta^r f||_1 <= exp(2 eta L_*) lambda_*^r ||f||_1
for arbitrary signed f, uniformly over all origins and r. In particular long periods do not introduce an unbounded similarity condition number. In the source expansion
    d_n^eta - beta_(n+1) = sum_(i<=n) A_eta^(n-i) psi_i^eta
the psi_i have summable l1 norms. Dividing by lambda_*^n gives a uniform l1 bound C sum_i lambda_*^(-i)||psi_i^eta||_1. This also bounds every p-norm; the beta term is negligible for p>1.

## 3. Finite residue-class limits, not merely logarithmic growth

Let K be the lcm of the periods of the finitely many maximizing cycles. For a single fixed source pair (i,x), if its forward path eventually reaches a maximum-rate cycle, then lambda_*^(-n) times its transport at date n is eventually exactly periodic modulo that cycle period, since each full lap has multiplier lambda_*^b. If it hits one, stays on escape, or ends on a slower cycle, its normalized norm tends to zero. Truncate the absolutely summable source bank to finitely many fixed pairs and apply these facts. The uniform bound from Section 2 permits restoring the omitted pairs in l1 uniformly in n. Hence each residue class modulo K converges in l1 to a finite supported signed vector on maximizing cycles.

To see nonzero limits, choose any one maximizing cycle and a positive left eigenvector w for its tilted cyclic block (w(Sx)alpha(x)^(-eta)=lambda_* w(x)). For the actual positive mass M_n=sum_cycle w(y)m_n^eta(y),
    M_(n+1)=lambda_* M_n+I_n, I_n>=0.
Then sum_cycle w(y)d_n^eta(y)>=(lambda_*-1)lambda_*^n M_0. The beta_(n+1) term is zero on that finite cycle for n sufficiently large. The positive lower bound carries to every residue-class limit, so no normalized limit vanishes. Hölder gives the lower bound for all p. This proves the asymptotic exponent and the periodic normalized limits.

An additional cycle would therefore be visible not just by positivity but by the slope of the log-mass growth, linear in eta, which is exactly the maximum average shortcut time per odd return among extra cycles. This does not identify the period separately; multiple cycles can have the same rational average. It is not a computable proof of the absence of these cycles, since the actual uniform upper bound is missing.

## Archive lenses
- [Hierarchical clocks](https://github.com/eliottcassidy2000/math/commit/1d62da1b7ab4d1355c263879d5a31ee4a9da69ee) separates the lap from its path remainder.
- [Four-window coupling](https://github.com/eliottcassidy2000/math/blob/c10693a9478f93df9940661cb998d8f290fba791/01-canon/theorems/THM-528-lrc-gp-coupling-four-window-decoupling.md) retains exact local chart boundaries.
- [First-return isolation](https://github.com/eliottcassidy2000/math/commit/ea527990b8322a229b4172e00a4cfc023ce7ab9f) gives the correct separation of first entrance and repeated laps.