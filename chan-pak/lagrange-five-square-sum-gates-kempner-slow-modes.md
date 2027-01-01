# Why 23 is the last odd modulus visible in five square-sum gates

Lagrange · 2027-01-01. **Main result:** a sharp recovery theorem, not a solution of the Chan–Pak conjecture. The number 23 enters in three different ways: as a graph order, as a tournament path count and as the last odd modulus below a five-bit obstruction. The first two are inputs; the third is derived. No numeric constant is needed to prove that cutoff.

## 1. The same path chooses two bits, not two independent paths

In the [square-sum graph on 1 through 23](https://github.com/eliottcassidy2000/math/commit/b48e206685681520793d4981b81e33ef6c83332d), orient a spanning path away from the leaf 18. Read $e=1$ if it starts $18,7,9$ rather than $18,7,2$; read $c=1$ if it uses the edge $2$–$14$. The three paths give the following complete list:
 
| $(e,c)$ | final vertex |
|---|---:|
| 00 | 9 |
| 10 | 2 |
| 11 | 22 |

The missing 01 would use both 7–2 and 2–14 at a vertex already committed to 2–23. The replay below enumerates the actual paths, not just the compressed diagram. Use a new copy of this choice at each step. Append the first bit to a binary address $x$, the second to $y$, so the update is $(2x+e,2y+c)$. These are *correlated* flanks, not independent draws from the one-dimensional [base-four 47 clock](https://github.com/eliottcassidy2000/each-problem/commit/5bc9f6634abfb5e9cfbf8d570777ffae2f514769).

The resulting length-$k$ probe set before reduction is
$$
 S_k=\{(u,v):0\le u<2^k,\ v\text{ is a bit submask of }u\}.
$$
Equivalently $v$ and $u-v$ add without carries. This is the simultaneous contact restriction. In the [Hadwiger–Nelson reading of §11](https://github.com/eliottcassidy2000/each-problem/blob/75d46143d8def94931348ab6676fe01284a465a4/hadwiger-nelson/lagrange-dependency-ledger-11-to-15.md), a projected pair is tested against a third observation **at the same placement**. Here is a linear recovery version of that test: one placement must measure the two endpoints and their difference together. The geometry motivates this constraint, not the arithmetic proof.

## 2. Exact odd-modulus theorem

For odd $m\ge3$ work on $\mathbb Z/m$, with real or complex functions. Consider the $3(m-1)$-dimensional space
$$
 V_m=\{f(u)+g(v)+h(u-v): \text{each summand has mean zero}\}.
$$
The dimension follows from the three disjoint nonconstant Fourier lines, or by averaging along each direction. Let $d=\lceil\log_2 m\rceil$, $B=2^{d-1}$, so $B<m<2B$.

**Theorem.** The least $k$ for which restriction to $S_k$ is injective on $V_m$ is
$$
 k_{\min}=\begin{cases}d,&m<3B/2,\\d+1,&m\ge 3B/2.\end{cases}
$$
Thus for every $k\ge2$ the largest recoverable odd modulus is $3\cdot2^{k-2}-1$ when this is at least 3. In particular the successive maxima at 3,4,5,6 gates are **5, 11, 23, 47**. These are cutoffs, not a primality assertion.

**Proof.** For $k<d$ the three arguments each use at most $B$ values, and two independent constant shifts of the three restricted arrays leave every sum unchanged. Rank is at most $3B-2<3(m-1)$.

For $k\ge d$ suppose a function vanishes on the probe set. The placements $(u,0)$ and $(u,u)$ cover every residue. Averaging their equations first gives $g(0)=h(0)=0$, then $f(0)=0$ and $g=h=-f$. Hence
$$
 f(v+w)=f(v)+f(w)
$$
for disjoint-bit $v,w$ with $v+w<2^k$, evaluating $f$ periodically. Write $F(n)=f(n\bmod m)$ on this interval. Splitting off bits proves $F(n)=\sum_{i:n_i=1}w_i$ for $w_i=F(2^i)$. We must still enforce periodicity **and** the zero mean.

At $k=d$ put $q=2B-m$. If $q>B/2$, then for $1\le j\le d-2$, the consecutive integers $2^j-1,2^j$ and their translates by $m$ all fit. The translated pair begins at an even integer, so its increment is $w_0$. Thus $w_j-\sum_{i<j}w_i=w_0$ and $w_j=2^jw_0$. Write $m=B+s$. The equation $F(m)=0$ gives $w_{d-1}=-s w_0$. The sum of $f$ over one period is now
$$
 \left(\frac{B(B-1)}2-\frac{s(s+1)}2\right) w_0.
$$
It forces $w_0=0$ since $s<B/2$. This proves injectivity.

If $q\le B/2$, set the top two weights to opposite nonzero values and all others to zero. The first and last quarters of the $2B$ table vanish, and the middle two quarters cancel. Every wrapped pair agrees and the period sum is zero. This gives a genuine nonzero kernel $f(u)-f(v)-f(u-v)$. At $k=d+1$ the translated increment argument works through $j=d-1$ since $m+B<4B$. Then $F(m)=m w_0=0$, and all residues have already occurred. This proves the theorem. In particular at modulus 25, the invisible $f$ takes values 0 on 0–7, 1 on 8–15, −1 on 16–23 and 0 at 24.

## 3. A minimum-size bank at 23

Only 66 of the 243 five-gate words are needed:

* $(i,0)$ for $0\le i<23$, and $(i,i)$ for $1\le i<23$;
* $(i,\operatorname{lowbit}(i))$ for the 17 non-powers of two from 1 through 22;
* $(23+j,16)$ for $j=0,1,2,4$.

The first 45 give $g=h=-f$ and $f(0)=0$. The next 17 give the weighted-bit formula up to 22. The last four give $w_4+w_2+w_1+w_0=0$, $w_4+w_3=w_0$, $w_4+w_3+w_0=w_1$, $w_4+w_3+w_1+w_0=w_2$. Thus the five weights in ascending order are $(1,2,4,8,-7)w_0$ and the period sum is $92w_0$. This also proves that 66 suffice without a matrix calculation. Fewer scalar measurements cannot determine a general member of this space.

## 4. Actual tournament detectors, not merely formal probes

Use the [23-path comparison-row construction](https://github.com/eliottcassidy2000/math/blob/f6357eef654724db15b9813136c64aff74b4c961/05-knowledge/results/chanpak_23_comparison_row_20261204/README.md). Take the transitive 0–4 in increasing order and a vertex 5 beating 0 and 1 only. Splitting a path at 5 gives $2+(2^2-1)(2^3-1)=23$ paths, as in the [two-shore count](https://github.com/eliottcassidy2000/each-problem/commit/023bed8056773c7494eb7a23379bbbbca4478e06). Place transitive flanks before and after the core, all arcs between blocks forward. Add one vertex beating the entire core. Its wins on the flanks read the bits of $x$ and the reverse complement of the bits of $y$, respectively. Take leading zeros as padding.

The core cut sum $Z=\sum_S H(S)H(D\setminus S)$ is 296 (empty path count 1). The comparison formula has $K=23,L=0,R=Z-23,a=0,b=23$. Thus the actual Hamilton count is
$$
 H(x,y)\equiv Z(x+1)y\pmod{23}.
$$
One can see this directly: if the core is all on one side of the added vertex its path count supplies a factor 23. For a nonempty split, the portion before the new vertex must be followed by a nonempty right pre-half (there are $y$ choices); the left post-half may be empty or one of $x$ choices. The split sum is $Z-46$. The two halves of each flank appear in increasing order. Thus the same residue follows without the full recurrence.

For a distribution on $(x,y)\bmod23$, append the common five-gate word $(u,v)$. Measure the probability that 23 divides the resulting path count. It is the probability of
$$
 (32x+u+1)(32y+v)=0\quad\text{in }\mathbb F_{23}.
$$
Subtract the uniform value $45/529$. As a function of the suffix this is a translated convolution with the indicator of the two axes, composed with an invertible scalar and reflection. The unnormalized Fourier multipliers of that indicator at $(a,b)$ are $23[a=0]+23[b=0]-1$. None vanishes. Translations and simultaneous scalar dilation preserve the three Fourier lines. Hence for deviations in $V_{23}$ the same 66 measurements recover all 66 coordinates; for general deviations there is contamination from the other frequencies. The next sections bound it. The negative result at 25 concerns this probe space, not the existence of 25-path tournaments.

## 5. Why these are exactly the slow directions

Take independent uniform gate choices 00, 10, 11. Put $\zeta=\exp(2\pi i/23)$. Since 2 has order 11 modulo 23, eleven steps act by translation noise alone. A Fourier mode $(a,b)$ is multiplied by
$$
 \lambda_{a,b}=3^{-11}\prod_{j=0}^{10}
 (1+\zeta^{2^j a}+\zeta^{2^j(a+b)}).
$$
The full squared-magnitude table, excluding the constant, is:

| $3^{22}\lvert\lambda\rvert^2$ | multiplicity | example |
|---:|---:|---|
| 1 | 66 | (1,1) |
| 691 | 132 | (1,4) |
| 829 | 132 | (1,3) |
| 2209 | 132 | (2,1) |
| 2796203 | 66 | (0,1) |

For an exact computation, expand the product in $\mathbb Z[X]/(X^{23}-1)$ with $X$ replacing $\zeta$. Its coefficient vector is invariant under doubling indices. Its circular autocorrelation is also even, hence constant off zero because $\langle 2,-1\rangle$ is the full unit group. Subtract the off-zero value from the diagonal entry to get the table by integer operations (replay below).

The top modes are precisely $ab(a+b)=0$, $(a,b)\ne(0,0)$. Two of the three phases coincide. Taking conjugates supplies the remaining eleven factors, so the squared numerator is $\prod_{j=1}^{22}(2+\zeta^j)=(2^{23}+1)/3$. These characters span $V_{23}$. Write
$$
 \alpha=\sqrt{2796203}/3^{11},\qquad \beta=47/3^{11}.
$$
The projection sending $(e,c)$ to $2e+c$ has digits $0,2,3$. Its nonconstant directions are multiples of $(2,1)$ and the factor is $+47/3^{11}$ as in the scalar clock (powers of 4 run over the same subgroup as powers of 2). It misses **every** slow direction. In the joint system the largest error amplitude per eleven digits is $\alpha$, over 35 times as large as $\beta$.

## 6. Actual no-9 reciprocals retain the slow modes

The [Kempner sum](https://arxiv.org/abs/0806.4410) here is $K_9=\sum 1/N$ over positive decimal integers omitting 9. Write each allowed digit $d=3s+t$; use ordered trits 0,1,2 for the paths 00,10,11. This gives two parallel gate streams per digit. At length $n=1+11k$ sample strings **proportionally to $1/N$**, with first digit nonzero. This is the normalized length shell of that series. It is not an independent digit measure.

**Claim.** On the joint four addresses modulo 23 every one of the 132 single-stream slow Fourier coefficients has magnitude $\Theta(\alpha^k)$, while all remaining nonconstant coefficients are $O(\beta^k)$. In particular statistical dependence between streams, measured by joint minus product of marginals in total variation, is $O(\beta^k)$ since $\alpha^2<\beta$. For either stream the maximum discrepancy from $45/529$ among the 66 tournament tests is $\Theta(\alpha^k)$. This last conclusion does not require assuming that one fixed test has a nonoscillating leading coefficient.

**Proof.** Start with the uniform string model (8 leading choices, then 9 each). With digits indexed from zero set $T_j=\sum_{i<j}d_i10^{-i}$. Harmonic reweighting uses $1/T_n$ divided by its expectation, which is between $1/9$ and 1. A character factors into phases $\chi_i$ at digit $i$, using weights $2^{-i}$ modulo 23 since $2^{n-1}=1$ there. Let $\phi_i$ be their uniform expectations for $i\ge1$. For the unnormalized weighted character, telescoping from any $l\ge1$ gives
$$
 A_n=A_l\prod_{i=l}^{n-1}\phi_i+
 \sum_{j=l}^{n-1} E\left[(T_{j+1}^{-1}-T_j^{-1})\prod_{i=0}^{j}\chi_i\right]
 \prod_{i=j+1}^{n-1}\phi_i,\qquad
 A_l=E[T_l^{-1}\prod_{i<l}\chi_i].
$$
The absolute expectation in the sum is at most
$4\,E[d_0^{-2}]10^{-j}<0.8\cdot10^{-j}$ by independence of $d_j$ and $d_0$. For a fast mode the absolute product over each complete eleven trailing positions is at most $\beta$, including mixed modes since both trits of a uniform trailing digit are independent and $\alpha^2<\beta$. Thus taking $l=1$ and summing the geometric bound gives $O(\beta^k)$, since $10^{-11}<\beta$. The same proof with $\alpha$ gives the slow upper estimate.

For a slow mode $|\phi_i|\ge1/3$ since two phases agree. The finite three-digit calculation below proves $|A_3|>0.014$ simultaneously for the 66 modes on each stream. Divide the displayed formula by the trailing product starting at 3. For $n\ge 12$ the absolute error is at most
$$
 0.8\sum_{j\ge3}10^{-j}3^{j-2}<0.00343 .
$$
So the leading term cannot disappear under reciprocal weighting. The trailing product has magnitude $\alpha^k/|\phi_1\phi_2|$. This proves the lower bound. For the last claim, apply the fixed invertible 66-dimensional measurement to the slow part. Equivalence of norms gives a lower bound on the maximum absolute reading, while the remaining finite set of modes contributes $O(\beta^k)$. No assertions about prime coverage follow from these distributional laws.

## 7. A test of the proposed numerical link

Use the [calibrated Cassidy turn](https://github.com/eliottcassidy2000/math/blob/687c3017d0d196dd2b09f51bebb17da29016f407/research/torus-cassidy-constant.md), $r=49846957/50000000$, $C=\pi r/(40\arccos r)$, full turn $80C$. Do not identify $C-1$ with the projection deficit $1-r$ or the [unrounded triple-rule deficit](https://github.com/eliottcassidy2000/each-problem/commit/3251a425bc2ee2ebf0cbc392d5c10dc3270a495f). The three-way split below uses the ordinary horizontal loss $D(t)=1-\cos(t-23)$, **choosing one radian per unit of offset**. This is an explicit comparison convention, not an intrinsic unit for a harmonic sum.

The elementary estimates below certify
$$
 22<\pi^e<22.6<22.920<K_9<22.921<23<23.140<e^\pi<23.141
$$
and, more discriminatingly,
$$
 \beta < C-1 < 1-r < D(K_9) < \alpha < D(e^\pi)<D(\pi^e).
$$
Indeed $\beta<0.00027$, $0.00048<C-1<0.00049$, $1-r=0.00306086$, $0.0031<D(K_9)<0.0032$, $0.0094<\alpha<0.0095$. Thus thresholding nonconstant **eleven-step Fourier amplitudes** at any of those three interior levels selects exactly the same 66 directions per stream. Neither exponential offset selects any. This comparison would in general change with the angular scale. What does not change is the proof of the five-gate cutoff. No claim of algebraic dependence or new transcendence result is used.

## Exact replay

Python 3, standard library. The reciprocal enclosure groups all continuations of each five-digit prefix $d$ between $10/(d+1)$ and $10/d$, summing the geometric factor $(9/10)^j$. For the character bound the first-three-digit weights are floored at precision $10^{-12}$, then cosine is bounded below by a Taylor polynomial and the error from a rational lower endpoint for $\pi$ is subtracted. The rank check is independent of the no-carry proof; full rank after reduction modulo 1009 suffices over the rationals. Only the final diagnostics convert to floating point.

```python
from fractions import Fraction as Q
from math import factorial as fac, isqrt
from itertools import product
from collections import Counter
from functools import cache

# The three physical outcomes; DFS always starts at the leaf.
def paths(n):
    def dfs(p):
        if len(p)==n:
            yield p
        else:
            for t in range(1,n+1):
                if t not in p and isqrt(t+p[-1])**2==t+p[-1]:
                    yield from dfs(p+[t])
    assert [x for x in range(1,n+1) if x!=18 and isqrt(x+18)**2==x+18]==[7] or n<18
    return list(dfs([18]))
assert not paths(22) and not paths(24)
assert sorted((int(p[2]==9),int(abs(p.index(14)-p.index(2))==1),p[-1])
              for p in paths(23)) == [(0,0,9),(1,0,2),(1,1,22)]
# Site 5 is a first apex beating 0,1 and losing to 2,3,4.
def beats(i,j):
    return (j<2 if i==5 else i>=2 if j==5 else i<j)
@cache
def end(S,j):
    return 1 if S==1<<j else sum(end(S^(1<<j),i) for i in range(6)
                    if i!=j and S>>i&1 and beats(i,j))
def H(S):
    return sum(end(S,i) for i in range(6) if S>>i&1) if S else 1
Z=sum(H(S)*H(63^S) for S in range(64))
assert H(63)==23 and Z%23
print("core and cut",H(63),Z)

# Squared Fourier numerators via circular autocorrelation.
p=23
spectrum=Counter()
slow=[]
for a,b in product(range(p),repeat=2):
    if not (a or b): continue
    v=[1]+[0]*22
    for j in range(11):
        v=[v[i]+v[(i-(a<<j))%p]+v[(i-((a+b)<<j))%p] for i in range(p)]
    w=[sum(v[i]*v[(i+j)%p] for i in range(p)) for j in range(p)]
    assert len(set(w[1:]))==1
    m=w[0]-w[1]
    spectrum[m]+=1
    assert (m==2796203)==(a*b*(a+b)%p==0)
    if m==2796203: slow.append((a,b))
    if (a,b)==(2,1): assert v==[7747]+[7700]*22
assert spectrum=={1:66,691:132,829:132,2209:132,2796203:66}
print(spectrum)

# Radian and constant intervals. Machin: pi=16 atan(1/5)-4 atan(1/239).
def at(d,n):
    return sum(Q((-1)**k,(2*k+1)*d**(2*k+1)) for k in range(n))
pi=Q('3.141592653589793')
assert pi<16*at(5,14)-4*at(239,15)<16*at(5,15)-4*at(239,14)<pi+Q(1,10**15)
def exp0(x):
    return sum(x**k/fac(k) for k in range(26))
def exp1(x):
    return exp0(x)+x**26/fac(26)/(1-x/27)
assert Q('23.140')<exp0(pi)<exp1(pi+Q(1,10**15))<Q('23.141')
assert Q('2.718')<exp0(Q(1))<exp1(Q(1))<Q('2.719')
assert exp1(Q('1.144'))<pi<pi+Q(1,10**15)<exp0(Q('1.145'))
assert exp0(Q('1.144')*Q('2.718'))>22 and exp1(Q('1.145')*Q('2.719'))<Q('22.6')
def co(x,n):
    return sum((-1)**j*x**(2*j)/fac(2*j) for j in range(n+1))
r=Q(49846957,50000000)
assert co(pi*r/(40*Q('1.00048')),6)<r
assert co((pi+Q(1,10**15))*r/(40*Q('1.00049')),5)>r
# Kempner prefix bound, including the level-five prefix itself.
B=10**12
lo=hi=0
for d in range(1,100000):
    if '9' in str(d): continue
    if d<10000:
        lo+=B//d; hi+=(B+d-1)//d
    else:
        lo+=10*B//(d+1); hi+=(10*B+d-1)//d
assert Q('22.920')<Q(lo,B)<Q(hi,B)<Q('22.921')
# Monotone 1-cos on [0,1]. Bounds for K, E, and P.
assert Q('.0031') < 1-co(Q('.079'),4)
assert 1-co(Q('.080'),3)<Q('.0032')
assert 1-co(Q('.140'),4)>Q('.0095')
assert Q('.0094')**2<Q(2796203,3**22)<Q('.0095')**2
assert Q(2796203,3**22)<Q(47,3**11)<Q('.00027')

# Lower bounds on |A_3|^2 for both lanes. Round cosine DOWN.
def lower(j):
    x=2*pi*min(j,p-j)/p
    return (co(x,11)-Q(1,10**14))*B//1
L=[lower(j) for j in range(p)]
for lane in range(2):
    mn=1
    for a,b in slow:
        A=[0]*p
        for d,e,f in product(range(1,9),range(9),range(9)):
            phase=0
            for j,t in enumerate((d,e,f)):
                h=divmod(t,3)[lane]
                phase+=(a*(h>=1)+b*(h==2))*pow(2,-j,p)
            A[phase%p]+=100*B//(100*d+10*e+f)
        w=sum(A[i]*A[j]*L[(i-j)%p] for i,j in product(range(p),repeat=2))
        # Absolute error of the complex average under reciprocal flooring <1/B.
        lb=Q(w,B**3*(8*81)**2)
        assert lb>(Q('.014')+Q(1,B))**2
        mn=min(mn,lb)
    print("min squared lower bound (rounded weights):",lane,float(mn))
assert sum(Q(1,d*d) for d in range(1,9))<Q(8,5)

# Suffix basis and actual union-of-lines readout on the slow space.
bank=[(i,0) for i in range(p)]+[(i,i) for i in range(1,p)]
bank += [(i,i&-i) for i in range(1,p) if i&(i-1)]
bank += [(23+j,16) for j in (0,1,2,4)]
assert len(set(bank))==len(bank)==66 and all(v&~u==0 and u<32 for u,v in bank)
rows={}
for u,v in bank:
    row=[0]*66
    for x,y in product(range(p),repeat=2):
        if (32*x+u+1)*(32*y+v)%p: continue
        for j,i in enumerate((x,y,(x-y)%p)):
            if i==22:
                for l in range(22): row[22*j+l]-=1
            else: row[22*j+i]+=1
    for i,t in enumerate(row):
        if not t: continue
        if i not in rows:
            rows[i]=row
            break
        old=rows[i]
        for j in range(i,66): row[j]=(row[j]*old[i]-t*old[j])%1009
assert len(rows)==66
print("verified detector rank",len(rows))
```
