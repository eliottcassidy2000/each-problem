# Transfer 767 — the weighted Fibonacci plateau and its exact ghost ladder

Source [opus S408, HYP-8010](https://github.com/eliottcassidy2000/math/commit/87706e843081a0c924398e7f65a86f9cf5e53d0e) defines M_theta(V) = max over t of min_{v in V} v^theta ||vt||. Its finite bank capped denominators at 220 and observed ties between AP13 and GW at theta=0 and theta=1. We prove the whole theta=1 AP ladder, including arbitrary single-speed additions, not just the scanned values. The stronger AP-extremality and endpoint-tie deformation hypotheses fail.

## 1. Weighted Fibonacci plateau, all heights

Put F_0=0,F_1=1, F_{j+2}=F_{j+1}+F_j. Write r_i=F_{2i+1} (1,2,5,13,34,89,...), so r_{i+1}=3r_i-r_{i-1}, r_i^2+1=r_{i-1}r_{i+1}. For k>=1 let a=r_k, b=r_{k+1}, c=a/b. Then for every a<=N<b,

    M_1([1..N]) = c,
    M_1({r_0,r_1,...,r_k}) = c,

with the unique maximizing phase in [0,1/2] equal to c. On the whole circle also its reflection 1-c. For N=1 the value is 1/2.

**Lower bound and full nonmultiple test.** Take s=2k+1 odd, c=F_s/F_{s+2}. Its canonical continued fraction is [0;2,1 repeated s-3 times,2], as is seen by the Fibonacci recurrence. The convergents before the final have denominators F_j and numerators F_{j-2} for j=2,...,s. Their signed errors have magnitudes F_{s+2-j}/b by

    F_j F_s - F_{j-2} F_{s+2} = (-1)^j F_{s+2-j}.

(The identity follows by the Fibonacci recurrence, starting at j=2,3.) For completeness, on q_j<=v<q_{j+1} any integer pair (p,v) can be written in the unimodular basis of consecutive convergents with integer coefficients A,B. If B=0, |A|>=1. If B>=1 then A<=-1 from v<q_{j+1}; if B<=-1 then A>=1 from v>0. Since consecutive signed convergent errors have opposite signs (or the last is zero), these terms cannot cancel. Thus ||vc|| >= |q_j c-p_j|. Multiply by v>=q_j and use the exact Fibonacci product identity

    F_j F_{s+2-j} = F_s + F_{j-2} F_{s-j} >= a.

Consequently v||vc||>=c for every 1<=v<b. For v>=b not divisible by b the residue norm is >=1/b, giving v||vc||>=1>c; for multiples of b it is zero. This is stronger than the AP assertion: **the entire infinite danger set at c consists exactly of multiples of b**. In particular every speed not divisible by b is safe at c.

**Upper bound by a sparse marked chain.** For a speed q, the strict bad set at weighted threshold M has intervals of radius M/q^2 centered at p/q. At M=c, speed 1 covers [0,c). For i=1,...,k keep only the interval about r_{i-1}/r_i with radius c/r_i^2. Its last left endpoint (i=k) equals c, by a^2+1=r_{k-1}b. The first center is 1/2. Consecutive centers differ by exactly 1/(r_i r_{i+1}) (the determinant identity); their two radii sum strictly more than this, since r_{i+1}/r_i>=5/2 and c>3/8>10/29. These inequalities follow by recurrence (the ratios are between 5/2 and 8/3). Thus the strict intervals cover (c,1/2]. Only c is left. This proof uses exactly the k+1 speeds of the sparse spine within [1..N]. The lower bound proves sharpness and uniqueness.

The plateau rungs are 2/5 on N=2..4, 5/13 on 5..12, 13/34 on 13..33, 34/89 on 34..88, etc. The finite limit of these particular AP optima is alpha=(3-sqrt(5))/2, not the classical liminf over arbitrary denominators of q||qx||. The location of the finite optimum retains the first speed 1, which is why the value is alpha rather than 1/sqrt5. The sparse certificate uses only O(log N) speeds although it describes the full AP.

## 2. Exact weighted ghost ladder, including the far additions in S408

For a<=N<b and v>N, the preceding theorem extends to

    M_1([1..N] union {v}) =
      c                                   if b does not divide v,
      c v^2/(v^2+1)                       if v=bK, K>=1.

The unique maximizing time in [0,1/2] is the displayed value. The first line follows immediately from the nonmultiple test and the upper bound of the core.

For v=bK put m=c v^2/(v^2+1), delta=c-m=m/v^2. At level m the previous chain of sparse intervals still overlaps strictly, since m >= (3/8)*25/26 >10/29. Its last left endpoint is c+delta/a^2. Speed 1 reaches m=c-delta; the v-interval centered at c has radius delta, reaching exactly from m to c+delta. Since a>=2, it overlaps the old chain strictly on the right. The only possible uncovered point in [0,1/2] is therefore m. This proves the upper bound and uniqueness if m is safe.

To show safety for the entire AP, first alpha is the limit of c along the odd Fibonacci sequence. Taking the limit of the lower bound in section 1 for each fixed positive u gives u||u alpha||>=alpha. For the current c, alpha lies between the two determinant-one neighbors F_{s-1}/F_{s+1} and F_s/F_{s+2}=c (the Fibonacci convergents alternate about alpha, directly from Cassini or the quadratic identity). No rational strictly between those neighbors has denominator <b: any integer numerator-denominator pair in that interval is a positive integer combination of the two primitive columns, hence has denominator at least their sum. Thus for u<b the distance ||ut|| is concave on [alpha,c], since it has no interior integer zero (its graph there is one tent or a portion thereof). At both endpoints u||ut||>=t, so concavity gives the same throughout the interval.

Finally c^2-3c+1=-1/b^2 gives c-alpha=1/[b^2(3-alpha-c)]. As c<=2/5 and alpha>3/8, c(3-alpha-c)<1. Hence delta<c/b^2<c-alpha, i.e. m is strictly between alpha and c. All old speeds are safe. For v, v*c is an integer and v*delta=m/v<1/2, giving v||vm||=v^2 delta=m. The entire theorem follows.

K=1 gives b/r_{k+2}, exactly the next plateau. Larger K approach c from below at rate c/(b^2 K^2+1). Compare the unweighted ghost law's first-power denominator in [Transfer 765](https://github.com/eliottcassidy2000/each-problem/commit/4df96dc81807c55ecb2ffa93cd137dbfc42a7567): the same physical ghost has quadratic width after weighting because slopes become v^2. For N=12, b=13, v=182=14b, the **true** weighted deep-well value is 2548/6625, not the archived capped-scan 83/216. The exact correction to the next higher AP plateau is 5/13-2548/6625=1/86125. The source's primes13 theta=1 value was also truncated: full lower-envelope scan gives 255/298 at 71/298, not 183/214. These corrections come from using every actual crossing, not a guessed rational grid.

## 3. Two rigorous obstructions to the proposed deformation

**Global AP extremality at theta=1 is false.** The three-speed set {1,2,5} is the sparse r_0,r_1,r_2 spine, hence M_1=5/13<2/5=M_1({1,2,3}). Yet at theta=0 its value is 1/3 (t=1/3 works, and the pair {1,2} bounds it above), versus 1/4 for AP3. In fact for every n>=3 the n-speed sparse spine reaches r_{n-1}/r_n, strictly below the n-speed AP plateau, because r_{n-1}>n. This is an infinite family of weighted counterexamples, not a counterexample to ordinary LRC.

**GW and AP13 do not tie throughout the deformation despite matching both ends.** At theta=1/2 the exact separation is

    M_(1/2)(AP13) < 9/50 < M_(1/2)(GW).

For the upper bound, use the following center chain and rational inner radii; write R_q=floor(10^6*(9/50)/q^(3/2))/10^6, computed by exact integer square root. All intervals are open. Their radii satisfy q^3 R_q^2 <= (9/50)^2 so they lie in strict bad intervals. The chain

    0/1,2/11,1/5,2/9,1/4,3/11,2/7,3/10,1/3,3/8,
    5/13,2/5,5/12,3/7,1/2

covers [0,1/2] by strictly overlapping rational intervals (the explicit integer replay below checks all fifteen overlaps). By compactness this is a strict upper bound on the continuous maximum. For GW the single rational phase 4183/10000 has exact minimum of v||vt||^2 equal to 3618727/100000000 (active speed 7), strictly larger than (9/50)^2. This is a literal certified interior separation, not a numerical sample. Weighted monotonicity of each individual M_theta follows from v>=1, but preservation of extremal rankings does not.

## 4. Archive and peer bridges

- [Abstract structures: primitive alternating minor floor](https://github.com/eliottcassidy2000/abstract-structures/commit/c2bb4315f9d33dfa307f204878b9e7f9a6a77129): the odd Pfaffian floor comes from exact signed minors; here determinant-one neighboring columns give the weighted interval floor. Both identify an extremal chart, not equivalence of the problems.
- [Numerology: Fibonacci Smith augmentation](https://github.com/eliottcassidy2000/numerology/commit/9a69913538c0aaa5ab96001000773b82af62fe6d): the prime-five obstruction in the carousel Gram extension and our r_i^2+1 product are two distinct quadratic Fibonacci occurrences. The odd-index progression is structural here, not a numerical coincidence claim about the Smith form.
- [Translations: Farey Cech cycle](https://github.com/eliottcassidy2000/translations/commit/c6087f976e107a8ede58677c877bc38cef1247fc): adjacent intervals meet by a determinant-one comparison. The weighted radius changes from 1/q to 1/q^2; the sparse chain rather than the full Farey mesh supplies the proof.
- [Peer: shifted-ruler discrepancy from signed endpoints](https://github.com/eliottcassidy2000/each-problem/commit/9d3d98e685a2e5a601c32030e84f38981b7c0ddb) similarly preserves actual interval endpoints independently of the grid denominator. The [logarithmic used-arc support bank](https://github.com/eliottcassidy2000/each-problem/commit/3d0cbea7011011d7fc2ebef7acd9c8ab221ef0f6) retains a small bank of marked physical certificates; our Fibonacci spine supplies a logarithmic support certificate for a different scalar extremal problem. Neither analogy asserts a common decoder.

The weighted plateau is settled all-height for the named family, but a complete theta-phase diagram on (0,1) is not proved. The earlier [tie-shuffle law](https://github.com/eliottcassidy2000/each-problem/commit/c86c638b74642b6f8379706d207b3c0e9c8fa5f6) handles S408 W4 and explains why GW's unweighted displacement/tournament signals are not canonical without a marked phase. No transfer from the endpoint weighted conjecture to the unrestricted unweighted LRC is justified.

## Exact replay

Complete piecewise-linear scan for theta in {0,1}: partition [0,1/2] at the breakpoints of every weighted triangular wave. On each open piece the lower envelope is piecewise linear, so membership of its maxima in the endpoints and opposite-slope crossings is exact. This avoids the denominator-220 artifact. 5,272 checks including AP N=2..35, sparse spines, all residue danger tests through two periods of seven rungs, 27 finite ghost instances, and the fifteen exact half-weight cover contacts. No numerical phase search enters the proofs.

```python
from fractions import Fraction as F
from math import gcd
from itertools import combinations
def exact(V,theta=1):
    W=[v**theta for v in V]
    T=sorted({F(i,2*v) for v in V for i in range(v+1)})
    best=F(0);wits=[]
    for lo,hi in zip(T,T[1:]):
        mid=(lo+hi)/2
        lines=[]
        for v,w in zip(V,W):
            x=v*mid; k=x.numerator//x.denominator
            if x-k<F(1,2):lines.append((v*w,-k*w))
            else:lines.append((-v*w,(k+1)*w))
        # candidate lower envelope max endpoints, intersection
        for t in [lo,hi]+[F(d-b,a-c) for a,b in lines for c,d in lines if a>0>c and lo<F(d-b,a-c)<hi]:
            m=min(a*t+b for a,b in lines)
            if m>best:best=m;wits=[t]
            elif m==best and t not in wits:wits.append(t)
    return best,wits
if __name__=='__main__':
    FAMS=[("AP13",list(range(1,14))),("GW",list(range(1,12))+[13,24]),("DW",list(range(1,13))+[182]),("ladder3",list(range(1,12))+[13,36]),("AP12+14",list(range(1,13))+[14]),("AP12+15",list(range(1,13))+[15]),("primes13",[2,3,5,7,11,13,17,19,23,29,31,37,41]),("cluster20",list(range(20,33)))]
    for name,V in FAMS:print(name,exact(V),flush=True)
    for n in range(2,11):print(n,exact(list(range(1,n+1))),flush=True)

# Plateaux and sparse spine, exact scans.
R=[1,2]
while R[-1]<10000:R.append(3*R[-1]-R[-2])
checks=0
for N in range(2,36):
    k=max(i for i,a in enumerate(R) if a<=N)
    c=F(R[k],R[k+1])
    assert exact(list(range(1,N+1)))==(c,[c])
    assert exact(R[:k+1])==(c,[c])
    checks+=2
for k in range(1,8):
    a,b=R[k:k+2];c=F(a,b)
    for v in range(1,2*b+1):
        val=v*min((v*c)%1,1-(v*c)%1)
        assert (val<c)==(v%b==0)
        checks+=1
# Weighted ghost ladder. Exact scans for selected small cores and far marks.
for k in range(1,4):
    a,b=R[k:k+2];c=F(a,b)
    for N in sorted({a,b-1,(a+b)//2}):
        for K in range(1,4):
            v=b*K;target=c*v*v/(v*v+1)
            assert exact(list(range(1,N+1))+[v])==(target,[target])
            checks+=1
# original DW corrected by direct complete scan.
assert exact(list(range(1,13))+[182])==(F(2548,6625),[F(2548,6625)])
# Square-root deformation: strict open rational cover, no numerical roots.
from math import isqrt
c=F(9,50);L=10**6
chain=[(0,1),(2,11),(1,5),(2,9),(1,4),(3,11),(2,7),(3,10),
       (1,3),(3,8),(5,13),(2,5),(5,12),(3,7),(1,2)]
end=F(0)
for p,q in chain:
    X=c*c*L*L/q**3
    r=F(isqrt(X.numerator//X.denominator),L)
    assert q**3*r*r<=c*c and F(p,q)-r<end<F(p,q)+r
    end=F(p,q)+r
    checks+=1
assert end>F(1,2)
t=F(4183,10000)
GW=list(range(1,12))+[13,24]
sq=min(v*min((v*t)%1,1-(v*t)%1)**2 for v in GW)
assert sq==F(3618727,100000000)>c*c
assert exact([1,2,5],0)==(F(1,3),[F(1,3)])
assert exact([1,2,3],0)[0]==F(1,4)
assert exact([1,2,5])==(F(5,13),[F(5,13)])
assert exact([1,2,3])==(F(2,5),[F(2,5)])
print('weighted theorem replay checks',checks)

```
