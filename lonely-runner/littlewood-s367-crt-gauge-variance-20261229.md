# S367 transfer — exact CRT variance of the micro-staircase gauge quotient

Pass 1616, actual index 1352, raw manifest ordinal 1353. Source: [S367](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L59927), [reflection](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/07-reflections/lonely-runner-fourteen-runner-scalar-gauge-s367.md), [exact source replay](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/lonely_runner_k13_scalar_gauge_s367.out). This extends the already resolved finite non-scalar lemma quantitatively, not physical speed-bank coverage. Contrast the [marked Smith profile](https://github.com/eliottcassidy2000/each-problem/commit/ae6094942403fe27b4a0289f854b46ee27ef2c1d): separate CRT registers do not recover all interactions.

## Theorem
Let n=2p with p an odd prime, k=n-1, and let B be the number of open cells cut by the fractions a/(ni), 1<=i<=k. Each cell has constant bins b_i=floor(n {i alpha}). For v uniform in (Z/n)^k let W_s(v) count cells with all b_i+s v_i outside {0,n-1}, and W=sum_s W_s. The law is unchanged by taking v uniform in the normalized gauge quotient (subtract v_1 i). Write P=v mod 2 and A=v mod p. Then

* E(W|P)=(n-2) B ((p-1)/p)^k+W_p(P).
* E(W|A)=sum over nonzero even s of W_s(A) + sum over odd s and cells b of 2^{-h_s(b,A)}, where h_s counts i for which b_i+s A_i is 0 or -1 mod p.
* The two centered conditional means are orthogonal. Their variances and the remaining interaction variance add exactly to Var(W), and their sum with the mean is the unique least-squares additive estimator of W from the two independent residue registers. The interaction is orthogonal to every function of either single residue register.

Proof. Translation alpha->alpha+s m/n exactly permutes the arrangement and adds s m i to its bins mod n, so gauge shifts preserve each W_s. Each normalized class has n equally many representatives (coordinate 1 fixes the gauge). W_0=0: among the n points {j alpha}, 0<=j<n, two have circular distance at most 1/n, yielding a difference index i in 1..n-1 with bin 0 or n-1 off endpoints. For a fixed parity, if s is odd and not p, varying the p-lift traverses exactly one parity coset mod n; one of the two forbidden residues lies in it. For a nonzero even s the lift traverses the even subgroup, again exactly one forbidden residue after adding the bin. Coordinates are independent, so the probability every coordinate survives is ((p-1)/p)^k. For s=p only parity matters. Conversely for fixed A, a nonzero even s is independent of the binary lift, and every odd s gives two possible shifted residues separated by p. Their mod-p bin determines whether neither or exactly one is forbidden, which gives the stated 2^{-h_s}. CRT makes P and A independent, including after gauge normalization by their own first coordinate. Subtract the two centered conditional means from W-EW. The residual has zero expectation conditional on either register; multiplying by any square-integrable function of that register gives zero covariance. Pythagoras proves both assertions.

## Exact order 14 ledger
B=812, k=13. W_7 has sums 696316 and 64505816 for first and second powers over all 8192 binary masks. Its minimum is 0 on the two scalar parity masks, least positive 8 twice, maximum 176 twice (independent parity census agrees). Expected W = 12*812*(6/7)^13 + 696316/8192 = 1398.496284545. Define C(s,t,a,b)=number of r mod 14 for which a+sr and b+tr both avoid 0,13. Then

E(W^2) = sum_{s,t in 1..13, cell vectors a,b} product_i C(s,t,a_i,b_i) / 14^13
= 1564464499296407715608/793714773254144.

For E(E(W|A)^2), replace C by D(s,t,a,b)=sum_{r=0}^6 L(s,a,r)L(t,b,r), L counting allowed binary lifts r,r+7, and replace denominator by 28^13, because the two copies of binary lift are conditionally independent:
12781286109956679970731664/6502111422497947648.

In both sums the outer s can be restricted to representatives (1,2,7) of multiplicities (6,6,1), since multiplication of v by units permutes t and relabels the independent lifts. All numbers in the numerators are integer products. Consequently:
- Total variance 15274.515091521
- Binary main-effect variance 649.328124762, 4.251056% of total.
- Mod-seven main-effect variance 9921.320410935, 64.953423%.
- Interaction variance 4703.866555824, the remaining 30.795521%.

Thus the spectacular 56-cell half-turn near-blocker is a reliable *existence* witness in its own sector but the parity register alone explains only 4.25% of total witness-count variance over all raw quotient classes. Even all additive CRT main effects leave a genuine ~30.8% interaction. This is an exact finite uniform-residue statistic, not a model for actual runner speeds, not an upper bound on the probability of physical coverage, and not an unrestricted LRC14 proof.

## Exact standalone replay (Python)
```python
from math import lcm,prod
from itertools import product
from fractions import Fraction as F
n,k=14,13
N=n*lcm(*range(1,k+1))
x=sorted({a*N//(n*i) for i in range(1,k+1) for a in range(n*i+1)})
B=[tuple(n*i*(a+b)//(2*N)%n for i in range(1,k+1)) for a,b in zip(x,x[1:])]
assert len(B)==len(set(B))==812
ok=lambda x:x%n not in (0,n-1)
w=[sum(all(ok(a+7*z) for a,z in zip(b,v)) for b in B) for v in product(range(2),repeat=k)]
assert (sum(w),sum(z*z for z in w),min(z for z in w if z),max(w))==(696316,64505816,8,176)
def moment(mode):
    ans=0
    for s,m in [(1,6),(2,6),(7,1)]:
        for t in range(1,n):
            if mode==0:
                C=[[sum(ok(a+s*r) and ok(b+t*r) for r in range(n)) for b in range(n)] for a in range(n)]
            else:
                C=[[sum(sum(ok(a+s*(r+7*e)) for e in range(2))*sum(ok(b+t*(r+7*e)) for e in range(2)) for r in range(7)) for b in range(n)] for a in range(n)]
            ans+=m*sum(prod(C[a][b] for a,b in zip(u,v)) for u in B for v in B)
    return ans
assert moment(0)==1564464499296407715608
assert moment(1)==12781286109956679970731664
mu=12*812*F(6,7)**13+F(sum(w),len(w))
V=F(moment(0),14**13)-mu**2
V2=F(sum(z*z for z in w),len(w))-F(sum(w),len(w))**2
V7=F(moment(1),28**13)-mu**2
assert V-V2-V7>0
print(mu,V,V2,V7,V-V2-V7)
```
Root executed the same exact integer products via JS (39 ordered shift representatives times 812² pairs per moment), separate independent review verified the conditional formulas and parity census. The Python is a portable replay, not claimed run here.

Next: seek a mixed-mark certificate conditioned on the two CRT classes rather than a scalar variance proxy, and separately pursue actual speed-bank prime coverage. No global minimum of W is asserted.
