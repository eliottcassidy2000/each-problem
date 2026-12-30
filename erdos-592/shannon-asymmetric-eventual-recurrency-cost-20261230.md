# Uniform high-count recency cost for arbitrary endpoint orders

Independent continuation of [the Euler carrier](https://github.com/eliottcassidy2000/each-problem/commit/bf97911f3bd5099424b3605f3ca728cc33d7aa00), complementing Parmenides's exact high-budget switch construction and Euler's equal-count even/odd endpoint theorem in Slack. Here first order is 0,1,...,r−1 and final recency order (newest first) arbitrary.

Let C*(L) be the minimum cost of a finite move-to-front path which sees every unordered pair as the top two and ends at L. Track the seen initial prefix, its recency permutation and top-pair mask. The starting empty state and all first appearances cost zero, otherwise a move at zero-based rank j>=1 costs j−1. The edge updates the permutation and marks its top two. This is a finite nonnegative shortest-path problem. Among shortest paths take a shortest-length representative W. Its maximal pair-run count B(W) is finite. For any asymmetric run-count vector with the prescribed parity and all coordinates >=max(B(W),C*(L)+3), the exact minimum total recency cost equals C*(L).

Proof: insert zero-cost two-letter alternations when the corresponding top pair is visited to reach the desired counts; as before these preserve the entire recency permutation and all other pair runs. Conversely any word of cost <=C*(L) which never sees a given pair as top two can have at most C*(L)+2 runs of that pair: the first two appearances contribute at most two, and each later change uses a strictly positive-cost move. Thus every optimal candidate must see every top pair and costs at least C*(L).

## Exact all-endpoint bank
Independent Dijkstra calculation (including states with incomplete first-appearance prefixes), minimizes cost then length. Histograms:
r=2: {"0":2}, maximum baseline run count 3; sufficient uniform cutoff 3.
r=3: {"1":4,"2":2}, maximum baseline run count 5; sufficient uniform cutoff 5.
r=4: {"4":12,"5":6,"6":6}, maximum baseline run count 6; sufficient uniform cutoff 9.
r=5: {"10":48,"11":34,"12":12,"13":16,"14":10}, maximum baseline run count 7; sufficient uniform cutoff 17.
The equal even/odd costs agree with Euler: (0,0),(1,2),(5,6),(12,14). For r=4, the other 22 endpoint orders have costs distributed as above; these are actual asymmetry effects. For r=5, the free-end optimum is 10, not 12 or 14.

Data rows: r, final recency permutation, cost, shortest length, maximal baseline pair runs, witness. All digits refer to actor names.
```text
2 10 0 2 2 01
2 01 0 3 3 010
3 210 1 6 4 010212
3 120 1 5 4 01021
3 102 2 5 4 01201
3 201 1 5 4 01202
3 021 1 4 3 0120
3 012 2 6 5 010210
4 3210 5 9 4 010203123
4 2310 5 8 4 01203132
4 2130 4 10 5 0102032312
4 2103 6 11 6 01023031012
4 3120 4 9 4 010203213
4 1320 4 8 4 01203231
4 1230 4 11 5 01020323121
4 1203 6 10 5 0121323021
4 3102 4 10 5 0120230313
4 1302 4 9 5 012023031
4 1032 5 11 6 01021231301
4 1023 6 11 5 01213230201
4 3201 5 8 4 01213023
4 2301 5 9 5 010213032
4 2031 4 9 5 012132302
4 2013 6 10 5 0123130102
4 3021 4 8 4 01213203
4 0321 4 9 5 010213230
4 0231 4 10 5 0121323020
4 0213 6 11 5 01020323120
4 3012 4 11 5 01021231303
4 0312 4 10 5 0102123130
4 0132 5 10 5 0120230310
4 0123 6 12 5 010203231210
5 43210 12 13 6 0102130414234
5 34210 12 12 5 012030413243
5 32410 11 12 5 012030431423
5 32140 10 18 6 010203043424121323
5 32104 14 17 6 01023243404103123
5 42310 11 13 6 0120304341324
5 24310 11 12 6 012023041342
5 23410 11 13 5 0120304314232
5 23140 10 17 6 01020304342412132
5 23104 14 16 6 0120232430410132
5 42130 10 13 6 0102304314124
5 24130 10 12 6 012023043142
5 21430 10 13 6 0102304314212
5 21340 11 15 5 010203043241312
5 21304 13 16 6 0102324340410312
5 42103 10 18 6 010212313034041424
5 24103 10 17 6 01021231303404142
5 21403 11 15 6 012132303402412
5 21043 12 19 6 0102032313414240212
5 21034 14 16 6 0102324340413012
5 43120 11 13 6 0120304324134
5 34120 11 12 5 012030423143
5 31420 10 12 5 012030432413
5 31240 10 15 5 010203043241213
5 31204 13 19 6 0102032342404101213
5 41320 10 13 6 0120304342314
5 14320 10 14 6 01203043423141
5 13420 10 13 5 0120304324131
5 13240 10 16 5 0102030434241231
5 13204 13 18 6 012131434240203231
5 41230 10 16 6 0102030434231214
5 14230 10 15 6 010213230434241
5 12430 10 12 5 010230431421
5 12340 11 16 5 0102030434241321
5 12304 13 17 6 01213143424020321
5 41203 10 15 5 012132303402414
5 14203 10 14 5 01213230340241
5 12403 11 16 6 0102303134140421
5 12043 12 18 6 010203231341424021
5 12034 14 15 5 012131432403021
5 43102 11 12 5 012032404134
5 34102 11 13 5 0120232403143
5 31402 10 13 5 0120232430413
5 31042 11 15 6 012023243041013
5 31024 13 16 6 0121314324020313
5 41302 10 12 5 012032404314
5 14302 10 13 5 0121320240341
5 13402 10 14 5 01202324304131
5 13042 11 16 6 0102123243414031
5 13024 13 15 5 012131432402031
5 41032 10 13 6 0102132430414
5 14032 10 12 6 010213243041
5 10432 11 12 6 012032431401
5 10342 12 16 6 0102123243140301
5 10324 13 16 5 0121314342402301
5 41023 11 15 5 012132303420414
5 14023 11 14 5 01213230342041
5 10423 12 16 6 0102032313412401
5 10243 13 12 5 012314304201
5 10234 14 16 5 0121314342403201
5 43201 12 12 5 012031404234
5 34201 12 13 6 0123130140243
5 32401 11 13 5 0102131430423
5 32041 10 17 6 01213143424020323
5 32014 14 16 6 0123243414013023
5 42301 11 12 5 012031404324
5 24301 11 13 6 0102123140342
5 23401 11 14 5 01021314304232
5 23041 10 16 6 0121314342402032
5 23014 14 17 6 01203024043413032
5 42031 10 12 6 012314304024
5 24031 10 13 6 0102123143042
5 20431 10 12 6 012314304202
5 20341 11 14 5 01213143240302
5 20314 13 15 5 012324341401302
5 42013 10 17 6 01202303134140424
5 24013 10 16 6 0120230313414042
5 20413 11 16 6 0102032313412402
5 20143 12 18 6 012132303404241202
5 20134 14 15 5 012324341403102
5 43021 11 12 6 012314204034
5 34021 11 13 5 0102131423043
5 30421 10 13 5 0102131432403
5 30241 10 14 5 01213143240203
5 30214 13 18 6 012132342414010203
5 40321 10 14 6 01021314342304
5 04321 10 15 6 010213143423040
5 03421 10 14 5 01021314324030
5 03241 10 15 5 012131434240230
5 03214 13 19 6 0102030434241213230
5 40231 10 15 6 012131434230204
5 04231 10 14 5 01203231434240
5 02431 10 11 5 01231430420
5 02341 11 15 5 012131434240320
5 02314 13 16 5 0123243414013020
5 40213 10 16 5 0102032313412404
5 04213 10 15 5 010203231341240
5 02413 11 15 5 012313034041420
5 02143 12 17 6 01213230340424120
5 02134 14 16 5 0102030432413120
5 43012 11 13 5 0102132414034
5 34012 11 14 5 01021232413043
5 30412 10 14 5 01021232431403
5 30142 11 16 7 0102123243140103
5 30124 13 17 6 01231341424020103
5 40312 10 13 5 0102132414304
5 04312 10 14 5 01020321241340
5 03412 10 15 5 010212324314030
5 03142 11 15 5 012023243404130
5 03124 13 16 5 0102030432412130
5 40132 10 12 5 012032431404
5 04132 10 11 5 01203243140
5 01432 11 13 7 0102132430410
5 01342 12 15 5 012023243041310
5 01324 13 17 5 01020304342412310
5 40123 11 16 5 0102032313421404
5 04123 11 15 5 010203231342140
5 01423 12 15 5 012132303402410
5 01243 13 13 5 0102304314210
5 01234 14 17 5 01020304342413210
```

## Free endpoint quotient
If final names no longer matter, carry only the graph of visited pairs in recency coordinates and the seen count q. On a move the graph is permuted by the move-to-front order and the pair (0,1) marked. This exactly quotients the labelled DP because all future rank choices and their costs depend on the current recency order alone. First appearances are unrestricted in the quotient but can uniquely be relabelled in prescribed order. Integer cost-bucket search gives free-end minima:
[{"n":2,"c":0,"seen":3},{"n":3,"c":1,"seen":6},{"n":4,"c":4,"seen":27},{"n":5,"c":10,"seen":342},{"n":6,"c":19,"seen":10107},{"n":7,"c":31,"seen":625302}].
Thus the apparent binomial(r,3) pattern at r=3,4,5 already fails at 6 (19 instead of 20), and at 7 (31 instead of 35). The sequence after r=3 has successive increments 3,6,9,12; no extrapolation proved.

Replay pseudocode: states (q, permutation, mask); initial (0,empty,0). For each seen actor except front, move to front at cost rank−1; optionally add next unseen actor to front at cost zero; mark top pair. Iterate Dijkstra and retain a predecessor minimizing cost then length. In quotient replace labels by rank coordinates at every transition. For fixed r the cost and state bounds are independent of all target lengths. All rows above were extracted from those exact transitions.

Scope: constant-height model only. To handle arbitrary maxima on fixed words use the min-incident-cap criterion of the previous note; this is precisely the constraint absent from the shortest-path graph.