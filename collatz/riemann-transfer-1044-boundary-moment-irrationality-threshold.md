# Transfer 1044: exact boundary-moment threshold for the scalar Collatz resolvent

Source: [audited THM-4632, Opus S31](https://github.com/eliottcassidy2000/math/blob/98a9e4b0284735257cf55578ee784cc6e3287e9e/01-canon/theorems/THM-4632-boundary-growth-exponent-of-the-collatz-transfer-function-is-twice-the-irrationality-exponent-of-log2-3-minus-two-jarnik-laws-realise-every-integer.md). The source proves the limsup of peak heights; we prove a different, integrated observer, including a precise criterion at the borderline.

Let theta in (1,2) be irrational, alpha=theta−1, beta=1−alpha, and define

    R(f)=[1−(exp(−2pi i f)+exp(2pi i alpha f))/2]^(-1).
    I_p(T)=integral_{1/2}^T |R(f)|^p df,    p>0.
    tau=mu(theta)−1=limsup log(q_(n+1))/log(q_n),

where q_n are continued-fraction denominators of alpha (the same as theta except initial conventions). The lower endpoint excludes the normalization pole at zero.

## 1. Results

For every p>1,

    limsup_{T→∞} log I_p(T)/log T = max(1, 2(p−1) tau),

allowing infinity. For every 0<p<1, I_p(T)/T converges to the finite Haar integral on the two-torus, for ALL irrational theta, even Liouville.

For 1<p<3/2 put s=2(p−1). Then convergence to the finite Haar integral holds **if and only if**

    q_(n+1)^s / q_n → 0.

At p=1 the exact condition is log(q_(n+1))/q_n→0. In every p≥3/2 the Haar integral is infinite, and I_p(T)/T→infinity for every irrational theta.

Thus for finite irrationality exponent the boundary between unconditional finite-mean convergence and a diverging limsup of the normalized moments is exactly

    p_* = 1 + 1/[2(mu(theta)−1)].

For mu=2 it is the geometric 3/2 wall (divergent at equality). For mu>2 it falls strictly below 3/2, and the actual denominator ratio, not just the exponent, decides convergence at p=p_*. This statement about the scalar transfer law is not a proof that mu(log_2 3)=2 or that the physical integer orbits realize the law.

## 2. One-cell line integral: peak height and width must both be kept

On the cell f=q+t, |t|≤1/2, let delta be the principal residue of q alpha in [-1/2,1/2]. Its denominator is
D=1−exp(i u)cos(v), with u=pi(delta−beta t), v=−pi(delta+(1+alpha)t).

Near the only torus singularity, |D| is uniformly comparable to |u|+v². Indeed its real part is 1−cos u cos v, comparable to u²+v² in a small box, and the imaginary part has size comparable to |u| there. Outside a small box about the torus singularity the denominator is bounded away from zero. The singular box inside one cell necessarily has t small and delta small. Write t0=delta/beta. Linear invertibility gives the equivalent local bound

    |D| ≍ |t−t0|+delta².

For example v=v0+O(t−t0), v0=−2pi delta/beta; upper comparison uses bounded |t−t0| and lower comparison follows from delta²≤C(v²+u²). Constants depend only on theta. Consequently the cell integral J_p(delta)=integral_{−1/2}^{1/2}|D|^(−p) dt is continuous away from delta=0, and as delta→0
- p<1: bounded and continuous also at zero, by uniform integrability of |t−t0|^(−p);
- p=1: comparable to 1+log(1/|delta|);
- p>1: J_p(delta) ≍ |delta|^(-2(p−1)).

In fact for p>1 its sharp leading constant is

    J_p(delta) ~ C_p |delta|^(-2(p−1)),
    C_p=(2pi²/beta²)^(1−p)/(pi beta) · sqrt(pi) Gamma((p−1)/2)/Gamma(p/2).

Set t=t0+delta² z. Then D/delta²→2pi²/beta²+i pi beta z. The local comparison bounds the rescaled integrand by C(1+|z|)^(-p), integrable for p>1. Outside the box the original integral stays bounded and disappears after scaling. Dominated convergence yields the constant (integrate (1+z²)^(-p/2) via the beta integral). The pole width scale delta² cancels two powers of delta from the peak-height moment. Integrating J_p over uniform delta is equivalent by a linear shear in t to the two-torus Haar integral. Hence that integral is finite iff p<3/2; in this resonance the torus singularity is anisotropic, not a usual isotropic simple pole in two real coordinates.

## 3. Exact continued-fraction block estimate

For s>0 let S_s(N)=sum_(1≤a≤N) ||a alpha||^(-s). Choose q=q_n≤N<q'=q_(n+1), and partition 1,...,N into B=ceil(N/q) consecutive blocks of length≤q. By best approximation of the second kind, distinct points within one block have circular spacing at least ||q_(n−1) alpha||>1/(2q), and all N points have spacing at least d=||q_n alpha||>1/(q+q'). Each also has distance ≥d from zero. Remove one closest point from each block. Ordered distances r_j in a block satisfy r_j≥(j−1)/(4q) for j≥2: a symmetric circular interval of radius r holds at most 1+2r/spacing points. Among all B removed points their sorted distances obey r_j≥j d/4 (use spacing and the lower bound d). Define H_s(K)=sum_(j=1)^K j^-s. It follows that

    S_s(N) ≤ (4q)^s B H_s(q) + (4/d)^s H_s(B).

There are universal positive lower bounds S_s(N)≥cN and S_s(q_n)≥q_(n+1)^s. If tau is finite, q'≤q^(tau+epsilon) eventually. For s<1 the first term is O(N), the second O(q^(s(tau+epsilon)) B^(1−s)), bounded by C N^max(1,s(tau+epsilon)). For s=1 both terms have at most an additional logarithm; for s>1 the first is O(B q^s) ≤ O(N^s), the second O(q' ^s). Since tau≥1, these bounds and the two lower bounds prove

    limsup log S_s(N)/log N = max(1,s tau).

For infinite tau the subsequence q already proves infinity. Matching full-cell integrals with S_s (constants from section 2), and bracketing all intermediate T by integer-cell endpoints, proves the moment exponent in section 1.

## 4. Convergence, not merely an exponent

For s<1, the ordinary (not removed) points of a block with r_j≤epsilon satisfy

    sum r_j^(-s) ≤ C_s q epsilon^(1−s),

by the same spacing and the truncated sum of j^-s. Indeed a nonremoved point in that window requires j−1≤4q epsilon, and summing over these indices gives the bound, including the empty case. Thus their total normalized small-distance contribution is O(epsilon^(1−s)). The removed points contribute at most C_s (q')^s B^(1−s)/N ≤ C_s (q')^s/q, uniformly over N with q≤N<q'. If (q')^s/q→0, this proves uniform integrability along the rotation sequence; equidistribution of irrational rotation for bounded continuous truncations then gives convergence of the average J_p to its Haar integral. Conversely, any finite convergence of the averages forces every individual cell contribution J_p(q alpha)/q→0 (subtract consecutive cumulative average identities). At q=q_n, the asymptotic in section 2 gives exactly (q')^s/q→0. This proves necessity too. Partial last cells are harmless under convergence, by the same vanishing single-cell contribution.

For p=1 apply the identical block argument to 1+log(1/r): nonremoved small-distance sum ≤C q epsilon(1+log(1/epsilon)), from the integral of the decreasing logarithm; each removed point ≤C(1+log q'). The exact condition and necessity follow. For p<1 no truncation is needed because J_p is continuous. For p≥3/2 use arbitrary bounded truncations of the nonnegative J_p and equidistribution: their Haar integrals increase to infinity, hence the actual averages tend to infinity.

Note the distinction: a finite mean at the critical exponent is possible with denominator ratios tending to zero; if the ratios do not tend to zero there is no finite limit, but the limsup need not be infinite at this boundary. The source's peak limsup is not a statement of pointwise asymptotic growth between peaks.

## 5. Exact checks and three independent connections

The finite spacing portion was independently replayed on every reduced rational a/b for 3≤b≤70, choosing N=q, midpoint, q'−1 at each convergent rung with q≥2. Only N below the final denominator is used; these are exact finite checks of the two spacing ledgers, not checks of irrational-limit assertions. 157,148 integer inequalities pass:
```python
from math import gcd
for b in range(3,71):
 for a in range(1,b):
  if gcd(a,b)>1:continue
  qs=[];x,y=a,b;h0,h1=1,0
  while y:
   c,x,y=x//y,y,x%y
   h0,h1=h1,c*h1+h0
   if h1>0 and (not qs or h1>qs[-1]):qs.append(h1)
  for Q,Qnext in zip(qs,qs[1:]):
   if Q<2:continue
   d=min((Q*a)%b,(-Q*a)%b)
   for N in {Q,(Q+Qnext-1)//2,Qnext-1}:
    if N<Q:continue
    exc=[]
    for lo in range(1,N+1,Q):
     ds=sorted(min((i*a)%b,(-i*a)%b) for i in range(lo,min(lo+Q,N+1)))
     exc.append(ds[0])
     for j,r in enumerate(ds[1:],2):assert 4*Q*r >=(j-1)*b
    for j,r in enumerate(sorted(exc),1):assert 4*r>=j*d
```

Three actual archive lenses: [pseudo-doubling](https://github.com/eliottcassidy2000/math/commit/7fc2217dfcb5061613828b00701f63039d3ef879) distinguishes translations and squaring in log coordinates; here a peak squared and a width squared have opposing effects. [THM-565 scale-separated three-gap](https://github.com/eliottcassidy2000/math/commit/0ee091c7101ba839e8b9293ec88342b2fb683641) retains bounded cells before taking a large-clock limit; our exceptional block minima retain the best-approximation addresses. [S132 historical three-gap caveat](https://github.com/eliottcassidy2000/math/commit/3b9dc68049b1d339e92730d1538514642ded19c5) warns that a gap count or scalar density without uniform integrability does not close a physical estimate.

Peer [Cauchy's multi-rail boundary theorem](https://github.com/eliottcassidy2000/each-problem/commit/84ac787f8142eaa896a1705692d30afa00f45ab0) shows a circle root can become double at vanishing weighted drift. That changes the local scale and hence the moment wall; the present 3/2 result assumes strictly nonzero drift beta>0 and two rails. The unrestricted multi-frequency Diophantine and critical-drift moments are separate open questions.
