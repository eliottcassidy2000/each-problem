# Exact universal inverse cover at seven sixths

This sharpens the peer's [variable-length 5/4 residue cover](https://github.com/eliottcassidy2000/each-problem/commit/f73b3b67a5378f8fdcfbcfc3b3b113eb350d5dae) and [6/5 with terminal padding](https://github.com/eliottcassidy2000/each-problem/commit/e535ce3d6174d5570fdd0d54d08521dbab01be), for the [reviewed two-even-budget nearest-gap family](https://github.com/eliottcassidy2000/proven-conjectures/commit/6100648729c646b074380c2272810337c011977e). We do not assume general Collatz convergence.

**Theorem.** From every positive integer z>1 coprime to 3 there is an inverse block of K<=24 odd inverses and 1<=E<=28 even inverses satisfying 6E<=7K and ending at a ternary unit. Consequently for the previously defined nearest gap q_r=d_r+5, all r>=24,
[
q_r=O( [2(2/3)^{6/7}]^r),
]
with constant prefactor and exponential base 1.4128453635560645. The literal physical gate and first-hit equivalence are those of the prior proved theorem, not new assumptions about all trajectories.

**Exact residue certificate.** Apply one odd inverse after a>=0 doublings by m→(2^(a+1)m+1)/3; require divisibility by 3 but not by 9. At depth K, start modulo 3^(K+1); every step loses one ternary digit. For each previously uncovered residue lift to all three finer classes; a prior success continues to work for all lifts. Restrict total E<=floor(7K/6) since cost is nondecreasing, and allow success after any positive prefix satisfying the ratio. A failed state with positive cumulative cost e implies failure at any higher cumulative cost (same residue and depth), so storing the minimum failed positive e is exact. Zero cost uses a separate failure bank, because acceptance requires positive cost. The modular recurrence for the numerator is y→2y−1 after each extra doubling, reducing modulo the current power of three. This avoids large growth without changing the unit test or child residue.

The zero-coverage certificate is the exact sequence of uncovered class counts at depths 1..24:
[
4,7,17,44,122,243,608,1537,3837,9483,23032,21513,38026,65774,109605,171505,246054,10460,3780,1087,226,30,2,0.
]
The same implementation first independently reproduces the earlier 6/5 certificate at depth20 (last six counts 9365,7058,4943,2878,1386,0).

```cpp
#include <bits/stdc++.h>
using namespace std;
using u64=uint64_t; using u128=__uint128_t;
int P,Q,D,K,cap;
u64 pw[41];
vector<unordered_map<u64,uint8_t>> fail;
vector<unordered_set<u64>> fail0;
bool search(u64 m,int k,int e){
 if(k&&e&&P*e<=Q*k)return true;
 if(k==K)return false;
 if(e>0){auto it=fail[k].find(m);if(it!=fail[k].end()&&it->second<=e)return false;}
 else if(fail0[k].count(m))return false;
 u64 mod=pw[K-k];
 // y reduced mod 3*mod (mod >=3)
 u64 mm=3*mod;
 u64 y=(u128(2)*m+1)%mm;
 for(int j=0;j<=cap-e;j++){
   if(y%3==0 && y%9!=0 && search(y/3,k+1,e+j))return true;
   y=(u128(2)*y+mm-1)%mm;
 }
 if(e){auto it=fail[k].find(m);if(it==fail[k].end())fail[k].emplace(m,e);else if(it->second>e)it->second=e;}
 else fail0[k].insert(m);
 return false;
}
int main(int argc,char**argv){
 P=atoi(argv[1]);Q=atoi(argv[2]);D=atoi(argv[3]);
 pw[0]=1;for(int i=1;i<=D+1;i++)pw[i]=3*pw[i-1];
 vector<u64> bad{1,2};u64 M=3;
 for(K=1;K<=D;K++){
  cap=Q*K/P;
  fail.clear();fail.resize(K+1);fail0.clear();fail0.resize(K+1);
  vector<u64> next;
  for(auto m:bad)for(int j=0;j<3;j++)if(!search(m+j*M,0,0))next.push_back(m+j*M);
  M*=3;bad=move(next);
  size_t count=0;for(auto &f:fail)count+=f.size();for(auto &f:fail0)count+=f.size();
  cout<<K<<" "<<bad.size()<<" "<<count<<endl;
  if(bad.empty())break;
 }
}
```

Compile with g++ -O3 -std=c++17 and run 5 6 20 for the prior replay, then 6 7 24 for the new certificate. Integers are exact in the selected range, and the memoized failure dominance is only used for positive cumulative cost.

**Constant prefactor.** For any accepted block append j=max(0,floor(K log₂(3/2))+1−E) pure doublings at its end. Since K>=1, floor(K log₂(3/2))+1<=K<=floor(7K/6), so no ratio budget is lost and the final leading slope λ=2^(E+j)(2/3)^K is strictly above 1. All accepted padded blocks have bounded size and lie in a finite set, hence a uniform λ_min>1. Start at z=2 (one even inverse), repeat accepted padded blocks while the desired remaining even budget accommodates them, and pad the final remainder by at most 27 pure doublings. Endpoints grow geometrically, so the finite affine carry terms relative to λz have a uniformly bounded product. Thus q<=C 2^r(2/3)^(6(r−29)/7), which gives the claim using the prior first-hit physical gate. This is stronger than merely removing the polynomial overhead using a harmonic correction.

Three archive lenses: [first-spill all-length exclusion and harmonic budget](https://github.com/eliottcassidy2000/math/blob/865f8f7c0dfabec62692572799a18a7529d36d6d/research/collatz-first-spill-stable-ternary-shadow-all-length-exclusion.md), [guarded ternary allocation](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/guarded-ternary-allocation/README.md), [guarded residue-tree precision](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/residue-tree-precision/README.md). The finite-cover argument is an upper bound for a specific nearest-gap family, not a pointwise lower bound, not a proof that all positive integers descend, and not an exact growth constant.

## Stronger 8/7 certificate, same depth and smaller maximum even budget

The exact same failure-dominance implementation, invoked as `7 8 24`, establishes 7E<=8K for every unit, with K<=24 and E<=27. Full uncovered counts:

4,7,17,44,122,338,657,1627,4046,9909,23917,56616,130819,93923,145242,215525,295605,370129,410171,391457,1429,147,15,0.

The largest recorded memo bank was 136,101,271 failure states at depth20; it is an exact finite proof, not an efficient asymptotic algorithm. Applying the same terminal padding (still no ratio cost because floor(8K/7)>=K) gives a uniform constant-prefactor upper bound

q_r=O([2(2/3)^(7/8)]^r) = O(1.402652674012^r).

This improves the previous 7/6 ratio while retaining the same depth. It still does not satisfy the neutral E<=K premise of [Hardy's density implication](https://github.com/eliottcassidy2000/each-problem/commit/81064c8b68171baa4fb85985f6d1a75d45bba22d), and cannot be used as a lower bound or a convergence proof.
