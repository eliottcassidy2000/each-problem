# Gilbreath with no parity input: the exact initial-prime cutoff is 61 for row 64

Keep only the dyadic upper bucket u(x_i)=2^ceil(log₂ x_i) for each of the first 8,192 consecutive half-gaps starting at 3→5. Unlike the [earlier two-wheel proof](https://github.com/eliottcassidy2000/each-problem/commit/a702d5e11d641af983d1c86ff5d4175689587261), do **not** supply the parity of any x_i, do **not** clip the last bucket at the measured maximum 36, and do not supply any within-bucket query or deletion advice. The largest permitted value is 64. In particular all 11,398 within-bucket bits of this full dyadic product are initially free.

For a prime cutoff B, admit every tape h with the same buckets whose partial positions

    z₀=3,   z_{i+1}=z_i+2h_i

are each either equal to p or not divisible by p, for every odd prime p≤B. No condition on skipped positions or on larger divisors is imposed.

**Finite theorem.** 61 is the least prime cutoff for which every admitted tape has both a binary leading column and a fully binary row 64. In this language the earliest common binary row is precisely 64. More than 2^572 and fewer than 2^573 tapes pass the wheel, so we have not uniquely regenerated the primes. The statement is for this specific sequence of bucket labels and initial-prime wheels. It is not a minimum number of arbitrary prime tests, a lower bound for the leading column alone or a proof of Gilbreath's conjecture.

### The three altered positions proving sharpness

Change just four genuine half-gaps (zero-based):

| site | old | new |
|---|---:|---:|
|3342|6|5|
|3344|3|4|
|3371|15|16|
|3372|6|5|

These edits preserve all bucket labels. The entire partial-position sequence changes at just three indices: 3343, 3344 and 3372, from (31051,31063,31307) to (31049,31061,31309). All three replacements avoid all odd primes through 59, but 31049=61·509. The row-64 value at left index 3319, computed just on sites 3319,…,3383, changes from 0 to 2. Hence every smaller initial-prime cutoff fails. This is an interior witness in a relaxed language, not a counterexample on actual prime gaps.

### Upper bound and replay

Filter paths by **absolute** partial position, keeping the small-prime exceptions literal. Prune backwards to positions that have a full legal continuation. The next state is the new position and the updated rightmost column of orders 0,…,63. When h arrives start r=[h] and append |r_last−d| for each old column value d in order. Check the last entry (leading value through index 63, row-64 entry thereafter) before dropping any row-64 value. The old position controls all future wheel constraints and the old column controls all updates, so merging identical states and adding multiplicities is exact. All transitions from reachable states have full extensions by the backwards pass.

The peak is 6,144 states, 802,408 summed after successive letters, 64 distinct ending states. The last nonbinary order is 63 with a witness ending at site 6002. All orders after 64 stay binary. Since the original prime difference row begins (1,2x₀,2x₁,…), this forces the first 8,193 positive-depth leading ones in the genuine panel by |1−2b|=1 for binary b.

The sieve below generates only the input fixture and the lower-bound witness. The universal upper-bound procedure run(V,P,64) is given the ranges V and the prime list P alone. Its resource guards throw a failed assertion if the finite run overflows, not a silent acceptance.

```python
from itertools import accumulate
from collections import defaultdict
def panel(N):
 m=20*N+50000
 b=bytearray(m);P=[]
 for i in range(2,m):
  if not b[i]:
   P.append(i)
   if len(P)==N+2:break
   if i*i<m:b[i*i::i]=bytes([1])*((m-1-i*i)//i+1)
 assert len(P)==N+2
 return [(u-v)//2 for u,v in zip(P[2:],P[1:])]
def alph(a):
 u=1<<(a-1).bit_length()
 return range(u//2+1,u+1)
def run(V,w,R=144,cap=20000):
 S={3};A=[]
 for i,L in enumerate(V):
  G={u:[(h,u+2*h) for h in L if all(u+2*h==p or (u+2*h)%p for p in w)] for u in S}
  A.append(G);S={v for r in G.values() for h,v in r}
  if len(S)>600 or not S:return ('stop',i,len(S))
 for i in reversed(range(len(V))):
  G={u:[(h,v) for h,v in r if v in S] for u,r in A[i].items()}
  S={u for u,r in G.items() if r};A[i]=G
 C={(3,b''):1};peak=nodes=0;last=(-1,-1)
 for i,G in enumerate(A):
  D=defaultdict(int)
  for (u,d),m in C.items():
   for h,v in G[u]:
    r=bytearray([h])
    for a in d:
     h=abs(a-h)
     r.append(h)
    if h>1:return ('fail',i,len(r)-1,h)
    for j in range(len(r)-1,last[0],-1):
     if r[j]>1:last=(j,i);break
    D[v,bytes(r[:R])]+=m
  peak=max(peak,len(D));nodes+=len(D);C=D
  if peak>cap:return ('peak',peak,i)
 c=sum(C.values())
 assert c&(c-1)
 return last,peak,nodes,len(C),(c-1).bit_length()
P=[3,5,7,11,13,17,19,23,29,31,37,41,43,47,53,59,61]

x=panel(8192)
V=list(map(alph,x))
assert len(x)==8192 and max(x)==36 and max(max(v) for v in V)==64
y=x[:]
for j,t in [(3342,5),(3344,4),(3371,16),(3372,5)]:
 assert t in V[j]; print(j,x[j],t);y[j]=t
A=list(accumulate((2*v for v in x),initial=3))
B=list(accumulate((2*v for v in y),initial=3))
print([(j,u,v,v%61) for j,(u,v) in enumerate(zip(A,B)) if u!=v])
assert all(v==p or v%p for p in P[:-1] for v in B)
def apex(z):
 a=z[3319:3384]
 for _ in range(64):a=[abs(u-v) for u,v in zip(a,a[1:])]
 return a[0]
print(apex(x),apex(y))
assert apex(y)>1
res=run(V,P,64)
print(res)
assert res==((63,6002),6144,802408,64,573)
```
