# First failure of fixed-clock injectivity for the ratio crossing, and a full-order collision family

Use the [logarithmic ratio compiler](https://github.com/eliottcassidy2000/each-problem/commit/9d201b57ea90770192fa7c8ae912b5d1c6912cca) for x>1000. Under the shortcut map the first drop below x has priority. Otherwise stop when 3^m ≥ y for the current height y and accumulated odd count m. A clock here fixes **both** m and the shortcut count N. We compare only no-drop crossings, not first returns of 7/4 debt.

## First clock

The earliest N with two distinct roots at identical (N,m,y) is **34**. Exactly three pairs occur there, all with m=22 and spacing four:

| smaller x | larger x | y | both units mod 3 |
|---:|---:|---:|:---:|
|11843133435|11843133439|21632881628|no|
|15231450875|15231450879|27822043514|no|
|15257926651|15257926655|27870404645|yes|

For the unit pair the parity words are
```
1101101101011101010110110110110101
1111111111011011101101011000100100
```
Both satisfy 3^j>2^i at each nonempty prefix of i letters with j odds. This proves strict growth above the start at **every prefix**, not step-by-step monotonicity. Both starts exceed 2^33, excluding any earlier ratio crossing. Direct evaluation gives the stated y≤3^22.

### Why this short enumeration is exhaustive

At odd positions i_j indexed from j=0 write U=Σ 2^i_j/3^(j+1). Then x+U=2^N y/3^m≤2^N and U≥1−(2/3)^m. Both roots start 3 mod 4: an initial even or odd-even drops. Hence collisions require the smaller root to have

    U ≥ 5−(2/3)^m.

Every prefix satisfies 191·2^t ≤192·3^j on the no-drop branch, by the compiler's minimum bound. Equivalently up to N=34 one can directly use (1+1/(3x))^j with x≥2^(N−1) for a crossing at N (for N≥11, N/2^(N−1)≤11/1024; for N=10 use x>1000). Thus U<N/2, so only positive multiples of four up to N/2 need testing. For the (j+1)st odd step we can spend at most position h_j, the largest h≤N−m+j with 191·2^h≤192·3^j. The replay prunes when even assigning **all** remaining odd letters their individual latest positions cannot meet the required carry. For a partial word of length t the free bit at 2^t adds 3^j to the current value before the next step. This gives all starts below 2^N, with no assumption on the other root's letter choices. The ratio inequality rules out N≤9 outright.

## These collisions are not just isolated

Let a=log₂3, σ=H₂(1/a). At every sufficiently large N at least c·2^(σN) N^(−3/2) **distinct larger sources**, each a unit mod 3, admit a smaller unit competitor four away at their very same final clock and height. This has the order of the entire crossing population, not a claim that almost every crossing collides.

Indeed replace the two unit starts by x+2^34 t and x+4+2^34 t, with x=15257926651. The displayed two prefixes persist; after 34 steps they meet at y₀+3^22 t, y₀=27870404645. Put l=N−34−3−8. Prescribe eight more odd shortcuts, followed by any length-l ballot word with ceil(l/a) odds and every prefix satisfying aj−i≥0. By rotation after a minimum partial sum, at least binom(l,ceil(l/a))/l such words exist, of the asserted order or larger by Stirling.

These 8+l letters fix t modulo 2^(8+l) by the parity bijection and odd multiplier 3^22. To its least residue add b·2^(8+l), b∈{4,5,6}, choosing the unique b giving t divisible by three. Both starts are units, strictly above 2^(N−1) and below (7/8)2^N. The last three shortcuts are unrestricted: the eight forced odd steps alone bank a gain (3/2)^8>8. Thus all prefixes stay above their respective starts. Earlier ratio crossing is impossible, and at N the bound U<N/2 follows directly from the nonnegative prefix slopes. Hence x_new+U<2^N, so crossing occurs exactly then. Distinct prescribed words give disjoint pairs. The matching upper order for all crossing sources follows from the standard [constant-barrier ballot count](https://github.com/eliottcassidy2000/each-problem/commit/157c50a06e41e90fda13d696205744a6d4108e96) applied forward: first and last thirds cost O((1+s)/N) jointly at endpoint slack s, the middle point mass costs O(N^−1/2), and the tilt weights sum geometrically in s. Each length-N parity word has at most one root below 2^N.

The persistent pairs meet early and continue together. This does not count only fresh collisions at the end, establish that either source is globally least in a component, or prove convergence on the remaining owners.

## Exact replay (GNU C++17)

No random search is required. Through N=31 no leaf survives the carry test. For N=32,33,34 there are 12,79,525 candidate leaves respectively and 0,0,3 qualifying pairs. The powers use signed 128-bit arithmetic; even 60-bit powers of 2 and 3 are not multiplied together outside the indicated short search. The main loop stops at the first unit pair.

```cpp
#include <bits/stdc++.h>
using namespace std;using Z=__int128;using L=long long;
Z P[60],Q[60],extra[60]; int N,m;
L num,units,checked,nodes; 
bool ok(L x,Z &z){
 if(x<=1000)return false;
 z=x;int j=0;
 for(int i=0;i<N;i++){
 if(z<=P[j])return false;
 if(z%2){z=3*z+1;j++;}z/=2;if(z<x)return false;
 }
 return j==m && z<=P[j];
}
void dfs(int t,int j,L x,Z y,Z C){
 nodes++;
 if(t>N || j>m || t-j>N-m || 191*Q[t]>192*P[j])return;
 if(C*P[m-j]+extra[j]<5*P[m]-Q[m])return;
 if(t==N){
  checked++;
  Z z,h;
  if(!ok(x,z))return;
  for(int d=4;d<=N/2;d+=4)
    if(ok(x+d,h)&&h==z){
      bool unit=x%3&&(x+d)%3;
      cout<<"hit "<<N<<" "<<m<<" "<<x<<" +"<<d<<" --> "<<(L)z<<" units "<<unit<<endl;
      num++;units+=unit;
    }
  return;
 }
 for(int b=0;b<2;b++){
   Z u=y+b*P[j]; int c=u%2;
   dfs(t+1,j+c,x+b*(1LL<<t),(c?3*u+1:u)/2,c?3*C+Q[t]:C);
 }
}
int main(){
 P[0]=Q[0]=1;for(int i=1;i<60;i++){P[i]=3*P[i-1];Q[i]=2*Q[i-1];}
 for(N=10;N<=34;N++){
  units=num=checked=nodes=0;
  for(m=1;m<=N;m++){
   extra[m]=0;
   for(int j=m-1;j>=0;j--){
    int h=N-m+j;while(191*Q[h]>192*P[j])h--;
    extra[j]=extra[j+1]+Q[h]*P[m-j-1];
   }
   dfs(0,0,0,0,0);
  }
  cout<<N<<" nodes "<<nodes<<" leaves "<<checked<<" pairs "<<num<<" units "<<units<<endl;
  if(units)break;
 }
}
```
