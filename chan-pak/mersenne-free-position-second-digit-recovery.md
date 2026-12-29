# The missing Mersenne coefficient reappears at the next edge-distribution digit

**Status:** exact algebraic refinement of [S28](https://github.com/eliottcassidy2000/math/commit/94a1b0fbcb91b5114ed64ca132f398ed387826ac) and [THM-067](https://github.com/eliottcassidy2000/math/blob/main/01-canon/theorems/THM-067-c1-formula-mersenne.md). It does not resolve Chan–Pak.

The inherited free-position component of the forward-edge polynomial has coefficients
 c_k(f,d)=[t^k](1-t)^(d-f) A_{f+1}(t),
where A_m is the Eulerian polynomial, d=n−1 and f is even in the odd-order model. Let m=f+1. Its first two Eulerian coefficients are A_1=2^m-m-1, A_2=3^m-(m+1)2^m+binom(m+1,2), from the classical inclusion-exclusion formula for descents (or the Eulerian recurrence). Then
 c_1=A_1-(d-f)=2^m-d-2,
 c_2=A_2-(d-f) A_1+binom(d-f,2).
The first digit vanishes at d=2^m−2, exactly the archived Mersenne condition n=2^m−1. Here d−f=A_1. Substituting gives a remarkably short exact formula:
 c_2=3^m−2^(m−1)−2^(2m−1).
This is strictly negative for every m>=2 (m=2 gives −1; for m>=3, (4/3)^m>2). Thus the first-degree invisibility never extends to the next edge-distribution coefficient at any nontrivial Mersenne order. For f=2,4,6 the values are respectively −9,−285,−6073. The exact coefficient at f=4 follows from 3^5−2^4−2^9=243−16−512=−285.

There is an intrinsic explanation. All roots of the Eulerian polynomial are real negative (classical Eulerian real-rootedness, or prove by interlacing the standard recurrence). Hence the product (1−t)^(d−f) A_m(t) factors into real linear factors 1+lambda_i t. At c1=0, sum lambda_i=0, so c2=−sum lambda_i²/2<0 as soon as any factor is nonconstant. The explicit formula above proves the same conclusion without needing that real-rootedness theorem.

In the reduced palindromic description G(t)=t^j P(t+t^-1), with j=d/2 and leading coefficient 1 for this normalized component, the p_{j−1} coefficient equals c1, whereas p_{j−2}=c2-j. This follows by comparing the t² coefficient after expanding the two leading terms. Therefore at nontrivial Mersenne sizes the missing free-position group reappears nontrivially two powers below the leading one, with coefficient 3^m−2^(m−1)−2^(2m−1)−(2^(m−1)−1) = 3^m−2^m−2^(2m−1)+1. Other groups may contribute at that same digit; this is not a claim of independent recovery from just one scalar.

This complements the prior [signed Hamilton Mersenne nonvanishing](https://github.com/eliottcassidy2000/each-problem/commit/8a3f6dd7e06acc2909a1dc8d7d2f57f750c3dee7). A vanished coefficient at one coordinate does not mean the entire group, or the entire signed Hamilton polynomial, vanishes. The historical Mersenne condition itself is inherited, and the new next-digit computation applies uniformly to all odd exponents.
