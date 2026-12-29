# KPS S7: actual collar weights, double-zeta slope series, and a failed two-orbit dichotomy

[Archived message](https://github.com/eliottcassidy2000/math/commit/2dc9898c5f0f25c71b0843356855f44b6967847f), [source scripts](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/04-computation/lrc14_census_toeplitz_ramanujan_kps.py) and [OPUC/census](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/04-computation/lrc14_census_modular_verblunsky_kps.py). The source gets the unweighted unit-atom Ramanujan matrix right, but that is NOT generally the limiting normalized physical measure. Its two-class conjecture also omits partial four-atom orbits. This transfer extends the already proved [Farey tent law](https://github.com/eliottcassidy2000/each-problem/blob/627104795c46adfd07d29647d8f70fb4c7c6dd0e/lonely-runner/erdos-named-02643-mac-mini-s38-farey-clearance-tail-boundary-layer.md) and [peer entropy spectrum](https://github.com/eliottcassidy2000/each-problem/commit/dd90cd914c4d85bc7a5e272f49daf5f5d3256b9a), not a new claim of those results.

## 1. Exact all-shell Farey law and physical weights

For consecutive speeds [1,N−1], consecutive Farey fractions a/b<c/d of order N−1 satisfy bc−ad=1 and b+d>=N. Within the gap, g(t)=min(bt−a,c−dt). Indeed any other (p,q), 1<=q<=N−1, is an integral combination of the two denominator/numerator columns. Both coefficients positive would force q>=b+d>N−1. With opposite signs (or one zero) the absolute difference |qt−p| is at least the smaller of the two gap expressions. Thus the tent's maximum is 1/(b+d), at (a+c)/(b+d). Every coprime ordered denominator pair b,d<=N−1, b+d>=N occurs once. This proves, at every h>0,
μ_N(h)=Σ_{b,d} (1−h(b+d))_+/(bd),
with those conditions. Grouping by s=b+d gives the exact harmonic shell weight 2H_{N,s}/s where H_{N,s}=Σ_{s−N+1<=b<=N−1,(b,s)=1}1/b. Hence the slope jump at h=1/s is exactly 2H_{N,s} (if the shell exists). We independently checked 236 rational thresholds N=2..60.

For 1/(N+1)<h<1/N, only s=N survives. The maxima are a/N for units a, and at a/N the binding speed b=a^{-1} mod N gives the left width ε/b and N−b the right width ε/(N−b), ε=1/N−h. Thus
μ_N(h)=2ε H_N, H_N=Σ_{1<=b<N,(b,N)=1}1/b.
The normalized physical unit weight is p_a=(1/b+1/(N−b))/(2H_N). The Fourier limit is actually Σ_a p_a exp(−2πika/N). It is proportional to the unweighted Ramanujan sum for every k iff all p_a equal, which by distinct values of b(N−b) occurs iff φ(N)<=2, i.e. N=2,3,4,6. For the unit-mass artificial skeleton, c_N(k)=Σ_{d|gcd(N,k)}d μ_Mobius(N/d), so Σ_N c_N(k)/N^s=σ_{1−s}(k)/ζ(s) for k≠0 and Re s>1, by absolutely convergent divisor summation. At k=0 the series is ζ(s−1)/ζ(s) for Re s>2. These statements do not imply a multiplicative physical measure.

## 2. The actual collar slope has a double-zeta series

For Re s>1 and real r>=1,
Σ_{N>=2} N^{-s} Σ_{1<=b<N,(b,N)=1} b^{-r}
= ζ(s,r)/ζ(s+r), where ζ(s,r)=Σ_{m>j>=1}m^{-s}j^{-r}.
Indeed every ordered positive pair m>j has a unique gcd d and primitive pair (N,b); the weight splits by d^{−s−r}. Absolute convergence justifies the grouping. The ARCHIMEDEAN terminal slope 2H_N has series
Σ_{N>=2} (2H_N)/N^s = 2ζ(s,1)/ζ(s+1).
In particular Σ_{N>=2} 2H_N/N²=2 exactly. To see ζ(2,1)=ζ(3) without invoking a conjecture, group the convergent sum Σ_{a,b>=1}1/[ab(a+b)] by a+b to get 2ζ(2,1); summing b first gives Σ_a H_a/a²=ζ(2,1)+ζ(3). This is a new physical-slope bridge: the zeta denominator shifts by one relative to the unweighted Ramanujan skeleton. H_N itself is not multiplicative (H_2=1,H_3=3/2,H_6=6/5).

For nonzero k the collar slope moment is 2 Re Σ_{(b,N)=1}e^{−2πik b^{-1}/N}/b, using reflection. It retains the inverse phase and is not in general a divisor-only Ramanujan moment. No assertion that the double zeta identity resolves RH or LRC.

## 3. Exact conditioning and determinants at the whole unit grid

For the normalized limiting measure on N roots of unity take the N×N Toeplitz Gram T with entries μhat(j−l), 0<=j,l<N. The finite Fourier transform diagonalizes it exactly: its nonzero eigenvalues are N p_a, with multiplicity one per unit (zero elsewhere), so rank φ(N). The largest-to-smallest nonzero eigenvalue ratio is b_*(N−b_*)/(N−1), where b_* is a nearest unit to N/2. Specifically:
- odd N: b_*=(N−1)/2 (distance 1/2);
- N divisible by 4: b_*=N/2−1;
- N≡2 mod4, N>=6: b_*=N/2−2;
- N=2: ratio 1.
These are units by the elementary gcd with 2 or 4, and no closer candidate is coprime. Thus the condition number is asymptotic to N/4, not one. The product of positive eigenvalues is
pdet T=N^{2φ(N)}/[(2H_N)^{φ(N)} (Π_{b unit} b)^2].
Moreover log(pdet T)/φ(N)=2−log(2H_N)+o(1) uniformly as N→∞: by Möbius inversion,
Σ_{b unit} log(b/N)=Σ_{d|N} μ_Mobius(d) Σ_{j<=N/d}log(j/(N/d))=−φ(N)+O(τ(N)log N);
the relative error vanishes by elementary divisor estimates.

For the leading square block of size φ(N) the normalized moment determinant is the squared Vandermonde times Π p_a, so
det T_{φ(N)} = pdet T / Π_{p|N} p^{φ(N)/(p−1)}.
Here |disc Φ_N|=N^{φ(N)}/Π_{p|N}p^{φ(N)/(p−1)}. Derive it directly from Φ_N(z)=Π_{d|N}(z^d−1)^{μ(N/d)} at each primitive root. The other factors contribute Φ_q(1)^{μ(q)φ(N)/φ(q)}, q=N/d>1. The unit reduction map is surjective; Φ_q(1) is p if q is a prime power and 1 otherwise, by induction from q=Π_{d|q,d>1}Φ_d(1). Only prime q survives. This proves the determinant factor, and answers the weighted orbit conditioning question without pretending a uniform atomic limit.

## 4. Exact counterexample to the proposed full-orbit/two-clash dichotomy

Replayed all 78 deletion pairs of [13] using ALL rational candidates a/q for q=2v,v+w,|v−w|>0 (allow nonreduced numerators then reduce). Exactly 36 have full unit orbit, 40 have only two partial atoms, and TWO have four partial atoms:
- remove {2,3}: M=2/17, atoms {6,8,9,11}/17, μ(h=1/14)=11/156;
- remove {4,5}: M=2/19, atoms {4,5,14,15}/19, μ=603/10010.
The latter type cannot be dismissed as necessarily fat. In the independent max-25 census from [transfer 416](https://github.com/eliottcassidy2000/each-problem/commit/9e79f76273056b4cc764875fe7dda5fe8f1e1005), the unique max-25 minimizer C={1,5,6,7,8,9,11,13,19,20,25} has μ=205739/5325320≈0.0386341, M=3/31, atoms {11,15,16,20}/31. Thus a partial four-atom type exists close to the sharp scoped minimum 313/9702. None is an unrestricted LRC counterexample.

At C*=[13] minus {6,10}, exact slopes from transfer 416 give at 1/10 (11,9), 3/10 (7,13), 7/10 (13,7), 9/10 (9,11), ascent and descent magnitudes. For 2/23<h<1/10 only these four peaks survive; the widths are ε times 1/11+1/9 or 1/7+1/13, so the actual probabilities at numerators 1,3,7,9 are (91,99,99,91)/380. The terminal Gram on the ten-site Fourier grid has four positive eigenvalues 91/38,99/38,99/38,91/38. This physical atom measure is not the uniform Ramanujan skeleton even though its support is a full orbit. Lower secondary peaks contribute to the fixed h=1/14 measure; one must not sum only global-maximal collars there.

Finally positive-definiteness of finite Toeplitz Gram or |α_j|<1 for an interval measure is automatic for positive mass and does not prove extremality. Dilation C→gC preserves measure yet annihilates all nonzero Fourier moments of order less than g; hence any fixed finite unnormalized Verblunsky "thermometer" can read a uniform initial block on a tight dilate. This rules out the claimed unconditional equivalence of small measure to finite-order atomicity. Primitive normalization or adaptive named moments are needed.

## Exact replay (Python)
```python
from fractions import Fraction as F
from math import gcd,prod
from itertools import combinations
def atoms(C):
    Q={2*v for v in C}|{v+w for v in C for w in C if v!=w}|{abs(v-w) for v in C for w in C if v!=w}
    ts={F(a,q) for q in Q for a in range(1,q)}
    def g(t):return min(min((v*t)%1,1-(v*t)%1) for v in C)
    M=max(map(g,ts))
    return M, sorted(t for t in ts if g(t)==M)
def mass(C,h):
    A=[(F(0),F(1))]
    for v in C:
        B=[((j+h)/v,(j+1-h)/v) for j in range(v)]
        R=[];i=j=0
        while i<len(A) and j<len(B):
            a=max(A[i][0],B[j][0]);b=min(A[i][1],B[j][1])
            if a<b:R.append((a,b))
            if A[i][1]<B[j][1]:i+=1
            else:j+=1
        A=R
    return sum(b-a for a,b in A)
for N in range(2,61):
    for h in [F(2*N+1,2*N*(N+1)),F(1,N+1),F(1,2*N),F(1,3*N)]:
        s=sum(max(F(0),1-h*(b+d))/(b*d) for b in range(1,N) for d in range(1,N) if b+d>=N and gcd(b,d)==1)
        assert s==mass(range(1,N),h)
    B=[b for b in range(1,N) if gcd(b,N)==1]
    bstar=min(B,key=lambda b:abs(2*b-N))
    assert abs(2*bstar-N)==(0 if N==2 else 1 if N%2 else 2 if N%4==0 else 4)
    H=sum(F(1,b) for b in B)
    w=[(F(1,b)+F(1,N-b))/(2*H) for b in B]
    assert sum(w)==1 and prod(N*x for x in w)==F(N**(2*len(B)),prod(B)**2)/(2*H)**len(B)
hist=[0,0,0]
for a,b in combinations(range(1,14),2):
    C=set(range(1,14))-{a,b};M,A=atoms(C);ds={t.denominator for t in A}
    full=len(ds)==1 and len(A)==sum(gcd(i,next(iter(ds)))==1 for i in range(1,next(iter(ds))))
    hist[0 if full else 1 if len(A)==2 else 2]+=1
assert hist==[36,40,2]
for C,M,A,mu in [
    (set(range(1,14))-{2,3},F(2,17),[F(i,17) for i in [6,8,9,11]],F(11,156)),
    (set(range(1,14))-{4,5},F(2,19),[F(i,19) for i in [4,5,14,15]],F(603,10010)),
    ([1,5,6,7,8,9,11,13,19,20,25],F(3,31),[F(i,31) for i in [11,15,16,20]],F(205739,5325320))]:
    assert atoms(C)==(M,A) and mass(C,F(1,14))==mu
```

Archive lenses: [body-weighted Ramanujan expansion](https://github.com/eliottcassidy2000/math/commit/3b089550826c8d2045fdebccc593c6b3767d71fe), [Farey-column gcd/inverse law](https://github.com/eliottcassidy2000/math/commit/134eb688bfcfe09108e304cbceb021d39e98c5bb), [divisor Dynkin phase Euler product](https://github.com/eliottcassidy2000/math/commit/513eb4081e625c5a3323c46968ec3763c52046ae). The peer [weighted terminal entropy](https://github.com/eliottcassidy2000/each-problem/commit/dd90cd914c4d85bc7a5e272f49daf5f5d3256b9a) distinguishes support from measure; the present weighted determinant and slope Dirichlet series give separate arithmetic reads. Neither universal LRC nor the RH conjecture follows.
