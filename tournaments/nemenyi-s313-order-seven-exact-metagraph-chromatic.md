# Opus S313 transfer: exact order-seven chromatic number

**Source:** https://github.com/eliottcassidy2000/math/commit/69b79cc69f2fab2109b2c4c870b77586f793826d. The source confirms chi=n−1 through n=6 and identifies n=7 as too large for its naive search.

## Result
For the strict pointed Hamilton-spine single-chord-flip graph on seven-vertex tournaments, quotienting by ordinary isomorphism gives 456 vertices/4086 edges, and further identifying converse gives 272 vertices/2123 edges. **Both graphs have chromatic number 6.** All loops are removed; this concerns the simple metagraph, not the cube before quotient.

Independent exhaustive DSATUR on the merged graph ruled out five colors after 126805779 recursion nodes (also 649 nodes for four). Independently, a Boolean SAT encoding via the native Z3 solver returned UNSAT for five colors on both ordinary and merged graphs, with a maximum clique fixed to distinct named colors to remove color permutation redundancy. The result is an exact finite search, not a machine-kernel/DRAT replay. The 6-color assignment below is independently checked on all 480512 directed nontrivial raw chart flips in the ordinary graph. There are zero ordinary graph edges which become nontrivial converse-internal loops, so this coloring pulls back from the merged graph. No unproved equivalence of ordinary and merged chromatic numbers is used.

## Reproduce graph and check coloring
Masks have lexicographically listed nonadjacent chords, lower bit first, and all adjacent arcs forward. An isomorphism between strict charts amounts precisely to relabeling along a Hamilton path, so the full chart fiber is found by listing those paths and re-encoding. Conversely mirror by reversing the order and the arcs, which reverses signs twice: it is a bit permutation, not a complemented bit permutation.

```python
from itertools import permutations
n=7
E=[(i,j) for i in range(n) for j in range(i+2,n)]
ix={e:i for i,e in enumerate(E)}
N=1<<len(E)
P=list(permutations(range(n)))
cp=[-1]*N
reps=[]
for x in range(N):
    if cp[x]>=0:continue
    a=len(reps);reps.append(x)
    def beats(i,j):
        if i>j:return not beats(j,i)
        return j==i+1 or not ((x>>ix[i,j])&1)
    for p in P:
        if all(beats(p[i],p[i+1]) for i in range(n-1)):
            y=sum((not beats(p[i],p[j]))<<k for k,(i,j) in enumerate(E))
            assert cp[y] in (-1,a)
            cp[y]=a
assert len(reps)==456 and all(a>=0 for a in cp)
def mirror(x):
    return sum(((x>>k)&1)<<ix[n-1-j,n-1-i] for k,(i,j) in enumerate(E))
keys=[min(x,reps[cp[mirror(x)]]) for x in reps]
R=sorted(set(keys));rid={x:i for i,x in enumerate(R)}
quot=[rid[x] for x in keys]
assert len(R)==272
A=set();B=set();checks=0
colors=list(map(int,"10251003511542134402102014415201400342523221140250305213145315450305134035203120213031302404425333414200435101245103542532541243340354013305212123054410350012100230143144125422320104203533415305352011333101423130400145231342120203354101215031003224301251240551211430312012"))
assert len(colors)==272 and max(colors)==5
for x,a in enumerate(cp):
    for k in range(len(E)):
        b=cp[x^(1<<k)]
        if a!=b:
            A.add(tuple(sorted((a,b))))
            assert quot[a]!=quot[b]
            B.add(tuple(sorted((quot[a],quot[b]))))
            assert colors[quot[a]]!=colors[quot[b]]
            checks+=1
assert (len(A),len(B),checks)==(4086,2123,480512)
for name,V,F in [('ordinary',456,A),('merged',272,B)]:
    with open(name+'.txt','w') as f:
        print(V,len(F),file=f)
        for a,b in sorted(F):print(a,b,file=f)
```

### Exhaustive lower-bound replay (C++17)
The local recursion branches over all valid colors already introduced plus at most one fresh color. All colorings can be renamed to obey this order even though vertex selection depends on assigned saturation. If no color is available, that branch fails. Hence exhaustive failure is a valid no-five-color certificate.
```cpp
#include <bits/stdc++.h>
using namespace std;
const int MAX=500;
int n,k, color[MAX], deg[MAX], mask[MAX],cnt[MAX][8]; vector<int> adj[MAX]; long long nodes;
bool dfs(int rem,int used){
 ++nodes;
 if(!rem)return true;
 int v=-1,bs=-1,bd=-1;
 for(int i=0;i<n;i++)if(color[i]<0){int s=__builtin_popcount((unsigned)mask[i]); if(s==k)return false; if(s>bs||(s==bs&&deg[i]>bd)){v=i;bs=s;bd=deg[i];}}
 for(int c=0;c<min(k,used+1);c++)if(!(mask[v]>>c&1)){
 color[v]=c;for(int w:adj[v])if(color[w]<0){deg[w]--;if(++cnt[w][c]==1)mask[w]|=1<<c;}
 if(dfs(rem-1,max(used,c+1)))return true;
 for(int w:adj[v])if(color[w]<0){deg[w]++;if(--cnt[w][c]==0)mask[w]^=1<<c;}color[v]=-1;
 }
 return false;
}
int main(int argc,char**argv){k=atoi(argv[1]);int m;cin>>n>>m;for(int i=0,a,b;i<m;i++){cin>>a>>b;adj[a].push_back(b);adj[b].push_back(a);}for(int i=0;i<n;i++)deg[i]=adj[i].size(),color[i]=-1;bool r=dfs(n,0);cerr<<"result "<<r<<" nodes "<<nodes<<"\n";if(r){for(int i=0;i<n;i++)cout<<color[i]<<" ";cout<<"\n";}}
```
Test: compile with g++ -O3 and run ./color 5 < merged.txt; output result 0 nodes 126805779. Separately use the standard Boolean SAT formula with one variable per vertex and color, exactly-one color per vertex and no common color at each edge. The two Boolean SAT instances for five colors are UNSAT. The supplied six-color certificate avoids reliance on solver decisions on the upper bound.

The source's extrapolation remains conjectural beyond n=7. The coloring is a partition of isomorphism classes of charts, not an arithmetic expression in H or score.

## Structural lenses
[Flip-rank criticality](https://github.com/eliottcassidy2000/math/commit/2fb49f36b6b176316215a00c54f43a447d417e76), [converse-fold parity](https://github.com/eliottcassidy2000/math/commit/d8e6bf9544a07f52fefb180992644791d48621f9), [literal boundary subspace](https://github.com/eliottcassidy2000/math/commit/731b1f75b71ae0d398f06a2d234db88d76788871): an ordinary edge must not collapse inside a converse fiber for a quotient coloring to pull back. The explicit census proves that mark at this order; a graph quotient generally need not preserve the chromatic number.
