# Transfer 464 — full sparse-pair counts and the exact canonical factorial-moment clock

Frozen index 4028; [death-star S48, THM-963 actual source and Lean/recon](https://github.com/eliottcassidy2000/math/commit/37ea8c19a199b75e54a4b9412ce336bcd54af79f). The archived proof treats reduced ratio sum≤13 and at most three branches through sum≤27; the named next step was the ±1 sparse branches. We do not claim a new Lean kernel check. This closes that pair ledger and extends it to the entire thirteen-order factorial-moment clock using an analytic minimal-period criterion.

## 1. Sparse branch count, including the nonunit lift

For speeds i<j write g=gcd(i,j), a=i/g,b=j/g, and Q=q/d where d=gcd(g,q). Work at x=g t modulo 1. The determinant z=b w_a−a w_b obeys 14|z|<a+b; conversely each such z gives one nonempty circular interval. To calculate it take u with b u≡z mod a in [0,a−1] (u=0 if a=1), w=(b u−z)/a. Define
```
L_z=max((14u−1)/(14a),(14w−1)/(14b))
R_z=min((14u+1)/(14a),(14w+1)/(14b)).
```
All solutions of the witness relation differ by (a,b), translating the interval by an integer. Distinct z yield disjoint circular intervals because strict band failures have unique witnesses. This yields the exact count
```
N_ij(q)=d Σ_{|z|≤floor((a+b−1)/14)} [ceil(Q R_z)−floor(Q L_z)−1] −1.
```
The sum is on real intervals, not clipped to [0,1]: each interval shorter than one contains at most one integer-grid lift of a given residue. Multiplication by g maps q-grid phases to the Q-grid d-to-one, and subtraction removes p=0 exactly once. This resolves the sparse branches without assuming a unit bottom speed. For z=0 the narrow count agrees with THM-961/963. Because the strict inequality also locks sum=14, the canonical [1..13] pair bank is **52 locked and 26 three-branch** (the additional reduced pairs are (1,13),(3,11),(5,9)). The archived 49 count is correct for its stricter≤13 hypothesis.

All 78 unordered pairs independently matched direct modular counts at every q=2..300, total 23,322 checks. This is a specialization of the earlier rational AP determinant interval method, now with the full all-modulus residue count.

## 2. An analytic minimal-clock law for any monotone function of depth

For any finite positive integer speed set V, let C(t)=# bad at threshold 1/14 and f an increasing (nondecreasing) function on {0,..,|V|}. Write μ=∫_0^1 f(C(t))dt, and E(q)=Σ_{p=1}^{q−1}f(C(p/q))−q μ. At each distinct rational tooth endpoint x∈[0,1), set L_x=C(x−),A_x=C(x),R_x=C(x+), periodic boundary convention. Strict failure means A_x≤min(L_x,R_x).

The exact general step-function formula is
```
E(q)=−f(|V|)+Σ_x [−(f(R_x)−f(L_x)){−qx}
                        +(f(A_x)−f(R_x)) 1_{qx∈Z}].
```
Proof: first use the right-continuous step function whose post-knot value is f(R_x), then adjust the possible grid point exactly at x by f(A_x)−f(R_x). For a jump J at x, the count above that cut on the full grid p=0..q−1 is q−ceil(qx), while its integral is 1−x, giving −J{−qx}; the zero endpoint can be represented as the initial value and has no such correction. Subtract the origin f(|V|) to match the census. This is the marked endpoint correction; it includes simultaneous starts and ends.

For each x the bracket attains its minimum f(A_x)−f(R_x) at alignment qx∈Z. Off alignment, if J≥0 it is strictly greater than −J≥f(A_x)−f(R_x) when J>0; if J<0 it is positive, hence greater than the aligned value≤0. For J=0 it is zero off alignment, strictly greater unless all three f-values coincide. Consequently:
- **Minimum** E_min=−f(|V|)+Σ_x(f(A_x)−f(R_x)).
- **Unique minimizing residue and exact least period** T=lcm of the reduced denominators of the *active* endpoints, those with f(L_x),f(A_x),f(R_x) not all equal (T=1 if empty). The formula has period T, and all brackets simultaneously attain their minimum iff every active denominator divides q. Thus any positive period must be a multiple of T. No numerical period search or Fourier noncancellation assumption needed.
- **Exact mean** over q mod T is −f(|V|)+Σ_x [f(A_x)−(f(L_x)+f(R_x))/2]/den(x). Indeed the mean fractional part is (b−1)/(2b), the mean alignment is 1/b, and signed jumps telescope.
This applies to any monotone depth score, whether or not the speeds are coprime, and in particular every factorial moment. It complements Transfer 452's reverse inequality for the *decreasing* B5 score.

## 3. All canonical moment clocks

Let V={1,...,13}, S_k(q)=Σ_p binom(C(p/q),k) (unordered k-subset failure counts). There are 176 distinct endpoint addresses. Below E_k=S_k−q μ_k. The exact means and periods come from rational endpoint computations above, the maxima from exhaustive integer arithmetic over one proven period. The minima occur only at q≡0 mod the stated period; all maxima except k=1 occur at one residue (last column).

|k|μ_k|active endpoints|least period|E_min|E_max|maximizing residue|
|---:|---:|---:|---:|---:|---:|---:|
|1|13/7|176|5045040|−104|138/7|19500 (420 total)|
|2|462821/210210|170|5045040|−247|45511/2695|3880812|
|3|481141/105105|42|5045040|−602|1139818/105105|2|
|4|6097129/630630|30|5045040|−1447|−1367404/315315|2|
|5|40761569/2522520|22|5045040|−2580|−40761569/2522520|1|
|6|52211311/2522520|18|5045040|−3433|−52211311/2522520|1|
|7|50881679/2522520|14|5045040|−3432|−50881679/2522520|1|
|8|764449/51480|12|720720|−2574|−764449/51480|1|
|9|1465351/180180|10|360360|−1430|−1465351/180180|1|
|10|193183/60060|8|120120|−572|−193183/60060|1|
|11|10441/12012|6|24024|−156|−10441/12012|1|
|12|157/1092|4|2184|−26|−157/1092|1|
|13|1/91|2|182|−2|−1/91|1|

In particular the second-moment aggregate carries the full period 5,045,040 even though the upper moment clocks shrink. Its mean E_2=−11166263/140140. The lower envelope S2≥q μ2−247 holds for every q, and is sharp exactly at multiples of the full period. For k≥4, the finite-grid normalized moment is always strictly smaller than q μ_k, not just asymptotically.

Against the source's independent-pair baseline, D2(q)=S2(q)−78(q−1)/49 has linear coefficient 128201/210210>0, plus E2+78/49. The lower envelope proves D2>0 for q≥403. The remaining exact branch scan q=2..402 finds the **last nonpositive q=168**, so all q≥169 have positive aggregate deviation. At q=14, S2=15; q=13, S2=0. A positive pair deviation alone does not settle B5 because the signed higher-order terms remain.

## 4. Executable replay

```python
from math import gcd,lcm,comb,ceil,floor
from fractions import Fraction as F
from itertools import combinations
from collections import defaultdict
import numpy as np
V=range(1,14);P=lcm(*(14*v for v in V))
def branch(a,b,z):
    u=0 if a==1 else z*pow(b,-1,a)%a
    w=(b*u-z)//a
    return max(F(14*u-1,14*a),F(14*w-1,14*b)),min(F(14*u+1,14*a),F(14*w+1,14*b))
def npair(i,j,q):
    g=gcd(i,j);a=i//g;b=j//g;d=gcd(g,q);Q=q//d
    Z=(a+b-1)//14
    return d*sum(ceil(Q*R)-floor(Q*L)-1 for z in range(-Z,Z+1) for L,R in [branch(a,b,z)])-1
for i,j in combinations(V,2):
    for q in range(2,301):
        assert npair(i,j,q)==sum(14*min(i*p%q,-i*p%q)<q and 14*min(j*p%q,-j*p%q)<q for p in range(1,q))
X=sorted({F(k,14*v)%1 for v in V for n in range(v) for k in (14*n-1,14*n+1)})
def depth(x):return sum(14*min(v*x%1,(-v*x)%1)<1 for v in V)
E=[]
for i,x in enumerate(X):
    prev=X[i-1] if i else X[-1]-1
    nxt=X[i+1] if i+1<len(X) else X[0]+1
    E.append((x,depth((prev+x)/2),depth(x),depth((x+nxt)/2)))
for k in range(1,14):
    f=lambda c:comb(c,k)
    mu=sum((X[i+1]-X[i] if i+1<len(X) else 1+X[0]-X[i])*f(R) for i,(x,L,A,R) in enumerate(E))
    G=defaultdict(list)
    for x,L,A,R in E:
        if not f(L)==f(A)==f(R):G[x.denominator].append((x.numerator,f(L),f(A),f(R)))
    T=lcm(*G);qv=np.arange(T,dtype=np.int64)
    C=np.full(T,-f(13)*P,dtype=np.int64)
    for b,grp in G.items():
        z=np.arange(b,dtype=np.int64);v=np.zeros(b,dtype=np.int64)
        for a,L,A,R in grp:
            v-=(R-L)*((-a*z)%b)*(P//b)
            v+=(A-R)*P*((a*z)%b==0)
        C+=v[qv%b]
    assert (C==C.min()).sum()==1 and C.argmin()==0
    print(k,mu,T,F(int(C.min()),P),F(int(C.max()),P),int(C.argmax()),int((C==C.max()).sum()))
    for q in range(2,151):
        direct=sum(comb(sum(14*min(v*p%q,(-v*p%q)%q)<q for v in V),k) for p in range(1,q))
        assert F(int(C[q%T]),P)==direct-q*mu
assert max(q for q in range(2,403) if 49*sum(npair(i,j,q) for i,j in combinations(V,2))<=78*(q-1))==168
```

## 5. Archive lenses and next questions

- [Coupled denominator rays](https://github.com/eliottcassidy2000/math/commit/6a6c0a279eb4fb4de5f9745cde4c4a675d0836e3) distinguish continuous dimension from the finite congruence component; the exact clock here depends on *active* reduced denominator knots, even when the integral moment is one scalar. Could the minimal-clock formula separate genuinely coupled residual packet moments?
- [Numerology 52, signed Cayley–Dickson period 52·3^a](https://github.com/eliottcassidy2000/math/blob/40b3e212813d0974d1926a563197d4934d07600a/05-knowledge/results/session168_computational_structures_20261103/clocks/NOTE.md) hides a period from a path-cover profile. Here 52 is instead the number of locked pairs; the shared numeral does not identify the two mechanisms. The analogous test is which monotone observer has no active seam at a given prime-power denominator.
- [Translations marked prime-knot midpoint register](https://github.com/eliottcassidy2000/translations/blob/main/dirichlet-grh/prime-knot-and-midpoint-register.md) distinguishes sign-favorable interpolation from two-sided control; the per-knot correction here is minimized by alignment for monotone scores. Can the signed Bonferroni observer obtain one favorable joint clock without discarding its actual phase signs?
- Peer Euclid's [full finite q≤56 feasibility bank at 4/55](https://github.com/eliottcassidy2000/each-problem/commit/51bb183597f4f1c95a94e5d9517a1aa8c7d6b492) fails at q57, exemplifying why a finite cutoff needs actual denominator control. Our all-modulus claim is narrow: canonical/monotone moment clocks are exact; arbitrary dense-core live floors, unconditional LRC and Erdős151 remain open.
