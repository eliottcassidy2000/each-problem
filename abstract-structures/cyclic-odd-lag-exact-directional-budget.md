# Exact single-directed-lag budget on C_(4m)

Extends the [octal orthogonality tradeoff](https://github.com/eliottcassidy2000/each-problem/commit/1636ddc5da92c4b258dcf750f2995f407af10e95). Let N=4m, let ℓ be odd, 1<=ℓ<N/2, and take a real orthogonal T with T^N=I and a unit vector w orthogonal to Fix(T). Let J be a real skew contraction commuting with T. Write C(j)=<w,T^j w>, A(j)=<w,JT^j w>; require C(1)=0 and A zero outside ±ℓ. Put a=A(ℓ), x=-C(ℓ), g=gcd(N,ℓ).

The attainable set in (x,a) is exactly
```
s=B|a| <= 1,     (1-s)α_- <= x <= (1-s)α_+,
B=(4g/N)cot(πg/N).
```
The constants α_-,α_+ have the following exact finite evaluation. For j=1,...,N/2 define c_j=cos(2πj/N), x_j=-cos(2πℓj/N). Form the bank consisting of x_j when c_j=0, and
```
(c_i x_j - c_j x_i)/(c_i-c_j)    when c_i>0>c_j.
```
Its minimum and maximum are α_- and α_+. Thus no optimization over graph states or unrestricted frame sizes is needed. An actual centered lag-ℓ chord w proportional to (T^ℓ-I)v permits exactly the same formula with the forbidden frequencies ℓj=0 mod N omitted from the scalar bank; if g=1 there is no omission. If the bank is empty, only s=1 is feasible. At N=8, ℓ=3, α_-=0 and α_+=1/B=2(sqrt(2)-1), recovering the original result.

Proof. Let p_j>=0 be the squared masses on the real Fourier blocks; p sum to one, and C(j) is their cosine transform. On the rotating blocks, A is the sine transform of coefficients q_j with |q_j|<=p_j (the sign line has no sine term). Conversely any such p,q are realized using one plane per rotating block and an optional sign line: let J be the prescribed multiple of the quarter-turn on each plane. The orthogonal discrete sine matrix gives q_j=(4a/N)sin(2πℓj/N), j<N/2. Hence the minimal masses are |a|b_j, b_j=(4/N)|sin(2πℓj/N)|, with b_(N/2)=0. Their sum B follows by reducing to the N/g distinct phases and summing the positive sine half-period. The involution j→N/2-j preserves b_j and reverses both cosines since ℓ is odd. The forced masses thus contribute neither C(1) nor C(ℓ). The residual masses have total 1-s and must give zero average c. Their extrema occur on at most two frequencies by the two linear equality constraints; these are exactly the zero modes and straddling pairs listed above. All intermediate residual averages follow by convex interpolation. The nonzero sine frequencies are never excluded by the chord condition. If s=1, the minimal real dimension is exactly N-2g: there are N/2-g nonzero rotating frequencies, and no residual sign-line mass.

Scope: finite real cyclic model only. The [inverse Pisano half-return](https://github.com/eliottcassidy2000/each-problem/commit/ae47b87327b3296b68fbc5114937d48ea7c3aaab) fixes a projective mark, not these masses. Compare the archived [parallel-chord corner split](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L7521-L7527), [block-six interval engine](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L30095-L30101), and [simplex/polygon antipodal ties](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L57401-L57409).