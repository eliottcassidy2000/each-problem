# Transfer 535 exact replays

```cpp
#include <array>
#include <cassert>
#include <cstdint>
#include <iostream>
#include <numeric>
using I=long long;
I num(std::array<I,3>A){
 I D=14*std::lcm(A[0],std::lcm(A[1],A[2]));
 std::array<I,3>p{},step{},index{1,1,1};
 std::array<bool,3>bad{true,true,true};
 for(int i=0;i<3;i++) p[i]=step[i]=D/(14*A[i]);
 I last=0,total=0;
 while(last<D){
  I next=D;
  for(int i=0;i<3;i++) if(p[i]<next)next=p[i];
  I w=1;for(bool b:bad)w*=b?6:-1;
  total+=(next-last)*w;
  last=next;
  for(int i=0;i<3;i++)if(p[i]==next && next<D){
   bad[i]=!bad[i];index[i]+=(index[i]%14==1?12:2);
   p[i]=index[i]*step[i];if(p[i]>D)p[i]=D;
  }
 }
 return total;
}
int main(){
 int cards=0,mins=0;
 for(I b=29;b<=20736;b+=14){
  std::array<I,3>A{2,b,b+16},B{2,b,2*b+1};
  assert(num(A)<0 && num(B)>0);
  cards+=2;
  if(b<=112){
   for(auto V:{A,B}){
    for(I x=-7;x<=7;x++)for(I y=-7;y<=7;y++)for(I z=-7;z<=7;z++)
     if(x%7 && y%7 && z%7 && std::abs(x*y*z)<8)assert(x*V[0]+y*V[1]+z*V[2]!=0);
    mins++;
   }
  }
 }
 std::cout<<cards<<" exact signed cards "<<mins<<" short-product checks\n";
}
```

```python
from fractions import Fraction as F
from itertools import combinations
def hist(A):
 h=F(1,14); E={F(0),F(1)}
 for d in {b-a for a,b in combinations(A,2)}|{a for a in A if a}:
  for j in range(d+1):
   for e in (-2,-1,0,1,2):
    t=F(14*j+e,14*d)
    if 0<t<1:E.add(t)
 H=[F(0)]*(len(A)+1)
 for lo,hi in zip(sorted(E),sorted(E)[1:]):
  t=(lo+hi)/2
  c=sum(min(a*t%1,1-a*t%1)<h for a in A);last=F(0)
  for x,s in sorted(((v*h-a*t)%1,-v) for a in A for v in (-1,1)):
   H[c]+=(x-last)*(hi-lo);c+=s;last=x
  H[c]+=(1-last)*(hi-lo)
 return H
def centered(A): return sum(v*F(6,7)**i*F(-1,7)**(len(A)-i) for i,v in enumerate(hist(A)))
for A in [(0,1,2,14),(0,1,7,13)]:
 print(A,hist(A)[-1],centered(A),sorted(centered(T) for T in combinations(A,3)))
assert centered((0,1,2,14))==F(-5,374556)
assert centered((0,1,7,13))==F(37,374556)
assert sorted(centered(T) for T in combinations((0,1,2,14),3))==sorted(centered(T) for T in combinations((0,1,7,13),3))
```
