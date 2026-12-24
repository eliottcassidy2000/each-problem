# S178 extension: the first positive Collatz holonomy ghosts, exact classification

Status: exact elementary arity exclusion and finite exhaustive certificate (without height cutoff) at arity five; not a Collatz counterexample or convergence proof.

Source [S178, boundary debt](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session178_prime_flow_honeycomb_20261104/unification/NOTE.md) proves that prime valuation holonomy can miss signed endpoint debt on the abstract chain 2→4→8. Here it misses debt even on a **nonnegative aggregate of genuine ordinary Collatz arrows**. The first possible size and its complete census can be computed, using the ordered rational height idea from [S177](https://github.com/eliottcassidy2000/each-problem/commit/afa4258f79387572d94a9cd74bc672e2e24d94e0).

## 1. Definition and first arity

For odd n>0 let U(n)=(3n+1)/2^v2(3n+1). A packet is a finite multiset M of positive odd starting points (multiplicities allowed), with product balance prod U(n)=prod n. Its debt is the signed endpoint multiset D=sum(e_U(n)−e_n). Remove any 1, whose actual odd return is a closed path. Product balance implies no remaining n divisible by 3, since all U(n) are 3-free. Thus n≥5.

Each selected edge U is an actual odd-to-odd path of the ordinary map. Project its endpoints and intermediates to parity, retaining edge identities. Each path is a nonnegative observed circulation, hence any multiset of paths is one too. All arithmetic prime holonomies vanish exactly when product balance holds. True circulation requires the stronger D=0, not merely product balance.

Let r be the number of remaining odd starts, K=sum v2(3n+1). Then

    3^r < 2^K = prod(3+1/n) ≤ (16/5)^r.

For r=1,2,4 no power of two lies in this interval. For r=3 the only option is 32. If every n≥7, (22/7)^3<32; hence a start 5 is required. But its valuation is4 and the other two contribute at least1 each, giving K≥6 instead of5. Therefore no nonempty balanced packet exists at r≤4.

At r=5 the unique possible K is8. A witness is

    starts: 19,25,29,55,83
    ends:   29,19,11,83,125
    clocks: 1,2,3,1,1

The two genuine path segments 25→19→29→11 and 55→83→125 are NOT a joined cycle; the remaining debt is e_11+e_125−e_25−e_55. The equation 11*125=25*55 makes every prime-valued holonomy zero while leaving nonzero chain debt. Thus the first nontrivial positive ghost arity is exactly five. The ordinary expansion has 5 odd plus8 even edges.

## 2. Complete all-height replay, using a divisor rectangle at the last two entries

Fix r and admissible K in the finite interval above. Sort n nondecreasingly. Suppose a prefix has already contributed reduced odd ratio P/Q=prod U(n)/n and left t halvings for m remaining entries. Then the remaining unhalved product must be A/B=2^t Q/P. Necessarily A>3^m B. If current minimum x is the next entry, then

    B(3x+1)^m ≥ A x^m.

For x increasing, (3+1/x)^m decreases strictly to 3^m, so this is a finite initial interval: find its last integer by doubling and binary search. Enumerate the odd 3-free x in that interval, compute its exact dyadic valuation, update reduced P/Q and t. This is an unconditional finite recursion for every fixed r, no upper bound on starting numbers assumed.

When m=2, put d=A−9B>0. The equation becomes

    dxy=3B(x+y)+B,
    (dx−3B)(dy−3B)=AB.

Both factors are positive, since (3+1/x)(3+1/y)=A/B implies d x = 3B + (3B x+B)/y. Enumerate positive factor pairs u v=AB with u≤v. Accept exactly when x=(u+3B)/d and y=(v+3B)/d are integral, sorted, odd, 3-free, and their exact valuations sum to t. This is the same divisor-box technique as the archive's amicable deficiency factorization, now combined with the actual dyadic carry and the ordered abundance staircase.

At r=5 the recursion visits 6,610 nodes and checks 1,344,123 ordered-by-size factor pairs. It returns exactly **5,695** distinct sorted packets; every one is a ghost (no zero debt). Of these 91 have repeated starts. Remaining positive debt mass after common entries cancel has histogram 2:13, 3:98, 4:778, 5:4806. The minimum possible largest starting point is 83, attained uniquely by the displayed packet, independently confirmed by 169,911 literal five-multisets through83. The maximum largest starting point is 3,367,070,022,745. Thus a brute height-limited search would miss most of the first-arity family.

## 3. Minimal moment repair at first arity

Let Delta_j=sum U(n)^j−sum n^j on the packet. At width5, exactly TWO product-balanced packets also pass Delta_1=0:

    (7,65,1801,2123,2401) -> (11,49,1351,3185,1801), Delta_2=1695744
    (7,73,737,1027,1265)  -> (11,55,553,1541,949), Delta_2=380736

None passes Delta_2=0. Thus a single integer square-potential counter added to the prime ledger is complete on all nonnegative packets with at most five nontrivial odd starts. First moment alone is not. The minimum absolute nonzero Delta_2 is12096; gcd of all Delta_2 values is576, gcd of Delta_1 is4.

Finite exact normalized reading budget on the 5,695-packet family:

- B=Delta_2/576 alone: smallest integer modulus M≥2 detecting every ghost is 1377.
- A=Delta_1/4 and B jointly: smallest common modulus is31.
- A+cB as one scalar normalized read: optimal M=357, unique c=138 modulo357. For every smaller modulus some packet vanishes for each c. These are normalized totals; raw access may need modulus multiplied by the normalization denominator. No claim of an optimal arbitrary non-linear sensor.

For arbitrary width r, Newton identities show product plus moments1 through r−1 determine the endpoint multiset, so this entire class admits an elementary exact finite read bank. The fixed-width divisor recursion allows sharper scoped banks than that worst-case universal guarantee. None gives a uniform-width proof about actual trajectories.

## 4. Replay (Python 3, standard library)

The following is an independent literal algorithm matching the JS BigInt run, including counts, with integer arithmetic only. The modulus scan can be omitted for the arity theorem.

```python
from math import gcd
from collections import Counter
from itertools import combinations_with_replacement

def step(n):
    y,k=3*n+1,0
    while y%2==0:y//=2;k+=1
    return y,k

def factors(a):
    d=2
    while d*d<=a:
        k=0
        while a%d==0:a//=d;k+=1
        if k:yield d,k
        d=3 if d==2 else d+2
    if a>1:yield a,1

def divisors_product(A,B):
    F=Counter()
    for x in (A,B):
        for p,k in factors(x):F[p]+=k
    D=[1]
    for p,k in F.items():
        S=D[:]
        for j in range(1,k+1):D.extend(x*p**j for x in S)
    return D

def solve(r):
    out=[]; calls=0; pairs=0
    def rec(P,Q,m,last,t,pre):
        nonlocal calls,pairs
        calls+=1
        if t<m:return
        A,B=2**t*Q,P
        if A<=B*3**m:return
        if m==1:
            d=A-3*B
            if B%d==0:
                n=B//d
                if n>=last and n%2 and n%3 and step(n)[1]==t:
                    out.append(pre+(n,))
            return
        if m==2:
            d=A-9*B
            for u in divisors_product(A,B):
                if u*u>A*B:continue
                pairs+=1
                v=A*B//u
                if (u+3*B)%d or (v+3*B)%d:continue
                x,y=(u+3*B)//d,(v+3*B)//d
                if x>=last and x%2 and y%2 and x%3 and y%3 and step(x)[1]+step(y)[1]==t:
                    out.append(pre+(x,y))
            return
        def ok(x):return B*(3*x+1)**m>=A*x**m
        if not ok(last):return
        lo,hi=last,2*last
        while ok(hi):hi*=2
        while hi-lo>1:
            mid=(hi+lo)//2
            if ok(mid):lo=mid
            else:hi=mid
        for n in range(last,lo+1,2):
            if n%3==0:continue
            y,k=step(n)
            if t-k<m-1:continue
            a,b=P*y,Q*n;g=gcd(a,b)
            rec(a//g,b//g,m-1,n,t-k,pre+(n,))
    K=r
    while 2**K*5**r<=16**r:
        if 2**K>3**r:rec(1,1,r,5,K,())
        K+=1
    return out,calls,pairs

from math import prod
S,calls,pairs=solve(5)
if (len(S),len(set(S)),calls,pairs)!=(5695,5695,6610,1344123):
    raise ValueError("census")
for r in range(1,5):
    if solve(r)[0]:raise ValueError("small arity")
D=[]
for x in S:
    y=tuple(step(n)[0] for n in x)
    if prod(x)!=prod(y) or x==tuple(sorted(y)):raise ValueError("ghost")
    d1=sum(y)-sum(x);d2=sum(n*n for n in y)-sum(n*n for n in x)
    if d1%4 or d2%576 or not d2:raise ValueError("moment")
    D.append((d1//4,d2//576))
if sum(a==0 for a,b in D)!=2:raise ValueError("linear")
if min(x[-1] for x in S)!=83:raise ValueError("height")
small=[x for x in combinations_with_replacement(range(5,84,2),5)
       if all(n%3 for n in x) and prod(x)==prod(step(n)[0] for n in x)]
if small!=[(19,25,29,55,83)]:raise ValueError("independent")
square=next(m for m in range(2,1378) if all(b%m for a,b in D))
joint=next(m for m in range(2,32) if all(a%m or b%m for a,b in D))
for m in range(2,358):
    R=[(a%m,b%m) for a,b in D]
    if (0,0) in R:continue
    good=[c for c in range(m) if all((a+c*b)%m for a,b in R)]
    if good:break
if (square,joint,m,good)!=(1377,31,357,[138]):raise ValueError("modular")
```

## 5. Research bridges and next target

S178 signed observer exact sequence -> genuine nonnegative paths; S177 amicable deficiency factor box -> terminal two-entry divisor factorization; prior S159 guarded Ferrers address -> sorted first-entry finite recursion; S164 graded third-read distinction -> square repair after product and first-moment collision. Cauchy's ordered radical visits and Neményi S259 sum→product transport both demand named edge incidence beyond scalar occupancy. Here the distinction occurs at five odd starts without any false edge. Next: compare the primitive ghost packets at width7 or higher, impose ordered join data, and characterize the minimal moment/phase seam that rules out noncomposable aggregates. Do not infer Collatz convergence from the finite arity classification.
