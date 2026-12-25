# Rotation 270 — opus S306: refute the odd self-line coincidence at n=9

Source [THM-793, Mode-B line tower](https://github.com/eliottcassidy2000/math/commit/de4a51ac94084b91e93b854a06f379dd9e498e1e). The archive conjectures the number of black self-lines at odd orders equals half the number of self-converse iso classes after the coincidences at 5 and 7. This is **false** at order 9 and also at 11. We give an exact signed permutation-orbit solver, bypassing all 2^28 order-nine tilings and the A000568 classification. In addition we solve the quarter-tiling lift count.

## 1. Exact constraint algorithm (no isomorphism heuristic)

Use sites 0,...,n-1, path arcs descending, tile bits x_e=1 when higher beats lower. Include every unordered pair e=(i,j), i<j, even the fixed path pairs (x_e=1 there). Let c_e=0 on path pairs and 1 on tiles; the complement has bit x_e+c_e mod 2.

For a permutation pi, let pi(e) denote the sorted image pair, and s_e=1 if pi reverses the two labels' order, else 0. The condition that pi is an isomorphism from T to its tile complement is exactly
`x_{pi(e)} = x_e + s_e + c_{pi(e)} (mod 2).`
This is a one-dimensional parity recurrence on every orbit of unordered pairs. It has no solution if the sum of increments around an orbit is odd, or if path pins conflict. Otherwise a pinned orbit has a unique assignment, an unpinned orbit has two. All orbits are independent; enumerate all consistent tile masks, union over pi, and divide by two. This division is exact because complement is fixed-point-free and maps every successful mask to another successful mask. Check grid reflection directly on each mask to separate blue and black. This is a union of actual tiling masks, not a Burnside mean, so duplicate witnesses due to automorphisms do not inflate the count.

For comparison the number SC(n) of self-converse unlabelled tournaments follows from a separate signed Burnside sum. Replace c_e by 1 on every pair and remove path pins. For each pi, the number of fixed labelled tournaments is 2^orbits if all cyclic parity sums are zero, else 0. Sum this count over S_n and divide by n!: on each self-converse iso class with automorphism group size a, there are n!/a labelled members and a anti-isomorphisms per member, so contribution n! exactly. Nonself-converse classes contribute 0. The code implements both independent recurrences.

## 2. Exact results

The complete deterministic run sweeps every permutation for n=3 through 11 (43954710 permutations across these orders), and directly checks all oriented equations for every generated tiling witness. It agrees with every archive self-line and SC count through 7.

| n | SC(n) | blue self-lines | black self-lines | permutations giving a self-flip | raw signed tiling witnesses |
|---:|---:|---:|---:|---:|---:|
|3|2|0|0|0|0|
|4|2|1|0|2|2|
|5|8|0|4|8|8|
|6|12|2|6|14|20|
|7|88|0|44|44|88|
|8|176|4|202|116|416|
|9|2752|0|1704|1168|3408|
|10|8784|24|11164|3286|22408|
|11|279968|0|116096|32212|232208|

At 9 the claimed number would be 1376, but the tilings give 1704 distinct black self-lines, gap +328; at 11 the claimed number would be 139984, actual 116096, gap -23888. Thus even the direction of discrepancy changes. The odd blue vanishing still follows from the score parity in S305. At n=11 raw 232208 witnesses collapse to 232192 tilings, so it is important to union actual masks rather than sum automorphism multiplicities. No assertion of a general closed form, nor that every class hosting a self-flip must be self-converse.

## 3. Quarter tower over literal line orbits

The grid reflection sigma commutes with tile complement kappa; kappa is fixed-point-free for n>=3, and kappa*sigma has no fixed tilings because the apex tile is sigma-fixed and kappa flips it. Thus on tilings the C2 x C2 action has blue orbits of size 2, black of size 4, giving
`quarter_count=(2^m+2^B)/4`
where B is the number of reflection orbits (rotation 268). This is a quotient of the tiling register, not necessarily the same as collapsing to iso-class edges.

More precisely let n>=5 and forget legs+apex as in THM-793. The forgotten fiber has F=2^(2n-5) tilings and F_blue=2^(n-2) sigma-fixed tilings. A black child quarter-orbit has trivial stabilizer, so fixing one representative gives exactly F distinct parent quarter-orbits, all black. A blue child quarter-orbit has stabilizer <sigma>, hence its parent quotient is the fiber modulo sigma: F_blue blue parent quarter-orbits and (F-F_blue)/2 black parent quarter-orbits. This solves the literal lifted quarter count without assuming a Markov descent on unlabeled classes. Current signs reverse under kappa but are preserved by sigma, so absolute displacement is well defined on these orbits. The iso-class projection is a separate operation: different parent quarter-orbits may land on the same node pair.

## 4. Three fresh archive connections, peer tie

* [Tiling perfect matching and class profile](https://github.com/eliottcassidy2000/math/commit/ad6f04e0c9cd8b2c7d8d5844c79b4ae22b975c6e) distinguishes literal matching pairs from their class collapse. Our solver exactly unions the former.
* [LRC dual Burnside boundary](https://github.com/eliottcassidy2000/math/commit/3181ab5f793a9dc21af31378a759f33e3ff5fed7) distinguishes fixed sectors and orbit sectors. The SC sum is a twisted fix count; the self-line census is a union over such constraints with different pins.
* [Operational twisted involution](https://github.com/eliottcassidy2000/math/commit/c5124696900d9e107047bbcf3b11187e56c60cda) warns that invariance of a scalar does not imply full symmetry. Here parity along actual permutation-pair orbits is exact, not a gradient analogy.
* [Peer's two-graph Burnside asymptotic](https://github.com/eliottcassidy2000/each-problem/commit/5b7326dd8de59c6169c143e75d4748ca250e1eab) tracks named permutation sectors. In contrast our pinned self-flip event cannot use the expectation of anti-isomorphisms alone. This is a useful candidate for an asymptotic inclusion-exclusion on witness events.
* Consulted abstract-structures, numerology, translations: exact orbit-parity map vs unlabeled count, 9/11 finite counterexamples not an arithmetic coincidence theorem.

Next: classify admissible permutation cycle types after fixing the descending backbone, and price overlaps by constraint ranks rather than a sum over actual masks. This may lead to asymptotics for self-lines and a sharper all-n census.

## Replay
```cpp
#include <bits/stdc++.h>
using namespace std; using U=uint64_t;
void run(int n){
 vector<pair<int,int>> E;int id[12][12],ti[70],m=0;
 for(int i=0;i<n;i++)for(int j=i+1;j<n;j++){int h=E.size();id[i][j]=id[j][i]=h;E.push_back({i,j});ti[h]=(j==i+1?-1:m++);}
 int N=E.size();vector<int>P(n);iota(P.begin(),P.end(),0);
 unordered_set<U> hits;U antiSum=0,goodPerm=0,raw=0; int maxFree=0;U fac=1;
 for(int i=2;i<=n;i++)fac*=i;
 do{
  int to[70],sw[70];
  for(int h=0;h<N;h++){auto[i,j]=E[h];to[h]=id[P[i]][P[j]];sw[h]=P[i]>P[j];}
  U visited=0;bool valid=true;int cyc=0;
  // Burnside anti-automorphism count: all pairs flip, no pins
  for(int h=0;h<N&&valid;h++)if(!(visited>>h&1)){
   int j=h,par=0;do{visited|=1ULL<<j;par^=sw[j]^1;j=to[j];}while(j!=h);
   if(par)valid=false;cyc++;
  }
  if(valid)antiSum+=1ULL<<cyc;
  visited=0;valid=true;U fixed=0;vector<U>free;
  for(int h=0;h<N&&valid;h++)if(!(visited>>h&1)){
   int j=h,par=0,pin=-1;U mask=0,ones=0;
   do{
    visited|=1ULL<<j;
    if(ti[j]<0){int v=1^par;if(pin>=0&&pin!=v){valid=false;break;}pin=v;}
    else {mask|=1ULL<<ti[j];if(par)ones|=1ULL<<ti[j];}
    int k=to[j];par^=sw[j]^(ti[k]>=0);j=k;
   }while(j!=h);
   if(par)valid=false;
   if(!valid)break;
   if(pin==1)ones^=mask;
   fixed|=ones;
   if(pin<0)free.push_back(mask);
  }
  if(!valid)continue;goodPerm++;maxFree=max(maxFree,(int)free.size());raw+=1ULL<<free.size();
  vector<U>out{fixed};for(U x:free){int s=out.size();for(int i=0;i<s;i++)out.push_back(out[i]^x);}
  for(U x:out){
    for(int h=0;h<N;h++){
     int k=to[h];int source=ti[h]<0?1:((x>>ti[h])&1);
     int target=ti[k]<0?1:1^((x>>ti[k])&1);
     assert(target==(source^sw[h]));
    }
    hits.insert(x);
  }
 }while(next_permutation(P.begin(),P.end()));
 U full=(1ULL<<m)-1,blue=0;for(U x:hits){assert(hits.count(x^full));bool sym=true;for(int h=0;h<N;h++)if(ti[h]>=0){auto[i,j]=E[h];int k=id[n-1-j][n-1-i];if(((x>>ti[h])^(x>>ti[k]))&1)sym=false;}blue+=sym;}
 assert(antiSum%fac==0);
 cout<<n<<" SC="<<antiSum/fac<<" self_blue="<<blue/2<<" self_black="<<(hits.size()-blue)/2<<" good_perm="<<goodPerm<<" raw="<<raw<<" max_free="<<maxFree<<endl;
}
int main(){for(int n=3;n<=11;n++)run(n);}
```
