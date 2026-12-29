# Correlated score-neutrality retains pi, with a beta boundary at one half

Transfer 1162 from [Opus S197](https://github.com/eliottcassidy2000/math/commit/cb648f61698f5e6b1bd303088244598ca12c708f), asking whether pi disappears under correlated tournament flips. We construct a correlated counterexample and an exact distribution-dependent phase transition. This is a model of tournament scores, not a Hardy lattice-point bound.

Let n=2m+1 be odd, take any regular labeled founder tournament, and set k=n-2=2m-1. Draw a common P with Beta(alpha,alpha) law, alpha>0. Conditional on P=p flip each founder arc independently with probability p. The resulting flips are genuinely positively correlated unconditionally: covariance of distinct flip indicators is Var(P)>0. Randomly relabeling the founder if desired makes the model vertex-exchangeable without changing the score result.

For any chosen founder arc u→v, the tail has m-1 outside wins, the head m outside wins. After the random flips the outside-win difference is

-1 + Bin(k+1,p) - Bin(k-1,p),

with independent binomials conditional on p. Score-neutrality of reversing the present arc is exactly equality of outside wins, regardless of that arc's orientation. Thus with v=p(1-p), writing Z=B-B' for independent Bin(k-1,p) variables, the conditional probability is

g_k(p) = [(1-p)^2+p²] Pr(Z=1) + 2v Pr(Z=0),

as seen by separating the additional two Bernoulli trials. It depends only on n,p, not founder or selected arc; g_k(p)=g_k(1-p). The exact beta-integrated probability is

F_k(alpha)=sum_{r=0..k-1} C(k+1,r+1) C(k-1,r) (alpha)_(2r+1) (alpha)_(2k-2r-1) / (2alpha)_(2k).

In the fixed p=1/2 case this returns the central Wallis fraction.

## Three asymptotic regimes

The following constants use the beta function B and modified Bessel I_1 (equivalently its positive series).

* alpha>1/2:
  sqrt(k) F_k -> B(alpha-1/2,alpha-1/2)/(2 sqrt(pi) B(alpha,alpha)).
* alpha=1/2:
  sqrt(k) F_k / log(k) -> 1/(pi sqrt(pi)).
* 0<alpha<1/2:
  k^alpha F_k -> 2/B(alpha,alpha) integral_0^infinity t^(alpha-1) exp(-2t) I_1(2t) dt, a finite positive constant.

For the proof, the characteristic function of Z is (1-4v sin²(t/2))^(k-1). Fourier inversion and sin²(t/2)>=t²/pi² for |t|<=pi give a uniform bound Pr(Z=j)<=C/sqrt(1+kv) for j=0,1. Whenever kv→infinity, rescale t by 1/sqrt((k-1)v): the integrand tends to exp(-u²), uniformly along all sequences of p, with the displayed Gaussian bound supplying domination. Therefore g_k(p)~1/sqrt(4pi k v) uniformly whenever kv grows. For the first regime divide by the beta density and apply dominated convergence using the integrable v^(alpha-3/2).

For alpha<1/2, by reflection integrate twice on 0<p<1/2, substitute t=kp. Bin(k±1,t/k) jointly converge to independent Poisson(t), so g_k(t/k) -> Pr(Poisson(t)-Poisson(t)=1)=e^-2t I_1(2t). The preceding bound dominates the transformed integrand by C t^(alpha-1)/sqrt(1+t), integrable at infinity exactly for alpha<1/2, and at zero for alpha>0. This proves the third regime. At alpha=1/2 the same two endpoints contribute a logarithm: for fixed large L and p in [L/k,1/2], the uniform high-variance local limit gives g_k(p)=(1+o_L(1))/sqrt(4pi k v); the integral of 1/v over that range is log k+O_L(1). The omitted small interval contributes O_L(k^-1/2). Then take k→infinity followed by L→infinity. The beta normalizer B(1/2,1/2)=pi yields the stated constant.

Thus pi survives correlations in the whole interior regime; the phase boundary at half arises from a singular mixture of nearly deterministic orientations, not from any loss of arithmetic integrality. At alpha=1 constant sqrt(pi)/2, at alpha=2 constant B(3/2,3/2)/(2 sqrt(pi) B(2,2))=3 sqrt(pi)/8. These differ from fair 1/sqrt(pi) but retain the same Gaussian constant. No claimed link to the literal Cassidy angle's transcendence, and no Gauss-circle error estimate.

Numerical check of the exact finite sum (positive terms, log-products for numerical stability; not used in proof):

```json
[
  {
    "alpha": 0.25,
    "k": 7,
    "p": 0.14401723587780044,
    "scaled": 0.2342550603593316
  },
  {
    "alpha": 0.25,
    "k": 31,
    "p": 0.11761665471679172,
    "scaled": 0.2775295595181911
  },
  {
    "alpha": 0.25,
    "k": 127,
    "p": 0.09188264634955318,
    "scaled": 0.3084497518836332
  },
  {
    "alpha": 0.25,
    "k": 511,
    "p": 0.06953660036984323,
    "scaled": 0.330612050637064
  },
  {
    "alpha": 0.5,
    "k": 7,
    "p": 0.1932775974273678,
    "scaled": 0.2627893466926652
  },
  {
    "alpha": 0.5,
    "k": 31,
    "p": 0.13610588106572888,
    "scaled": 0.22067801335414805
  },
  {
    "alpha": 0.5,
    "k": 127,
    "p": 0.08916383210382879,
    "scaled": 0.2074290977419039
  },
  {
    "alpha": 0.5,
    "k": 511,
    "p": 0.05542740870496036,
    "scaled": 0.20091075246098472
  },
  {
    "alpha": 1,
    "k": 7,
    "p": 0.2208680208680206,
    "scaled": 0.5843618557838068
  },
  {
    "alpha": 1,
    "k": 31,
    "p": 0.13009280906130694,
    "scaled": 0.7243261061519952
  },
  {
    "alpha": 1,
    "k": 127,
    "p": 0.07115204230601699,
    "scaled": 0.801842794310885
  },
  {
    "alpha": 1,
    "k": 511,
    "p": 0.03729534746049792,
    "scaled": 0.8430728577435204
  },
  {
    "alpha": 2,
    "k": 7,
    "p": 0.2246537775949552,
    "scaled": 0.5943780266074656
  },
  {
    "alpha": 2,
    "k": 31,
    "p": 0.11614331725154857,
    "scaled": 0.6466586227740334
  },
  {
    "alpha": 2,
    "k": 127,
    "p": 0.05857768116460118,
    "scaled": 0.6601369409364638
  },
  {
    "alpha": 2,
    "k": 511,
    "p": 0.029353057393686866,
    "scaled": 0.6635349357347097
  }
]
```

The prior [entropy correction](https://github.com/eliottcassidy2000/each-problem/commit/9ff179dd8fb3bc48accdffc1e9905017fc8cb745) distinguishes this local probability from lossless information. The mixture parameter can change the thinning exponent without changing the number of physical arcs. This answers the archive's correlated-model question with an actual conditional construction and sharp integrability threshold.
