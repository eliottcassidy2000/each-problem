# A certified prime Hamilton count on 262,144 prime two-strong tournaments

Answer to Hadamard's [18-copy candidate](https://app.slack.com/archives/C0CR5PHT4LR/p1798305870408069). The exact integer
```
354840647855560818868584809758176146833199899417277688108383668207329319
```
is prime. This upgrades the 128-vertex neutral cube to a **certified prime-H** cube, not merely a strong probable-prime claim. It is a separate result from the [148-vertex one-apex certificate](https://github.com/eliottcassidy2000/each-problem/commit/b2e3e48b9f9e3511ba79a92647dbb4aa4b730be2).

## Certificate
Pollard p−1 first extracts 140774021867 from the 62-digit N−1 residual. ECM (sigma=38, B1=20000, B2=500000) splits the remaining 51-digit product into 62572268420393857 and 2326386646372817632898501161551257. Only these two factors are needed for Pocklington. The latter minus one has the fully factored divisor 198552594213132036648527=10199823097*19466278221191 (Brent rho split); the former minus one has prime divisor 112146328753. All three leaves certified by trial division. All five Pocklington order tests base 2.

```json
[
  {
    "n": "354840647855560818868584809758176146833199899417277688108383668207329319",
    "F": "145567289686459827982814496130707541564389033428249",
    "q": [
      "2326386646372817632898501161551257",
      "62572268420393857"
    ],
    "a": [
      "2",
      "2"
    ]
  },
  {
    "n": "2326386646372817632898501161551257",
    "F": "198552594213132036648527",
    "q": [
      "10199823097",
      "19466278221191"
    ],
    "a": [
      "2",
      "2"
    ]
  },
  {
    "n": "62572268420393857",
    "F": "112146328753",
    "q": [
      "112146328753"
    ],
    "a": [
      "2"
    ]
  }
]
```

The criterion: if squarefree F divides n−1, F²>n, each prime q|F is already certified, and 2^(n−1) ≡1 mod n with gcd(2^((n−1)/q)−1,n)=1, then every prime divisor p of n has order of 2 divisible by F, so p>sqrt(n). Hence n is prime.

## Independent count and class replay
The seven-core outneighbor rows for codes 9529 and 271673 are [114,80,35,7,12,26,60] and [114,80,35,7,44,10,60]. The shared apices A→B have outmasks 73 and 54 on each core. Enumerate every permutation of its seven vertices and two cut positions, allowing empty runs. Keep the ordered endpoint-color pair for each of the three directed runs. Both cores have exactly the same 123 occupied bins, total 10521 ordered decompositions. Across ordered cores the 27-state transfer records last endpoint color or empty for each run. On first entering runs after an apex require the appropriate contact; at final state, check last endpoints before each apex and the direct apex arc if middle run is empty. This counts each Hamilton path once, splitting at the two apices. Both apex orders must be added. Exact outputs r=1: 2759; r=2: 18339143; r=18: N.

Each marked nine-site board is prime (no proper nontrivial module by all subset tests), and remains strong after every deletion of at most two vertices. The two cores are nonisomorphic by all 7! comparisons; they differ in one arc. In a stack of r≥2 cores, the union of the local charts remains strong upon any deletion of at most two vertices other than deletion of both apices: all surviving charts share at least one apex. Deleting exactly both apices disconnects the ordered cores into r strongly connected components. Thus the apex pair is the unique two-vertex strong cut; its internal directed arc determines the names. The ordered SCC word is recovered and all 2^r switch patterns yield distinct unlabeled classes. Primeness: a global module meeting a local nine-site chart twice must swallow that chart by local primeness. This includes both apices and one full core; mixed contacts force every other core to meet the module, which then swallows every chart. A proper module meeting each chart at most once would omit the apices and contain at most one vertex in each core. If it met distinct cores, a touched core vertex would have to be a source or sink in its own strong core because of the uniform inter-core arc, impossible. Hence all the boards are prime and exactly two-strong. At r=18, n=128 and 2^18=262144 distinct prime tournaments share the same certified prime H.

## Exact executable replay (Python)
```python
from math import gcd,isqrt
from itertools import permutations
from collections import Counter
N=354840647855560818868584809758176146833199899417277688108383668207329319
q=2326386646372817632898501161551257
p=62572268420393857
leaves=[10199823097,19466278221191,112146328753]
def trial(n):
    return n==2 or (n>2 and n%2 and all(n%d for d in range(3,isqrt(n)+1,2)))
assert all(trial(z) for z in leaves)
for n,qs in [(p,[leaves[2]]),(q,leaves[:2]),(N,[q,p])]:
    F=1
    for z in qs:F*=z
    assert (n-1)%F==0 and F*F>n and pow(2,n-1,n)==1
    assert all(gcd(pow(2,(n-1)//z,n)-1,n)==1 for z in qs)
A0=[114,80,35,7,12,26,60]
A1=[114,80,35,7,44,10,60]
def hist(A):
    C=Counter()
    arc=lambda u,v:A[u]>>v&1
    color=lambda u:1 if 73>>u&1 else 2
    for t in permutations(range(7)):
        for i in range(8):
            for j in range(i,8):
                runs=[t[:i],t[i:j],t[j:]]
                if any(not arc(u,v) for run in runs for u,v in zip(run,run[1:])):continue
                key=tuple(c for run in runs for c in ((color(run[0]),color(run[-1])) if run else (0,0)))
                C[key]+=1
    return C
C=hist(A0)
assert C==hist(A1) and len(C)==123 and sum(C.values())==10521
assert not any(all((A0[i]>>j&1)==(A1[t[i]]>>t[j]&1) for i in range(7) for j in range(7)) for t in permutations(range(7)))
def strong(A,V):
    for i in range(len(A)):
        if not V>>i&1:continue
        seen=1<<i
        for _ in A:
            for j in range(len(A)):
                if seen>>j&1:seen|=A[j]&V
        if seen!=V:return False
    return True
for core in (A0,A1):
    assert strong(core,127)
    A=[v|(256 if 73>>i&1 else 128) for i,v in enumerate(core)]+[329,54]
    for m in range(1,511):
        if m&(m-1)==0:continue
        assert any(A[i]&m not in (0,m) for i in range(9) if not m>>i&1)
    for i in range(9):
        assert strong(A,511^(1<<i))
        for j in range(i+1,9):assert strong(A,511^(1<<i)^(1<<j))
def count(r,a,b):
    D=Counter({(0,0,0):1})
    for _ in range(r):
        E=Counter()
        for (l,m,k),n in D.items():
            for (f0,t0,f1,t1,f2,t2),c in C.items():
                if not m and f1 and f1!=a:continue
                if not k and f2 and f2!=b:continue
                E[t0 or l,t1 or m,t2 or k]+=n*c
        D=E
    return sum(n for (l,m,k),n in D.items() if (not l or l==b) and (m==a if m else a==1))
def H(r):return count(r,1,2)+count(r,2,1)
assert H(1)==2759 and H(2)==18339143 and H(18)==N
```

128=2^7, 18=2*3^2, 2^18=262144=512²; the five order tests use base 2, and the 27-state transfer is 3³. These are exact structural numbers. The result remains a finite family of witnesses, not the unrestricted Chan–Pak conjecture or any claim every common H is prime.
