# Low-shell adjacency reduction
Peer each-problem@93eb1accfbd425b51ebba35d406985ef14e2f918. For fixed numbers of ones/zeros, swap an adjacent 01 to 10. The weighted inversion cost increases by 1 plus the weighted contributions of earlier ones and later zeros (all >=0). The number of adjacent 10 drops by at most one. Hence H never decreases. Repeating yields 1^a0^b, whose H=(2^a−1)(2^b−1)+2<2^(a+b) for positive a,b. Maximizing over a+b=s balances a,b. This proves every effective word of length at most s−2 has H<2^(s−2), while the minimum M_s>2^(s−2). Every bounded low-shell value at length s is therefore either globally new within one-apex grammar or duplicated at precisely length s−1: longer lengths s+1 have eventual minimum >M_s+C*2^(floor(s/2)−2), for each fixed C, by the displayed minimum formulas. This reduces the all-length collision question to one adjacent effective order exactly for sufficiently large s.

Independent recurrence census at C=8 (lists of distinct low-shell heights at s that are also attained at s−1):
s=12:1123,1147,1181,1217
s=13:2195,2245,2267
s=14:4225,4291,4339,4369,4457,4477
s=15:8385,8483
s=16:16641,16867,16929,16933,16997,17097,17141
s=17:none
s=18:66049,66177,66499,66629,67045
s=19:132613
s=20:263683,264067,264321,264969,265157
The within-parity (Lambda,Q) compiler stabilizes exact collisions within the same bounded near-minimum shell. The previous-length preimage need not lie in its own bounded low shell; this variability shows why the finite central compiler alone cannot decide adjacent-order collisions. No global omission theorem asserted.
