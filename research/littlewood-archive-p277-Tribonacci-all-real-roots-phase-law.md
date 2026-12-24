# S14 real-root audit: all-order real and simple zeros of the full tiling activity polynomial

Read [March 5 S14](https://github.com/eliottcassidy2000/math/commit/0654d455472e02108d9a8082a7de8c24867ec264) and the [later corrected THM-020](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/01-canon/theorems/THM-020-real-roots.md): universal real-rootedness is false (order9 polynomial 1+94x+10x²+x³). The special full-tiling family is different. We prove ALL its zeros are real negative and simple, including high-degree zeros not covered by the [preceding S13 low-zero scaling theorem](https://github.com/eliottcassidy2000/each-problem/commit/48ee6aba644b1a80ee2f750ed242577e20447590). This is not an attempt to use a claw-free theorem for all n (the family contains claws at large size).

## Exact phase grid
For the full tiling tournament's odd-interval gas, Z_n(lambda) has degree d=floor(n/3), generating function (1-z²)/(1-z-z²+(1-lambda)z³), as proved in the preceding note. For lambda<0 introduce s>1 by
lambda=−(s−1)(s+1)².
The characteristic roots of the recurrence are −s, r=R exp(i theta), conjugate r, with
R²=s²+s−1,  cos(theta)=(s+1)/(2R),  0<theta<pi/3.
The relation follows from sum and product of roots in r³−r²−r+1−lambda. Theta increases strictly from0 to pi/3 because derivative of cos theta is −(s+3)/(4R³). R>s.

Partial fractions of the known generating function give, for every n,
Z_n(lambda)=2|A|R^n cos(n theta+phi) + a(-s)^n,
A=(r²−1)/((r−conj(r))(r+s))=(r+1)/(3r+1), phi=arg(A),
a=(s−1)/(3s−1).
The simplification uses derivative (r−1)(3r+1) of characteristic polynomial. In particular 0<a<1/3, |A|>1/3, and cos(phi)>1/sqrt(2): its real numerator 3R²+4 Re r+1 exceeds the absolute imaginary numerator 2 Im r since 3y²−2y+1>0 and Re r>0. The negative root contribution divided by 2|A|R^n is therefore smaller than1/2, uniformly.

At phase grid theta_j=j*pi/n with 0<3j<n, cos(n theta_j+phi)=(-1)^j cos phi, so Z_n has exactly sign (-1)^j. At theta0=0 (lambda0) the sign is +. When 3 divides n, the final boundary theta=pi/3 corresponds to lambda=-infinity, whose sign is (-1)^d by positive leading coefficient and degree d. When 3 does not divide n, theta_d is strictly interior. Thus there is at least one zero in EACH of the first d disjoint phase bands ((j-1)pi/n,j pi/n), 1<=j<=d. Degree d gives exactly one in each, all simple, negative, and no other complex zeros. For n<3 the polynomial is constant. This proof uses literal sign samples, not a numerical certification or asymptotic assertion.

## Full empirical root distribution and heavy far tail
As n grows, the empirical probability distribution of the d root phases converges to uniform on (0,pi/3), since the jth phase (by increasing magnitude |lambda|) is between (j-1)pi/n and j pi/n. The pushforward to magnitude X=|lambda| is explicit:
s solves X=(s−1)(s+1)²,
Pr(magnitude<=X) -> (3/pi) arccos((s+1)/(2sqrt(s²+s−1))).
The limiting density for X>0 is
3(s+3)/[2pi (s²+s−1)(s+1)(3s−1) sqrt((s−1)(3s+5))].
In particular the far tail is asymptotic to sqrt(3)/(2pi) X^(-1/3), since pi/3-theta ~1/(2sqrt(3)s) and X~s³. The limiting density has no finite first moment. Near zero theta scales sqrt(X), consistent with the S13 nearest zero −pi²/(2n²); the finite-size theorem there explicitly resolves the first phase location more sharply. This is an exact phase distribution rather than mere real-rootedness.

Numerical recurrence check: scaled stable recurrence at each interior phase grid j*pi/n for all n=3..300; solve s from the quadratic (4cos²theta−1)s²+(4cos²theta−2)s−(4cos²theta+1)=0. Exactly 14850 sampled signs, 0 mismatches. The algebraic amplitude inequalities prove all orders; floating samples are illustrative only.

Compare [middle-position unique clock](https://github.com/eliottcassidy2000/each-problem/commit/19ec03759fe221d24c545eb86ef0635b9abb1a40), [Tribonacci physical Hamming tail](https://github.com/eliottcassidy2000/each-problem/commit/b2483d744eb3ef836149c024acd4e460ad9879bd), and the historical S14 cycle-support multiplicity bug: actual odd-cycle occurrences are indispensable in the gas. The full-tiling family happens to have one directed cycle per interval, which enables the exact recurrence; arbitrary tournament independence polynomials remain non-real-rooted in general.
