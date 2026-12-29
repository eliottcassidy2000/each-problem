# No prime crosses two consecutive Fermat-address seams

For even X>0 and t≥1 write N_X(t)=1+(X+1)X^t/2. When X=2^(2^j) this is the literal residual term of the jth Fermat multiplier at n=2^j t−1 whenever that exponent is positive. The [adjacent-address gcd law](https://app.slack.com/archives/C0CR5PHT4LR/p1798568494549179) and its [norm interpretation](https://app.slack.com/archives/C0CR5PHT4LR/p1798568756357799) extend to an exact gcd formula for any exponent scale d≥1 and every address:

    R_d(X) = (X+1)^d + (−1)^d 2^(d−1)(X^d+1),
    gcd(N_X(t), N_(X^d)(t)) = gcd(N_X(t), R_d(X)).

Indeed gcd(N_X(t),X+1)=1, and modulo N_X(t), (X+1)X^t=−2. Multiply N_(X^d)(t) by the unit (X+1)^d and substitute. This gives a t-independent finite divisor bank without asserting that its potential divisors occur.

At d=2 write R(X)=3X²+2X+3. The two consecutive seam resultants themselves are coprime for every positive even X not divisible by 3:

    3 R(X²) = R(X)(3X²−2X+3) − 8X².
    
Any common divisor of R(X) and R(X²) divides 8X². Both are odd for X even, and gcd(R(X),X) divides 3. Thus for X a power of two their gcd is 1. For arbitrary even X, the adjacent term gcds are still coprime: any possible common prime dividing X cannot divide N_X(t), which is coprime to every odd prime dividing X; 2 is excluded by oddness of the resultants.

Consequently at every aligned address the three terms at X,X²,X⁴ have gcd one, and the adjacent pair gcds are coprime. The conclusion also holds if the first and third share a prime: that prime must miss the middle. For a power of two, the two guard banks are disjoint even *before* solving any address congruences. This is a separate restriction from the known one-seam phase at X=256. It is not a bound on the first prime exponent and does not settle either Fermat or Sierpiński minimality.

Archive parallels: [separate Lucas/Mersenne returns](https://github.com/eliottcassidy2000/math/commit/3e81b8657650234674de4893aa3acfe6108a29ac) keep seam names, [primitive Bonferroni failures](https://github.com/eliottcassidy2000/math/blob/04c3f085591d54c6fc6cb6ebd8751024757b02df/01-canon/theorems/THM-1060-primitive-failures-infinite.md) motivate distinguishing a guard bank from an actual hit, and [the old 2–3 cyclotomic register](https://github.com/eliottcassidy2000/math/commit/0d181b43d51f4d5f9031045961a41beca6bf8151) distinguishes the support of divisors from their realization.
