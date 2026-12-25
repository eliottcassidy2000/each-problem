# S105g: a joint Gaussian field for Hamilton order growth and arc refresh

[Archive S105f/g](https://github.com/eliottcassidy2000/math/commit/66df849d3b95ef5a2374d06224950b43f4ca8bbb) enumerates the degree-four coefficients on five sites and starts a seven-site exhaustive variance run. The exact coefficient formula from the even forests gives E4/E0=2(n-4)^2/(n)_4 at n>=4, including 1/60,1/45 and the corrected report at n5 (one printed line mistakenly divides the raw energy by the wrong scale). The [archive's recurrence and the recent nested Brownian theorem](https://github.com/eliottcassidy2000/each-problem/commit/02bc1b47321c7eaf51900e49b202205c1a35a674) already settle the scalar and one-clock questions. This transfer resolves the latter's proposed two-clock extension.

## Model and theorem

Give every edge of a countable complete graph an independent stationary fair sign process X_e(r), flipping at rate 1, r>=0. At size n use the first n vertices of this same time-dependent graph. Write H_n(r) for its Hamilton path count, mu_n=n!/2^(n-1), Z_n(r)=H_n(r)/mu_n-1. Define a random field for t in [eta,1], r in [0,T], eta>0, T finite,

    G_N(t,r)=sqrt(floor(Nt)/2) Z_floor(Nt)(r).

Then G_N converges to the continuous centered Gaussian field G with unit marginal variance and covariance

    Cov(G(t,r),G(s,q))
         = (min(t,s)/max(t,s))^(3/2) * exp(-4|r-q|).

Convergence holds as a continuous-process limit after deterministic vanishing-mesh interpolation, with the original fields uniformly approximated in probability by such interpolations. In log order u=log t this is the product of two stationary OU kernels, with rates 3/2 and 4; a realization is

    G(e^u,r) = exp(-3u/2-4r) B(e^(3u), e^(8r))

where B is a standard two-parameter Brownian sheet. The covariance is multiplicatively separable; the field is not a pair of independent one-clock samples.

## Exact finite covariance

For subsets A,B of sizes a,b with intersection size c, at two refresh times r,q, the exact covariance of the normalized H counts is

    sum_{k>=1, 2k<c} E_(2k)(c) * (c)_(2k)^2/[(a)_(2k)(b)_(2k)]
                              * exp(-4k|r-q|).

A forest support must belong to the common induced set to occur in both Walsh expansions; even for that support its edge signs contribute a single factor exp(-2|r-q|) for each of 2k edges. Coefficients are the same up to their factorial normalization. This derives the formula without independent-clock assumptions. As N grows the leading k=1 term gives the stated covariance on nested subsets. Direct full-H checks using all 2^10 initial orientations and 2^10 flip masks on five sites at sign correlation 1/2 give covariance 1/24 for (a,b,c)=(3,4,3), 1/48 for (4,4,3), and 73/960 for (5,5,5). Each weights a flip mask with 3^{#unflipped}, denominator 4^10. This is a different statistic from a noisy estimate of a fixed T.

## Finite-dimensional Gaussian limit

Let W_n(r)=(n(n-1)-sum_i S_i(r)^2)/2 be the signed wedge sum. P_2,n=2W_n/[n(n-1)]. Consider any fixed linear combination of W_floor(Nt)(r)/N^(3/2) at finitely many (t,r). It is a homogeneous quadratic polynomial in independent edge *vectors* (one vector contains all the signs of an edge at the finitely many requested refresh times). Each vector is centered with covariance R_ab=exp(-2|r_a-r_b|). Replace the edge vectors successively by independent Gaussian vectors with matching covariance.

Conditioning on all other vectors, the polynomial is affine-linear in the one being replaced. Each coordinate of its linear coefficient is a sum of O(N) independent centered components with coefficients of size O(N^-3/2). Its second moment is O(N^-2) and fourth O(N^-4) uniformly in the replacement stage; the dimension is fixed. Third absolute moment is O(N^-3). Taylor expansion of a smooth characteristic function to second order cancels both matching moments. Summing over O(N²) edge vectors gives error O(N^-1).

In the Gaussian comparison the quadratic form has zero trace (no same-edge terms), and after writing each vector as R^(1/2) times independent normals its symmetric matrix has operator norm O(N^-1/2), by the row sum bound in the original time-block representation and the fixed covariance norm. The variance converges by exact covariance above. Diagonalize; the centered independent terms lambda_j(g_j²-1) have sum of absolute third moments bounded by a constant times max|lambda_j| sum lambda_j² ->0. The Gaussian CLT (or the exact characteristic function) proves the limit for each fixed linear combination. This includes degenerate combinations by their vanishing variance. The Cramer–Wold argument establishes the full finite-dimensional law.

## Uniform field tightness of the literal degree-two model

Put M_n(r)=exp(4r) W_n(r), with M_0=0. It is a martingale separately in r (each wedge is a rate-four eigenfunction) and n: along n, use the filtration consisting of the entire edge trajectories through time T among the first n vertices. An unseen edge is independent and centered at every time, so conditional expectation keeps exactly the old wedge terms. The same holds for rectangular increments with one coordinate fixed. This permits an elementary two-stage Doob bound: for a fixed n-block, the supremum over r of the absolute martingale increment is a nonnegative submartingale in n (conditional Jensen, first on a countable dense time set, then by right continuity). Apply Doob in n and then at final n in r. The fourth moment of the rectangle supremum is at most (4/3)^8 times the fourth moment of its final corner increment. This avoids needing a separate multiparameter tightness theorem.

**Growth increments.** At r=T, the difference M_b(T)-M_a(T) is a degree-two polynomial of independent signs. Orthogonality gives variance e^(8T) times the number of new wedges, at most C (b-a) N². The standard [Bonami hypercontractive inequality](https://www.numdam.org/articles/10.5802/aif.357/) bounds its fourth moment by a constant times the squared variance. Thus

    E sup_{a<=n<=b, 0<=r<=T}|M_n(r)-M_a(r)|^4 / N^6
      <= C_T ((b-a)/N)^2.

**Refresh increments.** At a fixed early time r0 and later r1, let h=r1-r0, and independently for each edge let R_e be the net sign multiplier. Given all R_e, the terminal increment M_N(r1)-M_N(r0) is homogeneous quadratic in independent fair signs X_e(r0), with coefficient for wedge (e,f) equal, up to its fixed reference sign, to e^(4r1)R_e R_f-e^(4r0). Its square is bounded by C_T(h²+1[R_e=-1]+1[R_f=-1]). There are O(N³) wedges, and each arc participates in O(N) wedges. Let J count flipped multipliers; J is binomial with O(N²) trials and success probability (1-e^-2h)/2<=h. Conditional hypercontractivity and orthogonality bound the fourth moment by

    C_T E[(h² N³+N J)^2] <= C_T(N^6 h²+N^4 h).

The same iterated Doob argument for the time increment thus gives

    E sup_{n<=N,r0<=r<=r1}|M_n(r)-M_n(r0)|^4 / N^6
      <= C_T(h²+h/N²).

Partition t and r into intervals of length at most delta. Summing the Markov bounds over O(1/delta) blocks gives, in the limit superior N->infinity, O(delta) probability cost for each fixed nonzero modulus threshold (times its reciprocal fourth power). Adjacent blocks cost at most twice their within-block oscillation. Therefore the two normalized coordinate moduli vanish in probability as delta->0. The fields N^-3/2 M_floor(Nt)(r) are tight in the uniform continuous-limit sense, and multiplication by bounded smooth scale functions on [eta,1]x[0,T] preserves it. Combined with the finite-dimensional law, this proves the asserted Gaussian field for degree two.

## Uniform removal of all higher degrees

For fixed n, each level P_(2k),n(r) becomes a martingale in refresh time after multiplication by exp(4kr). Stationarity, Doob Lp, hypercontractivity, and the [known all-order bound](https://github.com/eliottcassidy2000/each-problem/commit/9f0a68ce37f30c084df1978ad75c44dbb35dec38) E_(2k)(n)<=(4/n)^k/k! give

    ||sup_{r<=T}|sum_{k>=2} P_(2k),n(r)||_p
      <= p/(p-1) sum_{k>=2} exp(4kT)(p-1)^k (4/n)^(k/2)/sqrt(k!)
      = O_p,T(n^-1).

For p>2, a union bound over O(N) sizes n>=eta N shows that the supremum of the scaled high-degree remainder (multiply by sqrt(n)) tends to zero in probability. This is uniform over both coordinates; a fixed-degree CLT alone would not establish it. The theorem for full H follows.

## Exact replay of cross moments

```python
from fractions import Fraction
from math import factorial
from itertools import permutations,combinations
E=list(combinations(range(5),2)); M=len(E); N=1<<M
def array(A):
    n=len(A); orders=list(permutations(A)); out=[]
    idx={e:i for i,e in enumerate(E)}
    for mask in range(N):
        H=sum(all(bool(mask>>idx[tuple(sorted((u,v)))]&1)==(u<v)
                  for u,v in zip(p,p[1:])) for p in orders)
        out.append(H*2**(n-1)-factorial(n))
    return out
weights=[3**(M-z.bit_count()) for z in range(N)]
for A,B,want in [(range(3),range(4),Fraction(1,24)),
                (range(4),range(1,5),Fraction(1,48)),
                (range(5),range(5),Fraction(73,960))]:
    a,b=array(A),array(B)
    z=sum(a[i]*b[i^j]*weights[j] for i in range(N) for j in range(N))
    assert Fraction(z,N*4**M*factorial(len(A))*factorial(len(B)))==want
```

## Archive and peer joins

- [Heat covariance and coherent birth](https://github.com/eliottcassidy2000/math/blob/582921881bd07dbfa7c602394f3c2a8999d7f4ae/05-knowledge/results/sequence_gf_20261110/heat/README.md) supplies the two commuting physical carriers and the factorial compiler.
- [First four-edge coefficient source](https://github.com/eliottcassidy2000/math/commit/66df849d3b95ef5a2374d06224950b43f4ca8bbb) is the historical starting point; a finite cubic or quartic census cannot on its own bound the maximum over both clocks.
- [Signed owner-coherence kernel](https://github.com/eliottcassidy2000/math/blob/2c6b1b7f7b17012c186071c2da60fa86473a89e9/01-canon/theorems/THM-4465-weighted-tournament-shear-production-and-contact-kernel.md) also distinguishes named interaction terms from a scalar law. Here the exact refresh multiplier count J is the decisive shared information for uniform control.
- [Heraclitus all-clock regression](https://github.com/eliottcassidy2000/each-problem/commit/c07df077fad504bd02a3de2e4e74dd9c8cc2cf8a) studies fixed-order arc-flip time; the new field couples it to growing order under independent Poisson refresh. [Peer seventh adaptive read](https://github.com/eliottcassidy2000/math/commit/d2cc7591aff5e4e2b3cfe88182dd31264526024d) shows that exact small-bank inference, unlike the scaling-limit observer, still detects higher Walsh shells.

Next: conditional field given a planted path or planted feedback port. These are distributional limits on the fair random tournament process, not exact-H reconstruction, a deterministic tournament trajectory, or Collatz convergence.
