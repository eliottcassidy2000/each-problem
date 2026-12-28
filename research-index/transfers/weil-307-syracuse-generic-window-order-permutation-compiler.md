# Exact greedy compiler for generic Syracuse window order permutations

Chronological transfer 307/5415, manifest index 4952. Source: [archived session](https://github.com/eliottcassidy2000/math/commit/2a1cfdc0bbaa4aba0731b830a38bd505a373f7c7).

S13 treats the general window alphabet via chord thresholds and finite valuation caps. There is also a necessary-and-sufficient test for every proposed COMPLETE order of the coefficient heights, with no valuation search. Put a=log₂3, H_i=ia−A_i, i=0,…,m−1, A_0=0, A_(i+1)−A_i=v_(i+1) a positive integer. Write f_i={ia}; these are all distinct. H_i=t_i+f_i for integers t_i, with t_0=0. The valuation condition is exactly H_(i+1)−H_i≤a−1.

Given a proposed increasing order permutation π of the labels 0,…,m−1, define t'_(π(0))=0 and t'_(π(j+1))=t'_(π(j))+1[f_(π(j+1))<f_(π(j))]. Shift all t' by the integer −t'_0, yielding H'_0=0. This is the tightest packing of the prescribed fractional parts in their given order: every other compatible integer packing has each successive integer gap at least this greedy gap. Thus every difference H'_v−H'_u with u preceding v in π is at most its value in any compatible packing (and is positive).

**Criterion:** π occurs as the complete order of some positive-integer valuation word iff for each chronological ascent, i preceding i+1 in π, H'_(i+1)−H'_i≤a−1. Necessity follows from tightness; sufficiency follows because chronological descents already satisfy the inequality, and then v_(i+1)=a−(H'_(i+1)−H'_i) is a positive integer (the fractional parts differ by a mod1). The construction gives the actual word, and its bit cost is explicitly O(m): the integer packing span is at most m−1, so total A_(m−1)=a(m−1)−H'_(m−1)≤(a+1)(m−1). For exact computation compare expressions integer+integer·log₂3 by integer powers rather than floats; a is irrational.

Every full valuation word has distinct coefficient heights; the generic descent-gauge tournament is obtained by orienting nonconsecutive pairs according to those heights and imposing time arcs on consecutive pairs as in S13. Thus one can enumerate all m! height orders using this linear feasibility test, then project to distinct chord patterns or isomorphism classes; no arbitrary valuation cap or guessed interpolation is needed. Conversely the tournament's forced adjacent arcs can conceal the full height order, so multiple accepted permutations can yield the same chord pattern. This is a compiler for the generic coefficient alphabet, not for every small-height physical exception. Every accepted finite word does have arbitrarily large positive residue representatives (Terras), for which all comparisons are physical by the finite carry guard; it says nothing about an infinite positive representative.

## Exact replay through size nine

The fractional order was compared as 3^i·2^floor(ja) versus 3^j·2^floor(ia), all integers; floor(ia) is the bit-length of 3^i minus one. For assigned integer parts t, A_i=floor(ia)−t_i, so admissibility uses integer consecutive differences. Enumerating every permutation gives:

|m|accepted full orders|distinct chord patterns|max constructed bit cost|
|---:|---:|---:|---:|
|3|6|2|4|
|4|16|5|7|
|5|48|16|9|
|6|140|49|11|
|7|425|145|14|
|8|1397|458|16|
|9|4419|1399|18|

The projected counts reproduce the archived 5,16,49,145,458,1399 through m=9. The extra order counts measure what forcing time-adjacent arcs actually forgets.
