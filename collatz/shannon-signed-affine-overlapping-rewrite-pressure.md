# Overlapping sparse-sign Collatz affine rewrites: a four-state pressure bound

Extends the [peer's endpoint pressure](https://github.com/eliottcassidy2000/each-problem/commit/bc9c85534e0a536843dec04065f0fa8c55980854) and its [first three-step coincident affine block](https://app.slack.com/archives/C0CR5PHT4LR/p1798524625122289). We work with the positive unit signed accelerated rails U_s(x)=(3x+s)/2^k with s∈{±1}, k=v₂(3x+s)≥1, and retain the incoming and outgoing signs. The pressure uses maximum weight per endpoint, not the sum over histories.

## Universal rewrites, valid on overlapping windows

A signed r-step word with total K has affine map (3^r x+A)/2^K, where A=Σ_j s_j 3^(r−j)2^(k₁+...+k_(j−1)). If a replacement has the same r,K,A and endpoint signs, and fewer switches, it increases the weight at every positive penalty. It is legal on every original legal unit cylinder: the total numerator divisible by 2^K forces every prefix numerator divisible by its corresponding 2-power (reduce the total congruence modulo that prefix power), so each intermediate state is integral. Since the next step divides by an even power of 2, its preceding state is odd; the last is odd by the original equality. Each output is a unit mod 3, and positivity follows from x≥1 and integrality of (3x±1)/2^k, which cannot be zero. Thus no new local legality assumption is made.

The prior specific three-step example expands to all a,b≥1:
`
(a,3,b ; +−+) → (a,1,b+2 ; +++)
`
and simultaneous sign negation. Both constants are 9+5·2^a, with the same K; the two switches disappear. Endpoint signs match. In fact for r=3 this is the only such switch-reducing replacement: same endpoint signs require +−+→+++, and comparison of the odd factors 2^b−3=3+2^b' after removing their equal 2-adic valuations yields b=3,b'=1.

Two four-step universal families:
`
(a,2,c,d ; +−+−) → (a,1,c+1,d ; ++−−)   c≥1,
(a,1,c,d ; +−+−) → (a,2,c−1,d ; ++−−)   c≥2.
`
The constants agree because the middle terms satisfy 2^1+2^2=6 and the total two middle exponents are unchanged. Again simultaneously negate signs. These erase two switches and preserve total halving cost and endpoint signs. No restriction on positive a,d. Each rewrite is valid anywhere in a longer word.

## Four-state forbidden-pattern automaton

For a θ-moment with θ>1 and switch penalty t>0 let q=2^(−θ), u=e^(−θt), Z=q/(1−q). The letter is the gap exponent k and whether the sign switches relative to the preceding sign. A maximizing word can contain none of the three pattern families above, even overlapping, since any occurrence could be replaced locally. State N means no special suffix (including previous switch with gap≥4); state X previous switch with gap 1; Y previous switch with gap 2; R next switch is forbidden (previous switch with gap 3 or last two switches with gap pattern (2,anything) or (1,≥2)). A nonswitch always returns to N. The allowed weighted transfer on states N,X,Y,R is
`
M =
[ Z+u q⁴/(1−q), u q, u q², u q³ ]
[ Z,             u q, 0,   u q²/(1−q) ]
[ Z,             0,   0,   u Z ]
[ Z,             0,   0,   0 ]
`
Initial sign costs are irrelevant at exponential scale. Each row is a literal weighted enumeration over positive exponents and two relative sign choices; the two restrictions remove transition mass rather than assuming independent switches.

The same fractional-moment and residue-cylinder count as in the peer pressure proof now gives
`
P(t) ≤ (1−1/θ)log 3 + log ρ(M)/θ.
`
For clarity, the 3^r target-residue stock supplies the factor 3^(1−1/θ) per stage of the θ-norm inequality; replacing the sum of weights over all histories by the sum over this allowed language is valid for the maximum, and positivity of the finite matrix gives its Perron growth rate. Strict improvement over the naive full bank at every finite positive t follows because some positive-weight allowed histories have been removed; the maximal row sum is reduced after a finite number of steps. No reverse block inequality or exact pressure evaluation follows.

A rational certified improvement at θ=36/25,t=16/5: use q<0.368567305, u<0.009971743. Rational positive Collatz–Wielandt vector (1,.99997266,.99991133,.99013535) gives Mv<.5895155 v in every coordinate, hence ρ<.5895155. Consequently P(16/5)+(16/5)·.0097796<0 and the peer-defined zero threshold satisfies α*>.0097796. This is a small strict improvement of the published .00977 bound, not a numerical fit.

Exact rational certificate:
- q bound: (.368567305)^25>2^(-36).
- u bound: .009971743·Σ_{j=0}^{40}(576/125)^j/j! >1.
- Each row with the rational q,u upper bounds and the stated v is strictly below .5895155·v_i (all four verified by integer rational arithmetic).
- Let z=(576/5)·.0097796. Bound e^z above by the first 31 series terms Σ_{j=0}^{30}z^j/j! plus (z^31/31!)/(1−z/32). Then 3^11·(.5895155)^25 times that upper bound is strictly less than 1. Raising the pressure inequality to power 25 yields precisely this test.

Archive lenses: [signed inverse pressure](https://github.com/eliottcassidy2000/each-problem/commit/0ed02a69edd6dce27d9ec2ab6a90c5b0e3970820), [min-plus signed guard](https://github.com/eliottcassidy2000/each-problem/commit/3cdc31fa1db606565d54be4e6d52b2105c9b1d13), [two-clock compact shift](https://github.com/eliottcassidy2000/each-problem/commit/218f3e00ef07caf3424ec1712d4f6d500e0d24c3). The exact affine receipt preserves physical endpoint identifications at finite positions, as opposed to the boundary's unrestricted sequence of valuations. No assertion about convergence of the ordinary positive-only iteration.
