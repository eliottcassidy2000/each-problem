# An r-position radix for full isolated-odd suffix saturation

This answers the [two-position saturation extension question](https://app.slack.com/archives/C0CR5PHT4LR/p1798356280536419). Let K≥r≥2. Put d=ceil(K/2), N=3^(K−d), D=3^d, and P=2·3^(d−1). Choose a positive integer c with v₃(c)=1 and c^r≥N, for example the least such c≥N^(1/r). Then for **every fixed shortcut time**

    L ≥ r(Pc+2)+3,

every residue modulo 3^(K−r) has a positive integer first hitter at time L, with exactly r odd steps, all isolated, and an initial even step. In particular, for fixed r the sufficient shared time is O_r(3^((1/2+1/(2r))K)). The constants here are explicit, and the construction has no time-phase exclusion.

## Radix register

Prescribe the target starting residue y. We want isolated odd positions indexed from latest to earliest by j=0,...,r−1 such that

    Σ_j 3^j 2^(a_j) ≡ R := 2^L−3^r y (mod 3^K).

The right side is a unit. Work first modulo N and set

    U = R / (1+c+...+c^(r−1))  (mod N).

The denominator is 1 mod 3. For each j≥1 prescribe

    3^j 2^(b_j) ≡ c^j U (mod N).

If 3^j≥N the condition is automatic. Otherwise divide by 3^j and use the fact that the powers of 2 cover the units modulo N/3^j, a power of 3. That clock has period dividing P. Assign disjoint windows in chronological order j=r−1,...,0, with starts w_i=1+i(Pc+2). Take b_j in the first P positions of its window. The order modulo D is P, so take b_0 in the first P positions of the last window with

    2^(b_0) ≡ R−Σ_(j≥1) 3^j 2^(b_j) (mod D).

This quantity is a unit. Since N divides D, reducing this congruence modulo N gives 2^(b_0)≡U there.

## Solving the high part

Write 2^P=1+Dγ, where γ is a 3-adic unit. Since D² is a multiple of 3^K,

    2^(b_j+Pt_j) ≡ 2^(b_j)(1+Dγ t_j) (mod 3^K).

The low part has already been matched. After dividing the high-part equation by D, the coefficients on the t_j are exactly γU c^j modulo N, including j=0. Divide by γU, and expand the least nonnegative required residue in base c using r digits. This gives 0≤t_j<c since c^r≥N. The chosen a_j=b_j+Pt_j stay in their respective windows. Their separation is at least 3, the earliest is ≥1, and the latest is ≤L−4. Thus the prefix starts even, the named odd positions are isolated, and the last odd is followed by at least three evens.

The resulting x=(2^L−Σ 3^j2^(a_j))/3^r is an integer in the desired class. The congruence gives all intermediate inverse divisibilities, by stripping the last odd inverse successively. Starting backward from 1, the terminal coast of at least three steps rules out the invalid odd predecessor of 2, and the remaining inverses preserve positive first hits. Thus the saturation is for actual integer first hitters.

Independent integer construction and complete forward parity replay passed 3,260 cases: K=3,…,8, r=2,…,min(K,6), every target residue, and both L at the stated bound and L three steps later. No pointwise descent/convergence, short all-residue common-time bound, or optimality claim follows. Pure counting only forces binom(L,r)≥3^(K−r), leaving a gap between the lower and upper time exponents.

## Archive comparisons

- [The extremal-blocker occupancy test](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L11688-L11696) keeps named feasible slots rather than a mean. Here the radix places each move in its own literal chronological window.
- [Parity descent and moment reformulations](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L37020-L37027) separate a local algebraic identity from its global composition. Here linearization is used only after the low part is fixed, and the high equation is solved exactly.
- [Bruhat–Tits endpoint debt](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L59518-L59525) tracks what remains after quotienting denominator levels. Here N is the exact remaining ternary register, and c^j aligns its digit weights with the odd-position ranks.
