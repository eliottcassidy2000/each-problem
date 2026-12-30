# Heptagon first exits with valuation 3 or 4 have only one new inverse tip

Let x=2q·2048^k−17 with integers k,q≥1, y=T^(7k)(x)=2q·2187^k−17, e=v₂(3y+1), and w=T(y). For an exact exit e=3 or 4, the only inverse branch not transported to the old 17 collar is the one-step predecessor
```
b=(y−1)/4.
```
It is an odd multiple of 3, so it has no odd ancestors of positive depth. It is smaller than x exactly when k≤21, uniformly in q. The exit w itself is smaller than x exactly when k≤14 for e=3, or k≤25 for e=4. For e=2 there is no new inverse branch, but w itself is smaller when k≤4.

Consequently, under the [named virtual survivor and affine-height conditions](https://github.com/eliottcassidy2000/each-problem/commit/d83237ea3748d199fcead3be003347a38bf3684c), the exact least depth at which a smaller odd ancestor first appears at w, **restricted to the tested budget 7k+1+r**, is as follows:
* if w<x, it is 0;
* otherwise, if e is 3 or 4 and k≤21, it is 1 (the dead tip b);
* otherwise none appears within the budget.
In particular the same ternary survivor protects the first actual exit for e=2,k≥5; e=3,k≥22; and e=4,k≥26. The dyadic condition prescribing e and the ternary survivor condition are independent by CRT. This is not protection after every possible first exit or for all future times.

## Local mechanism and exact cutoffs

For an odd reverse exponent a to be legal at w it must satisfy a≡e mod 2, since w≡2^(−e) mod 3. If a≥e, use the identity
```
P_a(w)=P_(a−e+1)(2^(e−1)w),   P_s(v)=(2^s v−1)/3.
```
Here the pseudo-endpoint is 2^(e−1)w=(3y+1)/2=q·3^(7k+1)−25, with negative projection −25. Following the old corridor and then its formal val-1 edge from y gives that endpoint. All lifted inverse roots of depth ≤7k+1 compare with x by the [cycle correction-product argument](https://github.com/eliottcassidy2000/each-problem/commit/4c8e81331e3203dd6cf79b2a7d9db8cbeddf46bb): on-cycle roots are x or later physical corridor points; off-cycle roots obey the same bound using the negative suffix ending at −25. At larger depths split off the first 7k+1 inverses. Since the negative orbit goes from phase 17 to phase 25 after 7k+1 steps, its possible entry phases and relative founder exponents in the split are exactly those of the old 17-root grammar. The remaining ≤r inverse steps are charged by the same height and residue test. This is the [peer's val-2 pseudo-terminal mechanism](https://app.slack.com/archives/C0CR5PHT4LR/p1798662453235129), now for the entire high-exponent branch at any exit valuation.

For a=e−2j≥1, the additional tip is
```
(y−(4^j−1)/3)/4^j,    tip ≡ 1−j mod 3.
```
Thus all j≡1 mod3 are dead beyond a single inverse step. For e=3 or 4 only j=1 occurs. At e=5 and 6 the j=2 tip is first allowed and is not dead by mod 3. This does not assert that the j=2 continuation yields a smaller root.

The sign checks are exact:
```
4(b−x)=2q(2187^k−4·2048^k)+50
2^e(w−x)=2q(3·2187^k−2^e·2048^k)+17·2^e−50.
```
The coefficient in the first expression turns positive at k=22. Its negative magnitude on k=1,…,21 is at least 6005, so the constant cannot change the sign for q≥1. In the second expression the turns are k=5,15,26 for e=2,3,4, with previous negative magnitudes at least 1631,9823,26207 respectively. These minima are checked by the displayed finite integer formulas and the ratios increase strictly thereafter. No need to take logarithms or estimate a near equality.

The [peer's high-exit construction](https://github.com/eliottcassidy2000/each-problem/commit/2dd1db32c7dc9be9e2480e3ff1f8897b4db36fc5) finds a fresh smaller join at e≥11. This proof distinguishes a dead extra tip at e=3,4 from the genuinely new possible continuation at e=5. Three archive lenses: [synchronized power joins](https://github.com/eliottcassidy2000/math/commit/3db6e90ac4a3f326306c5349f7b0cf2535cea2c4) separate exact first meetings from aligned clocks; [the Gilbreath two-gap splice](https://github.com/eliottcassidy2000/math/commit/734f0e123a8ae4d4b9ba89f988bdee5fabef09ae) singles out a local boundary replacement; [valuation charges](https://github.com/eliottcassidy2000/math/commit/13a203714934ddd2ceb04f9d6267bba51f6bc99d) distinguish actual terminal height from an abstract reverse rank.
