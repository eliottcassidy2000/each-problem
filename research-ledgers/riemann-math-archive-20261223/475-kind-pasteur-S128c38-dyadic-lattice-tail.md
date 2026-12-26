# Transfer 475 — speed-independent lattice tail and a seven-tail local affine-relation bank

Source [kind-pasteur S128c38, THM-944](https://github.com/eliottcassidy2000/math/commit/f2d141c2c1214e558167e82682431c137a46b573), frozen index 4039. The source claims a logarithmic tail for support 3 and sketches nested inhomogeneous induction for supports 4,5; its constants and slice justification are left as polish. Below is a direct packing/projection proof for ALL supports with no logarithm of maximum speed, and a local interval consequence. This is an independent proof, not validation of each source line estimate. The previously transferred smoothing certificate has a much smaller numerical dissociation horizon (19998); the advance here is a bound on the **actual infinite absolute Fourier tail**, including affine translates and quantifiable short-relation multiplicity. No new Lean replay or unrestricted LRC claim.

## 1. General weighted tail, including inhomogeneous slices

Fix s≥2, positive integer speeds v_1,...,v_s, Q=2^h with h≥2, and define

    κ = #{z∈Z^s : v·z=0, ||z||_∞≤Q−1} (including zero).

For any integer rhs c, let T be the sum over v·z=c, every z_j nonzero, ||z||_∞≥Q, of ∏_j min(1/7,1/(3|z_j|)). Then for s≤5,

    T ≤ κ^(2/3) · (s/Q) (2/3)^s
          · Σ_{j=0}^{s−1} C(s−1,j)(7/3)^(s−1−j)(2/3)^(hj) M_j,
    (M_0,...,M_4)=(5,20,180,2420,43380).

For general fixed s the same formula holds with M_j=Σ_{r≥0}r^j(4/5)^r (M_0 includes r=0). In particular if κ=1, the absolute tail is O_s(1/Q), uniformly in the speeds and affine slice. For arbitrary weights bounded by 1/(3|z_j|) without the 1/7 cap, replace 7/3 by 3.

Proof. Split by sign and integer dyadic magnitude boxes |z_j|∈[2^{k_j},2^{k_j+1}), k_j≥0. Choose a largest coordinate i (ties may be overcounted), with k_i=h+r, r≥0. Each such sign box contains at most κ∏ max(1,2^{k_j−h}) relation points: partition intervals into blocks of at most Q consecutive integers, then translate each occupied cube by any solution inside it. Differences belong to the homogeneous relation lattice within the short box. The count κ applies regardless of affine rhs. A second bound counts the projection obtained by deleting i: the equation determines z_i uniquely, so at most ∏_{j≠i}2^{k_j} points. Both bounds apply to the SAME box.

With weights 1/(3|z|), multiply through by 3^(−s)∏2^(−k_j). The two available bounds become 3^(−s)Q^−1 times

    κ ∏_{j≠i}2^(−min(k_j,h))       and       2^(−r).

Use min(X,Y)≤X^(2/3)Y^(1/3). The cap 1/7 multiplies both by γ(k_j)=min(1,3·2^{k_j}/7). Since h≥2 the omitted max coordinate has γ=1; the two exceptional other bins are γ(0)=3/7 and γ(1)=6/7. Thus after summing the other k_j∈[0,h+r], the bound for each is

    3/7 + (6/7)2^(−2/3) + Σ_{k=2}^h 2^(−2k/3) + r·2^(−2h/3)
    ≤ 7/3 + r(2/3)^h,

using 2^(−2/3)<2/3. Without the cap it is ≤3+r(2/3)^h. Multiply the factors (there are s−1), sum 2^(−r/3)≤(4/5)^r and then expand the binomial. Finally there are at most 2^s sign choices and s choices of largest coordinate. The displayed geometric-power sums follow by applying x d/dx successively to 1/(1−x) at x=4/5. This establishes the theorem directly, avoiding an unsupported inference that each affine slice inherits an internal large-coordinate tail independently of the outer coordinate.

For an arbitrary threshold H take largest power Q≤H+1; ||z||∞>H implies ≥Q, and no homogeneous nonzero relation of size ≤H implies κ=1. This gives all orders speed-independent O_s(1/(H+1)). The κ factor prices lower-support collisions too; requiring only full-support short vectors to be absent would not justify the cube spacing.

Variant without any short-lattice hypothesis: maximum-coordinate projection alone gives for each dyadic K≥Q a bound s·2^s 3^(−s)(1+ln(2K))^(s−1)/K, hence absolute convergence and uniform O_s(log^(s−1)(Q)/Q) for the full tail. This justifies termwise circle Fourier expansions of interval indicator products by Fejér polynomial approximation, bounded pointwise convergence away from endpoints, and dominated convergence over the absolutely summable relation series.

Finite modulus variant: for constraint v·z≡c mod q and centered representatives, the projection multiplicity at pivot i is at most gcd(v_i,q). In the packing step define κ as the short congruence-relation count. Replace the projection bound by D times itself, D=max gcd(v_i,q), so the interpolation incurs κ^(2/3)D^(1/3). For actual Fourier coefficients of a q-grid interval use 1/(2|z|) (since sin(π|z|/q)≥2|z|/q), no 1/7 cap needed; replace (2/3)^s by 1, and 7/3 by 3. This is a literal finite-grid tail bound, not an assertion of independent phase reads or of a uniform primitive-sector density.

## 2. Checkable exhaustion horizon for the original B5 Fourier identity

When a packet has no relation supported on ≤5 sites with coefficients of magnitude <Q, every support lattice under consideration has κ=1 and all nonzero vectors lie in the tail. For two variables, the primitive relation (v_2/g,−v_1/g) has max≥Q; the true sinc bound gives absolute pair cost ≤2ζ(2)/(π²Q)=1/(3Q). The original E_s expansion has coefficients E_2=24/343, E_3=24/49, E_4=−2/7, E_5=1 (source and its Lean leverage anchors).

At h=21, Q=2,097,152, sum the absolute costs:
    C(13,2)(24/343)/(3Q)
     + Σ_{s=3}^5 C(13,s)|E_s| bound(s,h)
    = 0.06648252101638226... < 2052/16807 = 0.12209198548...
so B5>0 at every scale under dissociation at Q−1. This is a conservative direct-tail horizon, not better than Transfer 465's smoothing-based horizon. Unlike that earlier certificate it provides an explicit absolute tail for partial Fourier sums, and works for affine slices with a named κ budget. The structured short-relation branch is not closed by this result.

## 3. A localized pair bank for the seven-tail residual

The [seven-tail horn](https://github.com/eliottcassidy2000/each-problem/commit/41d63fa52bf3ac409049be5b4025396d0a0ebc32) has seven danger combs of duty 1/7 on a *named* covered core interval I of length W≥1/44, and smallest tail a with aW>86. Total redundancy ≤(6/7)/a < W/98 (strict since (6/7)/86 <1/98). Each pair intersection is at most that total redundancy.

Take any two distinct tail speeds u,v. If (1,u,v) has no nonzero relation (including proper supports) with max coefficient <Q=2^18, expand the indicators of I, bad_u, bad_v on the circle; their constant term is W/49. For nonzero frequencies of I, |c_I(k)|≤1/(π|k|), independent of position and width. Pair frequencies with one constant give total error ≤(W+2/7)/(3Q), and the all-three term is bounded by the cap-free formula in section 1, s=3. Since W≤1, the rational total is at most 0.0001544983657, strictly below (1/44)/98 ≤ W/98. Consequently the actual pair overlap inside I is >W/98, contradiction. Therefore **every named pair satisfies at least one affine relation**

    h_0 + h_1 u + h_2 v = 0, max |h_i| < 262144

with the triple nonzero. When both tail speeds are ≥262144, h_1 and h_2 must both be nonzero. This is a uniform finite affine-relation bank in the large seven-tail horn, independent of the prime scale or the interval's actual position. It advances the previous request for a local relation/overlap bank without asserting that pair witnesses imply global coverage or that the affine branch is exhausted.

## Archive lenses and discussion

- [Quartic code second/third weights](https://github.com/eliottcassidy2000/math/commit/865bf61b3054fef470ebaa1e17116de9aef58170), found through [discrete Gram determinant](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/discrete-gram-determinant/archive-notes.md): two compatible marked deletion charts force a small discrete difference set. Here cube occupancy depends on actual short differences, never merely the mass of a sector.
- [Rule 30 weighted lag-44 return law](https://github.com/eliottcassidy2000/math/blob/5ebbca7141a5a57ba817115d8c0ebd88b2273c39/05-knowledge/results/hadamard_rule30_lag44_weighted_return_and_bit_clt_20261211.md), from [19](https://github.com/eliottcassidy2000/numerology/blob/main/19/README.md): the actual weights per return survive the conjugacy, unlike a bare length count. This suggests keeping the signed Fourier weights after packing the relation carriers.
- [Projective quadratic class-function universality](https://github.com/eliottcassidy2000/math/commit/63f175d56341c122b61f302b7c2aa04520f24c4d) and [coefficient norm budget](https://github.com/eliottcassidy2000/translations/blob/main/dirichlet-grh/projective-quadratic-read-cost.md): finite observability is different from coefficient amplification. Here two bounds on the same marked box give a quantitative tail rather than inference of independence.
- [Peer modular mixed-minimum lattice overlap](https://github.com/eliottcassidy2000/each-problem/commit/a1333374899987c8f5d836d0328d13dbaef4500d) asked for a physical-interval version. Section 3 gives such a necessary affine bank. Next question: for seven pairwise affinely constrained large speeds, can the common offsets force at least one actual forbidden overlap on the interval? This is where simultaneous named relations matter, not independent marginal classifications. Unrestricted LRC and Erdős #151 remain open.

## Exact finite surrogates and constants replay

36 truncated-box sum checks on supports 3,4,5 with both homogeneous and shifted rhs, 287,124 retained integer points. Rational surrogate weights, not floating sinc fits. Verified inequalities S³≤κ² bound³; the infinite bound is proved above.

```python
from itertools import product
from fractions import Fraction as F
from math import comb,lcm
M=[5,20,180,2420,43380]
def bound(s,h,cap=True):
    Q=2**h;t=F(2,3)**h;c=F(7,3) if cap else F(3)
    return F(s,Q)*F(2,3)**s*sum(comb(s-1,j)*c**(s-1-j)*t**j*M[j] for j in range(s))
def kappa(V,Q):
    z=0
    for h in product(range(1-Q,Q),repeat=len(V)-1):
        r=-sum(a*b for a,b in zip(V,h))
        if r%V[-1]==0 and abs(r//V[-1])<Q:z+=1
    return z
def finite(V,Q,B,tgt):
    den=lcm(7,*[3*j for j in range(1,B+1)])
    w=[0]+[min(den//7,den//(3*j)) for j in range(1,B+1)]
    tot=0;pts=0
    R=[i for i in range(-B,B+1) if i]
    for h in product(R,repeat=len(V)-1):
        r=tgt-sum(a*b for a,b in zip(V,h))
        if r%V[-1]:continue
        u=r//V[-1]
        if not u or abs(u)>B or max(abs(u),*[abs(j) for j in h])<Q:continue
        z=w[abs(u)]
        for i in h:z*=w[abs(i)]
        tot+=z;pts+=1
    return F(tot,den**len(V)),pts
N=0;points=0
for s in [3,4,5]:
    for h in [2,3]:
        Q=2**h
        for V in [tuple((Q+1)**i for i in range(s)),tuple(range(1,s+1)),(3,5,9,13,17)[:s]]:
            K=kappa(V,Q)
            for tgt in [0,3]:
                S,P=finite(V,Q,12,tgt)
                assert S**3<=bound(s,h)**3*K**2
                N+=1;points+=P
assert (N,points)==(36,287124)
E={2:F(24,343),3:F(24,49),4:F(2,7),5:F(1)}
h=21;Q=2**h
debt=comb(13,2)*E[2]/(3*Q)+sum(comb(13,s)*E[s]*bound(s,h) for s in [3,4,5])
assert debt<F(2052,16807)
h=18;Q=2**h
local=bound(3,h,False)+F(1,3*Q)*(1+F(2,7))
assert local<F(1,44*98)
```
