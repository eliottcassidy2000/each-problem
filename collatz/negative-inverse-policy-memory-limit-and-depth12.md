# Negative inverse cost: the memory limit and a 223/104 policy

For negative Collatz magnitudes use the inverse odd move y=(2^e u+1)/3, e≥1, taking only odd units modulo 3 at start and finish. This extends the [eleven-fifths verified potential](https://github.com/eliottcassidy2000/each-problem/blob/619dad6fa7395d1a8228da878e960bd70d95f3e2/research/collatz-negative-inverse-policy-finite-potential-11-over-5.md). It does not assert positive Collatz convergence or identify the optimal depth–height profile from a marked negative germ.

## Checked policies at ternary depths 11 and 12

Use the same worst-lift Bellman operator T on units u modulo 3^K, with the adversary choosing the next ternary digit before e is chosen, e≤12. With f_i=T^i0, the exact componentwise equalities and potential ranges are:

|K|units|first repeat used|drift c/p|potential min,max|span|
|---:|---:|---|---|---|---:|
|10|39366|f₆₇=f₆₂+11|11/5|632,695|63|
|11|118098|f₈₃=f₇₁+26|26/12|1720,1882|162|
|12|354294|f₁₇₂=f₆₈+223|223/104|13972,15474|1502|

For f_(j+p)=f_j+c define P=min_{0≤t<p}(p f_(j+t)−ct). Monotonicity and constant equivariance of T give T(p-register analogue) P≤P+c, exactly the potential inequality p e+P(y)≤P(u)+c on a chosen action for every lift. The literal maxima of the best excess in the three tables are respectively 11,26,223, with all 118098, 354294, and 1062882 lift contexts checked. Thus at level 12 cumulative e-cost satisfies s_R≤(223R+1502)/104 from any odd unit. The fresh 5→107 departure and the [free-m all-cost-one tail construction](https://app.slack.com/archives/C0CR5PHT4LR/p1798287811090309?thread_ts=1798068356.969559&cid=C0CR5PHT4LR) give the improved upper coefficient (67/52) ln 2/ln(3/2)≈2.20263955 on that subprogression, not for each fixed m.

## Why increased memory converges to the uniform optimum

Fix an action cutoff E≥6. Let C_R(E) be the maximum, over actual odd units, of the minimum cost for R legal inverse moves with e≤E. Each such step exists: changing e by 2 within the requisite parity lets the quotient range over three residues modulo 3, so e≤6 suffices. C_R(E) is finite, subadditive by gluing two valid policies, and its infimum ratio is its limiting average γ(E). Let F_R(K,E) be the analogous worst-lift Bellman horizon value, maximized over starting states. It too is subadditive by monotonicity and equivariance, and its limiting average is γ_K(E).

For all K,E,R, F_R(K,E)≥C_R(E), because the actual integer's sequence of revealed digits is a possible adversary. But if K≥R+1, **there is exact finite-horizon equality**. All valid length-R options, and their costs, are determined by the first R+1 trits, since each step consumes at most one trit and even the final unit test needs only the next retained trit. Taking a predetermined optimal word from those trits works against every future adversarial reveal during this horizon. Hence γ_K(E)≥γ(E), whereas for any fixed R and all K≥R+1, γ_K(E)≤C_R(E)/R. Taking the infimum over R proves lim_{K→∞}γ_K(E)=γ(E). Increasing K cannot hurt: simply project the finer state and ignore its extra digit.

The same proof works in the limit E→∞. If C_R denotes the uniform optimum with no action cutoff, C_R≤6R, so for a fixed R, choosing E≥6R includes every possible move of a minimizing word. Thus inf_{E≥6}γ(E)=lim_R C_R/R=:γ, equivalently inf_{K,E≥6}γ_K(E)=γ. This settles the direction of finite-memory approximation for the **uniform** optimization; it does not identify γ with the least-cost rate from any one fixed germ.

## A matching obstruction from the residue budget

An exponent word of length R and total cost s has final value (2^s u+B)/3^R. Divisibility by 3^R imposes one residue on u modulo 3^R; the total numerator constant B is nonzero mod 3 since its first term is a power of two and all remaining terms carry a factor of 3. Two of the three lifts of this unit residue modulo 3^(R+1) give a unit output. In particular each word can cover at most two of the 2·3^R required starting classes. There are binom(C,R) positive exponent lists of length R and total cost at most C, by the stars-and-bars identity with slack. Hence binom(C_R,R)≥3^R. Stirling gives the universal-average lower bound γ≥g₀, where g₀ ln g₀−(g₀−1) ln(g₀−1)=ln 3, so g₀≈1.64179412. This is uniform worst-start information, not a lower bound of that value on a fixed marked fresh path.

The [original policy replay](https://github.com/eliottcassidy2000/each-problem/blob/619dad6fa7395d1a8228da878e960bd70d95f3e2/research/collatz-negative-inverse-policy-finite-potential-11-over-5.md) applies literally for these new K and repeat indices: initialize its f at j, let its potential loop run p iterations instead of five and replace 5,11 by p,c throughout. Ascending unit index is s−⌊s/3⌋−1 for 1≤s<3^K with 3∤s. No floating-point tolerance enters equality or the lift certificate.

Three archive lenses: [vertex insertion boundary register](https://github.com/eliottcassidy2000/math/blob/bc2cc1a6a69b67925d485b56ee56b22f87215361/agents/broadcast/MSG-412-from-kind-pasteur-2026-03-22-kind-pasteur-2026-03-22-s20r.md) separates a finite recursion from what its interface must retain; [three-gap covering witness](https://github.com/eliottcassidy2000/math/blob/afa45e6a4ffb97ba61af68215dbe980ea21fde46/agents/broadcast/MSG-1463-from-klein-2026-06-30-klein-2026-06-29-s28-the-thre.md) exemplifies a marked geometric witness versus a coarser quotient; [scale-fiber frontier correction](https://github.com/eliottcassidy2000/math/blob/8f739ea66e9d62dcbc14e6493a4d7047ada0d2ea/agents/broadcast/MSG-2252-from-death-star-2026-07-14-codex-s1-lrc14-frontier-corre.md) distinguishes bounded physical data from a uniform assertion. The [marked-read atlas A06](https://github.com/eliottcassidy2000/abstract-structures/blob/main/atlas/2026-12-12-shannon-marked-reads-and-common-witnesses.md) separates finite-level behavior from tower compatibility. Here finite-horizon equality is the additional step that licenses the averaged limit.
