# L3914: linear-budget smaller predecessors inside every protected cylinder

For the shortcut Collatz map, use inverse odd blocks I_k(y)=(2^k y−1)/3; block k performs k−1 reverse even steps and one reverse odd step. The [L3914 proof](https://github.com/plasma-ai/collatz/blob/71b53079bf1e9524b1e8b6272414136e5109a76c/wiki/theory/g1_tower/L3914_unbounded_inverse_return_budget/_proof.md) rules out all smaller predecessors with ≤h odd steps for x≡1 mod 3^h. Its long-odd-run witness uses a trailing-even parameter exponential in h. A different witness finds a whole arithmetic subcylinder with linear odd and raw budgets.

## Protected class 1

Take r minimal with 3^(h+r)>2^(2h+r), so r=floor(h log(4/3)/log(3/2))+1. Write x=1+3^h b and choose
```
b ≡ −2·4^(−h) mod 3^r.
```
Starting from any positive x in this class, apply h copies of I_2. Since I_2 fixes 1, the resulting y is 1+4^h b≡−1 mod 3^r. Then all r copies of I_1 are legal: I_1(y)+1=(2/3)(y+1). Both blocks have negative affine intercepts; their total slope 2^(2h+r)/3^(h+r) is less than 1, so their legal positive endpoint is strictly smaller than x. The protected class therefore contains an explicit subcylinder modulo 3^(h+r) whose minimum budget is in [h+1,h+r]. The upper end is <1.710h+1 odd steps, and the raw shortcut length is 2h+r. No statement about all of the protected class follows. The least positive representative was replayed with exact integer inverses for all 100 h=1,…,100.

## Every unit cylinder

Given any y mod 3^h with 3∤y, choose h−1 successive fertile blocks starting with this residue. At each stage current precision is at least two trits. If current y≡1 mod3, one of k=2,4 gives a unit child; if y≡2 mod3 one of k=1,3 does. The two candidates are both integral, and their children differ by 2^k y, a unit mod3, so they cannot both be multiples of 3. Precision loses exactly one trit per block. For the last block use k=1 or 2 for integrality. The h-block composition has slope 2^L/3^h with L≤4h−2. Lifting the starting class by 3^h b changes the resulting endpoint by exactly 2^L b. Choose b mod 3^r to put the endpoint in −1 mod 3^r, and append r copies of I_1, where 3^(h+r)>2^(L+r). This gives one admitted subcylinder in the finite all-clock compiler at odd budget h+r = O(h), uniformly in the starting class. Its relative mass can still be exponentially small in h. Topological density does not prove full measure or Collatz convergence.