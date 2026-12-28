# Exact population exponent for positive Collatz height surplus in every fixed arithmetic cylinder

2026-12-28. Following [Euler's fixed inverse-word surplus obstruction](https://app.slack.com/archives/C0CR5PHT4LR/p1798477678313199) and [the deterministic weighted-defect occupation criterion](https://github.com/eliottcassidy2000/each-problem/commit/9dd7a62970daf8798f080a444c4643e0b5496f4f).

This population theorem is elementary and **does not require the cyclic height theorem**. The statements about two marked trajectory sites near the end use the previously cited height result. The objective is to quantify the supply of candidate high-surplus integers rather than assume they recur.

## 1. Exact spectrum

Define
    D(n)=sum_{p^m||n} (69m-w_m)log(p)/1000,
    w=(736,472,400,328,270,230,199,173,154,138),
with w_m=138 for m>=10. Take D(1)=0. For a fixed δ, let N_δ(X;a,M) count positive integers n<=X in any fixed arithmetic progression a mod M with D(n)>=δ log n. Define δ_m=(69-w_m/m)/1000.

For 0<=δ<.069, let s(δ) be the piecewise-linear function joining the points
    (δ_m,1/m), m=1,2,...,
and their limit (.069,0). Then
    N_δ(X;a,M)=X^(s(δ)+o(1))
for **every nonempty fixed arithmetic progression**, and also for its intersection with [X/2,X]. More strongly, for 0<=δ<=.0552,
    N_δ(X;a,M)=Theta_{δ,a,M}(X^s(δ)).
The exponent is independent of the chosen progression. In particular
    s(0)=127/560=.2267857142857...,
    s(.015)=1/5,
    s(.0552)=1/10,
    s(δ)=(.069−δ)/.138 for .0552<=δ<.069.
The endpoints δ>=.069 allow no n>1.

Here are exact adjacent slope denominators: on [δ_m,δ_(m+1)] the slope is −1000/[ (m+1)w_m−mw_(m+1) ]. For m=1,...,9 the denominators are
    1000,616,616,560,470,416,381,325,298,
and thereafter 138. Hence slopes are monotonically decreasing, the displayed polygon is concave, and all its supporting lines are explicit.

## 2. Global upper bound, with exact order below the last rung

For σ>s(δ), take a supporting slope −t<0 at δ. Then for every m,
    1/m+t(δ_m−δ)<=s(δ).
The Euler product
    sum_{n>=1} n^(−σ) exp(t(D(n)−δ log n))
     = product_p (1+sum_{m>=1} p^(−mσ+tm(δ_m−δ)))
converges absolutely: each term is at most p^(−1−m(σ−s)). Rankin's inequality gives N_δ(X)<=C_σ X^σ. This uses only positive multiplicative weights. The same upper bound holds in any progression, even one moving with X.

For δ in the open interval between neighboring δ_j and δ_(j+1) with 4<=j<=9, exactly those two exponents attain the supporting line. Factor each n uniquely as h u^j v^(j+1), where u,v are squarefree, coprime, and h has only the other exponent types. For fixed h (temporarily dropping the coprimality constraints can only increase the upper count), set
    Q_h=X^s h^(−s) exp(t(D(h)−δ log h)).
The two slacks A=log(X/n)>=0 and B=D(n)−δ log n>=0 are independent affine coordinates in log u, log v. The linear part is invertible because δ_j≠δ_(j+1), and
    log u+log v=log Q_h−sA−tB.
Partition the nonnegative A,B plane into unit boxes. Each box bounds the range of each log coordinate by a constant (depending only on j,t) once its lower corner is fixed. The number of integer u,v in the box is at most C Q_h exp(−s floor A−t floor B): each coordinate count is at most its exponential upper endpoint, and their product exceeds the maximal exponential of the sum by at most a fixed factor. Sum the geometric series in the two slacks. This gives O(Q_h) for fixed h. The inactive Euler product sum_h Q_h/X^s now converges at σ=s itself: every inactive exponent has strict excess over one, and the excess grows linearly at large m since t<1000/138. Thus N_δ(X)=O(X^s), without an extra logarithm.

At δ=δ_j with 5<=j<=10, choose a supporting slope strictly between the adjacent slopes. Only one exponent type j attains the line. The same argument uses a single squarefree variable u and the upper bound u<=Q_h; the inactive Euler product converges. This proves the exact upper order through δ_10. Beyond this point infinitely many exponent types lie on one supporting line, so this argument only yields the exponent, not a claimed bounded multiplicative constant.

## 3. Lower bound in every fixed residue class, including dyadic bands

Take δ strictly between δ_j and δ_(j+1), and choose θ in (0,1) with δ=θ δ_j+(1−θ)δ_(j+1). Let r=gcd(a,M)>0 and q=M/r. For a=0 use r=M,q=1. Let c=a/r modulo q, a unit class. Choose squarefree integers u,v, coprime to each other and to r, satisfying u≡c^(−1), v≡c mod q (if q=1 there is no congruence). Then n=r u^j v^(j+1) belongs to the required progression. Indeed u^j v^(j+1)≡c.

Choose the centers of two short multiplicative intervals for u,v by solving the two independent linear equations for log u,log v:
    log n = log X − (log2)/2,
    D(n)−δ log n = 1.
Their solutions are log u=(θ/j)log X+O(1), log v=((1−θ)/(j+1))log X+O(1). Narrow fixed multiplicative intervals around these centers keep n in [X/2,X] and the surplus positive. Their product of lengths is Theta(X^(θ/j+(1−θ)/(j+1)))=Theta(X^s).

We spell out why the required squarefree coprime pairs have a positive proportion of these lengths, without a prime-distribution assumption. First exclude primes dividing r from u,v (compatible with the prescribed unit classes, by CRT). At all other primes outside the fixed modulus, the local admissibility probability is 1−3/p²+2/p³ (no square divides either integer and they are not both divisible by p). The product converges to a positive number. For any fixed finite cutoff the CRT gives the corresponding density in both growing intervals. The omitted square-divisor tail is O(U sum_{p>L}p^−2+sqrt U) for the interval of size U, and likewise for V. The omitted common-prime tail is O(UV/L+(U+V)log(min(U,V))+min(U,V)), by summing (U/p+1)(V/p+1) over L<p<=min(O(U),O(V)). After dividing by UV both residual terms vanish, and L can be chosen large enough relative to the positive limiting CRT density. Thus a positive fraction of pairs survive, and their n are distinct because the two exponents are different and the squarefree factors are disjoint and coprime to r.

At a vertex δ=δ_j choose a fixed multiplier h=r b^k with k>j coprime to phi(q), and squarefree b coprime r in a residue making b^k≡c mod q. Such squarefree b exist arbitrarily large by the one-dimensional version of the same CRT tail. Choose h large enough that D(h)−δ log h>=0. Now n=h u^j with squarefree u coprime h, u≡1 mod q, gives Theta(X^(1/j)) values in the band. This works at all vertices strictly below .069. In the line segment above δ_10 choose adjacent exponents with δ between their δ-values; the same elementary lower bound yields X^s while the upper gives X^(s+o(1)). This proves the theorem.

## 4. Consequences for literal Collatz cylinders

In a fixed admissible finite parity word the integer seed is a fixed progression, and every named checkpoint is an injective affine image of it, hence a fixed progression in a fixed comparable-height interval. So the population of seeds with that checkpoint satisfying δ-surplus is Theta(X^s) for the core range δ<=.0552, and X^(s+o(1)) generally. A word can supply abundant literal positive surplus *at one checkpoint*, but its relative fraction tends to zero polynomially. The weighted height gate additionally forbids two such marks at fixed distinct checkpoints for δ>0 as the seed grows; that logical constraint is separate from the population theorem.

There is a resource obstruction even for a MOVING cylinder. If an arithmetic cylinder of modulus M_X inside [X/2,X] is supposed to force nonnegative surplus at every member, then its length X/(2M_X)+O(1) cannot exceed O(X^(127/560)). Necessarily
    M_X >= c X^(433/560)
whenever the cylinder contains a growing number of members. For a binary parity cylinder of modulus 2^E this is
    E >= (433/560) log_2 X − O(1).
At higher surplus δ the obstruction is E>=(1−s(δ)−o(1))log_2 X. This is an information lower bound, not a proof that a cylinder with that depth can force the desired surplus. It does not say anything about return frequencies on a single integer's unbounded trajectory.

## Archive bridges

* [Phase-sum regrouping vs equidistribution](https://github.com/eliottcassidy2000/math/commit/5703c33a4dd561dc7b266d8f075d5f6576ef08e4): the Euler-product spectral envelope and the literal squarefree CRT population are distinct directions of the proof.
* [One-child mod-four separation](https://github.com/eliottcassidy2000/math/commit/a3d1edcbabe4a068bcd3cac396f774c3b2034f12): a fixed local register cannot force an arbitrary higher-level mark; the new lower bound quantifies the depth of the binary register.
* [Sheffer recognition does not close the hierarchy](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/agents/broadcast/MSG-2641-from-death-star-2026-07-20-death-star-s64-kps-sheffer-r.md): the exact population theorem does not turn into a dynamic recurrence just by knowing the multiplicative weights.

Open: use growing words to arrange a second positive surplus at the permitted gap scale, or prove the weighted-surplus positive-density conjecture for actual trajectories despite its sparse static population. Neither ordinary Collatz nor Chan–Pak is settled by this result.
