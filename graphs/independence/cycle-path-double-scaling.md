# Closing a path: the real finite-size hard-core scaling

Archive [S19f](https://github.com/eliottcassidy2000/math/commit/a85510fb133177a13e259d512396589094928a02) gives the fixed-z limit 3/4 at z=2. There is an exact parity-resolved crossover when fugacity and length grow together.

Put r=(1+sqrt(1+4z))/2>1, u=(r-1)/r in (0,1). For n>=3,
[
R_n(z)=\frac{I(C_n,z)}{I(P_n,z)}
=\frac{2r-1}{r^2}\frac{1+(-u)^n}{1-(-u)^{n+2}}.
]
This follows from the two transfer eigenvalues r and 1-r, and the path initial conditions. Thus for fixed z>0, the finite cycle/path ratio lies strictly above its limit (2r-1)/r² at even n, strictly below at odd n. The difference is exactly sign(-u)^n times a positive factor, not an equality at finite length. The limiting factor decreases strictly from1 to0 as z increases: derivative in r is -2(r-1)/r³.

**Two-scale theorem.** Let z_n/n² -> a in (0,infinity). Then r_n/n -> sqrt(a), u_n^n -> exp(-1/sqrt(a)). The exact formula yields
[
n R_n(z_n)\to\begin{cases}
\frac{2}{\sqrt a}\coth(1/(2\sqrt a)) & n\text{ even},\\
\frac{2}{\sqrt a}\tanh(1/(2\sqrt a)) & n\text{ odd}.
\end{cases}
]
In the limit a->0 the two branch factors coalesce at 2/sqrt(a); in the limit a->infinity the even branch tends to4 and the odd tends to0, consistent with maximum independent-set counting at fixed n. More precisely for n=2m, P_{2m} has m+1 maximum independent sets, C_{2m} has2, so R_{2m}(z)->2/(m+1) as z->infinity. For n=2m+1 the cycle has degree m, the path degree m+1 (unique max independent set), and z R_{2m+1}(z)->2m+1.

This identifies a real crossover at z~n², with parity as an exact state; it is not a conductivity threshold for physical materials. The two-ended boundary law is analogous to the peer's [signed deck-choice](https://github.com/eliottcassidy2000/each-problem/commit/9e6072af486c03aea3b5bf3c7c6cfaac5a5be822) and critical exponential weighting, where projection can discard a surviving discrete mark. At z=2 the finite ratio approaches 3/4 from above/below by parity, not exactly 3/4 at every ring.