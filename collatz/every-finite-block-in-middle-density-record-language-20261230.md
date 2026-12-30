# Every finite reverse exponent block occurs at every unit record root

This supplements the [exact record-source tariff](https://github.com/eliottcassidy2000/each-problem/commit/6f9cf345de1df73cdf27e953d2e93c84e6f7cc08) and the [high-density ternary potential](https://github.com/eliottcassidy2000/each-problem/commit/3e67c4f7fb1f1c6f94d8028052a4b2b1a538d13e). It identifies a precise limitation of finite forbidden-word grammars for the middle-density sector. It is not a proof of nonsummability over the true seed set.

**Proposition.** Fix any positive odd unit v≥5 and any literal finite sequence of positive reverse exponents w=(a₁,...,a_d), in reverse chronological order. There is one preparatory exponent k followed by w such that (k,w) is a physical record history into v. In fact infinitely many choices of k work, forming one exact progresssion above an explicit threshold.

For reverse order w, the inverse composition is (2^A y−C)/3^d, A=Σa_i, with integral C determined by the word. Thus its target residue is y≡a_w=2^(−A)C mod3^d. Since v is a unit, the condition that the first inverse y=(2^k v−1)/3 be in that class is

    2^k v ≡ 1+3a_w mod 3^(d+1).

The right side is a unit. The primitive root 2 modulo 3^(d+1) has order P=2·3^d, by LTE (ord₃2=2 and v₃(2²−1)=1). Hence k belongs to exactly one residue class modulo P.

The record debt condition in reverse order is equivalent to every nonempty reverse prefix having total exponent ≥7(length)/4. For (k,w) it becomes

    k ≥ H=max{1, max_(0≤j≤d) (ceil(7(j+1)/4)−Σ_(i≤j)a_i)}.

Choose k_min in the indicated residue class with H≤k_min<H+P. Then every k=k_min+tP, t≥0, satisfies all record prefixes and the required terminal congruence. The exact offset lemma in the cited prior result now makes every word a physically positive odd inverse itinerary, with strictly larger earlier states and distinct sources across all such k. This also allows a nonunit final source. In particular no arbitrary block is forbidden merely by the record predicate, even at a fixed physical root.

The total *slope tariff* of exactly this preparatory family, not an estimate based on independent phases, is

    Σ_(t≥0) 3^(d+1)/2^(A+k_min+tP)
      = 3^(d+1)2^(−A−k_min)/(1−2^(−P)) >0.

The physical reciprocal tariff is this positive number multiplied by a factor between 1/v and 1/[v(1−c₀/3)], by the same prior offset bound. Although positive, it may be extremely small because k_min can be of order 3^d.

## Middle-density consequence

For any chosen finite exponent block w, append as many copies as desired of (1,2) before applying the construction. The singleton density of the resulting full record word, including its one preparatory step, tends to 1/2: k_min itself can have a large value, but contributes only one exponent position. Thus at every fixed unit root, *every* finite word occurs in the middle-density region .30<e/d<.97228 at arbitrarily large depths. If desired, appending a single 2 after the chosen block ensures it appears in the strict interior of the full reverse word. Choosing the number of appended pairs large gives any specified lower bound on depth and on separation from the terminal position. This remains true when v is an actual unit seed, if such a seed exists.

This shows a local-language limitation, not a measure obstruction: there is no unconditional finite contiguous forbidden-word exclusion in the residual density interval, but one can still charge the preparatory debt, constrain its occurrence count, or impose the counterpart-good semantic condition. The exact progression and exponentially expensive preparatory exponent are the useful marked data. A finite alphabet grammar that forgets the preparation cannot infer a missing word simply because the unprepared word violates a record prefix.
