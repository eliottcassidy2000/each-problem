# A literal Mersenne ladder with one missing comparison

Source: [March 14 S91](https://github.com/eliottcassidy2000/math/commit/a3edd35acafad541fe5e3bfab1f8e82563e03080) observes 7,21,63, but their common arithmetic does not explain the full tournament gaps. One can build the whole Mersenne sequence 2^m−1 (m≥3) by a single, uniform comparison deletion. This extends the finite S83 witness mechanism rather than guessing a gap pattern.

Start with 0<1<⋯<m+1, orient every arc increasingly except m+1→0. The Hamilton paths are the all-increasing path and the 2^m paths S↑,m+1,0,(R∖S)↑ with R={1,…,m}. Indeed both sides of the unique backwards step are increasing, all subsets are allowed, and a path avoiding the backwards step must be entirely increasing.

Delete comparison 0→j with 2≤j≤m. The increasing path survives. A backwards path is lost precisely when j=min(R∖S), so {1,…,j−1}⊆S, j∉S, and higher indices choose freely. Therefore the exact resulting count is

    2^m+1−2^(m−j).

At j=m−1 this gives 2^m−1. The two excluded paths differ only in the top interior label m; the removed families are genuine subcubes of the rooted path address. At j=1 the increasing path is also lost, giving 2^(m−1). In contrast deleting the special backwards arc leaves only the increasing path. If one merely *hides* the arc rather than deleting it, one instead averages its two completions (S84). Thus the tournament model distinguishes three operations on the same named bit.

Roots S83 one-hole witnesses, S84 deletion vs hidden, S85 reversible path ranking. The interval partition by first omitted label is a geometric counterpart of Shannon S285’s endpoint guard: a named endpoint forces a whole block of otherwise independent choices. No claim that all these Mersenne values are realizable by complete tournaments or that the complete-tournament gaps are determined by their factorization.
