# Strong arbitrary-order inflation preserving Euler's order-eleven Z/2 class

Credit: Euler's exact Smith result and literal board https://app.slack.com/archives/C0CR5PHT4LR/p1798856564291429 . Unlike ordinal-sum padding, the following keeps the tournament strongly connected.

Let A be Euler's eleven-site board, with outmasks [988,1249,90,1010,930,1221,272,836,550,102,989], zero-based labels. For any t>=1 append a transitive module L of t vertices. Orient 1→L and L→A\{1}. A is strong (also verified by the reachability test below), so the enlarged board is strong. Every directed cycle not contained in A must enter L from vertex 1, and the predecessor w of 1 must be in A, with w→1; the five possible w are 2,3,4,8,9. Thus every new odd-cycle support intersects all other new supports at 1, and its disjointness link in the old support complex K(A) is contained in K(A\{1,w}) for one of those five w. This remains true if a cycle uses several L vertices. The new support complex is obtained from K(A) by separately attaching cones over those links, with no simplex containing two new support vertices.

By the relative chain complex of a cone (or exact sequence of the pair), the kernel of H1(K(A);F2)→H1(new complex;F2) is the sum of images of H1 of attached links. It is contained in the sum of images from the five pair-deletion cards. Since the old Z/2 class has a nonzero mod2 reduction outside that sum, it survives the extension, integrally and mod2. Indeed an integral chain z with 2z=∂c stays a cycle of order dividing two; a nonzero mod2 image proves it is not an integral boundary. Choosing one actual directed cycle per support is a simplicial section of the support projection, so the actual cycle complex also contains a class of order two on every such strong extension. No assumption about all additional torsion.

## Exact finite certificate

The following Python 3 replay uses only integer bit operations, no libraries. It enumerates 588 supports (odd induced strong subtournaments), 1973 edges and 316 faces. Face order and edge order are the literal loop orders as shown. 42 faces sum to an even integer boundary; its half-chain z has nonzero mod2 rank test even after adding the entire cycle spaces of the five pair-deletion cards. Rank of original boundary mod2=301; after five cards=323; adding z gives 324. All quantities are independent of padding size.

```python
M = [988,1249,90,1010,930,1221,272,836,550,102,989]
n = len(M)
for i in range(n):
    for j in range(i+1,n):
        assert ((M[i]>>j)&1)+((M[j]>>i)&1)==1
def strong(s):
    for rev in (False,True):
        y=s&-s
        while True:
            z=y
            for i in range(n):
                if y>>i&1:
                    if not rev: z|=M[i]&s
                    else:
                        for j in range(n):
                            if s>>j&1 and M[j]>>i&1: z|=1<<j
            if z==y: break
            y=z
        if y!=s: return False
    return True
assert strong((1<<n)-1)
S=[s for s in range(1,1<<n) if s.bit_count()>=3 and s.bit_count()%2 and strong(s)]
# Camion's theorem identifies the strong odd induced subtournaments with odd cycle supports.
E=[]; I={}; adj=[[] for _ in S]
for a in range(len(S)):
    for b in range(a+1,len(S)):
        if S[a]&S[b]==0:
            i=len(E); I[a,b]=i; E.append((a,b))
            adj[a].append((b,i)); adj[b].append((a,i))
F=[]
for a in range(len(S)):
    for b,i in adj[a]:
        if b>a:
            for c,j in adj[b]:
                if c>b and S[a]&S[c]==0: F.append((i,I[a,c],j))
assert (len(S),len(E),len(F))==(588,1973,316)
def insert(x,B):
    while x:
        h=x.bit_length()-1
        if h not in B: B[h]=x; return True
        x^=B[h]
    return False
B={}
for i,j,k in F: insert((1<<i)|(1<<j)|(1<<k),B)
assert len(B)==301
cert=[0,1,5,6,13,14,17,18,22,23,33,37,39,44,45,52,54,55,57,58,78,143,146,157,159,167,168,171,173,174,179,185,186,189,191,199,200,203,215,216,279,280]
Z=[0]*len(E)
for f in cert:
    i,j,k=F[f]; Z[i]+=1; Z[j]-=1; Z[k]+=1
assert all(x%2==0 for x in Z)
t=sum(1<<i for i,x in enumerate(Z) if (x//2)%2)
assert t
def addlink(mask,B):
    seen=set(); tree={}
    for a in range(len(S)):
        if S[a]&mask or a in seen: continue
        seen.add(a); tree[a]=0; q=[a]
        for x in q:
            for y,e in adj[x]:
                if S[y]&mask: continue
                if y not in seen:
                    seen.add(y); tree[y]=tree[x]^(1<<e); q.append(y)
                else: insert(tree[x]^tree[y]^(1<<e),B)
for w in [2,3,4,8,9]:
    assert M[w]>>1&1
    addlink((1<<1)|(1<<w),B)
assert len(B)==323
assert insert(t,B) and len(B)==324
```

The actual numerical replay in JavaScript also tested every choice of a sole outgoing or incoming port: two incoming-arc cases survived this sufficient mod2 screen (vertices 1 and 5), with respective final ranks 323,324 before adding the torsion class. The other cases are not asserted to destroy the integral class, only to fail this particular sufficient test. The preceding proof selects vertex 1.

Structural transfer: physical shared port plus complementary-deletion link is the relevant register; merely a disconnected padding operator or equal Euler characteristic does not suffice.
