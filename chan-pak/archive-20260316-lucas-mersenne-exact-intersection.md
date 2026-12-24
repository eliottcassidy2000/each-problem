# The Lucas doubling orbit meets Mersenne numbers only at 3 and 7

[Archive source](https://github.com/eliottcassidy2000/math/commit/18eab1100e1a484445efe7b276eea2211b6dee77).

The archived numerical comparison has an elementary all-depth proof separate from the Sylvester case. Start at 3, iterating x→x²−2. If an output is 2^k−1, then (x−1)(x+1)=2^k. Both factors are positive even powers of two and differ by 2, hence they must be 2 and 4. Therefore x=3, and its output is 7. The initial 3 is itself Mersenne and the increasing sequence never returns. Compositeness of a later rung is irrelevant. The Fibonacci product still multiplies by whole Lucas rungs, prime or composite.

This is a useful test of two superficially similar recurrence comparisons: the predecessor equation for the Sylvester map is a shifted square plus 7 and uses a Diophantine classification; the predecessor equation for Lucas doubling is a difference of squares and closes by neighboring powers of two. Neither is a consequence of a coincidence between the number of initial prime rungs and a count of division algebras.
