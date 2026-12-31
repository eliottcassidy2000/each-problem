# Twelve forbidden induced tournaments for half-turn walls

**Theorem (finite check included).** For the unmarked half-turn rule with coincidences and antipodes resolved by one freely chosen total tie order, the minimal forbidden induced tournaments have the following least masks, and no others:

* 5 vertices: 40
* 6 vertices: 73, 81, 83, 87, 140, 147, 179, 314, 1332
* 7 vertices: 700, 11371.

Order pairs i<j lexicographically, first bit least significant, one for i→j, and minimize over relabelings. This proves the all-order extension of Hadamard's finite census. The proof below gives a quadratic-time recognizer, an analytic nine-site bound, then an independent finite check using only one-vertex extensions. No fixed-speed reachability or fixed tie-order assertion.

Inputs: [Cauchy's switching/SCC criterion](https://github.com/eliottcassidy2000/each-problem/commit/ca75076e7712b9aaaf602b5de0a4bba0e6370605), [the one-anchor module test](https://github.com/eliottcassidy2000/each-problem/commit/130068223ca32713fe6aeafe2f1efe52aa69f614), [open menu](https://github.com/eliottcassidy2000/each-problem/commit/1d8c9bef5a4d1a32f72616e0c1050c20234d3d44), [S582's tie vs last-side experiment](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L57150-L57155).

## A diamond forces three explicit candidates

Switching reverses a cut. The wall criterion asks for a switch under which each strong component is transitive in the **original** T. Indeed, fold phases modulo half a turn and switch one hemisphere: distinct folded blocks are now linearly ordered, and each original tied block is transitive. Conversely use ordered strong components as distinct folded positions with hemisphere bits from the switch, ordering ties by original transitive order. In particular the class is hereditary.

A diamond is a directed triangle and a universal source or sink. Its switches are diamonds: up to complement switch a subset of the triangle, checking sizes 0,1,2,3 by symmetry. Normalize any vertex to a source by switching its in-neighbors. If the remainder is transitive accept; otherwise a triangle with that source recovers an original diamond. Converse the entire board if necessary, so its original vertices D are 0 beating 1→2→3→1.

Now normalize **0** to a source in U. The criterion is equivalent to finding X not containing 0 such that:

1. X is a module in U−0 (each vertex outside sees X uniformly);
2. B=V−X is transitive in T;
3. every strong component of U[X] is transitive in T.

Indeed rotate a successful switched component order to put 0's component first by switching an initial segment. Normalizing 0 then changes only that component (take 0 unswitched in this last normalization by complementing the switch set), so its complement works. Conversely in U switch just the B vertices losing to X, to get B→X.

X contains exactly one cycle vertex i. None violates 2, two violate 1, all three violate 3. Write a,b for the other two in cyclic order i→a→b→i. For x outside D, the bits recording its wins in T against (0,a,b) **must** be 010 or 101 for membership in X, because in U it must copy i on a,b. Conversely either of these patterns precludes inserting x into the transitive order (0,a,b). Therefore X_i is exactly i plus those alternating vertices. Other vertices must have pattern 000,001,011,111 to fit the original order, or the option fails. The three X_i are disjoint: the required ordered pair of bits against a,b is a fixed directed change (10 or 01 depending on the 0 bit) around a cyclic binary triple, possible at most once. The candidates restrict literally on every subboard containing D.

This is already O(n²): degree ties locate a directed triangle (for equal degrees and v→w find w→z→v), modules and degrees use quadratic scans, and SCCs use a linear-in-arcs algorithm.

## Localizing failure

Suppose the whole board is forbidden. If some option i fails 3, take an original directed triangle P in a strong component of U[X_i]. This kills both other options by 2, since the X's are disjoint. We can always witness failure of 3 on at most five vertices from X_i, using an original triangle there (possibly replacing P):

* If P is strong in U, done. Otherwise in U order P as x→y→z with x→z. Take a shortest return from z to x in this component. If its length is at most three, its union with P is strong on at most five sites.
* If longer, the first five path sites p0,…,p4 have every nonconsecutive arc backwards by shortestness. They are strong, and p0,p1,p2 together with p4 form a diamond. This is still a diamond in T, so these five contain an original triangle as required.

Adjoin D to the witness. This gives at most nine vertices killing all options.

Otherwise only 1 and 2 can fail. Failure of 1 uses at most two extra vertices, since i is already a module contact. Failure of 2 involving any vertex of D likewise costs at most two. If 2 fails with no such small witness, take a cyclic triple P outside D in B_i. All three members fit the **same slot** of (0,a,b): distinct slots force the intervening order on each pair, else there is a triangle using D, and a cycle cannot strictly decrease slot. Thus U[P]=T[P], and P sees every vertex of D except possibly i uniformly, also in U. This kills every other option j: P cannot lie wholly inside X_j by 3 or outside by 2. A proper split cannot work either, because all members outside X_j see the part inside just as they see j, giving a uniform cut in a directed triangle. Hence D plus P suffices.

It remains that every option fails on one or two extra vertices. One singleton failure gives at most 4+1+2+2=9. If all singleton additions preserve all three options, **a failing pair always kills at least two options**, so even 4+2+2=8 suffices. Here is the entire tiny table check. Write x as its win mask against 0,1,2,3 (0 low bit). Singleton-safe masks are 0,2,4,6,8,10,12,14,15. For two such masks x,y and bit e for x beating y, code 4 means outside the anchor block, the other codes count wins in the three-site insertion order.
    
```python
from itertools import product
from collections import Counter
def typ(v,i):
 b=[v>>j&1 for j in range(4)]
 p=''.join(str(b[j]) for j in (0,i%3+1,(i+1)%3+1))
 return (4 if p in ('010','101') else p.count('1') if p in ('000','001','011','111') else 5,b[i],b[0])
def pair(x,y,e,i):
 a,r,u=typ(x,i);b,s,v=typ(y,i)
 if max(a,b)==5:return False
 if a==b==4:return True
 if a==4:return e!=(u^s)
 if b==4:return e==(v^r)
 return a==b or e==(a>b)
def fails(x,y,e):return ''.join(str(i) for i in [1,2,3] if not pair(x,y,e,i))
V=[x for x in range(16) if all(typ(x,i)[0]!=5 for i in [1,2,3])]

print(Counter(fails(x,y,e) for x,y,e in product(V,V,[0,1])))
# empty:90, '123':48, '23':8, '13':8, '12':8
```

The mixed test is just the module condition: when x is in X_i and y is in B_i, y must see x like i in U, so e is 1 XOR the x→0 bit XOR the y→i bit. This finishes the nine-site bound.

## Reproducible finite end

Every board through four is accepted (the diamond has all three options). At each n=5,…,9, a minimal obstruction has a valid parent of size k=n−1. Order that parent by switched components and within each by its original order. Generate all such parents by every composition into consecutive blocks and every binary switch up to complement; inside blocks all arcs point forward, between blocks precisely opposite bits reverse the forward arc. Extra encodings are harmless and all generated parents are valid. Append one vertex in every way. Reject any candidate containing an already known obstruction through the appended vertex; others cannot occur in the valid parent. Check every surviving board by the original switch test. Record the least mask for each rejection and mark all its relabelings for future orders. Thus this is induction on minimal forbidden boards, not sampling.

```
n  distinct encoded parents  after smaller exclusions  rejected extensions   least masks
5     31                         496                    20                  40
6    130                        3532                   286                  73 81 83 87 140 147 179 314 1332
7    512                       18081                   126                  700 11371
8   1945                       86586                     0
9   7253                      383714                     0
```

These are extension counts, not numbers of ordinary classes. Full standalone replay:

```cpp
// g++ -std=c++17 -O3 walls.cpp && ./a.out
#include <algorithm>
#include <cassert>
#include <cstdint>
#include <iostream>
#include <numeric>
#include <set>
#include <vector>
using namespace std;
using W=uint64_t;
int T[10];
void edge(int i,int j,bool e){ if(e) T[i]|=1<<j; else T[j]|=1<<i; }
W encode(const vector<int>& p){
    W m=0,b=1;
    for(int i=0;i<int(p.size());i++) for(int j=i+1;j<int(p.size());j++,b<<=1)
        if(T[p[i]]>>p[j]&1) m|=b;
    return m;
}
// Test all switches on the induced board on mask V.
bool wall(int V){
    int R[10];
    for(int s=V;;s=(s-1)&V){
        for(int x=V;x;x&=x-1){
            int i=__builtin_ctz(x);
            R[i]=((T[i]^(s>>i&1?V^s:s))&V)|(1<<i);
        }
        for(int x=V;x;x&=x-1){
            int k=__builtin_ctz(x);
            for(int y=V;y;y&=y-1){
                int i=__builtin_ctz(y);
                if(R[i]>>k&1)R[i]|=R[k];
            }
        }
        bool good=true;
        for(int x=V;x&&good;){
            int i=__builtin_ctz(x),C=0,degs=0;
            for(int y=R[i];y;y&=y-1){
                int j=__builtin_ctz(y);
                if(R[j]>>i&1)C|=1<<j;
            }
            for(int y=C;y;y&=y-1){
                int j=__builtin_ctz(y),b=1<<__builtin_popcount(T[j]&C);
                if(degs&b)good=false;
                degs|=b;
            }
            x^=C;
        }
        if(good)return true;
        if(!s)break;
    }
    return false;
}
int main(){
    vector<vector<char>> bad(8);
    for(int n=5;n<=9;n++){
        int k=n-1, V=(1<<n)-1;
        if(n<=7)bad[n].resize(1<<(n*(n-1)/2));
        set<W> parents,minimal;
        vector<int> p(k);iota(p.begin(),p.end(),0);
        for(int cuts=0;cuts<1<<(k-1);cuts++)for(int s=0;s<1<<(k-1);s++){
            fill(T,T+10,0);
            for(int i=0;i<k;i++)for(int j=i+1;j<k;j++)
                edge(i,j, !(cuts>>i&((1<<(j-i))-1))|| !(((s>>i)^(s>>j))&1));
            parents.insert(encode(p));
        }
        vector<vector<int>> subsets;
        for(int r=5;r<=min(7,n-1);r++)for(int x=1<<k;x<=V;x++)if(__builtin_popcount(x)==r){
            vector<int> u;
            for(int i=0;i<n;i++)if(x>>i&1)u.push_back(i);
            subsets.push_back(u);
        }
        int suspects=0,hits=0;
        for(W m:parents)for(int v=0;v<1<<k;v++){
            fill(T,T+10,0);
            W b=1;
            for(int i=0;i<k;i++){
                for(int j=i+1;j<k;j++,b<<=1)edge(i,j,m&b);
                edge(i,k,v>>i&1);
            }
            bool skip=false;
            for(auto& u:subsets)if(bad[u.size()][encode(u)]){skip=true;break;}
            if(skip)continue;
            suspects++;
            if(wall(V))continue;
            hits++;
            if(n>=8){cerr<<"unexpected obstruction";return 1;}
            vector<int> a(n);iota(a.begin(),a.end(),0);
            if(!bad[n][encode(a)]){
                W lo=~W(0);
                do{W z=encode(a);bad[n][z]=true;lo=min(lo,z);}while(next_permutation(a.begin(),a.end()));
                minimal.insert(lo);
            }
        }
        cout<<n<<" parents "<<parents.size()<<" survivors "<<suspects<<" bad "<<hits<<":";
        for(auto m:minimal)cout<<" "<<m;
        cout<<endl;
    }
}
```
