# Exact prime-power signed-shell homometry compiler

Source [THM-417](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/01-canon/theorems/THM-417-signed-lrc-sign-orbit-full-iff-2n-1-prime.md) and [monad-explorer S707](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/agents/broadcast/MSG-1015-from-monad-explorer-2026-06-06-monad-explorer-s707-thm-417-c.md), asks for the prime-power orbit count, especially C=81. We give a finite exact tree compiler for every odd prime p and k, without assuming single-subgroup flips.

Let C=p^k and f on Z/C be odd, f(0)=0, f(x)=±1 for x≠0. The half-system signs are exactly these f. The other half of the Fourier transform is cut-independent, so homometry is exactly equality of squared imaginary Fourier entries. Rationality and Galois conjugation imply each frequency sign is constant on its primitive-order orbit. The nested subgroup averages A_j over order-p^j subgroups, A_0=I, A_k global averaging, have detail projections A_(j-1)-A_j for j=1..k, exactly the k nonzero conductor groups. Every detail of every such f is nonzero: inside the central subgroup of order p^j, its average is 0 by oddness, while any noncentral child coset of size p^(j-1) has odd cardinality, hence an odd nonzero sum. So the detail cannot vanish. Consequently the 2^k transforms
T_mu f = sum_(j=1)^k mu_j (A_(j-1)-A_j) f,  mu_j=±1
are all distinct. They give every possible homometric partner that is a sign function. Normalize global negation by taking mu_1=1, leaving 2^(k-1) possible partners modulo reversal.

**Simultaneous marked tree count.** Fix a subset J of nonidentity normalized transforms, and count all f for which every T_mu f (mu in J) is a sign function. Track an ordered tuple consisting of f and all its proposed partners. At a noncentral p-ary coset node of height j, let child sums be vectors v_i=(a_i,b_i^1,...). For each transform require
b_i^mu-mu_j a_i = (b^mu-mu_j a)/p
for each of the p children, where a=sum_i a_i and b^mu=sum_i b_i^mu. This is precisely equality of the jth details, and is equivalent to the child difference vector being constant. Let F_j(v) count all tuple labelings of an ordinary size-p^j coset satisfying every detail through j. At j=0 every coordinate in v is independently ±1. Group F_(j-1) by difference vector d=(b^mu-mu_j a)_mu; within each group convolve first-coordinate sums p times. A total a is then assigned to tuple (a,mu_j a+p d). This gives F_j without enumerating individual half-systems.

At the central node, all sums are zero by oddness. The p-1 noncentral child cosets form (p-1)/2 opposite pairs. For one orientation of each choose any F_(j-1)(v) with b^mu=mu_j a; the other is forced negative. The central child is counted recursively, with the zero leaf fixed to zero. Thus
C(J)=prod_(j=1)^k (sum_{v: b^mu=mu_j a for all mu} F_(j-1)(v))^((p-1)/2).
This counts precisely the f for which all transforms in J are admissible; the details determine the partner uniquely since all tuple sums at the root vanish.

Let h_r count f with exactly r nonidentity normalized partners. Then M_s=sum_{|J|=s} C(J)=sum_{r>=s} binom(r,s) h_r. Invert triangularly. The number of distinct folded clock multisets with class size r+1 modulo reversal is h_r/[2(r+1)]. This construction allows arbitrary overlaps among silent moves; no subgroup-flip completeness or class-size assumption is used.

**Exact new result at C=81:** classes by size 1,2,4,8 respectively
549651313296, 52171308, 39492, 1.
Total distinct classes 549703524097, versus 2^39=549755813888 cuts modulo reversal. Deficiency 52289791. At C=27 classes by 1,2,4 are 3960,66,1; deficiency 69 agrees with source. C=9,25,49 give 1,4,16, agreeing with the archived prime-square counts. At C=125 class counts by sizes 1,2,4 are 2305842668894577600,170159558160,8; deficiency 170159558184. These are integer calculations, not rounded Fourier values.

Self-contained exact replay (Python):
```python
from itertools import product, combinations
from collections import defaultdict
from math import comb
def count(p,k,ms):
    F={v:1 for v in product((-1,1),repeat=len(ms)+1)}
    C=1
    for j in range(k):
        mu=[-1 if m>>j&1 else 1 for m in ms]
        groups=defaultdict(list); S=0
        for v,w in F.items():
            d=tuple(b-u*v[0] for b,u in zip(v[1:],mu))
            if not any(d): S+=w
            groups[d].append((v[0],w))
        C*=S**((p-1)//2)
        if j==k-1: break
        G=defaultdict(int)
        for d,items in groups.items():
            H={0:1}
            for z in range(p):
                H2=defaultdict(int)
                for a,w in H.items():
                    for b,t in items: H2[a+b]+=w*t
                H=H2
            for a,w in H.items():
                G[(a,)+tuple(u*a+p*x for u,x in zip(mu,d))]+=w
        F=G
    return C
def census(p,k):
    M=list(range(2,2**k,2))
    moms=[sum(count(p,k,J) for J in combinations(M,s))
          for s in range(len(M)+1)]
    h=[0]*len(moms)
    for j in range(len(h)-1,-1,-1):
        h[j]=moms[j]-sum(comb(r,j)*h[r] for r in range(j+1,len(h)))
    assert all(v>=0 and v%(2*(j+1))==0 for j,v in enumerate(h))
    classes={j+1:v//(2*(j+1)) for j,v in enumerate(h) if v}
    return classes,moms[0]//2-sum(classes.values())
for p,k in [(3,2),(3,3),(3,4),(5,2),(7,2),(5,3)]:
    print(p,k,census(p,k))
```
The compiler is exact at every fixed p,k, but exponential in the number of conductor-sign possibilities; it is not a simple closed tame formula or a mixed-prime compiler.
