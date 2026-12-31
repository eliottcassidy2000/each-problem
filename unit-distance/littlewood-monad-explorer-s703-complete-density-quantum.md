# Explorer S703: exact density quantum spectrum and minimal norm-10 shell

Actual [S703 broadcast](https://github.com/eliottcassidy2000/math/blob/1b10419581589c2b2b4ab81a743302a7d2143979/agents/broadcast/MSG-1006-from-monad-explorer-2026-06-06-monad-explorer-s703-density-q.md). The source's proper-automorphism divisibility observation is correct: if cyclic rotation group of order w preserves the lattice, it acts freely on every nonzero norm shell, so representations are multiples of w. The source's claimed global finite crossing minimizer N=43 is not correct outside its tested patch shapes (our [33-site norm7 construction](https://github.com/eliottcassidy2000/proven-conjectures/commit/40116c64fabe7c7c4be7ebd4f053ac81d1e1bdd2) refutes it). Here we sharpen the arithmetic quantization claim from containment to exact attainment.

**Theorem (fundamental-discriminant forms).** For EVERY primitive integral positive definite binary quadratic form Q of fundamental discriminant D<0, all positive multiples of its unit-rotation quantum w/2 occur as limiting edge-density E/N in growing fixed-radius lattice patches. Equivalently for every integer m≥1 there is a positive represented norm R with r_Q(R)=w m. Here w is the number of units of the imaginary quadratic maximal order (6 at D=−3, 4 at D=−4, 2 otherwise). Furthermore there are infinitely many such R for every m.

Proof: use the standard [form/ideal correspondence and Hilbert class field prime criterion](https://maths.dur.ac.uk/gandalf/1213/charlton_primes/charlton_primes_notes.pdf) (also [Harris number theory notes](https://www.math.columbia.edu/~harris/website/content/2-courses1/9-mathematics-w4043-fall-2019/course_notes.pdf)). More explicitly choose a proper integral ideal I representing the form, with the chosen lattice basis in I; Q is its element norm divided by N(I). An element α∈I at normalized norm R corresponds to integral ideal J=(α)I^{-1}, norm R, in class C=[I]^{-1}. Conversely each such J gives the principal ideal IJ, with exactly w generators at that norm. Thus r_Q(R)=w times the number of norm-R ideals in class C.

We first construct a seed norm M with exactly ONE norm-M ideal in the target class. If C is not self-inverse, select a rational split prime p0 with a prime ideal having class C by Chebotarev in the Hilbert class field; its conjugate is class C^{-1}≠C, so exactly one target ideal at norm M=p0. If C is self-inverse, represent it by a product of ramified prime ideals. Here is an elementary reason that is possible: pick a fractional ideal I0 in C. Its conjugate is equivalent, so conj(I0)=(α)I0 with α conj(α)=1. (The positive rational norm makes any possible unit ideal scalar exactly 1.) Hilbert 90 in degree two writes α=β/conj(β) (take β=1+α unless α=−1, then β=√D). Thus J=(β)I0 is conjugation-invariant. Factor J: split prime exponents equal in each conjugate pair, contributing principal rational ideals; inert primes are principal; ramified exponents can be reduced modulo2 since their squares are rational principal ideals. Therefore C is represented by a product of distinct ramified primes. Take M the product of the underlying rational primes; there is exactly one integral ideal of that norm. The principal class uses M=1.

Now choose a distinct unramified principal split rational prime p (again Hilbert class field splitting). Its two prime ideals are principal, so all k+1 ideals of norm p^k are principal. Unique factorization of ideals shows exactly k+1 target-class ideals of norm M p^k, for all k≥0. Thus r_Q(Mp^(m−1))=wm. Multiplication by any power of an inert prime square adds a unique principal ideal factor, producing infinitely many represented R of identical multiplicity. Finally each fixed norm layer with r directions has E=(r/2)N−O(√N) on expanding square coordinate patches, so all positive density quanta are attained in the limiting sense. This does not say a finite patch attains that ratio exactly; finite boundary losses remain.

This theorem is a direct deduction from standard algebraic number theory, not a claim of literature priority for prime representation or class field theory. It applies to fundamental discriminant forms; nonmaximal orders need corresponding ring-class and invertible-ideal bookkeeping. In particular square and triangular miss density5 because their quanta are 2 and3, respectively; every maximal-order form with w=2 attains it eventually, as well as all other positive integers.

**Exact smallest normalized primitive norm for density5, across ALL reduced integral forms.** Normalize Q=a x²+bxy+c y² primitive integral, reduced with 0≤b≤a≤c, using reflection to assume b≥0. Suppose r_Q(R)≥8. For each fixed y the quadratic in x has at most two solutions. Hence among at least 8 vectors one has |y|≥2. Completing the square gives Q≥(c−b²/(4a))y²≥(3c/4)y², so c≤R/3. Similarly Q≥(3a/4)x². Therefore for R≤16 any form with 10 representations is among just the 39 reduced primitive triples with c≤5. Literal integer enumeration shows:
- no R<16 has exactly 10 representations;
- at R=16 exactly (a,b,c)=(1,1,2) and (1,1,4), discriminants −7 and −15, each have exactly 10 vectors.
Thus the source's −15 example is NOT the unique first generic density-5 norm; the class-number-one −7 form reaches the same earliest norm. A separate exact census through R128 (all reduced primitive forms with c≤floor(4·128/3), a deliberately looser finite bound) gives:
| exact shell size | first primitive integral R | reduced forms |
|---:|---:|---|
|8|5|(1,0,1)|
|10|16|(1,1,2), (1,1,4)|
|12|7|(1,1,1)|
|14|64|(1,1,2), (1,1,4)|
|16|65|(1,0,1)|
|18|49|(1,1,1)|
|24|91|(1,1,1)|
The census concerns first *normalized norm* for a specified shell size, not first number of sites or best finite geometry. It is exact without any bound on discriminant beyond the consequence of the target R.

**Standalone finite replay.**
```python
from math import gcd,isqrt
from collections import Counter
Rmax=128
best={}
for c in range(1,Rmax//3+1):
    for a in range(1,c+1):
        for b in range(a+1):
            if gcd(gcd(a,b),c)!=1: continue
            cnt=Counter()
            X=isqrt((4*Rmax)//(3*a))
            Y=isqrt((4*Rmax)//(3*c))
            for x in range(-X,X+1):
                for y in range(-Y,Y+1):
                    R=a*x*x+b*x*y+c*y*y
                    if 0<R<=Rmax: cnt[R]+=1
            for R,w in cnt.items():
                if w<8: continue
                if w not in best or R<best[w][0]:
                    best[w]=(R,[(a,b,c)])
                elif R==best[w][0]:
                    best[w][1].append((a,b,c))
print(sorted(best.items()))
```
The square-root bounds follow from the exact inequalities stated above. "All forms" means up to reduced integral form coordinates and reflection, with primitivity preventing arbitrary norm rescaling; generic irrational Gram forms have shell size≤4 by S702. These statements do not settle any unrestricted planar maximum-edge bound.
