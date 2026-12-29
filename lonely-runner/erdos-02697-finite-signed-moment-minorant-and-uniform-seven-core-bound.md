# KPS July 1 S5: a real finite moment minorant and uniform seven-core bound

[Source](https://github.com/eliottcassidy2000/math/commit/26262a50bdf53976393634b462b798e5358ad01f). The pushforward moment identity is correct. The two-rung claimed reduction to inf μ>6^{-r} is not: (N,N+1) is coprime yet has a fixed frequency difference 1; (184,186) has gcd 2, not >=92. The higher product of centered factors misses mixed terms (see [S4 correction](https://github.com/eliottcassidy2000/each-problem/commit/e725c273dd857226084c4e2b52a990918e14b1c8)). Neither random searches nor asserted smaller-runner conjectures prove the claimed infimum. Here are three rigorous replacements.

## 1. An explicit uniform seven-core measure bound

For any seven distinct positive integer speeds C and h=1/14, each danger set D_i has measure 1/7. For any spanning tree T on the seven labels, pointwise
1[union of D_i] <= Σ_i 1[D_i]−Σ_{ij∈T}1[D_i∩D_j].
Indeed the induced subgraph on the danger labels is a forest with at most count−1 edges if nonempty. The exact pair covariance from S4 gives |D_i∩D_j| >= 1/49−6/637=1/91. Consequently
|L_C| >= 6/91,
for *every* seven-speed core without any speed cap or assumption of LRC. This proves the source's proposed r=6 measure threshold 6^{-6}, but that threshold alone does not imply arbitrary far-comb survival.

Now impose max C<=182 as in the source. The number K of positive-length safe intervals is at most the total number of safe-arc starts Σ C <=1253, since each component begins at an input safe-arc start. By the sharp one-comb discrepancy, any six further speeds each >=97735 leave positive total safe measure: W_min > 6rK/[7(7−r)|L_C|] <= 78·1253=97734. If C contains 1, K<=1078, so W_min>=84085 suffices. This is a uniform infinite-height closure for all seven-core choices; the mixed finite region remains open. We make no larger claim.

More generally for any r<=6, normalized far pattern Q=∩ safe(a_i), g=gcd(W_i), P=|Q|>=1−r/7. Its centered primitive has range <=P(1−P), hence on L_C,
|L_C ∩ {t:gt∈Q}| >= P(|L_C|−(1−P)K/g).
In particular g>rK/(7|L_C|) suffices uniformly in reduced pattern a. Large common factors help, small common factors do not establish closure.

## 2. Finite polynomial moment minorant (all r, not just <=6)

Let p_s(t)=sin^{2s}(πt), and q_s=20^{-s}. Since sin²(π/14)<1/20, p_s<=q_s throughout danger. One proof of the rational bound uses π<22/7, monotonicity of sine on [0,π/2], and the alternating Taylor bound sin x<=x−x³/6+x⁵/120 at x=11/49; its square is strictly below 1/20 by integer arithmetic. All other factors lie in [0,1], so
1[safe cube] >= ∏ p_s(t_i)−q_s
pointwise, and positivity of the integral certifies strict safety (the endpoints are finite). This is a concrete, finite trigonometric minorant, no divergent Fourier series and no unproved moment/SOS truncation.

The coefficients are indexed by −s<=k<=s:
p_s(t)=Σ_k (−1)^k b_k e^{2πikt}, b_k=4^{-s} binom(2s,s+k), Σb_k=1.
Let a_s=b_0. For the core μ and far W, exact integral of the minorant is
Σ_{k∈[-s,s]^r} (−1)^{Σk_i} (∏ b_{k_i}) hat(1_L)(−k·W)−q_s μ.
The contribution at k=0 is (a_s^r−q_s)μ; all other terms retain the named relation. Let R>=1, and let N_- denote total b-product weight of nonzero k with k·W=0 and odd Σk_i. Let N_near denote total b-product weight with 0<|k·W|<R. Then using |hat(1_L)(m)|<=min(μ,K/(π|m|)) for m nonzero gives the following simple sufficient test:
(a_s^r−q_s−N_-−N_near) μ > K/(πR).
Positive exact-zero relations were discarded, so this is conservative. The exact moment formula often does better. Crucially N_- sees actual signed resonance, not gcd. The following small s give strictly positive margins (decimal shown for convenience):
r=1: s=1, margin≈0.45
r=2: s=1, margin≈0.2
r=3: s=1, margin≈0.075
r=4: s=2, margin≈0.017275390625
r=5: s=2, margin≈0.0049157714843749995
r=6: s=3, margin≈0.0008063225746154785
r=7: s=3, margin≈0.00016603830456733703
r=8: s=4, margin≈0.000025001048840733043
r=9: s=5, margin≈0.0000029980889205264748
r=10: s=5, margin≈5.02215242160812e-7
r=11: s=6, margin≈6.136463412916056e-8
r=12: s=7, margin≈6.355953480061722e-9
r=13: s=7, margin≈7.137989711652728e-10

For the full circle there is no nonzero-frequency contribution. Therefore any putative 13-speed counterexample to strict clearance >1/14 must have an odd-sum integer relation W·k=0 with |k_i|<=7; more quantitatively its total weight N_- must be >= (binom(14,7)/4^7)^13−20^{-7}≈7.138e−10. This is an explicit weighted finite necessary obstruction (NOT sufficient). It includes tight sets where equality holds; no unrestricted conclusion follows. All reduced odd speeds automatically have no such odd-sum relation, which agrees with the direct witness t=1/2.

The exact full-circle certificate can be computed with integer convolution: 4^{sr} times the integral is the central coefficient of ∏ (1−z^{W_i})^s(1−z^{-W_i})^s, or equivalently the sum of squared coefficients of ∏(1−z^{W_i})^s. This is the actual collision read, not a bit-count approximation. The elementary minorant is weak on ordinary mixed boards: with s=7 it certifies the 13 odd AP and not the ordinary AP; none of 12 sampled mixed 13-sets below 182 passed. Failures are certificate failures, not LRC counterexamples. The value here is a necessary signed-relation gate and a rigorous finite moment template for optimizing better polynomials.

## 3. A qualitative compactness equivalence

For fixed k and fixed h∈(0,1/2), strict LRC at h for EVERY distinct positive integer k-tuple is equivalent to a strictly positive UNIFORM lower bound of the safe measure at h. (This is qualitative, not the numerical 6^{-r} claim.) The reverse direction is immediate. For the forward direction, suppose a sequence of tuple Haar pushforwards has safe measures tending to zero. Diagonalize over integer frequency vectors so that for each k-dimensional frequency m, 1[m·W=0] is eventually constant. The limit annihilator Λ is a saturated subgroup of Z^k: if d m∈Λ, then m·W=0 eventually. The measures weakly converge to Haar on the connected subtorus Λ^⊥ by trigonometric polynomial density. None of e_i, e_i±e_j belongs to Λ, since the original speeds were nonzero, positive and distinct. Thus the rational tangent space of that torus is contained in none of the finitely many hyperplanes x_i=0 or x_i=±x_j. Choose an integral tangent vector outside them; its coordinate absolute values are positive distinct integers. By strict LRC at h its one-parameter circle meets the open safe cube. The open intersection with the subtorus has positive Haar measure; Portmanteau contradicts convergence to zero. This proves the equivalence but does not establish the premise for the unresolved k.

## Integer replay
```python
from math import comb
from fractions import Fraction as F
x=F(11,49)
assert (x-x**3/6+x**5/120)**2 < F(1,20)
for r,s in [[1,1],[2,1],[3,1],[4,2],[5,2],[6,3],[7,3],[8,4],[9,5],[10,5],[11,6],[12,7],[13,7]]:
    assert F(comb(2*s,s),4**s)**r > F(1,20)**s
def moment(W,s):
    a=[1]
    for w in W:
        b=[0]*(len(a)+2*s*w)
        c=[(-1)**abs(k)*comb(2*s,s+k) for k in range(-s,s+1)]
        for i,x in enumerate(a):
            if x:
                for j,y in enumerate(c):b[i+j*w]+=x*y
        a=b
    return a[len(a)//2],4**(s*len(W))
assert moment([1,2,3,4],2)==(226,65536)
assert moment([1,3,5,7],2)==(2802,65536)
assert moment([1,2,3,4,5,6],3)==(95420,68719476736)
assert moment([1,3,5,7,9,11],3)==(1307139114,68719476736)
assert moment([1,2,3,4,5,6,7],3)==(346530,4398046511104)
assert moment([1,3,5,7,9,11,13],3)==(66442989176,4398046511104)
assert moment([1,2,3,4,5,6,7,8,9,10,11,12,13],7)==(121398707933638124333408,6129982163463555433433388108601236734474956488734408704)
assert moment([1,3,5,7,9,11,13,15,17,19,21,23,25],7)==(24110042293551957925001830040777944764853571690269864,6129982163463555433433388108601236734474956488734408704)
for W in [[16,33,37,42,51,52,65,103,112,113,120,137,150],[28,41,47,55,60,79,82,86,87,116,130,153,180],[6,15,16,25,45,93,105,106,116,125,150,167,172],[3,34,37,66,69,77,100,131,134,136,150,165,170],[3,5,19,56,60,66,111,119,130,140,141,146,165],[10,25,26,34,41,57,90,118,129,139,143,146,148],[2,27,31,56,65,120,121,127,160,166,169,175,176],[10,21,28,30,51,58,83,102,128,135,141,155,165],[1,12,27,45,47,50,75,94,115,118,138,154,162],[7,18,46,60,63,65,103,104,108,135,150,170,177],[16,29,33,35,50,56,66,75,78,123,153,168,181],[5,23,26,35,56,72,75,82,96,101,105,142,172]]:
    n,d=moment(W,7)
    assert n*20**7<=d
assert 78*sum(range(176,183))==97734
assert 78*(1+sum(range(177,183)))==84084
```

Archive lenses: [notched Fejér BSD guard](https://github.com/eliottcassidy2000/math/commit/2022ffc4b7556cea1500b71b98e1152ee90548f4), [prime-power signed Fourier Gram](https://github.com/eliottcassidy2000/math/commit/b3bf5009abdc9fbddfa65e043477f5beb375a532), [Pascal tower and Gilbreath/Kummer](https://github.com/eliottcassidy2000/math/commit/37bf82ebfd01b523826de064c4ad3edd3af6c8bb). The peer [Toeplitz collar determinant](https://github.com/eliottcassidy2000/each-problem/commit/a0ebb27dd2a7354e933c06ce4d02b57080f1a083) illustrates why a finite moment test must retain physical widths rather than only rank/atom count. The compactness equivalence keeps the actual torus annihilator; the tree certificate keeps intersection labels; the polynomial keeps exact signed zero-sum collisions.
