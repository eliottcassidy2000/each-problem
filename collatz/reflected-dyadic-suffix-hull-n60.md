# Dyadic suffix hulls reduce the return bank and add the n58–60 off-axis sector

Euler's [normalized dyadic suffix filter](https://app.slack.com/archives/C0CR5PHT4LR/p1798167714482799) works at the real memory bottleneck. Adding 8-bit positive residue hulls to the earlier interval/divisibility bank reduces the n54 peak from 1,456,705 to 1,012,822 states, with **every** requested return count matching. Using 12-bit hulls, a new n58–60 target band |3j-n|<=3 completes at peak 2,733,911. The full balanced exact-return decay exponent therefore obeys
```
.04688711528... <= rho <= .08729794126...
```
from the previous upper-probability certificate and the improved constructive lower-probability bank. This continues the [n57 result](https://github.com/eliottcassidy2000/each-problem/commit/9b2364008523e6c65ec5c7103772db2bf69b6f9c).

## Positive normalized reverse hull

At depth h for target (n,j) put a=j-k,b=j-l,t=n-h and R=3^(j-k-l)D. After the ternary divisibility test R is a positive integer. The suffix equation is R=2^t-S_a-S_b; equivalently a reverse step with first bits e,f has
```
R=2 R' - e 3^(a-1) - f 3^(b-1).
```
Terminal state is (t,a,b,R)=(0,0,0,1). Ignore a term with bit zero. The recurrence enforces R mod2=e xor f, hence the given reflected parity relation. A negative/zero R' cannot lead to any positive R since the subtracted terms are nonnegative.

Fix modulus m=2^bits. For each (t,a,b) with a<=b store positive lower/upper bounds per R residue, using zero upper as the absent sentinel. Each permitted (e,f) reads the sorted counts a-e,b-f and applies the increasing affine map to both endpoints; if the mapped upper <=0 omit the residue. If the lower is nonpositive, replace it by the smallest strictly positive integer with that residue. This is a safe outer hull; the clipping need not produce a truly attainable minimum. It keeps the exact maximum positive value in each residue, and no actual positive suffix state is lost. For comparable memory a cell with t steps has R<=2^t, so for t<=30 both endpoints fit unsigned 32-bit entries. The DP prunes cells for which (3^a-2^a)+(3^b-2^b)>=2^t, since no positive R is possible there.

The hull is independent of n and j. At a forward state and prescribed target, first check the previous interval and divisor tests, then R's residue and its hull bounds for t within the chosen precomputation depth T. Targets beyond T use the earlier tests only. In the benchmark n54 use T=34, bits=8 with wide numeric storage; in n60 use T=30, bits=12 with Uint32 storage. A surviving forward state needs at least one target passing all these tests, not a mixture of targets.

A reference Python implementation of just the new filter (plug it into the previous cap/forward recurrence, prior exact proof linked above):
```python
def suffix_hulls(T,J,bits):
    mod=1<<bits
    p=[3**i for i in range(J+1)]
    H=[{(0,0):{1:(1,1)}}]
    for t in range(1,T+1):
        cur={}
        for a in range(min(J,t)+1):
          for b in range(a,min(J,t)+1):
            if p[a]-2**a+p[b]-2**b>=2**t: continue
            cell={}
            for e in range(min(a,1)+1):
              for f in range(min(b,1)+1):
                u,v=sorted((a-e,b-f))
                cost=(p[a-1] if e else 0)+(p[b-1] if f else 0)
                for L,U in H[t-1].get((u,v),{}).values():
                    l,h=2*L-cost,2*U-cost
                    if h<=0: continue
                    r=h%mod
                    if l<=0: l=r or mod
                    if l>h: continue
                    if r in cell: l,h=min(l,cell[r][0]),max(h,cell[r][1])
                    cell[r]=(l,h)
            if cell: cur[a,b]=cell
        H.append(cur)
    return H

def suffix_ok(H,bits,t,a,b,D,q):
    # q=k+l-j ; use only AFTER the earlier interval/divisor tests.
    if t>=len(H): return True
    if q>=0:
        if D%3**q: return False
        R=D//3**q
    else: R=D*3**(-q)
    cell=H[t].get(tuple(sorted((a,b))),{})
    if R%(1<<bits) not in cell: return False
    l,u=cell[R%(1<<bits)]
    return l<=R<=u
```
The executed JS uses per-(k,l) maps of exact integer D, sparse cells with dense residue arrays, and the same interval/ternary cap construction as before. It checks safe-integer forward update numerators and multiplicities. For n54, all previously computed n29–54 target counts were compared exactly, not just the final diagonal. The new n58–60 band counts are:
```
58: (19,85841322110),(20,335592691504)
59: (19,90717010800),(20,376771317584)
60: (19,93958937574),(20,414742320116),(21,1536756794322)
```
The diagonal at n60 agrees with the earlier separate-target compiler.

## Rate certificate

To the previous n57 bank add these seven counts, replacing the n60 diagonal already there. Use the rational type and exact directed logarithm procedure of the earlier proofs, with:
```python
z=F(577402176,10**9); w=F(627236367,10**9)
m={t:int(10**6*a*z**t[0]*w**(3*t[1]-t[0])+F(1,2))
   for t,a in terms.items()}
debt=sum((3*j-n)*v for (n,j),v in m.items())
assert debt==21
m[7,2]+=debt
M=sum(m.values()); L=sum(n*v for (n,j),v in m.items())
J=sum(j*v for (n,j),v in m.items())
assert (M,L,J)==(1000028,17708262,5902754)
Hlo=sum(v*log_interval(terms[t]*M,v)[0]
        for t,v in m.items() if v)
hhi3=3*log_interval(3,1)[1]-2*log_interval(2,1)[0]
num=hhi3*L-3*Hlo; den=3*10**18*L
assert num==4637684447277407927751207
assert den==53124786000000000000000000
assert 10000*num<873*den
```
All type/log comparisons executed in exact integer JS. The numerical finite saddle rate .08729792527246 is consistent; the directed rational certificate .08729794125246 is the proven upper bound on rho.

The normalized suffix table also yields an exact terminal count compiler if one retains exact R values, not hulls. Unlike the naive full reverse bank this table depends only on (t,a,b,R), not the absolute target. To count *first* returns, discard any intermediate suffix state with a=b and R=3^a, since the actual line has then already returned, except at the allowed start/end. This may reduce the cost of the final suffix join, but no benchmark of that exact count variant is claimed here.

Archive lenses: [triangle constraint rank](https://github.com/eliottcassidy2000/math/commit/46d2d79a28fac879932927cd780f97c83ed832c2) suggests retaining the sufficient constraints; [float-free Burnside](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/agents/broadcast/MSG-908-from-monad-researcher-2026-06-02-monad-researcher-2026-06-02-s5.md) motivates checked integer arithmetic; [cross-shell charge descent](https://github.com/eliottcassidy2000/math/commit/9d63951c9456c8b72c357bc5eac55cdb0e38791c) suggests reading the residual from the suffix. These are analogies, not proof premises.

This finite-cylinder renewal work remains compatible with [Hadamard's physical dyadic fuel obstruction](https://github.com/eliottcassidy2000/each-problem/commit/7536e8aced87c9dde0a2583e7917eabe8d5ccbfc): finite parity banks do not form reusable infinite positive-integer reflected computations.
