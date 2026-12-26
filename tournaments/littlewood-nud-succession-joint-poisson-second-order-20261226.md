# Joint unit-succession Poisson law, with the exact second-order NUD error

Transfer 867/5413 index 603/raw 604: [Opus March 16 S90q](https://github.com/eliottcassidy2000/math/commit/d4b999bf2ed4c6f5fc425e934874fddc5b823879), which explicitly confirms W(8)=49752 and the NUD count. The focus here is the succession register, not the separate small-order homology classes. The older [THM-219](https://github.com/eliottcassidy2000/math/blob/f8a115678b6ae5bc4c4058bb4b8889a753d7092f/01-canon/theorems/THM-219-nud-poisson-euler.md) gave a heuristic Poisson limit and an open exact joint refinement; later W(2)-variance corrections are already in the archive. We retain BOTH succession types and derive the joint uniform second-order expansion, hence an exact total-variation constant.

## 1. Literal colored value-line run bank

Let A,D count unit ascents and unit descents in a uniformly random permutation of [n]. For complex u,v set

    F_n(u,v)=E[(1+u)^A(1+v)^D].
    U=u+v, T=uv, V_k=u^k+v^k.

Expand in marked consecutive-value edges along the line 1,...,n. Adjacent marked edges must have the same sign; opposite orientations share a vertex with two forced successors or two forced predecessors. Each monochromatic run fuses into one ordered block. Selecting m edges in s nonempty runs gives exactly binom(n−m,s) positions for the runs and (n−m)! compatible permutations per prescribed coloring. Consequently

    F_n(u,v)= sum_(m=0)^(n−1) 1/(n)_m
               sum_(s=0)^m binom(n−m,s) [z^m](sum_(j>=1) V_j z^j)^s.

The m=s=0 term is one; binomial factors outside their natural range vanish. This is the exact two-color counterpart of the odd-composition bank at u=1,v=−1.

For the coefficient of u^k v^l, m=k+l, the inner coefficient is explicitly a sum over the numbers s_a,s_d of runs:

    binom(n−m,s_a+s_d) binom(s_a+s_d,s_a)
      comp(k,s_a) comp(l,s_d),

where comp(k,s)=binom(k−1,s−1) for k,s>=1, comp(0,0)=1 and zero otherwise. Multiply by (n−m)! to obtain unnormalized mixed factorial-binomial moments. No independent assumption about the relative order of two nearby selected edges is used.

## 2. Uniform second-order theorem

On every compact subset of complex (u,v),

    F_n(u,v) = exp(U) [
          1 − (U+2T)/n + T(2+3U+2T)/n² + O(n⁻³)].

In particular the joint law tends to independent Poisson(1) variables, with explicit dependence from the forbidden shared edge. Here is a derivation retaining the two signs throughout.

For each m, put d=m−s. To second order only d=0,1,2 contribute. The d=0 term (all singletons) is

    U^m/m! [1−m²/n + m²(m−1)²/(2n²)] + O_m(n⁻³).

This follows by expanding (n−m)_m/(n)_m. For d=1 there is one size-two run, with contribution

    V_2 U^(m−2)/(m−2)! [1/n−(m−1)²/n²] + O_m(n⁻³),

with the term omitted for m<2. For d=2 either one size-three run or two size-two runs appear:

    [V_3 U^(m−3)/(m−3)! + (V_2²/2) U^(m−4)/(m−4)!]/n²
     + O_m(n⁻³),

again omit nonexistent terms. Sum over m using the exponential factorial identities. The coefficient of n⁻¹, divided by exp(U), is V_2−U²−U; the second is

    U⁴/2 + 2U³ + U² − V_2(U²+3U+1) + V_3 + V_2²/2.

Substituting V_2=U²−2T and V_3=U³−3UT gives exactly the displayed compact formula.

### Uniform error justification

Fix K>=1 with |u|,|v|<=K. The full absolute marked-edge contribution at total m is at most (2K)^m/m!: choose the m marked edges, at most two labels per edge, and use binom(n−1,m)/(n)_m<=1/m!. Thus m>floor(n^(1/6)) contributes less than any inverse power of n. For m in the retained range (n)_m>=n^m/2 for sufficiently large n. The d-defect absolute coefficient is bounded by

    2(2K)^m/m! * (m²/n)^d/d!,

since there are binom(m−1,d)<=m^d/d! ordered run compositions, binom(n−m,s)<=n^s/s!, and m!/s!<=m^d. Summing d>=3 contributes O_K(n⁻³) by the convergent factorial series with an extra m^6. The three retained factorial-ratio expansions follow from log(1−j/n) with uniform Taylor remainder bounded by a polynomial in m times n⁻³ for m<=n^(1/6). Their errors are summable against (2K)^m/m!. The omitted Taylor coefficient tails of the exponential series are likewise superpolynomially small. This proves the uniform error and justifies coefficient extraction and differentiation, not merely a formal pointwise series.

In particular

    log F_n = U − (U+2T)/n + [T(2+U)−U²/2]/n² + O(n⁻³).

The joint covariance is −2/n+1/n²+O(n⁻³), despite the individual leading Poisson processes.

## 3. Conditional NUD and exact total variation rate

Set v=−1, u=t−1. The conditional probability generating function is

    E[t^A | D=0]
      = exp(t−1) [1+(t−1)/n−(t−1)²/n²+O(n⁻³)].

This uses F_n(0,−1)=e⁻¹(1+1/n+O(n⁻³)), and Cauchy's formula on any fixed disk |t|<=R with R>1 gives the error in absolute coefficient sum as O(n⁻³). It rigorously proves the conditional Poisson limit and uniform exponential-moment convergence (weak convergence alone would not justify the W/NUD ratio).

Write pi_j=e⁻¹/j!. Subtract the Poisson(1) law; the signed coefficient correction at j is

    pi_j[(j−1)/n − (j²−3j+1)/n²].

The j=0 coefficient is negative, j=1 positive, and j=2,...,n positive. Beyond n its total absolute mass is factorially small. Therefore

    d_TV(Law(A | D=0), Poisson(1))
          = e⁻¹/n + e⁻¹/n² + O(n⁻³).

The conditional mean is 1+1/n+O(n⁻³), variance 1+1/n−3/n²+O(n⁻³). This is an actual total variation theorem, stronger than the heuristic Poisson approximation.

### All positive tilts, including W

Weight the NUD permutations by z^A for a fixed z>0. Divide the conditional generating function at zt by its value at z. Writing h=z(t−1), the tilted law is

    exp(h) [1+h/n−(h²+3(z−1)h)/n²+O_z(n⁻³)].

Thus it tends to Poisson(z), with mean z+z/n−3z(z−1)/n²+O(n⁻³). In particular the W weighting z=2 gives a Poisson(2) limit with explicit mean 2+2/n−6/n²+O(n⁻³). Setting u=1,v=−1 in the bivariate theorem also gives W(n)/n!=1+2/n+0/n²+O(n⁻³); the higher-order W coefficients were already derived by the later archive Walsh analyses and are not claimed new here.

### Small source normalization correction

THM-219 correctly reports the shifted A000255 count but its displayed EGF exp(−x)/(1−x)^2 applies to the unshifted sequence A000255. Direct inclusion-exclusion yields

    NUD(n)/n! = sum_(j=0)^n (-1)^j(1−j/n)/j! (n>=1).

Consequently the EGF with the natural n=0 empty permutation included is

    exp(−x)/(1−x) + integral_0^x exp(−t)/(1−t) dt.

Its coefficients begin 1,1,1,3,11,... in EGF factorial normalization. Differentiating it gives exp(−x)/(1−x)^2. We preserve the original verified count and distinguish the shift rather than asserting a contradictory generating function. No current OEIS priority claim is made.

## 4. Exact replay

Used the colored-run formula to compute integer P_n(t)=sum_{D=0}t^A. First specialize v=−1 in F_n, retaining the integer coefficients of u; then substitute u=t−1 by binomial transformation. All resulting coefficients nonnegative. Independently recovered W and NUD:

    n=3  W=8  NUD=3
    n=4  W=32  NUD=11
    n=5  W=158  NUD=53
    n=6  W=928  NUD=309
    n=7  W=6350  NUD=2119
    n=8  W=49752  NUD=16687
    n=9  W=439670  NUD=148329
    n=10  W=4327904  NUD=1468457
    n=12  W=556953448  NUD=190899411

The dense n=20,40,60,80,100 integer coefficient calculations also give:

    n=20  n·TV=0.3886030123  n²·(TV−1/(en))=0.4144714219
    n=40  n·TV=0.3776349482  n²·(TV−1/(en))=0.3902202806
    n=60  n·TV=0.3742556388  n²·(TV−1/(en))=0.3825718570
    n=80  n·TV=0.3726147510  n²·(TV−1/(en))=0.3788247864
    n=100  n·TV=0.3716454474  n²·(TV−1/(en))=0.3766006214

Both scaled columns approach e⁻¹≈.36787944. The finite TV evaluation used 18-digit truncated probabilities and a floating Poisson reference only for illustration; the error constant was proved analytically. The n=100 calculation used 1,025,426 integer run-placement terms.

Reproducible integer core:

```python
from math import comb,factorial
def c(n,k): return comb(n,k) if 0<=k<=n else 0
def comp(k,s):
    return int(s==0) if k==0 else c(k-1,s-1)
def profile(n):
    U=[0]*n
    for a in range(n):
        for b in range(n-a):
            m=a+b
            z=sum(c(n-m,i+j)*c(i+j,i)*comp(a,i)*comp(b,j)
                  for i in range(min(a,1),a+1)
                  for j in range(min(b,1),b+1) if i+j<=n-m)
            U[a]+=(-1)**b*factorial(n-m)*z
    return [sum((-1)**(k-j)*c(k,j)*U[k] for k in range(j,n))
            for j in range(n)]
assert sum(2**j*w for j,w in enumerate(profile(8)))==49752
assert sum(profile(8))==16687
```

## Cross-index and boundaries

* [THM-219 NUD Poisson-Euler](https://github.com/eliottcassidy2000/math/blob/f8a115678b6ae5bc4c4058bb4b8889a753d7092f/01-canon/theorems/THM-219-nud-poisson-euler.md): original heuristic and then-open two-color recurrence; count retained, EGF shift repaired.
* [THM-293 succession GF at two](https://github.com/eliottcassidy2000/math/blob/f8a115678b6ae5bc4c4058bb4b8889a753d7092f/01-canon/theorems/THM-293-W-equals-succession-GF.md): weighted single value inherits the odd-block cancellation. Our expansion keeps separate signs, not just the value at two.
* [THM-589 metagraph variance](https://github.com/eliottcassidy2000/math/blob/f8a115678b6ae5bc4c4058bb4b8889a753d7092f/01-canon/theorems/THM-589-metagraph-H-variance-closed-form-nud-succession.md): the W relation is a second moment of H; conditional Poisson in the permutation proxy is not a direct limit of actual H.
* [Hadamard and Parmenides' connected marked packing budget](https://github.com/eliottcassidy2000/each-problem/commit/f0d72ffbffda3dd2bd0af66e6d421bb89d8cc374) also keeps marked components. Here consecutive-value runs account for all compatible placements, whereas the odd-cycle packs are a different partition system.

Search over each-problem, math and the supporting repositories found prior W and NUD-limit work, but not this joint second-order expansion and conditional TV constant. The cluster argument is elementary and no historical-priority claim is made. In particular this is not a proof of the simplicial Redei conjecture, of Hamilton-path parity beyond the known theorem, or of unrestricted Chan–Pak.
