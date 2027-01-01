# Exactly one extra ternary digit detects every smaller same-clock rival

Let T(n)=n/2 for even positive integers and (3n+1)/2 otherwise. Fix b≥1 and N=2^b. Say x is **first at b** if no positive z<x satisfies T^b(z)=T^b(x). This is a check on physical integers, not on formal words alone.

**Theorem.** On x>N the first-at-b indicator has **least period 3N**. For 0≤q≤b, let S_q be the set of possible terminal residues modulo 3^q for b-step parity words with exactly q odd inputs. Write s_q=|S_q| and set S_{b+1} empty. In one period the number of first starts with q odd steps is exactly

    3 s_q − s_{q+1}.

Thus the total is 1+2 Σ s_q. In particular one extra digit is both sufficient and necessary. This strengthens the [recursive image census](https://github.com/eliottcassidy2000/each-problem/commit/b5509ceb6fe6577a239d36317dc0d4fef1106e31): it removes larger-odd-count competitors without an unlimited search.

## Proof

Each parity word w of length b occurs on one residue modulo N, by the [affine parity identity](https://github.com/plasma-ai/collatz/blob/71b53079bf1e9524b1e8b6272414136e5109a76c/lean/Collatz/SpinePotential/L683_GarciaTalFloor/O3dFundamental.lean#L314-L405). Write its map as y=3^q x/N+c_w, with 0≤c_w≤(3/2)^q−1 by induction. Its positive outputs are **all** positive integers in its terminal residue modulo 3^q. Indeed invert from any one such y. Each even inverse doubles, and each odd inverse (2y−1)/3 is a positive odd integer when integral. Congruence to the reference output modulo 3^q guarantees this at every step, consuming one ternary digit at each odd inverse. This is also the terminal-implies-prefix argument in [arrival profiles](https://github.com/plasma-ai/collatz/blob/356812b5f350b4c518d42897b2b8d17495ff7754/paper/parts/p04_backward_tree/arrival_profiles.tex#L605-L626).

For fixed q and terminal residue, keep the word of largest c_w. It gives the least input for *every* output there, and is unique since a positive input has a unique itinerary. Now take x>N in this word.

* No word with fewer odds can give a smaller input: for q≥1 its output on any z≤x is at most 3^(q−1)x/N+(3/2)^(q−1)−1 < 3^q x/N.
* Every available word with more odds r>q gives a strictly smaller input, at most Ny/3^r ≤ x/3+N/(3·2^q) < x.
* Such a word exists iff y mod 3^(q+1) belongs to S_{q+1}. Indeed, follow its inverse from y only through the (q+1)-st odd inverse, then double to fill the remaining clock. This proves simultaneously that S_{q+1} projects into S_q by the same truncation at q odd inverses.

Adding N to x fixes w and adds 3^q to y. Thus each retained word cycles through precisely three candidate lifts, and each member of S_{q+1} excludes exactly one of the lifts across all retained words, proving the formula. The total is odd since s_0=1, ruling out a period dividing 3N/2. Period N also fails: on the all-even word the outputs meet both S_1 and its complement modulo 3 (at least one odd word, and zero is impossible after any odd step). The least eventual period divides 3N and hence must equal 3N.

## Independent physical check

At b=20 the sizes s_q are

    1,2,6,18,54,162,486,1458,4374,12707,30732,52001,57741,44802,25891,11451,3863,970,172,20,1.

These can be obtained by iterating T on 1,…,N and inserting each image mod 3^q into the corresponding set. Their sum is 246912. The exact surviving counts are

    1,0,0,0,0,0,0,0,415,7389,40195,98262,128421,108515,66222,30490,10619,2738,496,59,3.

All **493825** survivors among the next 3145728 starts were checked independently by first occurrences of literal equal images (C++17). No case with 1 through 7 odd inputs survives. First at b does not imply first at a later clock.

```cpp
#include <iostream>
#include <cstdint>
#include <unordered_set>
#include <vector>
using namespace std;
int main(){
  int b=20,n=1<<b;
  unordered_set<uint64_t> A;
  vector<int> v(b+1);
  for(uint64_t x=1;x<=4*n;x++){
     uint64_t y=x;int k=0;
     for(int t=0;t<b;t++){
       if(y&1){y=3*y+1;k++;}
       y/=2;
     }
     if(A.insert(y).second && x>n)v[k]++;
  }
  for(int u:v)cout<<u<<" ";cout<<endl;
}
```
