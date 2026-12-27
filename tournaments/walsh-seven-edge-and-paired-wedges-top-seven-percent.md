# Paired wedges and seven-edge windows cancel the top 7% of Walsh degrees

The [paired-component bound](https://github.com/eliottcassidy2000/each-problem/commit/0407f3b6cdcbed333d9118b236790b620b4857da) and the [seven-edge window bound](https://github.com/eliottcassidy2000/math/blob/ee867320a522825c442a8e5efde9675de19812a2/research/seven-edge-window-top-walsh-six-percent.md) combine without sharing any free slots. In the mean-normalized Hamilton path polynomial, for every tournament and every |t|≤1 the sum of absolute evaluated terms with degree at least .93n is O(n exp(−.004n)). This does not control the middle linear range.

Pair the two-edge components and keep their 10/7 global prefactor and weight 7/10 per component. Retain whole-component weights 2/5,1/5 for half-length 2,3. For longer paths, use two end windows (one fixed endpoint), each of length in {0,1,4,6} with respective weights 1,1,1/2,1/5, and any number of internal windows (both endpoints frozen) of lengths 5,6,7 with respective weights 1/2,2/5,1/5. A length 0 end is a fixed endpoint. These legal decompositions give:
    
| Half-length | Path decomposition lengths (ends around internal windows) | Bound |
|---:|---|---:|
|4|1+7+0|1/5|
|5|4+6 (two ends only)|1/10|
|6|6+6 (two ends only)|1/25|
|7|0+7+7+0|1/25|
|8|6+6+4|1/25|
|9|6+6+6|2/125|
|10|6+7+7+0|1/125|

Here 6+6+4 means end 6, fixed-fixed 6, end 4. All formulas for the slots are exact verifiable capacities from the two cited proofs. Inserting two internal seven-edge windows into any decomposition multiplies the bound by 1/25 and adds seven to the half-length. Condition on the fixed endpoint slots and the free label sets of the entire repertoire before multiplying the bounds; distinct groups then own disjoint random permutations.
    
Write b=(1/5,1/10,1/25,1/25,1/25,2/125,1/125). The ordered composition bound with s=n−2k gives |P_(2k)|≤(10/7)[z^k]F(z)^s, where
`F(z)=1+7z/10+2z²/5+z³/5+(sum_(i=0)^6 b_i z^(i+4))/(1−z⁷/25)`.
At z=11/8 direct rational substitution gives F<31/4. For s≤.07n the bound is therefore (10/7) exp(−c n) with c=.465 log(11/8)−.07 log(31/4)>.004. Summing over at most n degrees suffices. No result for the full remainder at t=1, and no Chan–Pak realization conclusion.
