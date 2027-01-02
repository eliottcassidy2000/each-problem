# Eight anchored offsets, seven bins, eight probes: the sharp width is 17

The [ordered occupancy theorem](https://github.com/eliottcassidy2000/each-problem/blob/cfd91412c8db65cfeb6e135e00c0740a6ef94e77/lonely-runner/ordered-shift-occupancy-euler-circuit-and-anchor.md) gives shattering for free placement with an anchor. The finite width in the [S86c cover test](https://github.com/eliottcassidy2000/each-problem/commit/441a06ba786697e0a4408717bc3488ec2ebbf768) is an extra constraint, even at a single time. It rules out precisely two binary answers at width 14.

For each set $E$ of eight distinct integers in $[0,W]$ containing zero, and one common real $t$, put
$$
 b_j = \mathbf1\{\{\lfloor 7 e t-j/8\rfloor\bmod 7:e\in E\}=\{0,\ldots,6\}\},
 \quad 0\le j<8.
$$
Pack the mask as $\sum_j 2^j b_j$. The family ranges over **both** $E$ and $t$; one fixed bank is not asserted to hit all words. Requiring $\gcd(E)=1$ does not change this family: divide out a common divisor and multiply the common time by it.

**Finite theorem.** The first width that gives every mask is **17**. At widths 13 and 14 only 87 and 187 are absent. At 15 and 16 only 87 is absent. Alternation, 170, already occurs at 13. Thus the number of transitions alone does not price the width of the integer offset set.

| maximum width | exact-width time cells tested per set | cumulative masks |
|---:|---:|---:|
|7|1008|67|
|8|1232|120|
|9|1568|182|
|10|1792|221|
|11|2352|237|
|12|2576|252|
|13|3248|254|
|14|3584|254|
|15|4032|255|
|16|4480|255|
|17|5376|256|

Last witnesses (strings read **from shift 0 up**):

| mask | bits | $E$ | $t$ |
|---|---|---|---|
|170|01010101|0,3,4,6,7,9,10,13|19/224|
|171|11010101|0,3,4,6,7,9,10,13|302/728|
|187|11011101|0,3,4,5,6,9,14,15|3/20|
|87|11101010|0,1,4,9,12,13,14,17|47/168|

## Why the enumeration proves absence

At exact width $w$, include $0,w$ and take each six-element subset of $1,\ldots,w-1$. All readings are right-continuous in $t$ and periodic with period one. Every possible jump of every selected offset is among $n/(56d)$ with $1\le d\le w$ and $0\le n<56d$. Testing just these left endpoints **including zero** therefore covers all real times, not a mesh approximation. The second column above counts cells of the common refinement, even for sets omitting some denominators.

At such a time write $x=\lfloor ne/d\rfloor\bmod 56$. Bin membership for probe $j$ is exactly $\lfloor ((x-j)\bmod56)/8\rfloor$. For one offset mark its bin for each probe in a 7-by-8 bit array. OR over offsets, then AND the seven rows to obtain the full-coverage mask. Enumerating by increasing $w$ gives a first witness for each mask. Nothing here orders the time measures of the masks or proves an extremal statement about a fixed speed set.

## Reproduction, C++17 and independent witness check

```cpp
#include <bits/stdc++.h>
using namespace std;
using u=uint64_t;
int main(){
 u flag[56]={}; for(int x=0;x<56;x++)for(int j=0;j<8;j++)flag[x]|=1ULL<<(8*((x+56-j)%56/8)+j);
 map<int,string>ans;
 for(int w=7;w<=20;w++){
 set<pair<int,int>>t;
 for(int d=1;d<=w;d++)for(int n=0;n<56*d;n++) t.emplace(n/gcd(n,d),d/gcd(n,d));
 unsigned long long calls=0;
 for(auto [n,d]:t){
  u a[21];for(int i=0;i<=w;i++)a[i]=flag[(n*i/d)%56];
  auto rec=[&](auto&rec,int lo,int todo,u x,int mask)->void{
   if(!todo){calls++;int f=255&(x&(x>>8)&(x>>16)&(x>>24)&(x>>32)&(x>>40)&(x>>48));
    if(!ans.count(f))ans[f]=to_string(w)+" "+to_string(n)+" "+to_string(56*d)+" "+to_string(mask);return;}
   for(int i=lo;i<=w-todo;i++)rec(rec,i+1,todo-1,x|a[i],mask|(1<<i));
  };
  rec(rec,1,6,a[0]|a[w],1|(1<<w));
 }
 cout<<w<<" "<<t.size()<<" "<<calls<<" "<<ans.size()<<" missing:";if(ans.size()>223)for(int i=0;i<256;i++)if(!ans.count(i))cout<<" "<<i;cout<<endl;
 if(ans.size()==256)break;
 }
 ofstream ofs("witnesses.txt"); for(auto [f,s]:ans)ofs<<f<<" "<<s<<"\n";
}
```

```python
from math import gcd
from functools import reduce
seen = set()
for line in open("witnesses.txt"):
    f, w, n, d, z = map(int, line.split())
    P = [i for i in range(w+1) if z >> i & 1]
    assert len(P) == 8 and P[0] == 0 and P[-1] == w and reduce(gcd,P) == 1
    word = sum((len({(56*i*n-j*d)//(8*d)%7 for i in P}) == 7) << j for j in range(8))
    assert word == f
    seen.add(f)
assert len(seen) == 256
```
