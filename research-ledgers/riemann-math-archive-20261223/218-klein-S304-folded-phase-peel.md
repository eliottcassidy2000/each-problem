# S304 transfer 218/5047 — signed folded endpoints give a phase-robust far peel

Source: [Klein S304, HYP-6670](https://github.com/eliottcassidy2000/math/commit/568233b211305358bdec10f617f60f5dcdc7bb9f). The archived script samples a grid and estimates autocorrelation; it tests three named spread bodies rather than proving a universal loose/large-speed class. We replace both the quadratic jump-pair Bernoulli cost and the variance-only decision by a single exact endpoint scan.

## Theorem (all phases, arbitrary radius)

Let E be a finite union of r disjoint positive-length intervals on R/Z, let v be a positive integer, and 0 < h < 1. Write mu=|E| and
$$
F_v(x)=v^{-1}\sum_{j=0}^{v-1}1_E((x+j)/v).
$$
For each [a,b) in E write v(b-a)=k+f with integer k and 0<=f<1, and z={va}. Then exactly almost everywhere,
$$
vF_v(x)=\sum k+\sum_{f>0}1_{[z,z+f)\pmod1}(x).
$$
This is just counting integer points in an interval of length k+f; complete turns contribute k, with only the residual directed circular arc contributing a variable count. Endpoints may coincide; add signed jump charges at the same residue *before* computing anything.

If xs is the sorted bank of nonzero net jumps plus 0 and 1, y_i the constant value of F_v between consecutive entries, cumulative integrals P(x), extended by P(x+1)=P(x)+mu, give
$$
\operatorname{disc}_v=\int(F_v-\mu)^2=\sum_i(x_{i+1}-x_i)(y_i-\mu)^2.
$$
The exact minimum remaining good mass over *all phases* of the new runner's bad arc of width h is
$$
m_*=\mu-\max_{a\in B\cup(B-h)}[P(a+h)-P(a)],
\qquad B=\{x_i\}\pmod1.
$$
The original centered bad arc is a=-h/2, so its exact remaining mass is mu-P(h/2)+P(-h/2). Proof: the bad mass is continuous piecewise affine in a with slope F_v(a+h)-F_v(a), so its maximum occurs at a listed endpoint (including a constant segment's endpoint). Sorting charges and binary-searching prefix integrals costs O(r log r) rational operations and O(r) memory, independent of the value of v once E has been supplied; this is not a bit-complexity or input-construction bound. Sweep the two sorted banks together for linear work after sorting.

This proves a *phase-robust* sufficient certificate stronger than Klein's variance condition disc_v < ((1-h)/h)mu². Indeed Cauchy-Schwarz gives every phase m >= (1-h)mu-sqrt(h(1-h)disc_v). A simpler folded-range alternative is m >= (1-h)(mu-h R) where R=max F_v-min F_v: subtract the two conditional means on the bad and good arcs. R <= J/v where J is the sum of positive **net** integer charges (<=r); variance <= R²/4. Unlike the raw arc-count bound, coincident positive and negative endpoint charges disappear. More radically, m_*>0 iff no circular arc of width h contains the essential support of F_v, equivalently its longest zero gap has length <1-h when mu>0. This last test needs only the union of projected residual arcs (if any complete turn occurs, F_v>0 everywhere). Equality of a gap at 1-h can give zero measure, not necessarily no isolated boundary witness.

## Exact replay

At h=1/7 (rho=1/14), E is the simultaneous good set for all speeds except the current maximum. For each of Klein's three examples, all 12 descending peels have strict positive remaining mass even under arbitrary phase of the deleted speed at that step, and satisfy the old exact variance certificate. This does not assert robustness to simultaneous arbitrary phases on the old speeds.

Top peel:
* W=(1,10,21,24,56,65,77,135,219,265,335,367,390): 278 original intervals, 381 folded cells, disc=7735461282507308763719557/64788951595411392976346920200 (~0.00011939476); worst-phase live mass 2309314697621/19998294926610; centered 71990421707/612192701835. The archived raw bound stalled here.
* W=(1,3,7,13,26,55,98,120,180,260,330,390,420): 268 intervals collapse to **53** folded cells; worst and centered mass 240085/1765764.
* W=(11,13,17,19,23,29,31,37,84,98,154,182,390): 112 intervals, 143 folded cells; worst mass 46058238686293/363616168605690.

The new test strictly beats the exact variance certificate. At rho=1/6, E from (1,3,4,5), v=6, mu=1/20, disc=7/1200 > 2mu², yet every phase leaves >=1/40. Two further examples at rho=1/7: (1,3,4,5,7),v=8: mu=23/490, disc=7439/960400, m_*=23/980; and (1,4,5,6,7),v=11: mu=97/1470, disc=3993281/261468900, m_*=1/147. All are exact rational, and 2361 independent literal shifted-interval intersections check the fold (worst and centered phases), in addition to 36 archived peels. 

## Three fresh archive lenses plus peer

* [Boxeph S50, 42-term BV collapse](https://github.com/eliottcassidy2000/math/commit/ae70819223a90b7fba7469f75c1b959d7d4c075f): telescope the function's actual net jumps, not independently charged constituents. His J=N(7-N) jump range is a different function, but the grouping move is the same.
* [KPS S128c111, THM-1420](https://github.com/eliottcassidy2000/math/commit/c04df88c36fde5b2a7ff88e013dc152112e09267): the 60 plateau is lcm(1..6), with 420 at n=14. Here rational endpoints after folding have denominators dividing lcm(14w : w in rest), and individual reduced denominators shrink by gcd(v,d); do not replace them with the AP's 420.
* [Opus S368, THM-1075](https://github.com/eliottcassidy2000/math/commit/3ff486bceeff4ed1a0c531341f9c8e655941f7d8): a full resonance lattice preserves joint alignments; this is its physical one-dimensional endpoint counterpart for a *specified* rest E. It avoids relying on convergence of multiple Fourier series; does not bound all possible E.
* [Opus signed Green kernel](https://github.com/eliottcassidy2000/each-problem/commit/0848122e1f48516e2450fae51f28c364f658307a): signed pair correction survives the true residue and its fold. Our piecewise-constant function keeps the whole signed endpoint register and asks for a contiguous window, not a sum of separate pair penalties.

[Abstract structures atlas](https://github.com/eliottcassidy2000/abstract-structures): object = collection of physical intervals; projection = circle multiplication; survivor = base integer plus signed charge list; missing data from variance is cyclic order. [Numerology](https://github.com/eliottcassidy2000/numerology): 14 gives 7 in the bad-arc width, whereas 420 is the denominator plateau, not a universal folded clock. [Translations](https://github.com/eliottcassidy2000/translations): as with the prime-knot register, finite read is equivalent only after the relevant observables are proved sufficient; here the folded endpoint integral is reversible for all phase masses, not the original rest.

Next: can a residue-only class force the zero-gap criterion uniformly? There is no unrestricted Lonely Runner proof here, and spread alone has not been proved to force a small longest zero gap.

## Runnable exact replay

```python
from fractions import Fraction as Q
from collections import defaultdict
from itertools import combinations
from bisect import bisect_right
def intervals(W,rho=Q(1,14)):
    d=defaultdict(int)
    for w in W:
        for j in range(w):
            d[(j+rho)/w]+=1
            d[(j+1-rho)/w]-=1
    s=0; a=None; I=[]
    for x,c in sorted(d.items()):
        old=s;s+=c
        if old<len(W)==s:a=x
        elif old==len(W)>s:I.append((a,x))
    return I
def folded(I,v):
    D=defaultdict(int);base=0
    for a,b in I:
        a*=v;b*=v; ell=b-a;k=ell//1;base+=k
        z=a%1;h=ell-k
        if not h:continue
        if z+h>=1:base+=1
        D[z]+=1;D[(z+h)%1]-=1
    xs=sorted({Q(0),Q(1)}|{x for x,c in D.items() if c})
    ys=[];s=base
    for x in xs[:-1]:
        s+=D[x];ys.append(Q(s,v))
    return xs,ys
def solve(I,v,rho=Q(1,14)):
    xs,ys=folded(I,v)
    pref=[Q(0)]
    for a,b,y in zip(xs,xs[1:],ys):pref.append(pref[-1]+(b-a)*y)
    mu=pref[-1];disc=sum((b-a)*(y-mu)**2 for a,b,y in zip(xs,xs[1:],ys))
    def F(x):
        k=x//1;x-=k
        i=bisect_right(xs,x)-1
        return k*mu+pref[i]+(x-xs[i])*ys[i]
    h=2*rho
    bank={x%1 for x in xs}|{(x-h)%1 for x in xs}
    badmax,phase=max((F(x+h)-F(x),x) for x in bank)
    direct=mu-(F(rho)-F(-rho))
    return mu,disc,mu-badmax,phase,direct,len(xs)-1,max(ys)-min(ys)
if __name__=='__main__':
    S=[[1,10,21,24,56,65,77,135,219,265,335,367,390],[1,3,7,13,26,55,98,120,180,260,330,390,420],[11,13,17,19,23,29,31,37,84,98,154,182,390]]
    for W in S:
        print('set',W)
        for k in range(len(W),1,-1):
            I=intervals(W[:k-1]);v=W[k-1]
            mu,d,f,a,g,b,R=solve(I,v)
            assert f>0 and d<6*mu*mu
            if k==len(W):print('top',len(I),b,mu,d,float(d),f,g,R)
    # independent brute-force projection against literal shifted runner intersections
    count=0; rescued=[]
    for k in range(1,6):
        for W in combinations(range(1,10),k):
            rho=Q(1,k+2)
            I=intervals(W,rho)
            for v in range(max(W)+1,15):
                mu,d,f,a,g,b,R=solve(I,v,rho)
                assert mu==sum(y-x for x,y in I)
                # bad interval from a to a+2rho modulo 1 lifted onto source circle
                def badmass(a):
                    return sum(max(Q(0),min(y,(j+a+2*rho)/v)-max(x,(j+a)/v)) for x,y in I for j in range(-1,v+1))
                assert f==mu-badmass(a) and g==mu-badmass(-rho)
                p=1-2*rho
                if f>0 and d>=p/(1-p)*mu*mu:rescued.append((W,v,rho,mu,d,f))
                count+=1
    print('checks',count,'rescued',len(rescued),rescued[:6])

```
