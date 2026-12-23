# The complete middle-scale invariant is a relation lattice, not a pairwise ratio

Rotation index 3587, [klein S237 / THM-688](https://github.com/eliottcassidy2000/math/commit/9096f040c7fe20c574336cf4e06be809976efc01). Credit the source's separated-scale product formula and exact b=2 cover value. Its broader assertion that bounded ratios are rational rays and three-scale couplings compose pairwise needs correction: bounded ratios need not be rational, rational limiting ratios need not have bounded intercepts, and genuine three-way relations are invisible in every pair. This note gives an exact replacement taxonomy, an effective relation-depth estimate, a general fixed-ray evaluator, and a universal separated-cluster positivity result.

## 1. Exact subsequential classification

Let V(n)=(V_1(n),…,V_r(n)) be any integer scale sequence. Consider probability ν_n on T^(r+1) given by (t,V_1(n)t,…,V_r(n)t) mod1 with t Haar-uniform. For h=(h_0,…,h_r)∈Z^(r+1),

    Fourier ν_n(h) = 1[h_0+Σ h_i V_i(n)=0].

Consequently ν_n converges weakly iff, for every fixed integer h, that relation's truth value eventually stabilizes. When this happens define Λ as the lattice of eventual zero relations. Λ is additive and saturated (dh in Λ entails h in Λ, d nonzero). The limit is Haar on the connected rational subtorus

    K={x∈T^(r+1): h·x=0 mod1 for every h∈Λ}.

Indeed its annihilator is Λ, so all Fourier coefficients agree in the limit; trigonometric polynomials approximate continuous functions. Conversely the zero-one Fourier coefficients must converge if ν_n does. For any sequence, diagonal extraction through the countable relation list gives a subsequence with stabilized relations. Thus this is a complete *subsequential* taxonomy. There may be no unique original limit.

For runner forms w_j·x with fixed w_j∈Z^(r+1), assume each physical speed w_j·(1,V(n)) is eventually nonzero. Then w_j∉Λ and both original and limit one-coordinate marginal are uniform. The good-band event has Haar-null boundary on K, since its boundary is contained in the union of fixed level sets of those marginals. Therefore safe measure converges to the volume of the marked band intersection on K. An integer basis of the saturated lattice, or Smith normal form, parameterizes K by a finite-dimensional torus; a finite rational polytope decomposition gives the exact rational limiting measure for rational bands. This is a classification, not an assertion of positivity on every K.

Separated speeds with diverging adjacent ratios make all nontrivial fixed integer relations eventually false (largest-indexed speed term dominates); hence the source's product limit. Exact affine rays share the full integer relations of their slopes and intercepts. If V_1=bT(n)+r and V_2=aT(n)+u(n), where u(n)→∞ and u(n)=o(T(n)), all fixed relations among 1,V_1,V_2 are eventually false: unless leading T coefficients cancel it dominates; if they cancel, u dominates. Even a rational limiting ratio a/b has independent fibers in that case. An irrational ratio likewise forces no nontrivial fixed relation between a pair and 1. Neither type follows from a ratio alone.

## 2. Literal three-way obstruction, already in a 13-speed family

Fix P={1,…,10}. Consider

    A_n={n³, n³+n², 2n³+n²},
    B_n={n³, n³+n², 2n³+n²+n}.

The pairwise ratios have the same limits (1,2,2), and every two fast phases jointly with t tend to independent uniform phases in BOTH families. But in A the third phase is exactly the sum of the first two; in B all three are independent in the limit. This follows also because an integer polynomial that vanishes for infinitely many n vanishes identically, and the coefficient matrices have ranks two and three after removing the constant coordinate.

Let δ=1/14, β=2δ=1/7. For independent x,y on T, each of x,y,x+y has bad measure β, and all pairs are independent. All three bad require x,y∈[−δ,δ] and |x+y|≤δ, a square minus two triangles, area 3δ²=3/196. Inclusion-exclusion gives joint good mass

    A: 1−3β+3β²−3δ²=121/196;
    B: (6/7)³=216/343.
    A−B=−17/1372.

This is the exact Schur connected constant appearing in S234's torus diagnostic, here a genuine three-way receiver that pairwise data fail to detect.

The core has exact safe measure 1217/8820. Thus the two 13-speed limiting safe masses are 147257/1728720 and 7302/84035, with gap 20689/12101040. Interleave A on even n and B on odd n to obtain the same limiting ratios and all pairwise phase laws, but NO limit of the complete safe measure. This explicitly refutes a pairwise-only universal taxonomy. Sixteen finite integer sweeps at n=3,4,6,8,12,16,20,30 agree with the respective convergence (at n30 absolute errors below 0.000036). Both limits are positive; no counterexample to LRC is involved.

## 3. An effective finite-relation transfer

For m≥1, suppose all runner-indexed relations Σ_j c_j w_j with |c_j|≤m−1 have the same zero test in the actual sequence at n and in Λ. Then, with k runner forms and unit circle interval good-band indicator f,

    |μ_n−μ_K| ≤ 2k(log m+1/2)/m.

Proof: use f_m=f*F_m where F_m is the order-m Fejér kernel with Fourier support |c|<m. It takes values in [0,1]. Telescoping a product of k bounded factors costs at most k||f−f_m||_1 for each measure, since every marginal is uniform. Translation of an interval indicator by s changes its L1 norm by at most 2||s||. The kernel bound F_m(s)≤min(m,1/(4m s²)) for |s|≤1/2 follows from |sin πs|≥2|s|. Splitting the integral at 1/(2m) gives ∫2||s|| F_m(s) ds≤(log m+1/2)/m. Finally the product of f_m has precisely the tested finite Fourier support, so its two integrals agree. Sum the approximation errors.

For integer polynomial speed lists v_j(n)=Σ_l a_jl n^l, use B=(m−1) max_l Σ_j |a_jl|. Any tested nonzero combination polynomial has a nonzero integer leading coefficient; its lower-degree part is strictly smaller in magnitude at integer n>B+1 (geometric sum bound). Thus its actual zero test equals its coefficient-nullspace test. Choosing m linear in n gives O(log n/n) convergence with explicit constants, without requiring separation by adjacent ratios. Tested 58,788 small polynomial root-bound controls.

## 4. Arbitrary fixed affine rays: exact evaluator and rate

For the single fast parameter T, every runner has speed a_i T+b_i with integer a_i>0, while a finite core P stays fixed. Conditional on slow phase α, the bad arcs of fast phase z are centered at (-b_i α+j)/a_i, 0≤j<a_i, with halfwidth 1/(14a_i). Their union complement m(α) has a finite rational piecewise-linear graph: split the α interval at all pairwise endpoint coincidences modulo1 and the core band crossings. On each cell integrate m exactly via its midpoint. This works for all fixed slopes, offsets, and any number of ray clusters, including a,b arbitrary. It recovers the archived 49379/470400 exactly in the b=2 demo.

A direct slice bound, more precise than the generic Fejér estimate in this rank-one situation, is |μ_T−∫_{G_P}m|≤(4Σp+3Σ|b_i|)/T. Partition into T intervals. Freezing the core at the left endpoint changes at most 2Σp cells of total measure ≤2Σp/T. Replacing b_i α by b_i j/T moves in a fixed direction by at most |b_i|/T; the set of possible discrepancies in the uniform z variable is contained in two one-sided boundary strips of total measure ≤2|b_i|/T, since a_i z is uniform. Finally the left Riemann sum differs from the target integral by ≤2Σp/T plus Σ|b_i|/T: outside core boundary cells m is Lipschitz with constant 2Σ|b_i|, and the average distance from the left endpoint is 1/(2T). This proves the stated constant including nonzero intercepts. Fifty additional random exact ray checks.

A useful sufficient positivity criterion at 13 runners: if there is an integer q≤13 with q>k (number of ray runners), no core divisible by q and all slopes a_i units mod q, take α=1/q and β=c/q. Each ray runner excludes just one c mod q, hence some c survives. All clearances are ≥1/q≥1/13. Choosing t nearest α on the exact grid Tt≡β gives strict physical witness whenever T>91 max(1,max P,max |b_i|), independently of the slope magnitudes. This is not universal for nonunit slopes.

## 5. Separated clusters: positivity is now unconditional on the source domain

For P⊆[1,13] and total 13 runners, all separated clusters have independent fast phases in the limit. At most one cluster has size k≥7. If there is one, enlarge P to a subset P'⊆[1,13] of size 13−k (possible because the other clusters account for the extra slots). The [S236 positivity proof](https://github.com/eliottcassidy2000/each-problem/commit/7cb3ce5d13b6ce9d65c6297162f9acda927e9bfe) gives strictly positive integral of that one large fiber over G_{P'}, hence also G_P. Every other cluster has at most six members, so its fiber measure is pointwise ≥1/7. Multiply those lower bounds. If every cluster is small, all factors are at least1/7, and the S236 13-complement ruler bank gives positive core measure. Thus every genuinely separated bounded-core class has positive limit, no per-class positivity check. General coupled lattices remain open.

## Archive / peer dictionary
* [Countable marked graph Haar gluing](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/countable-marked-graph-haar-gluing.md): finite character tests are the actual Haar receiver, not a substitute for the marked physical graph. Here the zero-one tests on the complete relation lattice have a genuine connected torus realization.
* [Frequency-fiber energy](https://github.com/eliottcassidy2000/translations/blob/main/lonely-runner/moment-dual-to-frequency-fiber-energy.md): the Fourier grouping distinguishes frequency collisions; the present finite-relation cutoff uses exact cancellation instead of a moment inequality.
* [1372 tournament multiplier / continued fraction period](https://github.com/eliottcassidy2000/numerology/blob/main/1372/tournament-depth-multiplier-and-pell-period.md): 7³·4 in the Schur correction denominator is an unrelated numeral echo of the tournament 101-adic selector and fixed-107 quadratic period. No implication.
* [Peer S153 four-charge atom](https://github.com/eliottcassidy2000/each-problem/commit/c7d3fcb5b2bd2fa045e35026c60c3c1d7e9ec417): passing every triple test need not remove a four-charge relation; similarly our genuine three-phase defect survives every pair. Both use the full named relation, not only marginal or local tests.

## Exact replay

```python
from math import lcm
from fractions import Fraction as F
from itertools import product
from collections import defaultdict

def mu(S):
    D=14*lcm(*S); ev=defaultdict(int)
    for v in S:
        h=D//(14*v)
        for i in range(v):
            ev[(14*i+1)*h]+=1;ev[(14*i+13)*h]-=1
    total=0; active=0;prev=0
    for x,d in sorted(ev.items()):
        if active==len(S):total+=x-prev
        active+=d;prev=x
    return F(total,D)
P=list(range(1,11));mP=mu(P)
L1=mP*F(121,196);L2=mP*F(216,343)
assert L2-L1==mP*F(17,1372)
print('mP',mP,'coupled',L1,'independent',L2,'gap',L2-L1)
for n in [3,4,6,8,12,16,20,30]:
    A=[n**3,n**3+n*n,2*n**3+n*n]
    B=A[:2]+[A[2]+n]
    x,y=mu(P+A),mu(P+B)
    print(n,x,y,'errors',float(x-L1),float(y-L2))
# Verify relation matrices and low-degree exact polynomial root bound.
for d in (1,2,3,4):
    B=3
    for coeff in product(range(-B,B+1),repeat=d+1):
        if not any(coeff): continue
        for n in (B+2,B+3,2*B+1):
            assert sum(c*n**j for j,c in enumerate(coeff))!=0
print('polynomial controls',sum(7**(d+1)-1 for d in (1,2,3,4))*3)
from itertools import combinations
from math import floor,ceil

def arc_mass(arcs):
    bits=[]
    for c,h in arcs:
        l=(c-h)%1;u=l+2*h
        if u<=1:bits.append((l,u))
        else:bits.extend([(l,F(1)),(F(0),u-1)])
    s=F(0);u=F(0)
    for a,b in sorted(bits):
        s+=max(F(0),b-max(a,u));u=max(u,b)
    return 1-s

def ray(P,forms): # a,b => ||a*z+b*t||>=1/14
    arcs=[(-F(b,a),F(j,a),F(1,14*a)) for a,b in forms for j in range(a)]
    endpoints=[(m,x+s*h) for m,x,h in arcs for s in (-1,1)]
    pts={F(0),F(1)}
    for p in P:
        for j in range(p):pts|={F(14*j+1,14*p),F(14*j+13,14*p)}
    for (m,x),(n,y) in combinations(endpoints,2):
        if m==n:continue
        d=m-n;c=x-y
        for k in range(ceil(min(c,c+d)),floor(max(c,c+d))+1):
            t=(k-c)/d
            if 0<t<1:pts.add(t)
    pts=sorted(pts);z=F(0)
    for x,y in zip(pts,pts[1:]):
        t=(x+y)/2
        if all(F(1,14)<p*t%1<F(13,14) for p in P):
            z+=(y-x)*arc_mass([(m*t+b,h) for m,b,h in arcs])
    return z
P=list(range(1,6));forms=[(1,-e) for e in range(2)]+[(2,-e) for e in range(6)]
lim=ray(P,forms)
print('historical b2',lim,'expected',F(49379,470400));assert lim==F(49379,470400)
import random
rng=random.Random(237)
for _ in range(50):
    P=rng.sample(range(1,8),3);forms=list({(rng.randint(1,5),rng.randint(-5,5)) for j in range(4)})
    lim=ray(P,forms)
    # direct finite sweep and elementary Fejer rate; use a sharper slice error for sanity only
    N=1000
    err=abs(mu(P+[a*N+b for a,b in forms])-lim)
    assert err<=F(2*sum(P)+2*sum(abs(b) for a,b in forms)+4*len(forms),N)
print('random ray cases',50)

```
