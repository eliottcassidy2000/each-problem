# S66: sharp three-class projective barrier for survival currency

Actual [S66 log](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L52664-L52674) and [source scout](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/04-computation/lrc14_fs_synchronizer_gibbs_codex_s66.py) use a Fubini-Study distance to bound the signed resonant deviation from a decorrelated death chain. For the survival functional this projector bound has a sharper, exact three-class reduction.

## Theorem

Let p be a probability profile on depth 0..6. Group it into P=(p_6,p_0+p_5,p_1+p_2+p_3+p_4), with respective currency values l=(-4,0,1). Assume each of the three masses is positive and E_P l>c, where -4<c<1. For any actual or hypothetical probability profile q with survival currency E_Q l<=c, where Q is its corresponding grouped law, and any amplitudes with these squared moduli, the squared projective overlap satisfies
```
|<psi_p,psi_q>|^2 <= B(lambda)
B(lambda)=sum_i P_i/[1+lambda(l_i-c)],
0<=lambda<1/(c+4).
```
In fact the largest possible squared overlap among all such q, with phases chosen freely, is exactly min_lambda B(lambda). It is attained by a profile preserving the reference proportions inside each of the three classes. This proves a sharp universal (not physically restricted) inequality. A genuine runner profile may face a larger barrier.

Proof: the triangle inequality and Cauchy inside each currency class bound the overlap by sum_i sqrt(P_i Q_i); equality is attained by aligned phases and unchanged within-class ratios. Put d_i=1+lambda(l_i-c)>0. Weighted Cauchy bounds the squared grouped overlap by (sum P_i/d_i)(sum Q_i d_i)<=B(lambda). For P_i>0, B is strictly convex, B'(0)=c-E_P l<0, and B goes to infinity at the right endpoint. Thus it has a unique interior minimizer lambda*. At that point sum P_i(l_i-c)/d_i^2=0. Set Q_i proportional to P_i/d_i^2. It has mean c and achieves equality in weighted Cauchy. This supplies both the exact closest violating profile and a one-variable compiler. Rational trial lambda gives a rigorous rational certificate without solving the optimizer.

## Physical death-chain example

For full missed state t=6 and two decorrelated hits, the source's exact law has P=(1,18,30)/49, E_P l=26/49. Test the k=10 floor threshold c=(13-10)/7=3/7, i.e. a gap of 5/49. Taking lambda=1/16 gives
```
B(1/16)=255224/256041,
sin^2(d_FS) >= 817/256041
```
for every profile violating that threshold. Here d_FS=arccos absolute overlap. The elementary spectral-range/trace-distance bound would yield only sin^2(d_FS)>=(gap/5)^2=1/2401. The rational test improves the squared-radius barrier by a factor exceeding seven. It is close to the real optimizer near lambda=.057, but the exact rational trial is what certifies the result.

Replay:
```python
from fractions import Fraction as F
P=[F(1,49),F(18,49),F(30,49)]; l=[-4,0,1]; c=F(3,7)
B=lambda x:sum(a/(1+x*(v-c)) for a,v in zip(P,l))
assert sum(a*v for a,v in zip(P,l))==F(26,49)
assert B(F(1,16))==F(255224,256041)
assert 1-B(F(1,16))==F(817,256041)>F(7,2401)
```
Actual Fraction check of the displayed numbers executed. Compare the [signed S65 zero-wall correction](https://github.com/eliottcassidy2000/each-problem/commit/6285efdb82421ed759701998ac2a6769a36aa2f0): a scalar margin is recoverable after the correct quotient, but the norm barrier depends on the reference class masses, not only their mean. This addresses the analytic comparison half of the S66 task. A number-theoretic uniform upper bound on the distance for all true-wide phase profiles remains genuinely open; no LRC proof follows.