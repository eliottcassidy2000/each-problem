# Finite absolute image comparison for the new H(M)=159 rails

For the [parity-corrected seven-site core](https://app.slack.com/archives/C0CR5PHT4LR/p1798301480717169), set U even, V odd. The two lower counts are
F1=1836UV+957U+714V+159(C(U)+C(V))+814,
F2=1836UV+963U+720V+159(C(U)+C(V))+820.
Both have upper partner exactly +2 and lower residue 1 mod 6. Recurrence C(1)=0,C(2u)=C(u)+u,C(2u+1)=C(u)+1[u even].

Through 10^7, F1 has 10188 addresses and 10164 distinct lower centers; F2 has 10175 addresses and 10135 centers. Their lower images meet in 59, so the union is 20240, about 1.2144% of the 1-mod-6 targets. Lower counts at X=10^5 are 39 and 39 with zero overlap; at 10^6 they are 705 and 701 with overlap 2. The first C5 lower image has 585997 centers at 10^7 in its disjoint class 5 mod 6, about 35.16% of that class. This comparison is between the small-core formulas, not between all order-seven and all order-five tournaments.

Counting upper partners too, the two new signatures together contribute 40480 different odd values through 10^7. Of these 7321 are already upper centers of the C5 signature. C5 plus both new signatures therefore cover 1205153 odd values. Replay by looping U,V with 1836UV<=X for the new bank, evaluating F1,F2, setting separate bits on each center, and OR-ing those bits with their +2 shifts for union counting. For C5 use the earlier 120UV hyperbola and the full binary recurrence. No limiting density or full Chan–Pak assertion follows.