# Prescribed total tie order: the sharp cutoff is SIX, not seven

Given an ordered tournament T on 0,…,n−1, can one choose circular positions so that short arcs go forward and **every** coincident or antipodal pair is resolved by its smaller label winning? There is no prescribed speed bank.

**Theorem.** Realizability is equivalent to realizability on all induced ordered cards of size at most six, inheriting their relative order. The minimal forbidden ordered boards number 10, 40, 83 at orders 4, 5, 6. The list below uses no quotient by relabeling. This is distinct from the [reviewed free-order twelve-obstruction theorem](https://github.com/eliottcassidy2000/proven-conjectures/commit/c971853f7836f63ac910ca5f9793ba33a13b9e48), whose cutoff is seven. Quantifier order matters: a free tie order can be chosen differently on each card.

As in the [free proof](https://github.com/eliottcassidy2000/each-problem/commit/0254dba7977f2a5be0357da4ce0c772b2c1d86cb), switch a vertex cut and take strong components in their linear order. Each component must now have every ORIGINAL arc directed from smaller to larger label. This is necessary by folding modulo half a turn, and sufficient by putting one folded position per component. Call original backward pairs errors. A free witness works with the fixed order precisely when no component contains an error.

## Reduction to at most seven

If T fails even freely, the free theorem supplies a forbidden card of size at most seven, which also fails in the prescribed order. Otherwise choose ANY freely successful switch U, and if necessary switch a prefix of its components to rotate the order. Every component is an original transitive set. If the fixed order fails then there is an error pair in a nontrivial component A. Also A cannot be the entire tournament: an originally transitive tournament needs no ties.

A diamond is a source or sink beside a directed triangle. It stays a diamond under every switch. In any successful decomposition of a diamond the four vertices have component membership **3+1**: all four cannot be together by original nontransitivity, while if at most two were together the switched restriction would be transitive. We use these component names as colors, always referring to the proposed new witness, not to U.

### Two nontrivial components

In a second nontrivial component take a U-directed triangle Q. In A cover the error pair by a strong induced set on ≤4 vertices: take its arc and a shortest return path. If the path has at least four edges its first five vertices have all nonconsecutive arcs backwards, hence contain a diamond (first three plus fifth), impossible inside a switch of a transitive set. Every vertex of a strong tournament belongs to a directed triangle: otherwise all its in-neighbors beat all its out-neighbors.

For each U-triangle P of that small strong set, P plus any member of Q and Q plus any member of P are diamonds. This forces P and Q separately monochromatic in any successful witness. Indeed if P is not monochromatic it must split 2+1, forcing all of Q to have the majority color, which gives four equal colors on another diamond. The triangles on the ≤4 sites of the strong set cover it and intersect, so the error pair is forced together. At most 4+3 sites suffice.

### One nontrivial component

Rotate A first, so all remaining sites form a nonempty transitive tail X in U. In original transitive order on A read the switch bits. Consecutive equal-bit runs are transitive with uniform contacts between runs. An earlier run beats a later one exactly for equal bits. If there are evenly many runs merge the first and last: they see the middle identically, and the last beats the first. The reduced list is odd, of length k≥3 by strong connectivity, with transitive parts and the same alternating rule (retain the first as representative of a merged part). Cyclically an earlier-to-later arc points along the odd forward run distance.

**k≥5.** Choose one representative each from five runs leaving all five cyclic gaps odd and containing the error endpoints' runs. For distinct endpoint runs the two cyclic distances have opposite parity. Split the odd one into three odd pieces and the even into two if the odd one is ≥3; otherwise split the even into four. For the same run use five consecutive runs and retain both endpoints in that run.

With one representative per chosen run, each cyclically consecutive triple is a U-cycle. Adjoin one tail vertex x. In any successful witness let e_i=1 when representative i has the same color as x. Each consecutive triple with x is a diamond, so its three e's sum to 0 or 2. Subtraction modulo two yields e_i=e_(i+3). All five bits are equal, hence all zero. Every consecutive triple is therefore monochromatic and the five have one common color. With a duplicate endpoint run apply this twice using the alternate representative. The error is forced together on at most 6+1 sites.

**k=3.** The three runs form a directed cyclic blow-up in U. Together with X there are now four nonempty parts. Every transversal is a diamond. In any successful decomposition choose a transversal and its three same-color representatives. Varying one of those three, with the other two and the outsider fixed, forces the replacement to have the majority color. Hence **three whole parts must tie**. Conversely if the union of some three parts is error-free, tie them and leave the remaining part in singleton slots. This can be arranged by switching in U whichever of the three parts lose to the omitted part; all cross contacts to it are uniform by parts, and that omitted part already has transitive U-order. Put it last.

Thus some part must meet every error pair. The supports of errors on the four parts have size one or two. Empty intersection is witnessed by two disjoint supports or by the three edges of a triangle: for pairwise intersecting supports without a common point, start with two distinct incident edges and an edge missing their common endpoint. Retain the actual pairs and fill unrepresented parts by one vertex each. In the disjoint case this uses ≤4+2 sites; in the triangle case ≤6+1. The same four-part argument still applies after restriction. This proves the seven-site bound.

## Exact finite finish

For each ordered mask through order seven, test every deletion against the previous table with the inherited increasing order. A failure below makes this board nonminimal and invalid by heredity. Otherwise compute every switch and its SCCs by mutual reachability. Test original arcs within each SCC against the given order, not just some transitive order. Rejections now are exactly the minimal ones. Bit 1 means i→j for i<j, pairs lexicographic with the first pair least significant.

```
3 minimal: total minimal 0 valid 8
4 minimal: 2 5 9 14 16 28 35 36 40 49 total minimal 10 valid 54
5 minimal: 111 119 223 303 335 367 371 373 375 382 438 443 470 487 494 498 502 509 635 719 742 755 766 831 846 861 871 874 876 878 886 934 941 949 954 983 988 996 998 1003 total minimal 40 valid 494
6 minimal: 7855 8047 10231 11253 11259 12895 13055 13151 13919 14175 14975 15103 15295 16107 16125 19647 19839 21993 21995 22013 22509 22523 23487 23519 23535 23543 24055 24057 24061 24222 24255 24311 24447 24553 24557 24566 26047 28407 28466 28471 28474 28530 28538 28595 28599 28605 29407 29567 30185 30187 30335 30591 30622 30655 30694 30711 30713 30715 31189 31195 31327 31455 31677 31678 31716 31733 31739 31997 32093 32445 32471 32474 32501 32507 32566 32571 32620 32627 32635 32637 32685 32690 32694 total minimal 83 valid 5402
7 minimal: total minimal 0 valid 69222
```

So no seven-site minimal obstruction exists and order six is necessary. As a second computational approach at a fixed input, the free proof's three explicit candidates still give O(n²) recognition by testing for errors in place of testing for original transitivity. No prescribed speed or Lonely Runner conclusion follows.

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
                if(T[j]&C&((1<<j)-1))good=false;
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
 vector<char> prev;
 for(int n=3;n<=7;n++){
  int total=1<<(n*(n-1)/2),V=(1<<n)-1,ok=0,bad=0;
  vector<char> curr(total);
  vector<vector<int>> sub;
  for(int j=0;j<n;j++){
   vector<int>a;for(int i=0;i<n;i++)if(j!=i)a.push_back(i);
   sub.push_back(a);
  }
  cout<<n<<" minimal:";
  for(int m=0;m<total;m++){
   fill(T,T+10,0);
   int b=1;
   for(int i=0;i<n;i++)for(int j=i+1;j<n;j++,b<<=1)edge(i,j,b&m);
   bool skip=false;
   if(n>3)for(auto &p:sub)if(!prev[encode(p)]){skip=true;break;}
   if(skip)continue;
   if(wall(V)){curr[m]=true;ok++;}else{if(bad++>=0)cout<<" "<<m;}
  }
  cout<<" total minimal "<<bad<<" valid "<<ok<<endl;prev.swap(curr);
 }
}
```
