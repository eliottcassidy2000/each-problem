# Transfer 741 — full low three-far shell, sharp safe mass, and a stable local mass phase diagram

Source: mac-mini July 19 S125 [actual duty-trading sweep](https://github.com/eliottcassidy2000/math/commit/a97917c0de2a042ccfd071e10800b11434b5fceb), 804,119 filtered two-far cards through height300. The [earlier sharp two-far result](https://github.com/eliottcassidy2000/each-problem/commit/ef8dae6946fb1e643e7ce32a4e42728ec7d921c5) and [earlier sharp three-far result](https://github.com/eliottcassidy2000/each-problem/commit/80de29120d311b2a0f62fd20f8179917cda26ff2) have already settled the real minima 2/27 and 8/105. The [earlier bounded-phase obstruction](https://github.com/eliottcassidy2000/each-problem/commit/1e6ea99a4420314c2f34b3441958eabc7ad9fd9f) prevents using the archived q≤41 observation at unbounded height. Here the genuinely new extension is the *entire low shell and the sharp mass minimizers*, which are different from the clearance minimizer.

Set A=[1,13]. Let D⊂A, |D|=3 and V=(A\D)∪{x,y,z}, 14≤x<y<z. Let M(V)=max_t min_v||vt|| and μ_ρ(V)=full-circle Lebesgue measure of min_v||vt||>ρ. Denote half-circle mass by m_ρ(V)=μ_ρ(V)/2.

## 1. The complete low shell at 1/13

There are exactly **23 boards** with M≤1/13 over all integer heights:
- The known unique lower member D={4,6,13}, (x,y,z)=(17,19,104) has M=8/105, attained only at 8/105 and 97/105.
- Exactly **22** have M=1/13. Nineteen share D={4,6,13}, x=17,y=19, and their third far speed is

  21,25,29,46,50,54,71,75,79,96,100,125,129,150,154,175,179,200,204.

  The other three are (D;x,y,z)=({2,6,13};15,19,23), ({6,10,13};19,20,23), ({10,12,13};20,25,36).

Every one of the 22 has the twelve maximizing phases j/13 (j=1,...,12). Exactly three have additional maximizing phases: z=96 or 200 has 25/104 and its reflection; z=204 has 53/221 and its reflection. All other boards of this shape have strict clearance >1/13. Thus there is an exact gap (8/105,1/13) in this three-far stratum, but no implication for unrestricted 13-speed families.

The known 12-speed core C=(A\{4,6,13})∪{17,19} has closed 1/13-safe half-circle set consisting of points j/13 and a single nondegenerate interval I=[53/221,25/104] (previously [proved here](https://github.com/eliottcassidy2000/each-problem/commit/460fa9c5deb849f1bf26fa625bc376b43da13f7d)). Its width is 1/1768 and midpoint 849/3536. The exact maximum of ||zt|| on I is

    min(1/2, (dist(849z,3536 Z)+z)/3536).

Indeed an interval centered at an angular point with radius r attains distance min(1/2,center distance+r). So M(C∪{z})≤1/13 iff dist(849z,3536Z)+z≤272 for z>19. The explicit integer test has exactly 20 solutions, the nineteen listed and 104. Only 104 is divisible by 13 (kills the isolated lattice phases). Equality in the tariff occurs exactly at 96,200,204, giving the three extra pairs of maximizers. This explains the whole large sibling family by one literal mark and one bounded congruence.

The all-height finite compiler below proves no other core can give omitted members. At ρ=1/13 it visits [18149,37002,7238,286] nodes from zero to three remaining, and max cutoffs [0,273,162,119]. Every infinite tail branch gives half mass at least 1/934570, every finite leaf but one has a closed feasible point. The exceptional leaf's exact safe set at 8/105 is {8/105} on the half-circle. This independently verifies the prior real minimum while obtaining the new 22 equality cards.

## 2. Sharp strict safe mass at 3/41

For all these three-far boards,

    μ_(3/41)(V) ≥ 75/26486,

with equality **exactly** when D={4,6,10}, x=17,y=19,z∈{20,30}. This is not the 8/105 clearance minimizer, and both mass minimizers in fact have M=2/25, witness 6/25 (opposite-slope envelope replay). They have the common two nondegenerate safe intervals on the half-circle

    [167/697,79/328] and [85/328,202/779],

whose total length is 75/52972. For z=30 the closed feasible set additionally includes the point 4/41; it contributes zero strict mass. In contrast, the clearance minimizer is missing 13 instead of 10 from the common skeleton obtained by deleting {4,6,10,13} and adding 17,19. Keeping which retained speed occupies that third slot explains why optimizing maximum versus total safe time is a different problem.

### Exact union-tail compiler

For a single speed v and arbitrary physical interval I of length w, write b=2ρ. Its periodic bad indicator of mean b has a mean-zero primitive with oscillation b(1−b), so the bad length is at most b w+b(1−b)/v. For r remaining speeds, all ≥X, the good length in that interval is at least

    [(1−rb) w−rb(1−b)/X]_+.

This is unconditional, including identical or nearly resonant trains. Sum over the disjoint current intervals instead of charging the longest alone. Let w_1≥...≥w_s be their positive widths and W_j=Σ_{i≤j}w_i. For target half mass τ, a sufficient cutoff is

    X = min_{j:(1−rb)W_j>τ} max(next speed, floor(j rb(1−b)/((1−rb)W_j−τ))+1).

All choices beyond X have half mass strictly >τ, by summing the first j inequalities. Each branch below X literally intersects the next train and recurses. With zero remaining, test exact intervals, including singleton endpoints for the maximum. This selects an optimum prefix for the certificate, because for fixed j the j largest widths maximize total W_j. The earlier longest-interval argument is the j=1 case; for τ=0 it already minimizes the cutoff, but for positive τ the multi-interval sum is substantially stronger.

At τ=75/52972 the all-height compiler closes with 23,961 finite leaves, 40,510 one-remaining, 7,161 two-remaining, 286 three-remaining states. Maximum cutoffs 168,168,128. All tails have mass at least 35563/25114140>τ and all leaves meet τ; exactly two equal it. A single-interval target certificate instead reaches a cutoff 15,993 at a branch and fails the declared height-10,000 budget. The prefix version is a substantive gain, not a cap-as-proof.

## 3. Local mass phase diagram around 3/41

Let a=3/41, ε=1/600000 and τ0=75/52972. For |ρ−a|≤ε,

    min_V μ_ρ(V) = 75/26486 − (467/646)(ρ−3/41).

For ρ<a the unique minimum is the z=20 board; for ρ≥a both z=20 and z=30 minimize, with no additional ties.

To certify persistence, repeat the multi-interval compiler at a with the *raised* target τ0+1/20000. Counts [24939,41224,7227,286], max cutoffs [0,169,169,129]. At terminal leaves, the closest non-minimizer gap in half mass is 42963971/237579420000>1/20000. All tail branches strictly exceed the raised target (lower bound 67373/45961902). Thus every other board has half mass ≥τ0+1/20000, uniformly over unbounded heights. Half mass for every 13-speed board is 13-Lipschitz in ρ: each one-speed half bad mass increases by Δρ and the union changes by at most the sum. Differences between boards are 26-Lipschitz, and 26ε<1/20000. Hence no other board can enter the minimum in this band.

For the two remaining candidates, all interval endpoints are affine functions of ρ. A breakpoint is equality of two such expressions (or a fixed 0,1/2 endpoint), hence has reduced denominator at most 2 max(V)≤60. No distinct such rational lies closer than 1/(41·60) to 3/41. Exact evaluations at a−ε,a,a+ε therefore determine the affine formulas on both sides. The half-mass slopes for z=20 are −467/1292 on both sides; for z=30 they are −103541/213180 on the left and −467/1292 on the right. The additional isolated 4/41 can open on only one side, which explains the asymmetric tie. The z=20 slope times two gives the stated full-circle optimum.

## Archive connections and next proof target

- [Weighted comb contraction](https://github.com/eliottcassidy2000/abstract-structures/commit/5d60048fe42606f36787016e12b73db241e7bce2) keeps center and radius when merging blocks. Here summing positive residual budgets across ordered intervals is the dual operation, not a false independence assumption.
- [105 Baer-triangle and Z9 path counting](https://github.com/eliottcassidy2000/numerology/commit/93dbde280f33fbde15266b75ceb9aadd99efcba2) distinguishes a combinatorial count from a local threshold. Our 105 is literally 1+104, and 272=16·17, 3536=13·272 carries the two active rational endpoints rather than the same integer by coincidence.
- [Farey-to-marked-clock translations](https://github.com/eliottcassidy2000/translations/commit/efacc3e6494e577bb3b5afe5d82b77e436e955e9) asks for the actual component capacity instead of a uniform grid. Positive target τ changes the optimal prefix of the safe intervals.
- [Peer multi-hole endpoints](https://github.com/eliottcassidy2000/each-problem/commit/19e4aaa39a43ae5c8a370d60e9a43dc1d4b1e599) and [bad-set hypergraph](https://github.com/eliottcassidy2000/math/commit/c1eff0228c0f14e5ed46af8682df740e5246f2cd) address the initially deleted core, whereas the interval budget prices arbitrarily high appended speeds. They are complementary. The peer’s [two-tail global collar minimum](https://github.com/eliottcassidy2000/each-problem/commit/fb722b8c8c87eaf8f14c8c98a6f59ecc7eb49df7) selects the very same holes (4,6,10), but at a different threshold and with a different number of appended trains. In our three-tail problem the minimizing appendages (17,19,20/30) are literal, not predicted by the earlier two-tail values (20,46). Next test: a broader piecewise-linear sharp mass curve joining the two-far bound 1/2870 to the three-far phase diagram, and whether its first optimizer transition is encoded by a marked bad-set switch. No unrestricted lonely runner conclusion.

## Reproduction (exact Python)

```python
from fractions import Fraction as F
from itertools import combinations
from math import ceil,floor
A=set(range(1,14))
def add(L,v,a):
    R=[]
    for l,r in L:
        for j in range(max(0,ceil(l*v-(1-a))),min(v-1,floor(r*v-a))+1):
            c=max(l,(j+a)/v);d=min(r,(j+1-a)/v)
            if c<=d:R.append((c,d))
    return R
def safe(V,a):
    L=[(F(0),F(1,2))]
    for v in sorted(V):L=add(L,v,a)
    return L
def mass(L):return sum((r-l for l,r in L),F(0))
def compile(a,target,base_mass):
    b=2*a;counts=[0]*4;bounds=[0]*4
    hits=[];zeros=[];mins=[];best=F(1);gap=F(1);tail=F(1)
    def rec(L,rem,n,word):
        nonlocal best,gap,tail
        counts[rem]+=1
        if rem==0:
            m=mass(L)
            if not L:hits.append(word)
            elif not m:zeros.append((word,L))
            if m<best:best=m;mins.clear()
            if m==best:mins.append((word,L))
            if m>base_mass:gap=min(gap,m-base_mass)
            return
        lengths=sorted((r-l for l,r in L if r>l),reverse=True)
        T=F(0);opts=[]
        for j,w in enumerate(lengths,1):
            T+=w
            D=(1-rem*b)*T-target
            if D>0:opts.append(max(n,floor(rem*b*(1-b)*j/D)+1))
        assert opts,(word,L)
        X=min(opts);bounds[rem]=max(bounds[rem],X)
        tail=min(tail,sum(max(F(0),(1-rem*b)*w-rem*b*(1-b)/X) for w in lengths))
        for v in range(n,X):rec(add(L,v,a),rem-1,v+1,word+(v,))
    for D in combinations(sorted(A),3):
        rec(safe(A-set(D),a),3,14,(D,))
    return counts,bounds,hits,zeros,best,mins,gap,tail

zlist=[21,25,29,46,50,54,71,75,79,96,100,125,129,150,154,175,179,200,204]
def dd(x,n):r=x%n;return min(r,n-r)
assert [z for z in range(20,273) if dd(849*z,3536)+z<=272]==sorted(zlist+[104])
c,b,h,z,m,mi,g,t=compile(F(1,13),F(0),F(0))
assert c==[18149,37002,7238,286] and b==[0,273,162,119]
assert h==[((4,6,13),17,19,104)] and t==F(1,934570)
expected={((4,6,13),17,19,v) for v in zlist}|{((2,6,13),15,19,23),((6,10,13),19,20,23),((10,12,13),20,25,36)}
assert {w for w,L in z}==expected
for w,L in z:
    P={F(j,13) for j in range(1,7)}
    if w in [((4,6,13),17,19,96),((4,6,13),17,19,200)]:P.add(F(25,104))
    if w==((4,6,13),17,19,204):P.add(F(53,221))
    assert {l for l,r in L}==P and all(l==r for l,r in L)
B=A-{4,6,13}|{17,19,104}
assert safe(B,F(8,105))==[(F(8,105),F(8,105))]

a=F(3,41);tau=F(75,52972);delta=F(1,20000)
expected={((4,6,10),17,19,20),((4,6,10),17,19,30)}
c,b,h,z,m,mi,g,t=compile(a,tau,tau)
assert c==[23961,40510,7161,286] and b==[0,168,168,128]
assert not h and not z and m==tau and {w for w,L in mi}==expected
assert t==F(35563,25114140)>tau
c,b,h,z,m,mi,g,t=compile(a,tau+delta,tau)
assert c==[24939,41224,7227,286] and b==[0,169,169,129]
assert not h and not z and m==tau and {w for w,L in mi}==expected
assert t==F(67373,45961902)>tau+delta
assert g==F(42963971,237579420000)>delta
e=F(1,600000)
assert 26*e<delta and e<F(1,41*60)
for w in sorted(expected):
    V=(A-set(w[0]))|set(w[1:])
    L=safe(V,a)
    P=[(F(167,697),F(79,328)),(F(85,328),F(202,779))]
    assert [x for x in L if x[0]<x[1]]==P
    assert {l for l,r in L if l==r}==({F(4,41)} if w[-1]==30 else set())
    assert (tau-mass(safe(V,a-e)))/e==(F(-103541,213180) if w[-1]==30 else F(-467,1292))
    assert (mass(safe(V,a+e))-tau)/e==F(-467,1292)
    assert safe(V,F(2,25))==[(F(6,25),F(6,25))]
```
