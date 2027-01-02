# A 3/11 order-height fence for noncube Proth coefficients

AI-assisted exact elementary proof, extending the current one-third and 2/7 factor-height fences. This directly targets the five surviving Sierpinski coefficients 21181, 22699, 24737, 55459, 67607. It does not prove any of the five has a prime term.

**Theorem.** Let k be positive odd and not a perfect cube, L=ceil(log2(2k)), and n>=12L. If N=k*2^n+1 is composite, every prime p|N satisfies
    11 v2(p-1) <= 3n+4L.
In particular h=v2(p-1) <= floor((3n+4L)/11), asymptotic fraction 3/11 rather than 2/7.

Proof. Let h=v2(p-1), P=2^h. If h>=n then both p and N/p are 1 mod 2^n and >1, contradicting N<(1+2^n)^2. Thus h<n and BOTH factors have exact height h. Write them 1+Px and 1+Py with x,y positive odd, x<=y (x need not belong to the prime factor). The exact identity is
    k2^n=P(x+y)+P^2xy.
If h>n/2, x+y is a multiple of 2^(n-h). Since xy>=x+y-1, this forces k>=1+2^h-2^(2h-n)>=1+2^(h-1), impossible for n>=12L. Hence h<=n/2; write x+y=Pj, positive integer j. Then
    k2^(n-2h)=j+xy=j(1+Px)-x².
Put d=n-3h. Since y>=P/2 and x+y<=2y, the first identity gives
    x <= 2k2^d,  j <= 2k2^d/x.
These inequalities are valid even for negative integer d.

For d<0 the divisor 1+Px divides 2^(-d)x³-k, by the last exact product identity and Px=-1 modulo 1+Px. The difference is nonzero by parity. Therefore P < max(2^(-d)x²,k/x) <= 4k², using x<=2k2^d. But h>n/3>=4L contradicts P<4k²<=2^(2L). Thus d>=0.

Now suppose 11h>3n+4L, the contrary. Equivalently 2h>3d+4L. In particular h>d+L, so j<=2^(L+d)<P. Reducing the product relation modulo P (since n-2h=h+d) gives j=x² mod P. As 1<=j<P, write
    x²=j+Pu,   u>=0.
Substitution and division by P give the *second marked quotient*
    k2^d=jx-u.
If u=0, then j=x² and k2^d=x³, forcing d=0 and k an odd cube. Otherwise u>=1, hence x>=sqrt(P). Put Y=2^(L+d-h/2). From x<=2^(L+d) and the bounds on j,
    1<=j<=Y, 1<=u<Y², Y>=1.
Eliminate x between jx=k2^d+u and x²=j+Pu:
    k²2^(2d)+2ku2^d+u² = j³+j²u 2^h.
As h>d, this implies u²=j³ mod 2^d. But both positive numbers are <=Y⁴=2^(4L+4d-2h)<2^d by the contrary assumption. Therefore u²=j³ as actual integers. Since j≡x² mod P is odd, unique factorization gives j=s² and u=s³ for positive odd s. Cancel the equal terms:
    k²2^(2d)+2ks³2^d = s^7 2^h.
If d>=2 the exact 2-adic valuation of the left side is d+1 (divide by 2^(d+1), leaving odd), whereas the right side has valuation h>d+L>=d+2 for k>=3. Contradiction. If d=0 or 1, then 2h>3d+4L alone may not suffice, but n=3h+d>=12L implies h>2(L+d), so Y<1, also a contradiction. This proves the theorem.

For the five coefficients L=(16,16,16,17,18), cutoffs n=(192,192,192,204,216). Each is visibly not a cube (between consecutive cubes of 27/28,28/29,29/30,38/39,40/41 respectively).

Connection to the older Mersenne source [S91](https://github.com/eliottcassidy2000/math/commit/a3edd35acafad541fe5e3bfab1f8e82563e03080): there is a genuine cube boundary, not a numerical coincidence. The exact odd-Mersenne heights already have the [known one-apex proof](https://github.com/eliottcassidy2000/math/blob/2c26f3f557d7c87ad255a7b51a2fc8ed0537a4ba/research/euler-chan-pak-one-apex-mersenne-height.md); here the first resultant's exceptional identity is k2^d=x³ and its second exact equality is u²=j³. These are physical factor marks rather than tournament count identities. The [one-apex mirror deficit](https://github.com/eliottcassidy2000/math/blob/2c26f3f557d7c87ad255a7b51a2fc8ed0537a4ba/research/chan-pak-one-apex-mirror-deficit-square-root-carry.md) likewise retains a compensating pair and its quadratic interaction; the [periodic apex signed intercept](https://github.com/eliottcassidy2000/math/blob/2c26f3f557d7c87ad255a7b51a2fc8ed0537a4ba/research/periodic-one-apex-exact-signed-rail-intercept-extrema.md) separates a leading rate from an integer residual. No extrapolation from those sources is used.

In a genuine Fermat return a^(N-1)=1 mod N, the 2-primary order of a modulo composite N is at most max_p v2(p-1), since all factors are odd and lifting to prime powers introduces only odd factors. Thus at a large exponent for one of the five lanes, any Fermat return with 2-primary height above this bound is a valid prime certificate (for a prime with suitable base the full height n is possible). This does not force a Fermat return at any untested exponent; 78557 minimality stays open.
