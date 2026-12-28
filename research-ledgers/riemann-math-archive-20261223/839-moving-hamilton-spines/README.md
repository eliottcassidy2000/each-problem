# Moving Hamilton spines: the exact common invariant space and the sharp cycle-bank cutoff

Transfer 839/5047, klein:2026-07-20:S334. [Close-out](https://github.com/eliottcassidy2000/math/commit/da7c9dfccff32f173c15a87eda42b8e20a71aa1e), [actual update and exact census](https://github.com/eliottcassidy2000/math/commit/107cb4957769c83699d0b308aec13530fd99525e). S334 proves that the path-marked star quotient and the unmarked tournament class quotient are transverse. This transfer studies a different, precise question suggested there: how many paths must be marked before the common cycle invariants vanish? We also calculate the *full* linear invariant space of the combined named-star generators. The two quantities differ.

Fix the labelled complete graph K_n on V (n>=3) and its full arc-bit vector space F_2^E. For each Hamilton path P of the underlying graph, the star move at v flips all edges incident to v **except** those in P. This is the original tile-star operation extended by zero on its fixed path coordinates. It changes no path edge. We compare these linear generators on the same physical E-register. They may all be legal at an initial tournament yet not simultaneously legal after successive moves. Nothing below assumes a dynamic schedule in which every path remains Hamiltonian.

## 1. The common cycle-parity register and sharp path bank

The cycle functionals introduced in THM-1382 for P are Z(H_P)=ker B intersect {words zero on P}, H_P=K_n minus P, B the mod-2 incidence of the complete graph. This is distinct from the full perpendicular of the path-star move span in F_2^E, which also sees path edge bits. For a collection P_1,...,P_k,
```
intersection_i Z(H_{P_i}) = Z(R),  R=K_n minus union_i P_i.
```
These are literally the cycles supported on edges omitted by *all* paths. Every surviving cycle is a concrete witness, not a scalar collision. Since each path removes at most n-1 edges, for any bank of k paths
```
dim intersection >= max(0,(n-1)(n-2)/2 - k(n-1)).
```
This lower bound is exact for every k, even when all paths must occur in one (suitably chosen) tournament. Thus ceil((n-2)/2) is the smallest possible number of path marks to eliminate the common cycle-parity space. It is not an assertion about every tournament or the full generator space.

**Literal attaining construction.** On the odd board of size 2r+1 use finite labels mod 2r and a label infinity. For i=0,...,r-1, take the Hamilton cycle
```
infinity,i,i-1,i+1,i-2,i+2,...,i-(r-1),i+(r-1),i-r,infinity.
```
The finite consecutive edges have alternate endpoint sums 2i-1 and 2i modulo 2r. The first sum has r unordered distinct endpoint pairs and the second r-1, all of which occur in the displayed path (the pairs on even sum exclude its two coinciding endpoints). As i varies those sums partition all pairs. The infinity ends are i,i-r and partition its contacts. Thus the cycles partition the entire edge set.

For even n=2r delete infinity from each cycle; the resulting r Hamilton paths partition K_n. For k<=r-1 use any k of these paths, so the remaining graph contains a whole Hamilton path, is connected, and its cycle rank attains the lower bound. For odd n=2r+1 break each cycle at the infinity--(i-r) edge; for k<r an unused Hamilton cycle makes the remaining graph connected, and at k=r the remaining edges form a star with isolated vertices and hence have no cycles. For larger k add further path marks, which cannot create new common cycles. Direct each chosen path in its traversal direction; because their edges are disjoint this is a consistent partial tournament and can be completed arbitrarily. Thus the optimal bank really is legal in one tournament, not just an abstract linear combination of incompatible paths.

## 2. The exact full common invariant formula for arbitrary intersecting paths

For a linear functional with edge coefficients F in F_2^E, invariance under every star move from P_i means B F=B(F restricted to P_i). Put b=B F, a vertex vector of even total parity. In a tree P_i the unique edge word with boundary b is the T-join J_i(b), obtained by taking the prefix parity at every cut of the path. Hence any invariant must restrict to J_i(b) on every P_i.

Define A to be the linear subspace of even vertex vectors b satisfying these two explicit tests:
1. On each overlap P_i cap P_j, J_i(b) and J_j(b) agree. Their union word U(b) is now well defined.
2. The vector b+B U(b) is in im B_R, equivalently its sum on every connected component of the unused graph R is zero.

For each b in A, every solution on R with boundary b+B U(b) is a translate of Z(R). The common invariant space therefore has EXACT dimension
```
dim A + |E(R)| - n + c(R).
```
Proof of sufficiency: combine the glued U(b) with any residual word of that boundary; its full boundary is b and its restricted tree boundaries are b, so every permitted star sees parity zero. Necessity was the restriction argument. The dimension is rank-nullity for the map F->b, with kernel precisely Z(R).

For pairwise edge-disjoint paths the overlap test is vacuous and BU(b)=k*b. Thus:
- k odd: A is the entire even vertex space, and dimension = n-1+dim Z(R).
- k even: A=im B_R, and dimension = |E(R)|.

In particular eliminating the common cycle-parity space by the minimum path bank need NOT eliminate the full modular invariant space. For an entire decomposition of K_(2r) into r Hamilton paths, the full invariant dimension is zero if r is even, n-1 if r is odd, despite identical complete path coverage. This exact dependence on the parity of the number of seams survives every choice of such a disjoint decomposition.

## 3. On actual strongly connected tournaments the extra boundary disappears

Let T be a strongly connected tournament and take the bank of ALL its directed Hamilton paths, in their actual labeled orientation. Let R_T be the graph of unordered edges of T that never occur in any directed Hamilton path of T.

Then the full common linear invariant space is EXACTLY Z(R_T). Indeed Camion's theorem gives a directed Hamilton cycle C. Removing any one arc of C leaves a legal Hamilton path. For any two distinct removed edges e,f, equal boundaries of F restricted to those two paths imply that the boundary of the edge subset of {e,f} selected by F is zero. In a simple graph no nonempty set of one or two distinct edges has boundary zero. Thus F is zero on both; as each cycle edge may be removed, F vanishes on C. This gives b=0 from any of its Hamilton paths. Every other Hamilton path is a tree, so F restricted to that path also vanishes. Conversely every cycle supported on unused edges is invariant under all star generators. (The same conclusion applies to any directed graph with a directed Hamilton cycle.)

This is a static exact reduction of the strong-board invariant question to *unused path-edge cycles*. It does not claim that every arc is traversable or every dynamic star process is connected.

### Exact small-order census

Enumerated every ordinary tournament isomorphism class through n=7 by skipping labelled permutation orbits; for each strong representative, enumerate all legal Hamilton paths, form the used edge union, and independently rank all actual star generators. The following counts are exact.
```
 n   all classes  strong  strong with unused edges  max unused edges  strong with unused cycle  max common invariant dimension
 3       2         1             0                       0                  0                     0
 4       4         1             0                       0                  0                     0
 5      12         6             1                       1                  0                     0
 6      56        35             2                       1                  0                     0
 7     456       353             9                       3                  0                     0
```
In particular full static linear blindness disappears for all 396 strong classes of sizes 3..7 (even though twelve boards have some untraversed edges). That is a finite result. The new general theorem supplies the exact remaining test: whether an unused-edge cycle exists at larger order. Dynamic movement or arbitrary n is not established by this census.

## 4. Three fresh lenses and peer

- [Forest blindness and two-short-path charge read](https://github.com/eliottcassidy2000/abstract-structures/commit/0623cae4e873221cc13621a51b63cc006b0c0367) prices every cycle of one frozen path bank via named short cover probabilities. Our joint construction kills these same common path-free cycle charges by a controlled number of distinct spines; the residual boundary register is a different measurement.
- [Mod64 Hamilton pair register](https://github.com/eliottcassidy2000/numerology/commit/e59a88324c91b0f3821d6b16e801242a3b03c7ea) distinguishes named reverse-pair flags from a 64-state numerical echo. At n=5 especially, the 64 tilings cannot on cardinality grounds certify the path quotient: the cycle bank has a literal intersection dimension.
- [Top-path omission to bipartite unit kernel](https://github.com/eliottcassidy2000/translations/commit/0d4714f43f352f1d2e3a70fbc5b15eaec7d13c5d) distinguishes the omitted coordinate from its attached parent. Here the omitted edges of all literal Hamilton paths, not an unlabeled deletion count, are the residual cycle carrier.
- [Peer seven-site exact two-apex compiler](https://github.com/eliottcassidy2000/each-problem/commit/ae7ed50960c26ac2a07379e85744d2f2ed3f125e) likewise retains named endpoints and legal path transitions; it can be used in a restricted family to generate the used edge union, whereas the present statement requires actual path coverage.

Next: find an unused-edge cycle in an actual strong tournament, or prove the unused-edge graph is always a forest; alternatively characterize which optimal static banks support sequential re-marking. No Chan-Pak, Moore or other open conjecture conclusion.

## Replays

624 exact disjoint path-bank prefix constructions and full rank checks through n=50:

```python
from itertools import combinations
from math import ceil
def rank(rows):
    b={}
    for x in rows:
        while x:
            i=x.bit_length()-1
            if i in b:x^=b[i]
            else:b[i]=x;break
    return len(b)
def construction(n):
    r=n//2
    out=[]
    for i in range(r):
        P=[i]
        for j in range(1,r): P.extend(((i-j)%(2*r),(i+j)%(2*r)))
        P.append((i-r)%(2*r))
        if n%2:P=[2*r]+P
        assert sorted(P)==list(range(n))
        out.append(P)
    return out
checks=0
for n in range(3,51):
    E=list(combinations(range(n),2));idx={e:i for i,e in enumerate(E)}
    P=construction(n)
    U=set()
    rows=[]
    for k,p in enumerate(P,1):
        H={tuple(sorted(e)) for e in zip(p,p[1:])}
        assert not U&H
        U|=H
        R=set(E)-U
        B=[sum(1<<idx[e] for e in R if v in e) for v in range(n)]
        dim=len(R)-rank(B)
        assert dim==max(0,(n-1)*(n-2)//2-k*(n-1))
        rows.extend(sum(1<<idx[e] for e in E if v in e and e not in H) for v in range(n-1))
        full=len(E)-rank(rows)
        assert full==(n-1+dim if k%2 else len(R))
        checks+=1
print('exact path bank prefix checks',checks)
```

All isomorphism classes through n=7 (C++17, compile -O3):

```cpp
#include <bits/stdc++.h>
using namespace std;
int main(){for(int n=3;n<=7;n++){int M=n*(n-1)/2,ix[8][8]={};vector<pair<int,int>> E;for(int i=0;i<n;i++)for(int j=i+1;j<n;j++){ix[i][j]=ix[j][i]=E.size();E.emplace_back(i,j);}
 vector<vector<int>> perms;vector<int> p(n);iota(p.begin(),p.end(),0);do{perms.push_back(p);}while(next_permutation(p.begin(),p.end()));
 vector<vector<int>> shift;vector<unsigned> flips;for(auto &p:perms){vector<int>s(M);unsigned f=0;for(int k=0;k<M;k++){auto [i,j]=E[k];s[k]=ix[p[i]][p[j]];if(p[i]>p[j]) f|=1u<<s[k];} shift.push_back(s);flips.push_back(f);}
 vector<char> seen(1u<<M);int reps=0,strong=0,unused=0,cycle=0,maxdim=0,maxunused=0,staticdim=0;unsigned witness=0;vector<unsigned> B(n);
 for(unsigned T=0;T<(1u<<M);T++)if(!seen[T]){reps++;for(int q=0;q<(int)perms.size();q++){unsigned z=flips[q];for(int k=0;k<M;k++)if(T>>k&1) z^=1u<<shift[q][k];seen[z]=1;}
 auto arc=[&](int i,int j){return bool((T>>ix[i][j]&1)^(i>j));};
 bool st=true;for(int d=0;d<2;d++){unsigned vis=1;for(int k=0;k<n;k++)for(int i=0;i<n;i++)if(vis>>i&1)for(int j=0;j<n;j++)if(i!=j&&(d?arc(j,i):arc(i,j)))vis|=1u<<j;st&=(vis==(1u<<n)-1);}
 if(!st)continue;strong++;unsigned used=0;vector<unsigned> bas(M);int rk=0;
 for(auto &p:perms){bool good=true;unsigned P=0; for(int i=0;i<n-1;i++){if(!arc(p[i],p[i+1])){good=false;break;}P|=1u<<ix[p[i]][p[i+1]];}if(!good)continue;used|=P;for(int v=0;v<n-1;v++){unsigned x=0;for(int j=0;j<n;j++)if(j!=v && !(P>>ix[v][j]&1))x|=1u<<ix[v][j];while(x){int b=31-__builtin_clz(x);if(bas[b])x^=bas[b];else{bas[b]=x;rk++;break;}}}}
 unsigned R=((1u<<M)-1)^used;int m=__builtin_popcount(R);int comps=n;int ds[8];iota(ds,ds+n,0);function<int(int)>root=[&](int x){return ds[x]==x?x:ds[x]=root(ds[x]);};for(int k=0;k<M;k++)if(R>>k&1){auto [i,j]=E[k];int a=root(i),b=root(j);if(a!=b){ds[a]=b;comps--;}}
 int dim=m-n+comps; if(m)unused++;if(dim)cycle++;maxunused=max(maxunused,m);if(dim>maxdim){maxdim=dim;witness=T;}staticdim=max(staticdim,M-rk);
 }
 cout<<n<<" reps="<<reps<<" strong="<<strong<<" unused="<<unused<<" cycle="<<cycle<<" maxunused="<<maxunused<<" maxdim="<<maxdim<<" maxstatic="<<staticdim<<" witness="<<witness<<endl;
 }}
```
