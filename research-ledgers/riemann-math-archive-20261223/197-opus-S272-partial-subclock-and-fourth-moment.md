# Session 197 — partial subclock capacity closes the primitive two-outlier doubling, and 19 former counting gaps

Date 2026-12-24; source opus:2026-07-13:S272 [THM-735](https://github.com/eliottcassidy2000/math/commit/9c7e2446c5a4165b190898796f8204e594513efd), index 3761. The archive already gives the pack-clock bound and credits THM-668 for the tower's pointwise threshold. This session strengthens the sampling argument where it stops: small c with several outliers, including the formerly undecided c=2,d=2 case.

## 1. Partial subclock theorem, arbitrary phases

Fix threshold λ∈(0,1/2), a core R, c≥1, and d detuned speeds D={u_i}, each with arbitrary fixed phase α_i. Assume the core is unshifted. Let G={s:||ws||≥λ for every w∈R}, A=|G|. For any integer h≥1 let W_h(G;x)=Σ_{j=0}^{h−1}1_G((j+x)/h). With g_i=gcd(u_i,ch) and B_h=Σ_i g_i ceil(2λch/g_i),

    L(cR∪D) ≥ (1/(ch)) E[(c W_h(G;x)−B_h)_+].             (1)

Here L is the actual safe mass with the prescribed outlier phases. For h=1 this is the sharp integer-count version of THM-735 (ceil rather than floor+1 at integer lengths). For h>1 the core need not occupy every subclock slot.

Proof: partition physical time t=(j+x)/(ch), j=0..ch−1. The core is good precisely when (j+x)/h mod1 belongs to G. The h residue classes of j occur c times each, so cW_h branches are core-safe. The i-th outlier eliminates at most g_i ceil(2λch/g_i) branches: its residues on this lattice have spacing g_i and each occurs g_i times. An open interval of length L contains at most ceil(L/g_i) lattice sites, even when its location varies. The union of outlier-danger branches therefore has size at most B_h, independently of all α_i. The nonnegative remainder and integration prove (1).

If D is coprime to c individually, restrict h to be c-smooth (every prime dividing h divides c); then all g_i=1, so the bound depends only on c,d and the core. If G is a union of r intervals and A<2λd, W_h≤hA+r pointwise, while B_h≥2λdch. Hence h≥r/(2λd−A) cannot yield a positive bound. This makes the optimal subclock search finite in the present chart, without any cutoff on outlier heights.

## 2. A complete 19-case gain over THM-735 in the consecutive-core chart

Set λ=1/14, R={1,...,13−d}, d=2,...,6. Search all c≥2 up to the old crude cutoff 7d/(7−d), only where the sharp h=1 bound is nonpositive, and all c-smooth h below the proven r/(d/7−A) cutoff. Exact interval folding gives the following *additional* positive cases. Every listed bound applies to ALL coprime outlier speeds and arbitrary independent phases, not just the sampled speeds.

| d | (c,h,L lower bound) |
|---:|---|
|2| (2,2,3/539) |
|3| (2,2,107/17640) |
|4| (8,2,107/17640) |
|5| (8,2,53/15680), (9,3,25/1512), (10,2,53/3920), (15,3,25/1764) |
|6| (8,4,3/784), (9,3,4/441), (10,2,59/4900), (11,11,6/5929), (12,4,3/392), (15,3,4/735), (16,2,59/7840), (18,3,4/441), (22,4,15/2156), (24,2,59/3920), (30,2,59/4900), (36,2,59/5880) |

There were 76 independent exact random outlier/phase interval checks (seed 272, 4 for each of the 19 cases, speeds sampled without replacement from coprime integers 1..92, phases j/31). All satisfy the bound. The table is exhaustive **for this c-smooth subclock certificate**, not a classification of physical strictness; nonpositive values are inconclusive.

## 3. Primitive c=2,d=2: even the parity assumption can be removed

For R={1,...,11}, G has 14 intervals and A=10931/194040. The full two-slot overlap G∩(G+1/2) has mass 6/539 (compute W_2=2 mass, or use the transformed constraints ||(w/g)y||≥2λ/g, g=gcd(w,2)). Thus (1) at c=h=2 yields L≥3/539 for two odd outliers, regardless of their phases.

If one outlier is even 2w and the other odd, treat 2w as an extra member of the core, with arbitrary phase. For every integer w≥1 and phase α,

    |G ∩ {s:||ws−α||≥1/14}| ≥ 426/35035.                 (2)

For w≤72 this is an exact finite rational phase endpoint check: fold G by w, integrate over the shifted open danger arc length 1/7, whose maximal mass occurs when an arc endpoint hits one of the finitely many folded jumps. Minimum attained at w=13. For w≥73 the generic interval discrepancy proves (2) uniformly: on an interval I, the integral of the duty-b comb minus b|I| has absolute value at most b(1−b)/w, since its period-primitive has oscillation b(1−b)/w. Summing over 14 intervals at b=1/7 leaves at least (6/7)A−12/(7w)≥409883/16525740>426/35035. Now the odd outlier kills at most one of the two branches, so L≥213/35035>3/539. A primitive doubled pack must have at least one odd outlier (both even would have gcd≥2). We obtain:
    
    L(2{1,...,11} ∪ {u,v}) ≥ 3/539

for EVERY primitive such body, all arbitrary independent phases of the two outliers (including the case one even), with no height bound. No larger threshold claimed and this lower bound is not claimed optimal. This is a concrete repair of the previously undecided c=2,d=2 branch of THM-735, complementary to the later [explicit trapped-floor counterfamily](https://github.com/eliottcassidy2000/each-problem/commit/599ee805804b95ea114e3671620f8e85e42e2ceb).

## 4. Why a fourth moment, not merely a second, can read a partial subclock

For d=6,c=h=11 in the table, G is the safe set of {1,...,7}. Full h-orbit survival is impossible (w=1 has 11λ>1/2), but the partial histogram has W_11=10 on mass 3/49. Capacity B_h=6 ceil(121/7)=108, so there remain 110−108=2 good branches there. Thus 2·(3/49)/121=6/5929, reproducing the table.

The physical moments m0,...,m4 of W_11 are

    1, 902/245, 13466/735, 5881/49, 19888/21.

The first three positive-order moments cannot certify P(W_11≥10)>0 even abstractly: the probability distribution on {0,3,4,9} with weights

    3671/79380, 10573/13230, 3/140, 151/1134

has exactly the same moments through degree 3 and has no value above 9. But the degree-four polynomial p(x)=x(9−x)(x−3)(x−4) is nonnegative at every integer 0..9 and has expectation −2342/735 on the actual fold. So the fourth moment is the first that can certify a positive tail here. Quantitatively since p(10)=−420, p(11)=−1232 and p≥0 below 10, P(W≥10)≥(2342/735)/1232. This proves positivity from four moments; the full marked histogram gives the stronger exact subclock bound above. This is an explicit physical example answering why a PSD decomposition of a second moment alone, if used only through the scalar moment, cannot replace the needed higher-tail register. A decomposition retaining additional named data could still be stronger.

## Kernel-pure replay

```python
from fractions import Fraction as F
from math import gcd
def ceil(x): return -(-x//1)
def intersect(A,B):
    i=j=0;out=[]
    while i<len(A) and j<len(B):
        a=max(A[i][0],B[j][0]);b=min(A[i][1],B[j][1])
        if a<b:out.append((a,b))
        if A[i][1]<=B[j][1]: i+=1
        else:j+=1
    return out
def safe(w,phase=F(0)):
    r=F(1,14)
    return [(max(F(0),(j+r+phase)/w),min(F(1),(j+1-r+phase)/w))
            for j in range(-2,w+2)
            if max(F(0),(j+r+phase)/w)<min(F(1),(j+1-r+phase)/w)]
def core(d):
    A=[(F(0),F(1))]
    for w in range(1,14-d): A=intersect(A,safe(w))
    return A
def fold(A,h):
    E={F(0):0,F(1):0};w=0;last=F(0);out=[]
    for a,b in A:
        a*=h;b*=h;w+=b//1-a//1
        E[a%1]=E.get(a%1,0)+1;E[b%1]=E.get(b%1,0)-1
    for x,k in sorted(E.items()):
        if x>last:out.append((last,x,w))
        w+=k;last=x
    return out
def bound(d,c,h):
    B=d*ceil(F(c*h,7))
    return sum((b-a)*max(0,c*w-B) for a,b,w in fold(core(d),h))/(c*h)
assert bound(2,2,2)==F(3,539)
assert bound(6,11,11)==F(6,5929)
W=fold(core(6),11)
m=[sum((b-a)*w**k for a,b,w in W) for k in range(5)]
assert m==[1,F(902,245),F(13466,735),F(5881,49),F(19888,21)]
assert sum((b-a)*w*(9-w)*(w-3)*(w-4) for a,b,w in W)==-F(2342,735)
G=core(2);mass=sum(b-a for a,b in G)
best=mass
for w in range(1,73):
    W=fold(G,w);rho=F(1,14)
    phases={(x+sign*rho)%1 for a,b,z in W for x in (a,b) for sign in (-1,1)}
    worst=max(sum(z*sum(max(F(0),min(b,t+rho+j)-max(a,t-rho+j))
                        for j in (-1,0,1)) for a,b,z in W) for t in phases)
    best=min(best,mass-worst/w)
assert best==F(426,35035)
```

## Three archive lenses and workflow

* [Zeckendorf RLL capacity](https://github.com/eliottcassidy2000/math/commit/2d6ddad7324ae78f7422d5b311dce27bbe40bf18) illustrates the distinction between slot number and legal occupancy; here W_h is the literal feasible count, not a coding-theory reduction.
* [Window factoring S3](https://github.com/eliottcassidy2000/math/commit/1da91024cdeeb29d3f9a7e9ef0a88a713b085bc9) separates finite mid-grid coverage from an irreducible residual, analogous to the finite cutoff on productive subclocks.
* [S112 simultaneous-coverage barrier](https://github.com/eliottcassidy2000/math/commit/fbce2bf7c8988a9e739845df2f5ce0b5b752c664) preserves joint sheets. Here the partial orbit plus the refined clock passes some of the old counting failures without following every physical outlier tooth.

Consulted [hidden mixed directions](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/hidden-mixed-direction/README.md), [gcd contact counts at 14](https://github.com/eliottcassidy2000/numerology/blob/main/14/erdos-s194-gcd-contact-count.md), and [periodic-tooth duty to finite prefix](https://github.com/eliottcassidy2000/translations/blob/main/erdos-s133-periodic-tooth-duty-to-finite-prefix-certificate.md), which gives the same interval discrepancy needed in (2). The peer [PSD divisor blocks](https://github.com/eliottcassidy2000/each-problem/commit/e650e73310d1b1d5ebc30ebbfd5415bd380334e2) retain named covariance structure; our explicit quartic separator distinguishes a real high occupancy event from its first three scalar moments. No assertion that their entire block register is insufficient. Next: can a small higher-moment facet bank replace the partial subclock histogram in all 19 cases? The unrestricted Lonely Runner Conjecture is not resolved by this scoped result.
