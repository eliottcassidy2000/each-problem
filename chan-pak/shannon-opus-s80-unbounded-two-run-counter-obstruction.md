# Opus S80 extension: two-run periodic counters at every length
2026-12-24. Rotation 114/5413. [Opus S80](https://github.com/eliottcassidy2000/math/commit/b87ec23f8899d1a6231d95c6089892c83d58c8eb) distinguishes signed-response drift from positive Hamiltonian counts. It points to S194's two-apex polynomial counters. Read [S194 proof](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/session194/two-apex/PROOF.md), its exact verifier, and S195–197 navigation. S194 proves all-prefix nonzero counter for mixed blocks through length six and c^L e^L through twelve letters. We remove the length bound for **every literal two-run period c^m e^n**, m,n>=1, c!=e. This also excludes any pair of distinct pure constant-letter macros implementing two affine digits, regardless of length. Mixed multi-run arbitrary blocks remain open.

## 1. Exact formulas

Use the inherited two-apex word model: named a->b, increasing chain, c∈{0,1,2,3} bits indicate a->x and b->x. Let u be any physical prefix, x=2^m,z=2^n,y=3^m,w=3^n, and period d=c^m e^n. The inherited common tensor flag gives, for k>=3,
```
H(u d^k)=A+Jk+Kk²+(D+Ek)(xz)^k+G(yw)^k.
```
Define the source normalization N(v)=v_0+v_6+v_12=1 for physical vectors in S194's zero-indexed 36-state run transfer.

**Case one differing bit.** K=0, and
```
J = R_ce(v(u)) (2-x-z)/(1-xz)
R_01=R_10 = v0+v6+v12-v32-v34
R_02=R_20 = v18+v24+v30-v14-v16
R_13=R_31 = v0+v2+v4+v6+v8+v10
R_23=R_32 = v18+v20+v22+v24+v26+v28.
```
Every displayed R is odd for every physical prefix, so J is never zero.

**Case two differing bits.** The constant K is independent of u and is
```
K = [16-20(x+z)+6(x²+z²)+20xz-4xz(x+z)]/[2(1-xz)^2].
```
Setting s=x-2,t=z-2, its numerator becomes
-4(s+t)-2(s²+t²)-12st-4st(s+t).
It is strictly negative unless m=n=1. That exceptional length-two mixed period is covered by S194's reviewed nonzero linear counter (all 12 length-two words). Thus in every case a nonconstant polynomial counter survives.

For equal runs, x=z, the two formulas simplify to J=2R/(x+1) for Hamming distance one and K=-4(x-2)/(x+1)^2 for distance two. This separates two actual geometries even when the period's length is the same. It recovers the inherited mixed block 01 empty-prefix J=2/3 and 003 K=-8/49 exactly.

## 2. Proof by finite polynomial identities for unbounded lengths

Let B_c be S194's physical 36-state transfer, f its accept row. Its exact invariant rational reachability space has dimension28; for constant letters S194 verifies on that space
B_c(B_c-I)(B_c-2I)(B_c-3I)=0.
The roots are distinct. Hence on that space for any m>=1,
```
6 B_c^m = 3B_c(B_c-2I)(B_c-3I)
          -3x B_c(B_c-I)(B_c-3I)
          +y B_c(B_c-I)(B_c-2I).
```
Similarly substitute z,w for e. Let T=36 B_e^n B_c^m, treating x,y,z,w as four independent formal variables. Define P(T)=T³(T-36xz I)²(T-36yw I). S194's common flag implies the non-1 spectral spaces are killed by P; at eigenvalue36 the nilpotent order is at most3. Applying (T-36I)² extracts twice the quadratic counter times the normalizing factor; applying (T-36I) extracts the linear counter when the quadratic one vanishes on the reachable space:
```
f(T-36I)²P(T)v = 2*36^8 (1-xz)^2(1-yw) K
f(T-36I)P(T)v  =   36^7 (1-xz)^2(1-yw) J   (if K=0).
```
This follows by taking respectively the second difference and first difference in the polynomial part of (T/36)^k; P(T) on the constant component equals its value at36 up to nilpotent terms, which the relevant differences kill. Equivalently evaluate exponential-polynomial sequences at k=0 after eliminating the other spectral spaces. All polynomial identities below are coefficientwise, not numerical interpolation across lengths.

For all 12 ordered distinct (c,e), compute the rows above using polynomial arithmetic. On an invariant 28-word physical basis, the first row divided by 36^8 is either zero (one bit) or (1-yw)N(v) times the explicit numerator for K (two bits). For the eight one-bit pairs, the second row divided by 36^7 is exactly
(1-yw)(1-xz)(2-x-z)R_ce(v).
The following finite certificate specifies the literal transfer, sparse polynomial row arithmetic, invariant basis construction and all coefficient comparisons; it does not loop over m,n. A separate GF(2) closure has dimension15; the four named R rows agree with N mod2 on that space, proving oddness for all prefix lengths (rational spanning alone would NOT prove parity). Therefore both identities hold for every integer m,n>=1 and every physical prefix.

## 3. Reproducible exact certificate

Run the following standalone Python3 verifier. Fractions are not necessary except for ordinary reachable-span construction; integer polynomials are dictionaries indexed by exponent tuples. Both source and accept state conventions match S194. 
```python
from itertools import product
from fractions import Fraction
from collections import defaultdict

N=36
tr=[[[] for _ in range(N)] for _ in range(4)]
f=[0]*N; v0=[0]*N; v0[0]=v0[18]=1
for o,i,j,k in product(range(2),range(3),range(3),range(2)):
    s=18*o+6*i+2*j+k
    f[s]=int(i!=2 and (j==1 or (j==0 and o==0)))
    for c in range(4):
        p=(c>>o)&1; q=(c>>(1-o))&1
        tr[c][s].append(18*o+6*(2 if p else 1)+2*j+k)
        if j or p: tr[c][s].append(18*o+6*i+2*(2 if q else 1)+k)
        if k or q: tr[c][s].append(18*o+6*i+2*j+1)
def vs(v,c):
    a=[0]*N
    for i in range(N):
        for j in tr[c][i]: a[j]+=v[i]
    return a
def rs(r,c): return [sum(r[j] for j in t) for t in tr[c]]
def add(a,b,s=1): return [x+s*y for x,y in zip(a,b)]
def scale(a,s): return [x*s for x in a]
def dot(a,b): return sum(x*y for x,y in zip(a,b))
def basis(p=None):
    piv={}; V=[]
    def put(v):
        a=[x%p for x in v] if p else list(map(Fraction,v))
        for i,b in sorted(piv.items()):
            a=add(a,b,-a[i])
            if p: a=[x%p for x in a]
        i=next((i for i,x in enumerate(a) if x),None)
        if i is not None:
            piv[i]=[(x*pow(a[i],-1,p))%p for x in a] if p else [x/a[i] for x in a]
            V.append(v)
    put(v0); i=0
    while i<len(V):
        for c in range(4): put(vs(V[i],c))
        i+=1
    return V
V=basis(); V2=basis(2)
assert (len(V),len(V2))==(28,15)
# Validate the constant-letter spectral identity on all physical basis words.
for v in V:
    for c in range(4):
        a=vs(v,c); b=vs(a,c); d=vs(b,c); e=vs(d,c)
        assert add(add(add(e,d,-6),b,11),a,-6)==[0]*N
# Formal variables x,y,z,w encoded by four digits in base 32.
X,Y,Z,W=32768,1024,32,1
def parts(r,c):
    a=rs(r,c); b=rs(a,c); d=rs(b,c)
    return (add(add(scale(d,3),b,-15),a,18),
            add(add(scale(d,-3),b,12),a,-9),
            add(add(d,b,-3),a,2))
def merge(P,k,r):
    P[k]=add(P.get(k,[0]*N),r)
    if not any(P[k]): del P[k]
def macro(P,c,e):
    Q={}
    for k,r in P.items():
        for i,r1 in enumerate(parts(r,e)):
            for j,r2 in enumerate(parts(r1,c)):
                merge(Q,k+(0,Z,W)[i]+(0,X,Y)[j],r2)
    return Q
def op(P,c,e,shift=None):
    Q=macro(P,c,e)
    if shift is not None:
        for k,r in P.items(): merge(Q,k+shift,scale(r,-36))
    return Q
def evaluate(P,v): return {k:dot(r,v) for k,r in P.items() if dot(r,v)}
def mul(A,B):
    C=defaultdict(int)
    for k,a in A.items():
        for l,b in B.items(): C[k+l]+=a*b
    return {k:v for k,v in C.items() if v}
def cscale(P,s): return {k:s*v for k,v in P.items() if s*v}
Rmap={(0,1):{0:1,6:1,12:1,32:-1,34:-1},
      (0,2):{18:1,24:1,30:1,14:-1,16:-1},
      (1,3):{i:1 for i in range(0,12,2)},
      (2,3):{i:1 for i in range(18,30,2)}}
Kpoly={0:16,X:-20,Z:-20,2*X:6,2*Z:6,X+Z:20,2*X+Z:-4,X+2*Z:-4}
for c,e in product(range(4),repeat=2):
    if c==e: continue
    P={0:f}
    for _ in range(3): P=op(P,c,e)
    for _ in range(2): P=op(P,c,e,X+Z)
    P=op(P,c,e,Y+W)
    J=op(P,c,e,0); K=op(J,c,e,0)
    R=Rmap.get(tuple(sorted((c,e))))
    for v in V:
        nv=v[0]+v[6]+v[12]; assert nv==1
        want={} if R else cscale(mul(Kpoly,{0:1,Y+W:-1}),36**8*nv)
        assert evaluate(K,v)==want
        if R:
            rv=sum(v[i]*a for i,a in R.items())
            want=cscale(mul(mul({0:2,X:-1,Z:-1},{0:1,X+Z:-1}),{0:1,Y+W:-1}),36**7*rv)
            assert evaluate(J,v)==want
    if R:
        for v in V2:
            assert (sum(v[i]*a for i,a in R.items())-v[0]-v[6]-v[12])%2==0
print("PASS 112 constant identities, 336 quadratic, 224 linear, 120 modulo-two checks")
```
The certificate uses only integer exact products and row identities after span closure, so lengths can be arbitrarily large. I executed an independently translated BigInt version of the same transfer, coefficient extraction and rational fraction-free/GF2 spans: dimensions28,15; all 336 quadratic and224 linear evaluations and120 GF2 comparisons passed. The constant spectral identities are inherited from S194. The verifier above repeats them. Counts are not simulations of 680 giant tournaments. 4-variable exponents remain <32 in each variable, so the sparse encoding is injective.

## 4. Consequence for positive fixed-radix grammar

Assume a nonempty family of physical words closed under two macros c^m and e^n with c!=e, and distinct fixed offsets, with common affine multiplier q>1. The S194 constant-letter eigenvalue argument forces q in {2^m,3^m} and {2^n,3^n}, since each branch must have at least one seed away from its affine fixed point. In particular m=n, but that is not needed for the obstruction itself. Alternately apply the macros: H after k compositions would obey one affine recurrence with multiplier q². The proven counter for c^m e^n contradicts uniqueness of the exponential-polynomial expansion (constant term plus single exponential cannot have a nonzero linear/quadratic counter). Thus no distinct pure-letter macros of ANY length form such a family. More generally any proposed macro itself consisting of two distinct runs cannot be one affine branch. The remaining gap is truly multirun/multiletter or a richer state-dependent physical grammar, not just increasing the length of two constant blocks. 

## 5. Archive links

- [Opus S80 signed drift](https://github.com/eliottcassidy2000/math/commit/b87ec23f8899d1a6231d95c6089892c83d58c8eb): signed count can fall by a clock period, positive H cannot. 
- [S189 switching-transitive cubic energy](https://github.com/eliottcassidy2000/each-problem/commit/ff82ee035a0890527cb7c245ce7cc517a1494701): parity survives a large cancellation because one named contrast stays primitive. Here the R_ce linear trace cannot vanish, even if it is negative.
- [S183 SCC domino decoder](https://github.com/eliottcassidy2000/each-problem/commit/fdcd17b371cce772f633d2b7f81bcc0815026133): a finite alphabet's apparent radix freedom can hide a state constraint. S194's three spectral rates similarly do not remove the unit eigenvalue's polynomial register.
- Kaczynski S251's finite polynomial grammar for each fixed packing cap and Littlewood S265's SCC seam covariance retain exactly the local interaction that scalar multiplier iteration would throw away. Euclid's mod-2/3 named wall read is analogous to the distinction between one and two changing apex bits.

This is an all-length **restricted obstruction**, not a proof that arbitrary mixed macros cannot work, not a no-go for Chan–Pak, and not a failure of all recursion. Next build a positive grammar carrying the polynomial register or isolate its support on longer genuinely cyclic words.
