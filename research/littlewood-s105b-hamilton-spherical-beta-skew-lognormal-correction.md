# S105b: the actual conic geometry and the first non-lognormal correction

[Archived cone/Beta script and output](https://github.com/eliottcassidy2000/math/commit/a1093ed532c82b97de8a9d315c1d549dd9fd58af) correctly observes the small-board variance coincidences but incorrectly equates a symmetric triangular density with a uniform one: on [0,2mu] their variances are respectively mu²/6 and mu²/3. It also claims a spherical quadratic and an asymptotic lognormal variance of 1/3. Here are two precise replacements: a literal cut/cycle Beta law under the *spherical* measure, and a nonzero, sign-sensitive skew correction under the actual cube measure.

## Literal spherical model

Let m=binom(n,2), B be the signed incidence matrix of K_n, X be the fair independent arc signs in a fixed edge gauge, and mu=n!/2^(n-1). Put Z=H/mu-1, and write P_j for its degree-j Walsh part. Then

    P_2=1-||BX||²/[n(n-1)] = a W,   a=2/[n(n-1)],
    W=X^T(2I-B^TB)X/2.

The incidence identity BB^T=nI-J shows the spectrum of the homogeneous quadratic matrix 2I-B^TB: -(n-2) with multiplicity n-1 (cut modes), and +2 with multiplicity m-n+1 (cycle modes). Thus the form is indefinite, not isotropic. On the hypercube the constant radius lets one express P_2 by a single projection; this is the actual geometric constraint.

For comparison let X instead be uniform on the Euclidean sphere of radius sqrt(m). Then U=||Proj_cut X||²/m is exactly Beta((n-1)/2,(m-n+1)/2), by normalizing independent Gaussian coordinates and splitting their chi-square lengths. On that sphere P_2=1-(n/2)U. The two Beta parameters are equal only at n=4, where the distribution is Beta(3/2,3/2), not Beta(1,1). The sphere variance is (n-2)/(m+2), whereas the cube variance is (n-2)/m. The small-board cube ratio 1/3 is not a sphere or a cone-volume invariant. This is a meaningful Beta connection without asserting a geometric identity from numerological agreement.

## Exact signed wedge moments

In the actual uniform tournament W is a signed sum of the products of adjacent arc signs. Its variance V=m(n-2) is the number of wedges. Let M=2I-B^TB (diagonal zero) and d=2(n-2), its unsigned row degree.

Third moment: the product of three wedge terms has nonzero mean only when they form a triangle in the edge-variable graph. An underlying three-edge star is negative, and an underlying directed-edge triangle support is positive: the incidence signs at its distinct endpoints give the opposite sign. Counting all unordered supports then the 6 orders,

    E W^3 = 6[binom(n,3)-n binom(n-1,3)]
          = n(n-1)(n-2)(4-n).

For the fourth moment the surviving configurations are repeated pairs and signed simple four-cycles in the edge-variable graph. Expanding a trace, each four-cycle has 8 starting/direction choices, and repeated-edge walks contribute 2V+4m binom(d,2). Therefore

    E W^4 = 3V² + 3 tr(M^4) - 8V - 12m binom(d,2),
    tr(M^4) = (n-1)(n-2)^4+16(m-n+1).

In particular E P_2^3 = -8/n²+O(n^-3), and E P_2^4 = 12/n²+O(n^-3). The naive quadratic approximation has *negative* standardized skewness -2sqrt(2/n)+O(n^-3/2).

## The positive Hamilton skew comes entirely from the mixed quartic

The [even forest formula](https://github.com/eliottcassidy2000/each-problem/commit/e2a35156cef9d1cd823630400b7846fb579c3626) says the allowed degree-four supports are one length-four path (n)_5/2 or two disjoint wedges (n)_6/8, with normalized coefficient magnitudes b=2/(n)_4 and 2b respectively. Each has just one decomposition into two distinct wedges; the two orders give a coefficient of P_2² of magnitude 2a² and the coherent sign agrees with P_4. So exactly

    E[P_2² P_4] = 2a² b[(n)_5/2+2(n)_6/8]
                 = a²(n-4)(n-3) = 4/n²+O(n^-3)  (n>=5).

Using the [uniform all-level bound](https://github.com/eliottcassidy2000/each-problem/commit/9f0a68ce37f30c084df1978ad75c44dbb35dec38), E_(2k)<= (4/n)^k/k!, and [Bonami hypercontractivity](https://www.numdam.org/articles/10.5802/aif.357/), for every fixed p>=2 and fixed j we have

    ||sum_{k>=j} P_(2k)||_p <= sum_{k>=j}(p-1)^k sqrt(E_(2k))
                               = O_p,j(n^(-j/2)).

In the third moment of Z, higher levels cannot pair with P_2² by orthogonality. All remaining terms beyond P_2³ and 3P_2²P_4 are O(n^-5/2) by Holder and the preceding Lp estimate. Hence

    E Z³ = 4/n² + O(n^-5/2),
    E Z⁴ = 12/n² + O(n^-5/2),
    skew(H) = sqrt(2/n)+O(1/n).

This sign flip from the bare quadratic is precisely the contribution of the two degree-four support families. The known exact variance expansion is 2/n - 14/(3n³)+O(n^-4). Thus the quartic effect matters to skewness even though all fixed higher Walsh levels are lower-order in variance.

## A genuine logarithmic expansion

Let L=log(H/mu)=log(1+Z); unlike a generic Gaussian approximation, H is positive by Hamilton path insertion. We can Taylor-expand on |Z|<=1/2 and handle the complement rigorously. Since H>=1 and H<=n!, |L|=O(n log n) everywhere. At fixed p=24 the above hypercontractive estimate gives P(|Z|>1/2)=O(n^-12); its contribution to the first four log moments, and to the Taylor polynomial moments, is negligible. The fifth absolute moment of Z is O(n^-5/2). Expanding log and its powers therefore gives

    E L = -1/n - 5/(3n²) + O(n^-5/2),
    Var L = 2/n + 6/n² + O(n^-5/2),
    E[(L-E L)^3] = -8/n² + O(n^-5/2),
    skew(log H) = -2sqrt(2/n)+O(1/n).

Details: E L = -E Z²/2+E Z³/3-E Z⁴/4+O(n^-5/2); E L²=E Z²-E Z³+11E Z⁴/12+O(n^-5/2); E L³=E Z³-3E Z⁴/2+O(n^-5/2). Center using E L and E L².

A truly lognormal distribution calibrated to the actual log variance would predict relative variance exp(Var L)-1=2/n+8/n²+O(n^-5/2). The actual n^-2 coefficient is zero. Thus lognormality misses the second-order relative variance, not just a small-board histogram. Both H and log H can be Gaussian after standardization without being exactly lognormal at the first correction.

## Exact replay

All 33,864 uniform labeled boards of orders 3 through 6 were enumerated. E W³ = 6,0,-60,-240; E W⁴=21,192,1920,9600. The mixed E P_2²P_4 is 0,0,1/50,2/75. The degree-four mixed formula is checked independently from the full H computed by subset DP, since n<=6 has no degree above four.

```python
from math import factorial,comb
from fractions import Fraction as F
for n in range(3,7):
    edges=[(i,j) for i in range(n) for j in range(i+1,n)]
    m=len(edges); N=1<<n; total=1<<m; fac=factorial(n)
    w3=w4=mix=0
    for mask in range(total):
        out=[0]*n;s=[0]*n
        for k,(i,j) in enumerate(edges):
            if not (mask>>k&1):i,j=j,i
            out[i]|=1<<j;s[i]+=1;s[j]-=1
        W=(2*m-sum(x*x for x in s))//2
        w3+=W**3;w4+=W**4
        h=[[0]*n for _ in range(N)]
        for u in range(1,N):
            for i in range(n):
                if u>>i&1:
                    t=u^(1<<i)
                    h[u][i]=1 if not t else sum(h[t][j] for j in range(n) if out[j]>>i&1)
        H=sum(h[-1]);z=H*2**(n-1)-fac;p=2*factorial(n-2)*W
        mix+=p*p*(z-p)
    V=m*(n-2);d=2*(n-2)
    trace=(n-1)*(n-2)**4+16*(m-n+1)
    assert F(w3,total)==n*(n-1)*(n-2)*(4-n)
    assert F(w4,total)==3*V**2+3*trace-8*V-12*m*comb(d,2)
    assert F(mix,total*fac**3)==F(2,n*(n-1))**2*(n-4)*(n-3)
```

## Archive joins

- [Matrix expansion atlas](https://github.com/eliottcassidy2000/math/blob/2c6b1b7f7b17012c186071c2da60fa86473a89e9/05-knowledge/results/tournament_matrix_expansion_atlas_codex_s212.out): cut/cycle incidence is an actual rotation-invariant splitting, not a visual cone.
- [Weighted contact kernel](https://github.com/eliottcassidy2000/math/blob/2c6b1b7f7b17012c186071c2da60fa86473a89e9/01-canon/theorems/THM-4465-weighted-tournament-shear-production-and-contact-kernel.md): a mixed contact changes a sign even when the scalar block data agree.
- [Switching quadratic census gauge](https://github.com/eliottcassidy2000/math/blob/2c6b1b7f7b17012c186071c2da60fa86473a89e9/05-knowledge/results/switching_quadratic_census_gauge_20261111/README.md): the quadratic register can be exactly informative in some fibers without recovering the whole function.
- [Peer six-read adaptive proof](https://github.com/eliottcassidy2000/math/commit/6b3c5d58add253b1d49df32503ad3a5064df2190) also keeps the genuine degree-four read; [previous adaptive Hamilton correction](https://github.com/eliottcassidy2000/each-problem/commit/ade832e73ddd486c09407e85d79e4b4105beb293) and this skew correction are distinct inference tasks.

Next: derive a rigorous first Edgeworth expansion for smooth observables of H or log H and compare its coefficient to the skew computed here. No claim of a local limit for the integer H distribution, Chan–Pak coverage, nor a deterministic extremal theorem.
