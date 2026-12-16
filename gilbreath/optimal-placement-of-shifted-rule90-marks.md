# The central Rule 90 mark is optimal among all single shifts

In the two-value tape model the apex support is B={submasks of 3s}. A mark at depth s and position t has support A_t=t+{submasks of s}, where 0≤t≤2s. Endpoints 0 and 3s are already known. This strengthens the [central-mark law](https://github.com/eliottcassidy2000/math/blob/2b795da1fdbdda9be8cbf20445421011294abd53/research/ramanujan-gilbreath-central-pascal-support-no-adjacent-bits.md): **placing one depth-s mark anywhere cannot save more reads than placing it centrally.**

The raw overlap has an exact maximum
```
max_t |B ∩ A_t| = 2^popcount(s & (3s)).
```
Add a submask of s to fixed t, scanning bits with a carry. Once the previous choices are known, the next input bit can branch only when both s and 3s have a 1 there. In all other cases the input bit is fixed or disallowed. This upper bound is reached at t=0 by choosing arbitrary submasks of s & (3s).

Raw overlap is not the actual saving. With one parity and free endpoints, a direct-read procedure uses either the unknown apex support or its symmetric difference with the unknown mark support. This holds even adaptively: on a transcript the parity is one linear relation, so if the remaining target is neither zero nor the remaining mark row, an indistinguishable input reverses the apex. The raw gain from taking the mark is 2|B∩A_t|−|A_t|. Removing any endpoint in A_t cannot increase it since both endpoints lie in B. Thus when s has adjacent ones, popcount(s & 3s)≤popcount(s)−1, and every placement has nonpositive gain. The first adjacent pair in s forces a missing bit in 3s at its second position. When s has no adjacent ones, s+2s has no carries, and the central shift t=s has its entire support in B without using either endpoint. It attains the maximum possible saving 2^popcount(s). So the exact central law remains true even for scale-aware placement.

## Several marks in the useful case

If k=popcount(s) and s has no adjacent ones, the shifts t that are submasks of 2s form a literal partition of B into 2^k depth-s supports. The two extreme supports each contain one known endpoint. Choose r of the other supports, for any 0≤r≤2^k−2, and save exactly r·2^k reads. No other r depth-s marks can save more: the support of their XOR has size at most r·2^k, irrespective of overlaps. For k≥2 at least 2^k marks are required to remove the entire direct-read bill, and the partition attains this threshold. This does not claim an optimal multishift law for non-useful scales.

## Why raw overlap gives the wrong average

For uniformly positive m-bit padded scales, raw optimized overlap grows on the scale (λ/2)^m, λ≈2.67513087, while actual optimized mean saving is the [central value](https://github.com/eliottcassidy2000/math/blob/13a637ec5e800b128a1b808eff8938c980b00234/research/gilbreath-central-mark-exact-mean-savings-and-conditional-scale-law.md) tending to 4/3. For the raw overlap sum including s=0, the three states of the addition s+2s are (previous bit,carry)=(0,0), the two mixed states combined, and (1,1). Giving weight two when both input and output bits are one produces rows (1,2,0),(1,0,1),(0,1,2). Starting at the first state, the sums are 1,3,7,19,49,…, satisfying A_m=3A_(m−1)+A_(m−2)−5A_(m−3). The two mixed states have identical outgoing totals. The dominant eigenvalue is the largest root of x³−3x²−x+5. Direct checks compared all shifts through scale 500 and reproduced the transfer sums through m=12.

All statements are for parity on promised two-value tapes, not integer height bounds for actual prime differences.
