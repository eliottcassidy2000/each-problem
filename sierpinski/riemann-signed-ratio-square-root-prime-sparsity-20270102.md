# Signed-center q-primary guards: square-root prime scarcity and a critical square-size law

Source read: [null-address core](https://github.com/eliottcassidy2000/abstract-structures/blob/main/abstract-concepts/divisor-bank-null-address-core.md), which distinguishes a negligible address set from low density of labels. Peer [Hadamard's nonabelian higher-residuacity barrier](https://app.slack.com/archives/C0CR5PHT4LR/p1798891595033229), [Gauss's joint cyclotomic tariff](https://app.slack.com/archives/C0CR5PHT4LR/p1798891178248059), [Littlewood's corrected .82683 cap](https://github.com/eliottcassidy2000/each-problem/commit/e433dbd3e11adb944c25d33c0de3a49aeb463b11). Here is an elementary all-depth sparsity bound on PRIME LABELS, distinct from a projected-cylinder mass bound. No positive prime witness; not a proof of Sierpiński minimality or even absence of a finite cover.

## 1. Uniform two-sided count

Fix positive coprime integers A,B, H=max(A,B)>1, R=−B/A and an odd prime q. A prime p not dividing AB with multiplicative order of R exactly q^j, j>=1, is called a marked depth-j prime. It divides
    C_j=(A^(q^j)+B^(q^j))/(A^(q^(j−1))+B^(q^(j−1))) ≤ H^φ(q^j),
and is 1 mod 2q^j. Distinct depths have disjoint prime banks. The numerator and denominator are coprime to p in the required sense: numerator divisible, denominator not, as exact order q^j excludes the previous power. The last inequality follows with X=max(A,B)^(q^(j−1)), Y=min(A,B)^(q^(j−1)), since (X^q+Y^q)/(X+Y) ≤ X^(q−1).

Hence the number of marked depth-j primes up to X is at most
    min(floor((X−1)/(2q^j)), φ(q^j) log H/log(2q^j+1)).
This is simultaneous progression AND cyclotomic product capacity, no analytic prime distribution premise. Split at arbitrary depth J>=1. Summing the progression bound on the upper tail gives the exact explicit estimate
    N_q(X) ≤ Σ_(1≤j≤J) φ(q^j)log H/log(2q^j+1)
               +(X−1)/(2(q−1)q^J).
In particular N_q(X)=O_(A,B,q)(sqrt(X/log X)). For J large,
    Σ_(1≤j≤J) q^j/j ≤ [3q/(q−1)] q^J/J.
Split at floor(J/2), use j≥J/2 on the upper half and J q^(−J/2)≤1 for q>=3 on the lower half. The cyclotomic estimate is therefore O(q^J/J), and choose J=floor(log_q sqrt(X log X)) for sufficiently large X. Constants are for a FIXED q and H, not uniform effectiveness for a rapidly growing q. This gives an elementary prime-label counting density zero with quantitative saving, far smaller than the qualitative finite higher-power residue projection density. It does not bound the number of labels at each projected exponent as j→∞ independent of prime size.

## 2. All prime-label reciprocals are summable

From the count, Σ_p p^(−s) over all marked prime labels converges for every s>1/2, by dyadic summation. There is also an explicit depth tail for s=1. Sort the depth-j primes p_i≥1+2q^j i; let H0=max(1,ceil(log H/log q)), so K_j≤H0 q^j. Then
    Σ_(depth j) 1/p ≤ (1+log H0+j log q)/(2q^j).
Summing j>J gives
    q^(−J)/2 · [(1+log H0)/(q−1) + log q*((J+1)/(q−1)+1/(q−1)^2)].
Thus reciprocal PRIME mass on this bank has a uniform geometric depth tail. But every projected cylinder can have weight 1/q^j, MUCH larger than 1/p. Substituting prime reciprocal for projected cylinder mass reverses the required inequality and cannot prove a cover hole.

## 3. A critical square scale for projected covering mass

Restrict a hypothetical finite period L=q^a M, gcd(M,q)=1, to signed center n=c+Mt with c=−h, A=k, B=2^h. On noncentral first-digit branches t not divisible by q, a guard of q-order depth j satisfies ord_p(R)=q^j because k2^n+1=0 implies 2^(n−c)=R and n−c is a q-unit with every other axis frozen. Thus each guard occupies at most a single cylinder of measure q^(−j). If remaining uncovered noncentral mass after all depths <=J is at least δ>0, and all deeper guards have primes <=X, the progression bound gives
    δ ≤ Σ_(j>J) X/(2q^(2j)) = X/[2(q²−1)q^(2J)].
Therefore X>=2δ(q²−1)q^(2J). This holds for arbitrary other-axis orders. In particular at the certified 21181 signed −268 center, using the corrected .82683 depth-one cap gives δ>.17317(1−1/q), and a direct quadratic-square-scale lower bound on the largest deeper prime. For this numerical center the analytic character-filtered BT tariff already gives a much stronger constant; the point of the present estimate is the uniform all-depth law.

More generally, if every eligible depth-j guard had prime size p≤C q^(αj) for some fixed α<2 (an ADDITIONAL hypothesis, not known), then its whole projected mass above J would be bounded by
    C/2 · q^((α−2)(J+1))/(1−q^(α−2)).
An actual finite low-depth coverage deficit exceeding this tail would unconditionally contradict that sized-prime cover model. The p~q^(2j) scale is the genuine critical threshold for this elementary rank argument. It makes the missing step precise: a prime-label sparsity theorem, even O(sqrt(X/log X)), is not enough to establish address sparsity unless prime size is controlled relative to projected order. Neither the user-selected minimality target nor finite-cover existence follows.

## Replay
All primes <=100000 independently sieved; A in the five unresolved candidates, B=16, q=3,5,7,11. For each prime p not dividing AB compute maximal q-power m|p−1, test R^m=1, strip q powers to exact depth, check p≡1 mod2m and both numerator/divisor conditions. 114 marked primes across 68 nonempty (A,q,depth) bins, all exact modular checks and progression counts agreed. These are signed ratio-order primes, not positive Proth witnesses or even full guards with an actual relative logarithm.

Three archive connections: [named support collision filtration and actual Kummer socle](https://github.com/eliottcassidy2000/abstract-structures/commit/0688f58ed12cc39b341f2f64dd6b3354c3e9e014), [four-residue factorial gate](https://github.com/eliottcassidy2000/numerology/commit/62cfdb72e63b55d63fad6a984b6b75f7f1ab0b44), [directed Chebotarev error transfer](https://github.com/eliottcassidy2000/translations/commit/46651d4439202ebdd88c19d25039e5d5f6babe78). This elementary two-sided count complements Hadamard's higher-residuacity field argument and the null-address core: prime sparsity is in a much different coordinate than cylinder mass.
