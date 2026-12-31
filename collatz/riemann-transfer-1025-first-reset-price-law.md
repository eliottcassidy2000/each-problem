# Transfer 1025 (opus 2026-10-05 S8): exact first-reset price law and rooted weak-reset families

Source: [weak-reset family S8](https://github.com/eliottcassidy2000/math/blob/6f1e7ac0d46459fe0db81a3059ec7a54e7e2f43a/05-knowledge/results/collatz_weak_reset_family_20261005.md) and [its close-out](https://github.com/eliottcassidy2000/math/commit/6f1e7ac0d46459fe0db81a3059ec7a54e7e2f43a). The paper's q(n) is the maximum price along every running-minimum segment; its finite census is not a limiting distribution. Here we isolate the *first segment price*, prove its exact limiting distribution and the exponential scale in the least witness denominator, and show every finite q misses infinitely many already-rooted sources. The latter does not require proving any new individual unrooted orbit converges.

## 1. A first-drop stopping language

Let alpha=log_2 3, f_l=floor(alpha l), U the odd map, and a_i>=1 the successive valuations with S_j=sum a_i. For each fixed word, the starting positive odds realizing it form a residue class mod 2^(S_l+1). On this class, every affine prefix is (3^j x+c_j)/2^{S_j}, c_j>0. For sufficiently large x, the sign of each prefix's change from x is exactly the sign of j alpha-S_j (nonzero by irrationality). Consequently the finite first-drop word density among odds is 2^{-S_l} whenever
  S_j<=f_j for j<l, S_l>=f_l+1,
and zero otherwise. The latter does not exclude finitely many small-height actual words with a compensated earlier drop. Count only actual first drops in the limit.

The finite-depth survival proportion tends to the probability of the partial-sum language under independent geometric valuations P(a)=2^{-a} (this is a counting law, not a stochastic assumption about an orbit). For L steps,
  Pr(S_L<=alpha L) <= [(3/5)(4/3)^(8/5)]^L < (951/1000)^L.
Indeed apply Markov to (3/4)^{S_L} and alpha<8/5; the rational fifth-power comparison verifies the constant. This proves density-one eventual first descent and a uniform limiting error for any finite first-segment statistic. It does not imply that every individual has a first drop.

Define B(q) to be the limiting proportion of odd sources with a first-drop segment of excess rate strictly below 1/q, so its first-segment price exceeds q. This is a subset of the complement of F_q. It is not the probability q(n)>q along the entire running-minimum chain; the latter may be much larger because the same weak segment can be inherited by many starts.

## 2. Exact distribution and the least admissible upper denominator

Let P_0(0)=1; P_j(s)=0 for s>f_j and otherwise P_j(s)=sum_{t<s}P_{j-1}(t), counting surviving prefix compositions. Set N_j=sum_s P_j(s). For every A>=f_l+1, every surviving (l-1)-prefix has sum s<=f_(l-1)<A, and the last exponent A-s completes it uniquely. Thus the first-drop mass at (l,A) is **N_(l-1) 2^{-A}**, with exact rational finite sums. In particular
  B(q)=sum_(l>=1) N_(l-1) sum_(A integer, alpha l<A<alpha l+l/q) 2^{-A}.
Truncation at L loses at most (951/1000)^L. All comparisons are exact: upper inequality iff 2^(qA-l)<3^(ql). This gives a computable real B(q), and an explicit nonzero lower bound on the lower density of the complement of F_q.

Put
  ell_q = min{l>=1 : (f_l+1)/l < alpha+1/q}.
This is the minimum denominator of a rational in the open interval (alpha,alpha+1/q); it is computable by a Stern-Brocot interval search or exact integer enumeration through l=q. It is precisely the first possible weak first-drop length in the limiting word model, because the minimum terminal A is f_l+1. Since there is no rational equal to alpha, ell_q→infinity. The finite test values below give substantial jumps:
 q=1,3,8,31,64,100,104,200,500,1000,2000,5000,10000
 ell=1,3,3,5,5,17,17,17,29,41,41,94,147.
The apparent plateaus thus have a separate Diophantine origin even before propagation through the rest of the orbit.

## 3. Sharp exponential rate up to polynomial factors

Let R=alpha^alpha/(alpha-1)^(alpha-1), r=R/3=.9465045768...
For k>=1, the total valuation probability at s is binom(s-1,k-1) 2^{-s}. For s<=f_k, the ratio of previous term to current one is 2(s-k)/(s-1)<rho<1 uniformly for large k near the cutoff. Stirling then gives Pr(S_k<=f_k)=O(r^k/sqrt k). A weak first drop of length >=ell_q must survive its first ell_q-1 steps. Hence B(q)<=C r^(ell_q)/sqrt(ell_q).

For a lower bound at l=ell_q>=2, take k=l-1, total f_k. Every positive composition of f_k into k parts has some rotation with all centered partial sums nonpositive: rotate at a maximum centered prefix sum, using the negative total to handle wraparound. Thus at least 1/k of the compositions are legal surviving prefixes. (If a word has rotational symmetry, the orbit is shorter than k, which only strengthens the bound.) Append the uniquely determined positive exponent giving A=f_l+1. The weight is 2^{-(f_l+1)}; Stirling gives B(q)>=c r^(ell_q)/(ell_q)^{3/2}. The constants can cover the small l cases as well.

**In particular log B(q)=ell_q log r+O(log ell_q)**, and B(q)>0 for every finite q. A sharper tilted ballot survival bound, as independently developed for the [all-length restart](https://github.com/eliottcassidy2000/each-problem/commit/d4fdc813642cca38b6faf4e9e832ea969e9199bc), also improves the upper polynomial factor, but is unnecessary for this logarithmic identity. The full running-minimum q(n) tail remains open; no distribution of inherited segments is assumed. This provides an unconditional exact first-price marginal and a lower density obstruction.

## 4. Infinitely many already-rooted examples for every q

For each l choose the word with S_j=f_j for j<l and S_l=f_l+1. Its valuations are positive and it makes its first strict drop at l for all sufficiently large members of the word cylinder. For l=ell_q, this is a weak reset. Its endpoint y must satisfy y=c_w 2^{-A} mod 3^l, where c_w is the positive carry of the forward word. Let S(y)=4y+1. The sequence y_j=S^j(1)=(4^{j+1}-1)/3 traverses every residue mod 3^l as j varies mod 3^l: by LTE, ord_(3^{l+1})(4)=3^l. Choose arbitrarily large j in the required endpoint class. Each y_j is an actual rooted positive odd number (one U-step to 1 for j>0). Its unique inverse along the chosen word is a positive odd integer satisfying every valuation. For all sufficiently large j the start is larger than its endpoint and all proper forward prefixes strictly rise above the start, by the affine guard. This realizes infinitely many rooted sources outside F_q, even when only the first-reset price is tested. No positive density of *rooted* counterfamily is inferred; B(q) is an unconditional complement density lower bound, irrespective of later orbit behavior.

## 5. Replay

The exact finite distribution through L=300 has the following lower values (rounded **display** only), with upper error <2.846e-7:
 q=1: .697883509; q=3: .259032039; q=8: .176313925;
 q=31: .055490241; q=104: .006457436; q=500: .000894896; q=1000: .000193286.
67,868 positive exact (l,A,q) terms, and a separate literal rooted-word replay of 45 inverse/forward transitions at l=1..9. The following computations use exact powers and rational inequalities, including the all-length tail.

```python
from fractions import Fraction as F
L=300; qs=[1,3,8,31,104,500,1000]; vals={q:F(0) for q in qs};dp=[1];checks=0
for l in range(1,L+1):
    f=(3**l).bit_length()-1
    for q in qs:
        top=f+(l+q-1)//q+1
        base=3**(l*q)
        for A in range(f+1,top+1):
            if 2**(q*A-l)>=base:break
            vals[q]+=F(sum(dp),2**A);checks+=1
    nd=[];s=0
    for i in range(f+1):
        if i and i-1<len(dp):s+=dp[i-1]
        nd.append(s)
    dp=nd
assert checks==67868
assert F(3,5)**5*F(4,3)**8<F(951,1000)**5
tail=F(951,1000)**L;assert tail<F(2846,10**10)
for q in qs: print(q,float(vals[q]),float(vals[q]+tail))
for l in range(1,10):
    f=[(3**j).bit_length()-1 for j in range(l)]
    A=(3**l).bit_length()
    w=[f[j+1]-f[j] for j in range(l-1)]+[A-f[-1]]
    a=c=0
    for b in w:c=3*c+2**a;a+=b
    mod=3**l;r0=c*pow(2,-a,mod)%mod;y=1
    for j in range(mod):
        if y==r0:break
        y=(4*y+1)%mod
    else:raise AssertionError
    J=j+mod;Y=(4**(J+1)-1)//3
    assert (2**a*Y-c)%mod==0
    x=(2**a*Y-c)//mod;assert x>Y and x%2
    u=x
    for i,b in enumerate(w):
        v=3*u+1;assert v%2**b==0 and (v//2**b)%2
        u=v//2**b
        if i+1<l:assert u>x
    assert u==Y
```

Three archive lenses: [THM-4501 recursive motifs with exact occurrence rate](https://github.com/eliottcassidy2000/math/blob/6f1e7ac0d46459fe0db81a3059ec7a54e7e2f43a/01-canon/theorems/THM-4501-collatz-recursive-motif-families-and-frequency.md), [canonical strong run-block inverse phases](https://github.com/eliottcassidy2000/math/blob/6f1e7ac0d46459fe0db81a3059ec7a54e7e2f43a/05-knowledge/results/collatz_run_block_family_20261005.md), and [adaptive dyadic prefix budgets](https://github.com/eliottcassidy2000/math/commit/2740869ed302e3f80dadca6478485fa51a6f2b51). The terminal rotation/root-ray construction matches Lagrange's actual-record guard in the opposite direction: a literal named endpoint, not an abstract tail, certifies finite rooted witnesses. Source-specific deadlines below q or 10q still depend on certificates for the terminal small bank; no claim of effective uniform q across all sources.
