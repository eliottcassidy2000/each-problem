# Independent integer replay of Ramanujan's C_G > 1/42 lower bound

This is an audit of Ramanujan's improved tilted prefix-wall bound (Slack 1798605030.028509), not a new source of the wall method. Together with the [independently audited implicit renewal limit](https://github.com/eliottcassidy2000/each-problem/commit/9033b8a91b328b8e1d5befea2de57798c74a181b), it proves a concrete lower numerical bound on the limiting actual Haar union constant. All constants below use exact integer inequalities, and no claim about forward integer convergence is involved.

Set α=71/50, B=0 and choose a chronological gap word at fixed cost A. Retain only words with S_j≤αj. Under the tilted law P(a)=3/4^a, E[(4/3)^(a−α)]=(3/2)(4/3)^−α<1. The comparison is exactly 3^121<2^50·4^71. If at n=500 a path has respected the wall and cost A≤710, conditional future wall failure probability is at most (3/4)^(710−A), by the nonnegative exponential supermartingale maximal inequality. Count prefix-wall compositions c_{n,A} using c_{0,0}=1, c_{n,A}=Σ_{j<A}c_{n−1,j} for A≤floor(αn), zero otherwise. The total infinite-wall survival is at least
    4^−710 Σ_A c_{500,A} 3^500 [4^(710−A)−3^(710−A)].
My independent BigInt replay returned a lower floor at denominator 10^15 of 235055286389632, hence wall survival >0.235 exactly. This is a finite-prefix lower certificate plus a rigorous future-tail charge.

For central exact costs |A−4k/3|≤R√k the conditional wall probability approaches the iid full-wall probability uniformly (for each fixed R): any fixed prefix's conditional weight differs asymptotically by the local LLT ratio tending to one uniformly across this band, while all later crossings have uniformly exponentially small tail by the conditioned Chernoff argument already used in the sharp-tail theorem. In the centered diffusive clock bank k≈log₂t/(log₂3−4/3), choose A_k=floor(k log₂3−log₂t), discarding at most one clock with equality. Then t<g_k<2t and t²/g_k²=4^−{k log₂3−log₂t}. The irrational rotation is uniformly distributed on each long consecutive subblock, uniformly in starting phase (geometric sum for nonzero Fourier modes and Riemann integrability of the fractional part weight). Partition the diffusive bank into finitely many slowly varying LLT subintervals. Letting their mesh shrink and then R grow, the LLT sum of the exact-cost masses tends to 1/(log₂3−4/3), and the fractional gain weight has mean 3/(4 ln4). Thus for the total retained word count X on the Haar roots,
    liminf t² E X ≥ 0.235 · 3/[4 ln4 (log₂3−4/3)].

For overlaps let M=1/(3−2^α)<3.086 be the normalized full carry bound. A d-block prefix of cost A_p leaves a k-block suffix with C_suffix/3^k≤M3^d/2^A_p by the exact affine composition. Thus for each fixed prefix and one shorter legal cylinder at the fixed shorter cost, the number of compatible suffix words (their own cost is fixed by the full length's cost) is at most 1+M3^d/2^A_p by injectivity and congruence. The additional depth costs 3^−d in Haar mass. Put m_d=floor(αd). Summing by actual prefix cost gives overlap tariff
    U_d+M V_d,
    U_d=binom(m_d,d)/3^d,
    V_d=Σ_(A=d)^m_d binom(A−1,d−1)2^−A
       =2^−m_d Σ_(j=d)^m_d binom(m_d,j).
We used every prefix composition of cost≤m_d, dropping the full wall only for an upper bound; the suffix carry bound still holds for each retained long word. The same-clock multiplicity is ≤M+1. Consequently
    E X² ≤ [M+1+2 Σ_(d≥1)(U_d+M V_d)] E X.

With z=3/10, coefficient bounds give U_d≤R1^d and V_d≤R2^d, where
    R1=z^(1−α)/(3(1−z))<0.8,
    R2=(2z)^−α z/(1−z)<0.89.
The three bounds M,R1,R2 follow respectively from the exact inequalities
    2^71·1543^50 <4129^50,
    10^21·25^50 <3^21·42^50,
    5^71·300^50 <3^71·623^50.
My independent replay through d=250, summing each term rounded upward at denominator 10^15 and adding the two geometric tails, gives upper numerators
    U_sum ≤ 889718771652869 /10^15 <0.8898,
    V_sum ≤2463938559075592 /10^15 <2.464.
Thus the second-moment ratio is <3.086+1+2(.8898+3.086·2.464)=21.073408<21.074. Cauchy–Schwarz and the mean bound now yield
    liminf t²π(G>t) ≥ 0.235·3/[4 ln4 (log₂3−4/3)·21.074] >1/42.
For the last strict inequality use ln4(log₂3−4/3)=2ln3−(8/3)ln2. The rational log intervals verified in [the upper certificate](https://github.com/eliottcassidy2000/each-problem/commit/a87387dd7705eb6ab03a84ef2c8af403f0086ee9) give it by integer comparison.

Replay pseudocode: use exact binomial recurrence, sum rational terms with ceil(10^15 numerator/denominator), append tails (4/5)^251/(1−4/5) and (89/100)^251/(1−89/100). The wall count updates one row at a time by cumulative sums. Evaluate the displayed final weighted integer sum with BigInt and floor its scaled value. This exactly reproduces the stated bounds. Ramanujan's explicit numerical claim is independently confirmed, and with the renewal existence theorem gives 1/42<C_G<0.61058 once the independently audited upper certificate is retained. No optimal constant or ordinary Collatz convergence is asserted.
