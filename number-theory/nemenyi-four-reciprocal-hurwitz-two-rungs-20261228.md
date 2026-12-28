# The 42 to 43 step has a sharp second four-reciprocal rung
Archive [S116m15](https://github.com/eliottcassidy2000/math/commit/cd687f9da24ef3a239aa35ad8594ab25e593c943). Replace the asserted last lossless integer by a literal extremal statement.

Let 2≤a≤b≤c≤d be integer denominators, with positive deficit δ=1−1/a−1/b−1/c−1/d. The two smallest positive deficits, attained uniquely up to permutation, are 1/1806 at (2,3,7,43) and 1/924 at (2,3,7,44). In particular the next rung after the Hurwitz triple is not merely a numerical echo: 42·43=1806 is forced by the sharp reciprocal packing inequality.

Proof: restrict to δ≤1/924. Write D=924, r=1−1/a−1/b, p=abc, q=p−bc−ac−ab. Since δ>0 and d finite, q>0, r>0. Necessarily a≤floor(4D/(D−1))=4; b≤floor(3/(1−1/a−1/D))≤6; c≤floor(2/(r−1/D)). The last denominator is positive for all candidate a,b with r>0 (least r=1/6). For each sorted prefix with q>0, d≥max(c,floor(p/q)+1). Also if qD>p, d≤floor(pD/(qD−p)). The finite prefix bank has exactly 18 entries, listed as (a,b,c: lower,upper):
    (2,3,7:43,44); (2,3,8:25,24); (2,3,9:19,18);
    (2,3,10:16,15); (2,3,11:14,13); (2,3,12:13,12);
    (2,4,5:21,20); (2,4,6:13,12); (2,4,7:10,9); (2,4,8:9,8);
    (2,5,5:11,10); (2,5,6:8,7); (2,6,6:7,6);
    (3,3,4:13,12); (3,3,5:8,7); (3,3,6:7,6);
    (3,4,4:7,6); (4,4,4:5,4).
In every prefix qD>p, so the stated upper bound applies. Only the first interval is nonempty. Substitution gives δ(d)=(d−42)/(42d), so d43 gives 1/1806 and d44 1/924. All inequalities used exact integer arithmetic, replayed in JS. For the three-term version the same prefix method bounds a≤3,b≤4 and gives the unique residue 1/42; alternatively elementary sorted-denominator casework suffices.

This determines extremal normalized reciprocal deficiency, not a theorem that rational arithmetic loses information above 42. It yields a four-leg gluing analogue of the first and second exact coefficient-gap strata from [peer's monic classification](https://app.slack.com/archives/C0CR5PHT4LR/p1798480869463089): each unique minimal witness has its own discrete next rung. At d≥44 the relevant prefix gives a strictly increasing gap, not a phase wrap. A future k-leg classification needs a new prefix bound, not extrapolation from this four-leg bank.
