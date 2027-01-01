# Exact bounded-gap admissibility through 16 and binary entry of every maximizing tape

Extend the [wheel block argument](https://github.com/eliottcassidy2000/each-problem/commit/5afeb6a232b88859595d8b70cc31c6a32ba1f4b8) by branching only at a prime which the current set actually fills. Let L(K) be the largest number of integer sites with successive gaps at most K that miss at least one residue at every prime. Normalize by translation, **not** reflection.

|K|L(K)|Distinct maximizers|Minimum and maximum span|First fully binary row: number of maximizers|
|---:|---:|---:|---:|---|
|10|75|6|450 to 450|10:4, 15:2|
|12|165|32|1066 to 1066|12:4, 13:28|
|14|253|66|1790 to 1800|12:12, 15:54|
|16|391|554|2948 to 2952|16:26, 17:2, 18:4, 19:196, 22:326|

Each odd K+1 gives the same admissible sets as its even predecessor, by parity. All the displayed maximizers are asymmetric under reflection. The binary test uses row zero = ordinary gaps divided by two minus one, followed by adjacent absolute differences. It is **restricted to maximizing words**. Compare the [46-row cap-10 theorem](https://github.com/eliottcassidy2000/math/blob/965dadd5d9d6a0c42c7040b28b893b3055530209/research/gilbreath_gap_cap10_binary_entry_period32_20261213.md) for arbitrary eligible words; the longer tapes here enter earlier.

**Actual consecutive primes, no lower cutoff.** For the four even caps in the table, every block of consecutive primes with gaps at most K has at most L(K) terms. In particular every 392 consecutive primes have a gap of at least 18. If any of the bounds is met, the corresponding binary-entry bound in the last column holds. No claim of attainment on the prime tape, nor of Gilbreath in general.

## Finite proof

1. Use the wheel W=30030. Translate a candidate into its units by CRT, choosing a missing residue separately at 2,3,5,7,11,13. Split at cyclic gaps greater than K, starting just after a genuine break. There is a break for every cap tested. No candidate can cross it. Scan one period of blocks, including wraparound.
2. At a block of n sites only primes up to n matter. Primes already missing a residue remain harmless on every subset. If the first offending prime is p, every valid subset misses some class r at p. Delete that whole class and split again at physical gaps greater than K. Recurse on each remaining block. Even with arbitrary other omissions a connected candidate lies within one such child. If the smallest p-class has size m the children have at most n−m sites. A block with no offending prime is itself a witness and dominates all its proper subsets.
3. Prune only below the current threshold, retaining ties. A proposed threshold starts each run; a nonempty returned set certifies this was safe. Every global maximizer survives along some path and at the terminal step must be the whole block. Normalize and deduplicate terminal arrays. This proves completeness, not just that a long witness was found.
4. For actual primes write N=L(K). A block of N+1 primes all greater than N+1 would itself be admissible: smaller moduli miss zero and larger ones cannot be filled. The identical argument applies to N sites starting above N+1. For starts at most N+1, a putative N-site run lies entirely below or at N+1+KN. The small-start check below gives maxima 30,32,99,99 in the four cases, strictly below N.

## Reproduction

Compile the following as C++17 (for example g++ -O3 -std=c++17 wall.cpp -o wall). First argument K, second the proposed threshold. Run ./wall 10 75 >/tmp/wall10 and correspondingly 12 165, 14 253, 16 391. The first line gives K, number of initial blocks counting repetitions, longest initial block, calls surviving the size test, optimum and number of normalized winners. The remaining lines are all witnesses. The first lines in this replay were

```
10 268 107 50 75 6
12 80 253 120 165 32
14 22 424 56084 253 66
16 10 838 278390 391 554
```

```cpp
#include <algorithm>
#include <iostream>
#include <numeric>
#include <vector>
#include <set>
using namespace std;
using V=vector<int>;
int K,best; long long calls; V primes;
set<V> winners;
void visit(const V& a,int lo){
 if((int)a.size()<best)return;
 calls++;
 for(int p:primes){
   if(p<=lo)continue;
   if(p>(int)a.size())break;
   V count(p);
   for(int x:a)++count[x%p];
   int mn=*min_element(count.begin(),count.end());
   if(!mn)continue;
   if((int)a.size()-mn<best)return;
   vector<V> children;
   for(int r=0;r<p;r++){
     if((int)a.size()-count[r]<best)continue;
     V b;
     for(int x:a)if(x%p!=r){
       if(!b.empty()&&x-b.back()>K){
         if((int)b.size()>=best)children.push_back(b);
         b.clear();
       }
       b.push_back(x);
     }
     if((int)b.size()>=best)children.push_back(b);
   }
   sort(children.begin(),children.end(),[](const V& x,const V& y){return x.size()>y.size()||(x.size()==y.size()&&x<y);});
   for(auto& b:children)visit(b,p);
   return;
 }
 if((int)a.size()>best){best=a.size();winners.clear();cerr<<"record "<<best<<" at "<<calls<<endl;}
 V b;for(int x:a)b.push_back(x-a[0]);winners.insert(b);
}
int main(int argc,char** argv){
 K=stoi(argv[1]);best=stoi(argv[2]);
 int W=30030;
 V unit;
 for(int i=1;i<=W;i++)if(gcd(i,W)==1)unit.push_back(i);
 int start=0;
 while(start<(int)unit.size()&&unit[start]+(start?0:W)-unit[(start+unit.size()-1)%unit.size()]<=K)start++;
 if(start==(int)unit.size())return 2;
 vector<V> roots;
 V a;
 for(int i=start;i<start+(int)unit.size();i++){
   int x=unit[i%unit.size()]+(i>=(int)unit.size()?W:0);
   if(!a.empty()&&x-a.back()>K){roots.push_back(a);a.clear();}
   a.push_back(x);
 }
 roots.push_back(a);
 sort(roots.begin(),roots.end(),[](const V&x,const V&y){return x.size()>y.size()||(x.size()==y.size()&&x<y);});
 for(int p=17;p<=(int)roots[0].size();p++){
   bool prime=true;for(int j=2;j*j<=p;j++)if(p%j==0)prime=false;
   if(prime)primes.push_back(p);
 }
 for(auto& b:roots)visit(b,13);
 cout<<K<<" "<<roots.size()<<" "<<roots[0].size()<<" "<<calls<<" "<<best<<" "<<winners.size()<<endl;
 if(winners.empty())return 3;
 for(auto& v:winners){ for(int x:v)cout<<x<<" "; cout<<endl; }
}
```

Check every output independently against every relevant prime, then scan the full difference arrays and small initial primes:

```python
from collections import Counter
from math import isqrt
for k in (10,12,14,16):
    with open('/tmp/wall'+str(k)) as f:
        info=list(map(int,next(f).split()))
        V={tuple(map(int,l.split())) for l in f}
    assert len(V)==info[-1]>0
    n=info[-2]
    P=[p for p in range(2,n+1) if all(p%i for i in range(2,isqrt(p)+1))]
    counts=Counter();pals=0;z=[]
    for a in V:
        assert len(a)==n and a[0]==0
        assert all(len({x%p for x in a})<p for p in P)
        b=tuple(a[-1]-x for x in reversed(a))
        assert b in V
        pals+=a==b
        row=[(y-x)//2-1 for x,y in zip(a,a[1:])]
        assert min(row)>=0 and max(row)*2+2<=k
        t=0
        while max(row)>1:
            row=[abs(y-x) for x,y in zip(row,row[1:])]
            t+=1
        counts[t]+=1;z.append((t,a))
    print(info,pals,min(x[-1] for x in V),max(x[-1] for x in V),sorted(counts.items()))
    print(max(z)[0],max(z)[1][-1])
for k,n in [(10,75),(12,165),(14,253),(16,391)]:
    t=n+1+k*n
    primes=[p for p in range(2,t+1) if all(p%j for j in range(2,isqrt(p)+1))]
    longest=0
    for i,p in enumerate(primes):
        if p>n+1:break
        b=1
        while i+b<len(primes) and primes[i+b]-primes[i+b-1]<=k:b+=1
        longest=max(longest,b)
    assert longest<n
    print(k,longest)
```
