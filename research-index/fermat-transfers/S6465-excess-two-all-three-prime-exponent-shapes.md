# Excess-two on support three with exactly one repeated prime: all exponents

Source: https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/aliquot_fixed_lifts_20261201/README.md

The source classifies σ(n)−2n=2 for τ(n)≤20. Its proof extends the particular exponent pattern (b,1,1) to every b≥2, without a divisor-count cap: the sole solution is 650=2·5²·13.

If all three primes are odd, abundance bounds from the source work uniformly in b: a repeated prime ≥5 gives ratio below 2; if repeated prime is 3, all supports except {3,5,7} also give ratio below 2. For the exceptional 3^b·5·7, exact excess is 2·3^b−24, which equals 2 only if 3^b=13. If repeated prime is 2, σ(n) is divisible by four (two odd prime factors), as is 2n, impossible.

For the remaining shape n=2 p^b r with distinct odd primes p,r, solve the excess equation with G=(p^(b+1)−1)/(p−1):
r=(3G−2)/(4p^b−3G)=[3p·p^b−(2p+1)]/[(p−4)p^b+3].
For p=3 the denominator is negative for b≥2. For p≥5 this rational expression is strictly increasing in X=p^b: its derivative numerator is 9p+(2p+1)(p−4)>0; limit is 3p/(p−4). For p=5, b=2 gives 13, and all b≥3 give strictly between 13 and 15; no other odd prime. For p=7, b=2 gives 169/25>5 and all finite b give <7; impossible. For p≥11 the limit is ≤33/7<5 and the expression is >3 because subtracting 3 times its denominator from numerator gives 12p^b−2p−10>0. No odd prime lies strictly between 3 and 5. Thus only p=5,b=2,r=13 remains; indeed σ(650)=1302. This is a complete subclass of almost-perfect excess-two integers, not a classification with two or more repeated prime factors.
