# Pure erasures on four or six circular runs: exact cost at every feedback depth

Consider a circular order of 2m alternating verdict runs, m∈{2,3}. A binary report asks membership in a circular interval; equivalently it is a normalized XOR of at most two boundary reads, up to complement. Repeats are allowed and there are **only marked erasures**, at most s. Fix r≥1 batches; all queries in each batch are chosen before any of its replies. Let D=s+1. The exact worst-case cost is D+g, where g is the least nonnegative integer satisfying
`D ≤ floor(g/(m−1)) + (r−1) floor(mg/(m−1)).`

For four runs this is **D+ceil(D/(2r−1))**. For six it is the least g with **D≤floor(g/2)+(r−1)floor(3g/2)**, added to D. At s=11 the six-run costs for r=1,2,3,4 are 36,18,16,15. The two-batch specialization agrees with [the four-run all-fault law](https://github.com/eliottcassidy2000/math/commit/910e2e1aef8fcae6e6e782daec327ed1d3add598) and [the six-run pure-erasure frontier](https://github.com/eliottcassidy2000/math/blob/11b999459e4d1fb9bd297a32184dcefb44f9b04b/research/gilbreath_six_circular_runs_two_batch_semicircle.md#exact-unrestricted-pure-erasure-frontier). No claim for positive lie budgets or larger run counts.

## Lower bound

With one batch, sum the D required separations of all 2m adjacent opposite pairs. An interval contributes at most 2 such separations, so the fixed cost is mD, attained by the diametric bank. This gives the r=1 case.

Suppose a strategy with r≥2 batches and cost ≤D+g opens with q reports. If q≥mD the conclusion already follows from g≥(m−1)D. Otherwise some adjacent opposite pair is separated at most floor(q/m)≤s times in the opening. Erase just those d separating replies, return their common values on the others, and keep both inputs possible. The remaining strategy must spend at least D−d reports on this common transcript (erase the first s−d separating replies that appear). Hence
`q−floor(q/m) ≤ g`, or equivalently `q≤floor(mg/(m−1))`.
If q≥D we already have the claimed inequality. If q<D, the adversary can alternatively erase the *entire* opening, leaving the original problem with r−1 batches and D'=D−q. Induction gives D'≤floor(g/(m−1))+(r−2)floor(mg/(m−1)). Add q to obtain the lower bound.

## Upper bound

For r=1 use the fixed bank. Otherwise set q=min(D,floor(mg/(m−1))) and distribute q opening copies as evenly as possible among the m diametric interval queries, so each type has at least floor(q/m) copies. Such an opening is nonempty whenever the claimed bound permits a nonzero D.

If all q replies are erased, apply induction with D−q and the same overhead g. This case cannot happen when q=D.

If a value arrives for any type, the possible runs lie in a consecutive half-circle of at most m original runs. For m=2 or 3, a single interval membership query decides the verdict there: either distinguish two runs or detect the middle run of a triple. If the verdict is not already determined, at least one query type is still unknown, since the full diametric bank identifies all runs. Thus at least floor(q/m) erasures have been spent. Repeating the deciding predicate for the remaining erasure budget plus one costs at most D−floor(q/m) in the last batch, so the total is at most D+g.

The argument can use **disjoint physical inputs** when each run boundary has at least D interchangeable fresh addresses. An opening type uses one address at each of its two diametrically paired boundaries; different types share no boundaries. In the finishing step any needed boundary is from an unknown type. If exactly one type is known, the live half-circle has one or two internal boundaries, all from unknown types; take the one cut or the two-cut XOR that isolates its middle. If two of the three types are known, querying the remaining type identifies the run. Previous uses of each needed boundary were erased, so its D addresses suffice after subtracting erasures already spent. The actual mod-192 five-band chart contracts to four runs for the verdict only; apply the construction on the fresh-retention promise where those banks exist.

## Evidence and scope

For six runs and e=0 the formula with two batches is ceil(3D/2), plus one exactly for D≡2 mod 4. At D=12, balancing three opening types attains 18 reports instead of the 20-report single-semicircle upper bound. More feedback decreases only the overhead. For m≥4 the first revealed semicircle may still contain too many changes for a single finishing predicate, so the lower bound above does not automatically attain equality.

Archive inputs: [MRB phase gain](https://github.com/eliottcassidy2000/math/blob/480c04fffffe48d39aaf44de53dfefddd26f7d63/05-knowledge/results/mrb_vertical_gain_haar_phase_limit_20261211.md) separates phase labels that a scalar moment hides; the diametric bits here similarly identify the run rather than just the alternating verdict. [Cyclic double-cover thinning](https://github.com/eliottcassidy2000/math/blob/2721b335ddab0cce818798931273a5f2640eb50e/research/littlewood_erdos600_cyclic_cover_matching_thinning_20261213.md) suggests proving the simultaneous match before projecting individual pieces. [Schläfli clean-line repair](https://github.com/eliottcassidy2000/math/commit/6b7674e83f16ff5b92d996ec0cc3622da90dd4a1) is another case where a restricted cleanup move becomes legal only once the relevant witness is isolated. These are analogues, not transfers of those results.
