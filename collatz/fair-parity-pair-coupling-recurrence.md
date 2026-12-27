# A proper logarithmic Lyapunov function for the fair-parity pair chain

This gives an independent proof of the [fair-parity almost-sure join](https://app.slack.com/archives/C0CR5PHT4LR/p1798357396853819), without conditioning a moment tariff on an entire excursion. The [Petojević–Tamura preprint](https://arxiv.org/abs/2611.39424) reports quantitative balanced coalescence for fixed integer shifts. This note uses a different elementary route, allows the affine state description during the whole proof, and claims no quantitative tail for the joint chain.

Use the shortcut map. At a live state let u be Haar in Z₂ and v=3^d u−R, where d≥0 and R is an integer. Reorder the two names when necessary so the exponent gap stays nonnegative. Conditioning on any finite parity history leaves u affine in the unused Haar tail with odd leading coefficient. Thus every next parity of the currently named u is fair, including after a reorder. We show that the chain reaches (d,R)=(0,0) almost surely.

## Uniform moment contraction at split steps

Let Z=R/3^d, Y=|Z|^(1/2). Every physical step obeys

    |Z'| ≤ A |Z| + 1/2,

where A=1/2 on an even u and A=3/2 on an odd u. In fact, for d≥1 the four possible formulas are Z/2, 3Z/2+(1−3^(−d))/2, 3Z/2+1/2 on a downward split, and Z/2−1/(2·3^(d+1)) on an upward split. At a split from d=0 the new normalized signed error is one of ±R/2−1/6, which satisfies the same bound. Set a=A^(1/2), c=1/sqrt(2), and ρ=E a=(sqrt(1/2)+sqrt(3/2))/2<1. Then Y'≤a Y+c.

Let τ be the number of physical steps through the next split, including that split. It is finite almost surely at every unabsorbed state. While parities agree, the difference is multiplied by an odd numerator and divided by two each step, so τ=1+v₂((3^d−1)u−R). If d=0 and R≠0 this is deterministic. For d>0, with l=v₂(3^d−1), it is deterministic when v₂(R)<l. Otherwise τ consists of l deterministic common steps followed by a geometric number of steps (support 1,2,…, success probability 1/2), conditional on their revealed history. This follows because ((3^d−1)u−R)/2^l is affine Haar in the unused high bits after conditioning on those l steps.

The nonnegative product of the a's is a supermartingale. Since τ≥1, Fatou's lemma after stopping gives E[∏_(i<τ) a_i]≤ρ. To bound the accumulated additive term, start the recursion W'=a W+c at W=0. During any deterministic initial block, E W≤c/(1−ρ). If there is a remaining geometric block, its stopped multiplicative product has conditional mean ≤1 by the same argument. Its own additive term is bounded pathwise by c Σ_(j<τ') (sqrt(3/2))^j; this has uniformly bounded conditional expectation since the geometric continuation probability is 1/2. Therefore for an absolute C,

    E[Y at next split | d,R] ≤ ρY+C.

This argument is at the actual random split time, not a deterministic-time estimate evaluated at a stopping time without justification.

## Proper Lyapunov function

At split epochs d is a simple symmetric nearest-neighbor step when d≥1, since the splitting direction is decided by a fresh fair bit. At d=0 and outside absorption it moves to 1. Choose a fixed large K with ρ (K/(K−1))²<1, and then small ε>0. Define

    V(d,Y)=log(d+K)+εY/(d+K)².

For d≥1 write x=d+K. The conditional logarithmic drift is (1/2)log(1−x^(−2))≤−1/(2x²). The moment-term drift is at most

    ε/x² [ (ρ (x/(x−1))²−1)Y + C (x/(x−1))² ].

For sufficiently small ε this gives strict negative drift for all d≥1. At d=0 the bounded positive logarithmic drift is overcome by the negative linear drift in Y whenever Y is sufficiently large. Consequently outside a finite set of states with d=0 and bounded |R|, V is a nonnegative strict supermartingale. It is proper: each of its sublevel sets is finite, since R is integer and d is bounded on the sublevel. Stop on the finite set. The stopped supermartingale converges and its accumulated nonnegative drift loss has finite expectation. If the finite set were never hit, convergence and properness would confine the path to a finite sublevel, where the strict drift loss per step has a positive minimum. Contradiction.

From each state of that finite set the [deterministic two-ray compiler](https://app.slack.com/archives/C0CR5PHT4LR/p1798357312344119) gives a finite merging word. Take the minimum of their positive probabilities and retry after returning to the finite set. The Markov property proves almost-sure absorption. Since absorption can only occur on a split (a common parity step cannot collapse distinct equal-slope values), no absorption is skipped by the embedded chain.

For any finite shift family, apply this to adjacent pairs and let the common time increase. Each fixed finite-time balanced join event is a union of dyadic cylinders, so its Haar probability equals its natural density. This proves density-one eventual **synchronized joining** in the indicated limit of finite horizons, not density-one hitting of 1 or convergence of arbitrary positive starts.

## Three archive parallels

- [Thin residual exact discrepancy](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L11823-L11830): sampling at the actual obstruction time is stronger than a deterministic average. Here optional stopping is supplemented by a literal geometric waiting bound.
- [The hyperconcavity observer failure](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L33090-L33096): a soft concentration estimate does not determine the discrete state. Here uniform moment bounds alone are insufficient; the proper logarithmic function joins them to the gap walk.
- [Rooted A000568 perspective and endpoint debt](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L59058-L59065): a stable coarse clock can hide growing debt. Here d is the coarse clock and the normalized offset is the additional register needed for recurrence.
