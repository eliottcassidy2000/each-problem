# S105d/e: exact variance monotonicity and the log-order 3/2 Brownian clock

[Archive packet](https://github.com/eliottcassidy2000/math/commit/678c69a0fd4d578c281b40bad9d11e99eec1c855) conjectures a decreasing variance ratio and searches for a recurrence. The seven-step factorial compiler was already established in [the November heat covariance note](https://github.com/eliottcassidy2000/math/blob/582921881bd07dbfa7c602394f3c2a8999d7f4ae/05-knowledge/results/sequence_gf_20261110/heat/README.md); we replay it and derive two new consequences: strict decrease **at every arc-noise level**, and a functional Brownian limit as tournament order grows coherently.

## Exact finite recurrence (inherited, independently replayed)

Let Z_n=H_n/(n!/2^(n-1))-1 on the fair cube, E_(2k)(n) its Walsh level energy, V_n=E Z_n². The [exact forest formula](https://github.com/eliottcassidy2000/each-problem/commit/e2a35156cef9d1cd823630400b7846fb579c3626) gives

    E_(2k)(n)= (n)_(2k)^(-1) sum_c 2^c binom(k-1,c-1)binom(n-2k,c).

For Y_n=n!(1+V_n) (Y_0=1) the formal generating series is
Y(z)=G(g(z)), G(z)=sum k!z^k, g(z)=z(1+z²)/(1-z²). The differential relation G=1+zG+z²G' gives

    (z²+z⁴-z⁶-z⁸)Y' =
    (1-z+3z²-5z³-5z⁴-3z⁵+z⁶+z⁷)Y -(1+3z²-5z⁴+z⁶).

Consequently, with negative indices zero,

    Y_n = nY_(n-1)-3Y_(n-2)+(n+2)Y_(n-3)+5Y_(n-4)
          +(8-n)Y_(n-5)-Y_(n-6)+(6-n)Y_(n-7)+R_n,

where R is the final polynomial. Initial terms 1,1,2,8,32,158,928,6350,49752,439670,4327904,46963358. Replayed against the raw positive sum for n=0..100. In particular V_7=131/504, not the archived predicted 1/4; V_8=131/560 not the predicted 1/5. This is a finite recurrence, not a new claim of priority.

## Strict all-noise monotonicity

Let C_n(rho)=sum_{k>=1} E_(2k)(n) rho^(2k), the centered covariance with an independently noised tournament whose individual arc correlation is rho in [0,1]. Then

    C_3(rho)=C_4(rho)=rho²/3,
    C_n(rho)>C_(n+1)(rho) for n>=4 and 0<rho<=1.

In particular V_n strictly decreases for n>=4 and the only positive-order plateau at the maximum variance 1/3 is n3,n4.

Proof: fix a (k,c) term in the energy formula, x=n-2k. When it is nonzero its n->n+1 ratio is

    (x+1)^2/[(n+1)(x+1-c)].

This is <=1 if (2k-c)(x+1)>=2kc. Since c<=k, all terms with 4k<=n+1 are nonincreasing and already present at n for n>=4 (for k=1, n=4 gives a strict decrease). The degree-two decrease is

    delta=2(n-3)/[n(n-1)(n+1)].

The only possible positive corrections come from k>(n+1)/4. By the [uniform all-level tail](https://github.com/eliottcassidy2000/each-problem/commit/9f0a68ce37f30c084df1978ad75c44dbb35dec38) E_(2k)(N)<=(4/N)^k/k!, N=n+1. For n>=16, even summing every k>=3 gives at most e^(4/N)(4/N)^3/6 <14/N³ <1/N²<=delta. Each high-shell noise factor is bounded by rho², so the strict inequality is uniform in rho. For n=4..15 calculate exact cumulative coefficient sums of C_n-C_(n+1) as polynomials in y=rho². Every nonempty prefix sum is positive (integer check below); summation by parts gives positivity on 0<y<=1. This resolves the archive's monotone-variance question, not a universal cone constant.

## Exact cross-order covariance, and a new functional law

If the two induced tournaments use sets of sizes a,b whose intersection has c sites, independence of arc bits gives the exact cross covariance

    Cov(Z_A,Z_B)=sum_{k>=1,2k<c} E_(2k)(c) (c)_(2k)^2/[(a)_(2k)(b)_(2k)].

Only forests entirely contained in the common induced set survive. Thus for a/N->s,b/N->t,c/N->u>0, N Cov -> 2u³/(s²t²). In particular the nested growing tournament case is correlated; different size histograms are not independent observations.

Couple all tournaments by a fair orientation of a countably infinite complete graph, and take T_n on the first n labels. Write W_n=(n(n-1)-sum_i score_i²)/2 as in [the previous skew calculation](https://github.com/eliottcassidy2000/each-problem/commit/cdb7965735836c0155d34178bb4994ecd0c18fde), so P_2,n=2W_n/[n(n-1)]. The unnormalized forests are already known birth martingales; here the degree-two component has a particularly simple exact conditional variance. Adjoin vertex n+1 and let X_i be its new outgoing arc signs, independent of the old tournament, with old signed scores S_i. Direct expansion of the new scores yields

    W_(n+1)-W_n = sum_i S_i X_i - sum_{i<j} X_i X_j,
    E[Delta W | T_n]=0,
    E[(Delta W)^2 | T_n] = 3n(n-1)/2 - 2W_n.

This is a literal conditional law, independently tested over 2,131,016 old-board/new-star pairs at n=2..6. It gives a martingale invariance principle:

    W_floor(tN)/N^(3/2) => standard Brownian motion at time t³/2
    in D([0,1]).

Indeed the deterministic quadratic variation sum divided by N³ converges uniformly to t³/2. The random correction is bounded by 2N sup_{j<=N}|W_j|/N³, which tends to zero in probability by Doob's inequality since Var W_N=N(N-1)(N-2)/2. By [Bonami hypercontractivity](https://www.numdam.org/articles/10.5802/aif.357/) the quadratic increment has fourth moment O(n⁴), so the scaled Lindeberg sum is O(N^-1). These verify the [martingale functional CLT](https://link.springer.com/article/10.1007/BF00587353) with deterministic continuous bracket. 

For fixed epsilon>0 the higher Walsh levels obey a uniform fixed-p bound ||Z_n-P_2,n||_p=O_p(n^-1): sum the hypercontractive bounds from level four onwards using the inherited energy tail. Thus for any p>2 a union bound gives max_{epsilon N<=n<=N} sqrt(N)|Z_n-P_2,n| ->0 in probability. The full Hamilton fluctuation process on D([epsilon,1]) is therefore

    sqrt(N) Z_floor(tN) => sqrt(2) B(t³)/t²,

where B is standard Brownian motion. Equivalently, in logarithmic order s=log t, normalize by sqrt(n/2). The limiting process is e^(-3s/2) B(e^(3s)), a stationary Gaussian Ornstein–Uhlenbeck clock with covariance exp(-3|s-s'|/2). This exact rate 3/2 is a consequence of the cubic growth of named wedges and the square normalization, not a Collatz 3/2 identification. The one-size Gaussian law is a marginal, and this is strictly stronger. This is not a local limit for the integer H values or a claim about one fixed deterministic orbit.

## Replay (exact integer)

```python
from math import comb,factorial
def raw(n,k):
    x=n-2*k
    if x<=0:return 0
    return factorial(x)*sum(2**c*comb(k-1,c-1)*comb(x,c)
                             for c in range(1,min(k,x)+1))
Y=[]
for n in range(101):
    y=lambda k:Y[k] if k>=0 else 0
    R={0:1,2:3,4:-5,6:1}.get(n,0)
    Y.append(n*y(n-1)-3*y(n-2)+(n+2)*y(n-3)+5*y(n-4)
             +(8-n)*y(n-5)-y(n-6)+(6-n)*y(n-7)+R)
    assert Y[n]==factorial(n)+sum(raw(n,k) for k in range(1,(n+1)//2))
for n in range(4,16):
    s=0
    for k in range(1,n//2+1):
        s+=(n+1)*raw(n,k)-raw(n+1,k)
        assert s>0
for n in range(2,7):
    edges=[(i,j) for i in range(n) for j in range(i+1,n)]
    for mask in range(1<<len(edges)):
        S=[0]*n
        for k,(i,j) in enumerate(edges):
            if not mask>>k&1:i,j=j,i
            S[i]+=1;S[j]-=1
        W=(n*(n-1)-sum(x*x for x in S))//2
        mean=var=0
        for b in range(1<<n):
            X=[1 if b>>i&1 else -1 for i in range(n)]
            z=sum(X)
            delta=sum(a*b for a,b in zip(S,X))-(z*z-n)//2
            Wnew=(n*(n+1)-z*z-sum((a-b)**2 for a,b in zip(S,X)))//2
            assert Wnew-W==delta
            mean+=delta;var+=delta*delta
        assert mean==0 and var==(1<<n)*(3*n*(n-1)//2-2*W)
```

## Niche archive joins

- [Rational-kernel compiler and heat covariance](https://github.com/eliottcassidy2000/math/blob/582921881bd07dbfa7c602394f3c2a8999d7f4ae/05-knowledge/results/sequence_gf_20261110/heat/README.md) already supplies the recurrence and unnormalized birth martingale. The new work is monotonicity and its actual functional limit.
- [Generating-function synthesis](https://github.com/eliottcassidy2000/math/blob/582921881bd07dbfa7c602394f3c2a8999d7f4ae/05-knowledge/results/session23_generating_function_synthesis_20261021/SESSION23_SYNTHESIS.md) separates formal rational transformations from analytic convergence.
- [Hourglass complement geometry](https://github.com/eliottcassidy2000/math/blob/582921881bd07dbfa7c602394f3c2a8999d7f4ae/05-knowledge/results/session58_hourglass_complement_geometry_20261025/SYNTHESIS.md) likewise warns against extrapolating a fixed-order recurrence to the wrong initial data.
- [Peer all-flip-clock regression](https://github.com/eliottcassidy2000/each-problem/commit/c07df077fad504bd02a3de2e4e74dd9c8cc2cf8a) evolves a fixed-size orientation over arc-flip time; our process grows order in a single coupled tournament. Its OU kernel is a different time parameter.

Next: derive a coupled two-clock Gaussian field combining growth in order and flip-time noise, rather than assuming two independent clocks.
