# Transfer 347 — a rank-one modular projection law for the incoherent resonant spectrum

Source [death-star S19](https://github.com/eliottcassidy2000/math/commit/1f0971b9c8b8a2f0db5ddb0660111377921078d6), [THM-889](https://github.com/eliottcassidy2000/math/blob/8489cdea5934e259b9b0eebd9bb30db849a1e101/01-canon/theorems/THM-889-compact-core-resonant-mode-law.md). The independent-limit constants A*=360/7^5, B*=120/7^5 were exact; the full resonant asymptotics were experimental. Subsequent [THM-890](https://github.com/eliottcassidy2000/math/blob/8489cdea5934e259b9b0eebd9bb30db849a1e101/01-canon/theorems/THM-890-relation-lattice-rate-theorem.md) supplied an exact finite *owner* relation expansion and per-instance weight bound. A short-relation exclusion alone still needs control of the total omitted mass to imply uniform convergence. Here we bypass owner and collision bookkeeping using the **full physical carrier** with a positive bandwidth-limited approximation. This gives an explicit rate from just a marked relation exclusion, and the whole positive-mode weighted energy, not only a named Fourier peak. This is not a general LRC proof or an assertion about arbitrary compact-core criteria.

## 1. Uniform phase approximation without losing the literal total endpoint sum

Let v=(v_1,...,v_6) be the six positive integer speeds, anchor 0, and G_s(y) on T^6 the indicator that the seven section labels (anchor 0 and floor(7 y_i)) occupy exactly Z_7 minus {s}, s=1,...,6. The actual circle carrier is F_v(x)=G_s(vx). Denote its signed endpoint transform S_v(n), with e(x)=exp(2 pi i x) and positive Fourier convention. Then S_v(n)=-2 pi i n Fourier(F_v)(n) by integration by parts.

For m>=2 set H=2m-2, and convolve G_s in every coordinate with the normalized nonnegative Jackson kernel

    J_m(t) = (sin(pi m t)/sin(pi t))^4 / ((2m^3+m)/3).

It has integral one, degree H, mean circular distance <=3/(4m). To verify the normalizer expand the squared Dirichlet modulus with the triangular coefficients m-|j| and sum their squares. For the first moment use |sin(pi t)|>=2||t|| and the elementary maximum m for the Dirichlet modulus. The integral numerator is bounded by 2 int_0^{1/(2m)} t m^4 dt + 2 int_{1/(2m)}^{1/2} t/(16t^4) dt < m²/2, while the denominator is >=2m³/3.

Write P=G_s*J_m^{tensor6}, so 0<=P<=1 and frequencies have supnorm<=H. At any y the indicator changes under a shift z only when some section changes. For each coordinate marginal uniform on the circle, probability of a section change under shift z_i is bounded by min(1,7||z_i||), because each of the seven section walls contributes at most ||z_i||. Thus

    ||G_s(vx)-P(vx)||_{L1(dx)} <= 42 E||z|| <= 63/(2m) =: delta,
    ||G_s-P||_{L1(T^6)} <= delta.

The bound is uniform in v since each coordinate v_i x is uniform Haar. (The factor seven is important for the whole section alphabet; a two-endpoint estimate for a single indicator should not be substituted here.) No collision conventions occur because we integrate the carrier itself. Use min(1,delta) if desired.

## 2. All marked resonant directions have a finite rate

For any integer n, if there is exactly one k with ||k||_infty<=H and k·v=n, then Fourier(P(vx))(n)=Fourier(P)(k). Applying the two L1 bounds gives

    |Fourier(F_v)(n)-Fourier(G_s)(k)| <= 2 delta.

If there is no such k the first coefficient is <=delta in magnitude. In particular if the shortest nonzero exact homogeneous relation k·v=0 has supnorm > H+|a| and 0<|a|<=H, then n=a v_i has the unique k=a e_i. (A difference from that vector would be a forbidden relation.) This gives a direct quantitative version of the *total* S law, not just the owner contribution.

For the i-th coordinate with section p, the conditional Haar mean g(p) is 120/7^5 if p=0, zero if p=s, and 480/7^5 otherwise. This follows by counting words on the other five section coordinates: anchor plus owner need five missing labels at p=0 (5!), or four missing labels at p not in {0,s} (2*5!+4*5!/2). For a nonzero a, integrate the exponential over each section of length 1/7 to obtain

    | S_v(a v_i)/v_i - (1-e(a/7))*sum_{p=0}^6 g(p)e(ap/7) |
         <= 4 pi |a| delta.

The right side tends to zero if the relation height tends to infinity. The formula includes a divisible by seven, where the leading term is zero; for a not divisible by seven the sum agrees with THM-889's m-hat. No independence of physical owner words is assumed. For off-bank n=O(max v), the same k-free estimate gives |S_v(n)|<=2 pi |n| delta, without relying on a count of near relations. High frequencies outside this regime are not given a uniform unweighted bound by this estimate.

## 3. Exact weighted-energy transfer for one modular relation line

Let w>0, integer vector r with r·v=w. Assume the following **rank-one short modular fiber**:

    {k: ||k||_infty<=H, w divides k·v}
         = {ell r: ||ell r||_infty<=H}.

Define g_v(t) as the pushforward density of F_v under t=w x mod1, and g_r(t)=conditional Haar mean of G_s on T^6 given r·y=t mod1. Both are [0,1]-valued; the latter exists equally for a nonprimitive r. The same two pushforwards of the smoothed polynomial P coincide EXACTLY, since their ell-th Fourier coefficients both select k=ell r (or nothing), including ell=0. Conditional expectations contract L1, so ||g_v-g_r||_1<=2 delta. Using |g_v+g_r-Eg_v-Eg_r|<=2 in the difference of their variances gives

    |Var(g_v)-Var(g_r)| <= 4 delta.

As in [Transfer 346](https://github.com/eliottcassidy2000/each-problem/commit/414c70a8ac7558d7bec1edfabb9c8a12043228db), the positive-mode Q_v(w)=sum_{ell>=1}|S_v(ell w)|²/ell² =2 pi² w² Var(g_v), by Parseval. Therefore

    |Q_v(w)/(2 pi² w²) - Var(g_r)| <= 4 delta.

All harmonic modes are controlled in this one inequality, rather than truncating at a chosen ell. If the modular fiber contains only zero, the smoothed pushforward is constant and Var(g_v)<=delta (since |g_v-E P|²<=|g_v-E P|). This is the quantitative nonresonant estimate in the explicitly excluded short modular band; if w is comparable to max v it gives O(Vmax²/H), not automatically O(Vmax).

A sufficient condition for the rank-one exclusion is a shortest homogeneous relation height exceeding H(1+6(max v)||r||_infty/w): whenever k·v=ell w in the cube, |ell|<=6H max v/w, so k-ell r lies in that excluded larger cube. The exact modular condition can be weaker and is preferable for small w.

## 4. Exact single and double direction variances

The independent one-coordinate variance is 259200/7^11 for all s; mean 360/7^5. For a pair of coordinates let A(p,q) be the number of completions of the remaining four sections. It vanishes if p=s or q=s, or {0,p,q} has size one. Otherwise A=24 for size two and A=108 for size three, by elementary inclusion-exclusion. Exhaustive enumeration of all seven^4 completions confirms these values.

For r=e_i-e_j, g_r is the linear spline with knot k/7 value (1/7^5) sum_{p-q=k mod7} A(p,q). For r=e_i+e_j it is the spline with knot value (1/7^5) sum_{p+q=k-1 mod7} A(p,q), since the two fractional parts complement at the knot. Between knots the lengths of the pair-section overlaps are affine and thus their marginals interpolate exactly. Integrating squares by (u²+uv+v²)/21 for each adjacent knot pair gives the rational variances:

 s       1,6             2,5             3,4
 diff    36624/7^11      50736/7^11      53088/7^11
 sum     39744/7^11      20928/7^11      30144/7^11

A two-leg resonance is not independent of the anchor; sum and difference even have different s-dependences. These are positive, so any clean adjunctions following these directions and the rank-one condition have a quadratic energy of a computable different size. No uniform bound on the energy for *all* w is asserted.

## 5. Infinite clean two-leg family, even with growing exact relation height

Let R run through positive multiples of 42 with R>=42, set d_i=10+i (i=0,...,5), u=d_0+d_1=21, and take

    B = 7 R^6 prod_{i=0}^5 |u R^i - d_i(1+R)|,
    v_i = d_i B + R^i,
    w = v_0+v_1 = 21 B + 1+R.

The six speeds are distinct, comparable (max/min tends to 15/10), and w>max v. The least nonzero exact homogeneous relation has height >(R-1)/2: a relation in that cube first forces sum d_i k_i=0 because B dominates the sum of low powers, then the balanced base-R expansion sum k_i R^i=0 forces every k_i=0 (reduce successively mod R). With H the largest even integer <=floor((R-1)/14), one has 7H<=(R-1)/2, so the rank-one condition holds for r=e_0+e_1 using w>max v. Also gcd(w,7 lcm v)=1: a common prime of w and v_i divides u R^i-d_i(1+R), hence divides B, then divides 1+R. But for such a prime the expression reduces to u(-1)^i, impossible because R is divisible by u and the prime divides 1+R. The separate prime 7 is avoided since both R and B are divisible by 7.

Consequently for s=1 the clean frame has

    Q_s(w)/(2 pi² w²) -> 39744/7^11

with explicit O(1/H) error, although there is no bounded-height exact homogeneous relation among the speeds. This example is close to a dilated rational tuple in a *metric* sense: it does NOT refute a stronger incoherence hypothesis excluding short approximate relations or explicitly routing two-leg adjunctions. It proves that exact relation height alone among the original speeds cannot discard a two-leg w resonance. The modular fiber must include the added speed. The construction is much larger than needed for an existence example; no optimized height is claimed.

## Three archive lenses and cross-workflow

- [Degree-57 Moore local projector commutator spectrum](https://github.com/eliottcassidy2000/math/blob/0ec78826e5c3a29144f25ef270024598530b0981/research/moore57-local-projector-full-commutator-spectrum.md): a projection with a hidden nilpotent rank cannot be replaced by its spectral radius. Here the full character fiber, not just the norm of one peak, is the projector. Could a modular fiber observer be added as an integral comparison without losing those marked directions?
- [Tall automorphism-tower sixth-power tensor height](https://github.com/eliottcassidy2000/math/blob/0ec78826e5c3a29144f25ef270024598530b0981/research/automorphism-tower-e3-tall-sixth-power-tensor-height.md): the surviving central order needs the intrinsic tensor rather than a numerical projection. Here the augmented rank-one line specifies the surviving observer; can an inverse-semigroup transfer keep the relation line through a tower?
- [Noncoprime dial saturation and robust prime fan](https://github.com/eliottcassidy2000/math/blob/0ec78826e5c3a29144f25ef270024598530b0981/hardy_crypto_notes_142_191_noncoprime_dial_saturation_robust_prime_fan_20261223.md): pairwise CRT compatibility and positivity differ. Here the exact residue fiber gives compatible Fourier modes but only the positive Jackson approximation controls the omitted joint mass. Can a mixed-rank family use a positive projector with an explicit higher-rank bound?

The [abstract-structures signed local Gram track](https://github.com/eliottcassidy2000/abstract-structures/blob/main/tracks/ramanujan-local-gram.md) separates a finite local certificate from global temperedness; our local positivity and exact projection likewise do not establish global LRC. The [translations proper-coset cover](https://github.com/eliottcassidy2000/translations/blob/main/dirichlet-grh/elementary-abelian-minimal-proper-coset-cover.md) literally describes the annihilator of a quotient, corresponding here to k·v=ell w. The [numerology 21 record](https://github.com/eliottcassidy2000/numerology/blob/main/21/README.md) is an echo: our 21 is a sum of two marked leading coefficients, not a modular level or Golay count. The peer's [named run Poisson law](https://github.com/eliottcassidy2000/each-problem/commit/a9d23cd6112a2c55c249e578b248ba6c428fcea3) similarly distinguishes an exact low-order named law from controlling moving observables; the positive kernel here supplies a uniform projection error without a fixed-degree extrapolation.

## Replay

294 exact pair-section completion panels, the spline moment table, 7 clean huge-integer family cases and 134,003 short modular fiber vector checks. The theorem itself is analytical and uses the elementary positive kernel calculation above.

```python
from fractions import Fraction as F
from itertools import product
from math import gcd
def N(s,p,q):
    if s in (p,q):return 0
    return [0,0,24,108][len({0,p,q})]
for s in range(1,7):
    A=[[N(s,p,q) for q in range(7)] for p in range(7)]
    # independent completion counts direct enumeration
    actual=[[0]*7 for _ in range(7)]
    for p,q in product(range(7),repeat=2):
        actual[p][q]=sum(({0,p,q,*xs}==set(range(7))-{s}) for xs in product(range(7),repeat=4))
    assert actual==A
    B=[sum(A[p]) for p in range(7)]
    assert B==[120 if p==0 else 0 if p==s else 480 for p in range(7)]
    mu=F(sum(B),7**6)
    var1=sum((F(x,7**5)-mu)**2 for x in B)/7
    print('s',s,'mean',mu,'single',var1,'normalized numerator',var1*7**11)
    for sign in [-1,1]:
        seq=[sum(A[p][q] for p,q in product(range(7),repeat=2) if (p+sign*q)%7==(k-(sign==1))%7) for k in range(7)]
        vals=[F(x,7**5) for x in seq]
        assert sum(vals)/7==mu
        var=sum((a*a+a*b+b*b)/21 for a,b in zip(vals,vals[1:]+vals[:1]))-mu**2
        print('sign',sign,'sequence',seq,'variance',var,'num over 3*7^11',var*3*7**11)
from math import prod,lcm
for R in [42,84,126,210,420,840,1680]:
    d=list(range(10,16));u=d[0]+d[1]
    B=R**6*7*prod(abs(u*R**i-d[i]*(1+R)) for i in range(6))
    v=[d[i]*B+R**i for i in range(6)];w=v[0]+v[1]
    H=(R-1)//14
    assert w>max(v) and gcd(w,7*lcm(*v))==1 and 7*H<=(R-1)//2
    print('clean',R,'H',H,'size digits',len(str(max(v))))
# check rank-one short fiber physically at small R,H using direct cube.
for R,H in [(16,1),(32,2),(48,3)]:
    v=[(10+i)*R**6+R**i for i in range(6)]
    w=v[0]+v[1]
    for ks in product(range(-H,H+1),repeat=6):
        if sum(k*e for k,e in zip(ks,v))%w==0:
            assert ks[0]==ks[1] and all(k==0 for k in ks[2:])
print('rank-one modular bank: 729 + 15625 + 117649 = 134003 checks')

```
