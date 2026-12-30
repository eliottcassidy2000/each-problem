# The best deep-level signed Syracuse block bound is a collision probability

This is an operator inequality and a matching family of trial vectors. It is not decay on one integer orbit, nor a pointwise Fourier bound. The input may be an arbitrary complex vector unless specified.

Use [the signed geometric transfer](https://github.com/eliottcassidy2000/each-problem/commit/0ddacad85e3f5e6362d94587ebb36b06c278519c), cf. [the successive energy estimate](https://github.com/eliottcassidy2000/each-problem/commit/0d8ed3169b40d7736238d16fc3e9dba7236dbfba). The proof uses a short progression of doubling frequencies, but keeps **all** lifts, not just the lowest one. Compare the [coset Parseval identity for runner slices](https://github.com/eliottcassidy2000/math/commit/01b4b38c7c41a12e773142ab6874c870c47aaf96).

## Exact envelope

Write U_n=(Z/3^n)×, n≥1, and use physical energy E_n(f)=Σ_{u∈U_n}|f(u)|². With e(t)=exp(2πit) put

    (B_j(z)f)(u) = Σ_{a≥1} (z/2)^a e(−2^(−a)u/3^j) f(2^(−a)u mod 3^(j−1)),

using modular inverses in the phase. Let A_{n,r}=B_{n+r}⋯B_{n+1}, each twist of modulus one. For iid positive a_i of probability 2^(−a_i), in order from outer to inner, set

    s_i=a₁+⋯+a_i,    Y=Σ_{i=1}^r 3^(i−1) 2^(−s_i),
    μ_r(c)=Pr(Y≡c mod 3^r),    T_r=3^r Σ_c μ_r(c)^2,    T_0=1.

For any twists,

    E_{n+r}(A_{n,r}f) ≤ T_r E_n(f).

For **every common unit twist z** the best ratio is (1+o(1))T_r as n→∞, uniformly for r=o(n). Consequently for each fixed r the supremum over n and inputs equals T_r. Initial values are 5/3, 15/7, 177005/67963. In particular the first two steps can simultaneously attain their bounds asymptotically, but at three the ceiling is strictly below (5/3)(9/7)^2.

## Upper bound and exact loss

For base u∈U_n and k=0,…,3^r−1, expand at u+3^n k. A word contributes its probability times

    e(−kY/3^r) · G_w(u),   G_w(u)=ζ_w e(−uY/3^(n+r)) f(2^(−s_r)u mod 3^n),

where ζ_w is the product of the twist powers. For every word the vector G_w has squared norm E_n(f). Parseval in k gives the exact output energy

    3^r Σ_c μ_r(c)^2 ‖ E[G_w | Y≡c] ‖².

Hence the shortfall from the ceiling is exactly

    (3^r/2) Σ_c μ_r(c)^2 E[ ‖G_w−G_v‖² | Y_w≡Y_v≡c mod 3^r ],

for independent words. Thus it is conditional pairwise alignment, including the input shifted by its actual height, that a strict bound must control.

## Simultaneous sharpness

Take f(2^i)=z^i for 0≤i<n and zero otherwise on U_n. No wrap occurs among these n inputs. Let K=ceil(5r+√n). On base sites u=2^i, K≤i<n, all words of height s_r≤K have

    z^s_r f(2^(−s_r)u)=z^i.

Their phase at the base has an ordinary real representative of absolute argument (in turns) at most 2^n (1+3+⋯+3^(r−1))/3^(n+r) ≤ (2/3)^n/2. Thus the vector of word sums across c at this site differs from z^i μ_r by at most

    π(2/3)^n ‖μ_r‖₂ + 2 Pr(s_r>K)

in Euclidean norm. Since E[(3/2)^a]=3, the second term divided by ‖μ_r‖₂ is at most 2·3^(3r/2)(3/2)^(−K), using ‖μ_r‖₂≥3^(−r/2). It tends to zero. Keeping these n−K sites and their entire lift fibers gives energy at least (n−K)(1−o(1))T_r. The input has energy n. This also gives a positive fraction of the bound for r≤η n, η<1/5.

## How many previous steps help?

The **same** initial f works for every common-twist prefix. For m+r=o(n), put g=A_{n,m} f and continue another r steps. Then

    E_{n+m+r}(A_{n+m,r} g) / E_{n+m}(g) = (1+o(1)) T_{m+r}/T_m.

In particular it is ≥1−o(1), since the collision energies are increasing by refinement. No uniform contraction below one follows merely from being in the image of any fixed number of preceding transfers. This remains true for a growing sublinear history. It is not a claim that the actual seed approximates f.

The [Plasma L1159 statement and argument](https://github.com/plasma-ai/collatz/blob/356812b5f350b4c518d42897b2b8d17495ff7754/wiki/theory/models_computation/tao_power_rate/L1159_stationary_collision_growth/_proof.md) give a positive lower limit for the increments of T, using the cited fine-scale mixing input there. Under that input the worst block energy grows at least linearly, even with any fixed m recorded. The norm formula and noncontraction above require no mixing input. For the untwisted **actual** seed the primitive-level energy is T_n−T_(n−1) by subtracting imprimitive characters in Parseval. Thus forcing exponential decay of that entire raw energy would in any event be the wrong goal. A useful smaller target is a prescribed moving frequency bank or a bound for a fixed coefficient.

## Small exact replay

~~~python
from fractions import Fraction as F
d={0:F(1)}
for n in range(1,4):
    m=3**n; L=2*m//3; new={}
    for j in range(1,L+1):
        for x,v in d.items():
            y=(3*x+1)*pow(2,-j,m)%m
            new[y]=new.get(y,0)+v*F(1<<(L-j),(1<<L)-1)
    d=new
    print(n,m*sum(v**2 for v in d.values()))
~~~

The regrouping uses 2^L=1 modulo m, not a truncation.
