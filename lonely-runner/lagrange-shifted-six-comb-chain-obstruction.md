# The proposed covering chain forces repeated frequencies

In the seven-carrier shifted model, consider the 13 teeth in this order, with pair (comb, index):
(3,1),(5,1),(4,1),(3,2),(2,1),(0,1),(3,3),(1,1),(2,2),(3,4),(5,2),(4,2),(3,5).
A tooth (i,j) has left and right endpoints V_i+(14j−1)U_i and V_i+(14j+1)U_i. Let δ be the largest positive gap between successive stated teeth (or zero). **For every choice of translations and scales, δ≥4|U₄−U₅|.** If all named teeth touch or overlap in order, necessarily U₄=U₅=3U₃. Thus a perturbation cannot remove the repeated frequencies and preserve this same overlap chain.

Write d=U₄−U₅ and s=U₄+U₅−6U₃. A link from (i,j) to (k,l) gives V_k−V_i≤(14j+1)U_i−(14l−1)U_k+δ. For d≥0 sum the three links of each directed triangle of comb indices 3→5→4→3, using these two selections of ordered links (zero-based indices in the tooth list, a link goes from that position to the next):
- positions 0,10,2 give 2s−14d≥−3δ;
- positions 9,10,2 give −5s−7d≥−3δ.
Five times the first plus twice the second gives −84d≥−21δ. For d≤0 use positions (9,1,11) and (9,1,2) instead, replacing d by −d. At δ=0 these inequalities force d=0 and s=0.

The factor four is sharp on this chain with all six frequencies distinct and strictly above the owner frequency. Take denominator 120000 and numerator arrays
```
U = (108000,119999,42000,25000,75001,75000)
V = (−919992,−809983,−145996,−325000,−775019,−924996).
```
In the same numerator units the successive gaps are
(4,−10,4,4,4,−8,4,−1998,−22004,4,4,−10).
The end teeth cover the endpoints 0 and 1440000 in those units. These data certify the sharp gap among the **named consecutive teeth**; no inference is made that other teeth cannot bridge those gaps, or that a different chain with distinct frequencies cannot cover the interval. This complements the [five-carrier continuous comb atlas](https://github.com/eliottcassidy2000/each-problem/commit/e5496e4a11d6b864003e952c479b1e6d74d2c22c), not unrestricted Lonely Runner.
