# S6039 — joint 5×7 safe wheel, 48 physical unit targets

Source: [fifteen-probe wheel](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/chanpak_fifteen_probe_wheel_20261118/README.md). The inherited P,Q,R are literal four-vertex single-module substitutions. We retain exactly the same safe-at-3 policy: even order allows P or R, odd allows Q or R. Each adds three vertices and negates H mod3. At seed TT2, H=1; its order parity e therefore fixes H mod3=(-1)^e. This restriction is enough: along the same word we can now request ANY unit residue mod210, indefinitely, while avoiding zero at 3,5,7 at every step.

## Finite proof

For p=5,7, a parity-polynomial state is f(1),…,f((p−1)/2) mod p. Extend by f(0)=0 and f(p−j)=(-1)^e f(j). Use the inherited exact formulas

P f(t)=t³f(t)+t²(f(t+1)−f(t−1))
Q f(t)=t³f(t)+t((t+1)f(t+1)+(1−t)f(t−1))
R f(t)=t³f(t)+2t²(f(t+1)−f(t−1))+t(f(t+1)+f(t−1)−2f(t)).

They induce well-defined maps on each state, simultaneously on both primes with a shared choice of move. Discard transitions if either first coordinate becomes zero. The entire joint universe has 2·5²·7³=17,150 states, encoded as e·8575 + a + 25b (little-endian base-p slot digits). The seed is 3196. Forward BFS gives 9,912 reachable; reverse BFS 9,864; intersection (its SCC) exactly 8,472. The first-coordinate pair with parity gives 48 target cells, each represented (cell multiplicities 163 or190). The maximum reverse distance to seed is34; maximum distance from seed to the nearest state in any target cell is12. Hence every live state in that SCC reaches any CRT-prescribed unit mod210 in at most46 steps via the seed. This is a repeatedly reusable local wheel, not Cartesian multiplication of separate SCC claims, and not a claim of a 46-step shortest diameter.

Here is complete reproducible Python (ordinary integer arithmetic):

```python
from collections import deque, Counter
M=25*343
N=2*M
E=[[] for _ in range(N)]
B=[[] for _ in range(N)]
def step(p,c,e,op):
    k=(p-1)//2
    a=[0]
    for _ in range(k):
        a.append(c%p); c//=p
    if a[1]==0: return -1
    def f(t): return (-1 if e else 1)*a[p-t] if t>k else a[t]
    z=0
    for t in range(1,k+1):
        b,v,w=f(t),f(t+1),f(t-1)
        if op=='P': u=t**3*b+t*t*(v-w)
        elif op=='Q': u=t**3*b+t*((t+1)*v+(1-t)*w)
        else: u=t**3*b+2*t*t*(v-w)+t*(v+w-2*b)
        u%=p
        if t==1 and u==0: return -1
        z+=u*p**(t-1)
    return z
for i in range(N):
    e=i//M; a=i%25; b=(i%M)//25
    for op in ('Q' if e else 'P','R'):
        x,y=step(5,a,e,op),step(7,b,e,op)
        if min(x,y)<0: continue
        j=(1-e)*M+x+25*y
        E[i].append(j); B[j].append(i)
seed=3196
def bfs(G):
    D={seed:0}; Q=deque([seed])
    while Q:
        x=Q.popleft()
        for y in G[x]:
            if y not in D: D[y]=D[x]+1; Q.append(y)
    return D
A,C=bfs(E),bfs(B)
K=A.keys()&C.keys()
count=Counter(); shortest={}
for i in K:
    key=(i//M,i%5,((i%M)//25)%7)
    count[key]+=1
    shortest[key]=min(shortest.get(key,N),A[i])
assert (len(A),len(C),len(K))==(9912,9864,8472)
assert len(count)==48 and set(count.values())=={163,190}
assert max(C[i] for i in K)==34
assert max(shortest.values())==12
```

The seed really encodes f(t)=t² in both primes, not a hypothetical polynomial. Every path from an actually reached state is implemented by the original physical module substitutions; returning to the residue seed does not recover the original integer H. The path grows with every step. The archive's subpower growth obstruction for fixed alphabets remains valid.

Cross-index: Fibonacci–Farey q15 projective period4/vector period8; Bolza fifteen Richelot kernels with observable weights6,4,4,1; cyclic-five fifteen paths and A5 double transposition sign mismatch. All mark the distinction between a quotient chart and an actual transition lift. Shannon's [S162 factorial observer lattice](https://github.com/eliottcassidy2000/each-problem/commit/45eff08dbfa2d71fed1a3547aaa22f9a9e82685b) explains why uniform contacts erase high path-cover coordinates at prime power precision; no such erasure is taken as a freely adjustable absolute input here.
