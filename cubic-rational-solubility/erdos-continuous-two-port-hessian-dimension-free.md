# Real signed continuous two-port Hessian: dimension-free energy and central slope

The actual IV band has an ever-growing faithful dyadic clock algebra, so a single finite faithful matrix gauge cannot simply retain each time cell. A real scalar fixed-line signed-measure model admits a dimension-independent alternative to the finite diagonal Gram test.

Let K be a finite REAL signed Borel measure on compact clock spaces A x B, total mass 1, and s,r its signed marginals. Define
[
F(f,g)=\int e^{i(f(a)+g(b))}\,dK(a,b)
]
for bounded real measurable f,g. The quadratic coefficient at a common zero phase of 1-|F(tf,tg)|² is
[
Q(f,g)=\int f^2 ds+\int g^2 dr+2\int fg\,dK-
(\int f ds+\int g dr)^2.
]
A dimension-independent equivalence:

(i) Q(f,g)>=0 for all bounded real f,g.
(ii) s,r are probability measures and the cross form defines a contraction L²(s)->L²(r), preserving constants.
(iii) For every pair of independent bounded real phases, |F(f,g)|<=1.

If the spaces have countable generating dyadic partitions, it suffices in (i) to test all finite levels for step functions on those partitions, using positive-semidefinite finite Hessians. The passage to arbitrary bounded functions is a property of a literal signed measure, not a claim that source cost-completion automatically supplies one.

## Proof
(iii) implies (i) by Taylor expansion under the finite measure. For (i), use g=0 and f the indicator of a measurable set U. The inequality reads s(U)(1-s(U))>=0, so s(U) in [0,1]. Likewise r positive, both of mass 1. Replacing f,g by their respective centered functions leaves Q unchanged. On the centered subspaces it is ||f||²+||g||²+2B(f,g), B=int fg dK. Replace f by a real scalar multiple and minimize the resulting quadratic: |B(f,g)|<=||f|| ||g||. Constants yield B(f,1)=int f ds, B(1,g)=int g dr. For arbitrary real f,g, centering and Cauchy–Schwarz on their constant/centered component norms give |B(f,g)|<=||f|| ||g||. In particular null functions are killed and the form extends uniquely by density to the real L² spaces. By Riesz representation it is a contraction T, with T1=1 and T*1=1. The complexification has the same operator norm, since ||T(f+ig)||²=||Tf||²+||Tg||². Hence |int uv dK|<=||u||₂||v||₂ also for complex u,v, using conjugation in the dual pairing. Apply this to unit-modulus phases to conclude (iii).

For a dyadic generating sequence, step functions approximate any bounded measurable function in L¹ of the total variation marginals and L² of the (now positive) probability marginals. This follows from standard finite measure approximation by a generating algebra; take uniformly bounded approximants. Finite-step indicator positivity first extends to all measurable sets by the monotone class theorem, and all terms in Q converge by uniform boundedness plus the total variation error. Thus finite Hessian PSD at every level suffices for the literal-measure limit.

## Dimension-free clock consequence
Let real bounded named delays tau_1 on A and tau_2 on B satisfy tau_1>=delta>0 and tau_2>=0 (a constant shift between the two clocks is allowed). Put
[
W(z)=\int e^{-z(\tau_1(a)+\tau_2(b))}\,dK.
]
Under the Hessian criterion,
|W(z)|<=e^(-delta Re z) on Re z>=0,
because the two independent complex factors have L² norms respectively at most e^(-delta Re z) and 1. Directly,
[
-W'(0)=\int \tau_1 ds+\int \tau_2 dr\ge\delta.
]
Thus the simple central scalar determinant 1-W has order exactly one and leading value at least delta, without any dependence on how many dyadic clock sites a faithful discretization requires. This is also a direct test for an increasing family of finite *real* scalar charts with the same delta; no common static finite gauge is needed to get a uniform central slope if their analytic functions converge on a disk.

For the actual IV rel:probe source the entrance shift 2T makes the input delay at least .08T and exit nonnegative, so the numerical delta is available in a literal two-clock representation. What is not supplied is the existence of a REAL finite signed measure K for a fixed scalar line of the actual recurrence, nor positivity of every dyadic covariance. The actual middle signed map may fail the criterion; its coefficients in cost completions need not be a measure. The matrix/defective and normalized determinant-tail cases remain separate. The exact [all-order parity-port obstruction](https://github.com/eliottcassidy2000/each-problem/commit/7180d45b8ce1d5b8f6df8aaf32a6872281e433c5) shows why extending this Hessian sufficiency to extra independent clocks is not legitimate.
