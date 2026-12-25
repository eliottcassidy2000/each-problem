# Mersenne Hamilton counts: an exact infinite one-feedback rail

Source [S91](https://github.com/eliottcassidy2000/math/commit/a3edd35acafad541fe5e3bfab1f8e82563e03080) singles out 7 and 63. In fact every Mersenne value 2^k−1 with k>=4 has an explicit strong tournament on k+2 vertices, all odd cycles sharing one feedback vertex. Moreover k+2 is the smallest order in this one-feedback class.

Let m transitive vertices ordered 1→...→m, and a root with contact word b_i=1 if root→i. Start with 1 and end with 0, making the tournament strong. Every cycle uses the root. A directed odd cycle with first and last transitive vertices i<j requires b_i=1,b_j=0 and an even number of intermediate selected vertices. Therefore

H=1+Σ_(i<j) b_i(1−b_j) w_(j−i), w_1=2 and w_d=2^(d−1) for d>=2.

This also follows from the [one-feedback marked stock](https://github.com/eliottcassidy2000/each-problem/commit/08a7a09ea81a6f1b268355c76c954c4b682105fe). Use the sum Σ_(d=1)^a w_d=2^a for a>=1.

* For m=2a+3, a>=1, choose b=1 0^a 11 0^a. The first 1 contributes 2^a to the first zero block and 2^(2a+2)−2^(a+2) to the last block. Its two middle ones contribute 2^(a+1)−2 and 2^a. Adding 1 leaves 2^(2a+2)−1=2^(m−1)−1.
* For m=2a+4, a>=1, choose b=1 0^a 101 0^a. The first 1 contributes 2^a+2^(a+1)+2^(2a+3)−2^(a+3). The middle 1 contributes 2+2^(a+2)−4. The last 1 contributes 2^a. Again H=2^(m−1)−1.

Thus k=m−1 spans all integers k>=4 with orders m+1=k+2. The two words at m=5 and6 give H15 and31; m7 gives63; the two infinite rails continue independently. Direct contact-word enumeration through m=19 located a witness at every listed value; the formulas prove all remaining orders.

## Minimality inside this class

At fixed weight A of ones and B=m−A zeros, exchanging adjacent 01 to 10 increases H: the direct gain w_1 is positive, while every outside marked contribution changes by a nonnegative difference w_(d+1)−w_d (the first two weights agree). Thus the maximum is attained on 1^A0^B, where H=(2^A−1)(2^B−1)+2=2^m−2^A−2^B+3. For m>=3 and A,B>=1 this is strictly less than 2^m−1. Consequently Mersenne exponent k requires m>=k+1. Our construction attains this bound. This does not claim the global minimum order outside the one-feedback class.

The first forbidden Mersenne H7 is consistent with the [known all-order exclusion](https://github.com/eliottcassidy2000/each-problem/commit/b9af8eaa61ff8920cd2612b2d012edc715c29456); k=1,2 are H1,3. The exponent-3 obstruction is therefore isolated within Mersenne values. This is an infinite positive construction, not a proof about all odd H or primality of Mersenne numbers.
