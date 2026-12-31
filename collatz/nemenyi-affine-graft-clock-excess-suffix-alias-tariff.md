# Clock excess and marked suffix certificate for odd-inverse graft uniqueness

Use the actual [Fermat affine graft collision and compiler](https://github.com/eliottcassidy2000/each-problem/commit/caa692df7a2719ea9c08a0ca73e94edab39904f0). A chronological positive exponent word w=(k1,...,kn), E=sum k_i, A=sum_(j=1)^n 3^(j-1)2^(k_(j+1)+...+k_n), realizes the odd inverse map (2^E y-A)/3^n. Its positive odd legal root cylinder is determined by 2^E y=A mod3^n.

## Exact clock-excess interval

At fixed n,E>=n, write r=E-n. Then
A_min=3^n-2^n,
A_max=3^(n-1)+2^(r+1)(3^(n-1)-2^(n-1)).
Indeed the first exponent never enters A; moving a spare exponent unit from any earlier position to a later one can only increase each affected summand, strictly when the positions differ. All spare units in the first position attain the minimum and all in the last position attain maximum. The exact width is 2(2^r-1)(3^(n-1)-2^(n-1)). Every A is odd. Consequently two words sharing n,E, and their entire root cylinder either agree, or differ by a multiple of 2*3^n. The interval proves root-only injectivity for EVERY n when r<=2, since its width is then strictly below 2*3^n. It also proves the exact explicit bound
#words on a fixed full root cylinder <= 1 + floor((2^r-1)*(3^(n-1)-2^(n-1))/3^n),
using unique affine offset decoding from the source. This is a bound even when the histogram and last-order mark are forgotten. It is not a claim that every integer slot in the interval occurs.

## Shared physical suffix improves the alias tariff

Suppose two equal-length/equal-total-clock words have the same literal last j exponents, with sum T, and differ only in prefixes of length l=n-j and total clock E-T. Write B for the suffix offset; A=2^T A_prefix+3^l B. The common full legal root cylinder forces A_prefix-A'_prefix divisible by 3^n (not merely 3^l!), because 2 is a unit modulo3^n. Its parity is even. Thus the width formula for prefixes proves they are identical whenever
(2^(E-T-l)-1)(3^(l-1)-2^(l-1)) < 3^n.
In particular any nonidentical alias that shares j trailing moves must satisfy
2^(E-T-l)-1 > 3^(j+1)
(strict, since 3^(l-1)-2^(l-1) <3^(l-1)). This is an exact logarithmic debt for hiding earlier differences behind a long common suffix. The source collision clock13, length4, has excess9 and shares just one last exponent; it does not violate the fence. If root cylinders agree then the two actual endpoints differ by 2^(T+1) times a nonzero integer. Hence the first T+1 low endpoint binary digits agree automatically, yet that common suffix does not remove the actual height difference.

This is a necessary guard budget, not a uniform 7/4-paid path theorem, not a statement of physical descent for all positive starts. In particular low clock excess does not imply termination or arbitrary backward coverage. It gives a deterministic finite boundary on the exact decorated graft's loss of information.
