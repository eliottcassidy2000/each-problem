# Transfer 663 — the determinant-three clock has a marked doubling-cycle obstruction

Source [boxeph S123](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L2154) isolates 3/38 as the first reduced-numerator target in (1/13,2/25). Its p<=2 exclusion is elementary. Here we give an all-height necessary matching law on the actual **reduced clock** denominator 38, with exact census of the local residue signatures, and an all-prime generalization of the smallest signatures. This is not an exclusion of all 3/38 boards.

## 1. Farey and physical-sheet normalization

Since 2*13−25=1, every reduced p/q strictly between 1/13 and 2/25 has unique coprime positive integers u=2q−25p, v=13p−q such that p=u+2v, q=13u+25v. This enumerates all interior fractions; the single ray p/(13p−1) is only v=1, not the entire gap. In particular first p=3 gives 3/38. At a maximizing time a/b in lowest terms q|b. If b=gq, the binding residue magnitude is gp. For an opposite-slope pinch pair X,Y, b|(X+Y); the raw determinant D=M(X+Y) is a multiple of gp. Therefore reduced numerator 3 need not mean denominator 38 or raw determinant 3. This distinction was already audited in [648](https://github.com/eliottcassidy2000/each-problem/commit/42d8ab9ba3f28b03330e90ef949ffa48a231ed72).

## 2. Exact local grid test at 3/(2P), P odd prime >3

Suppose a global maximum M=3/(2P) is attained at a/(2P), gcd(a,2P)=1. Record distinct residues S={a v mod 2P : v in A}, discarding multiplicities only for this test. Then S lies in [3,2P−3], and contains BOTH 3 and 2P−3: all slopes at a maximum cannot have only one sign. For each j=1,...,P, a necessary condition is
   (i) some x in S has min(jx mod 2P,−jx mod 2P)<3, OR
   (ii) jS contains both +3 and −3 mod 2P.
These conditions are sufficient for all grid times to be below the threshold or local maxima of the lower envelope at equality. At equality, both signs produce downward departure in either direction. They are NOT sufficient for the continuous global maximum, because there are intermediate chambers.

Put m=(P−1)/2. There are m unit clocks j modulo reflection, indexed by G=F_P^*/{±1}. A nonzero antipodal residue pair modulo 2P other than P supplies one strict unit-clock hit (the target ±1 if odd, ±2 if even). If an odd pair is present with both signs, it also supplies one equality unit-clock hit at ±3, and costs two distinct residues. An even pair cannot supply equality. Thus all m unit clocks require at least m distinct residues other than P.

Now if P belongs to S this gives |S|>=m+1. If P does NOT belong to S, the even clocks 2k require one residue in each of the m nonzero mod-P antipodal classes: a strict hit must be ±2 modulo 2P, since 0 cannot occur and ±3 is impossible. The fixed ±3 already consumes two slots in one such class. Again |S|>=m+1. This is a literal all-height distinct-residue lower bound, not a probabilistic count.

## 3. Minimal no-P signatures, exactly solved by the doubling cycles

Assume P absent and |S|=m+1. There is precisely one residue in every nonzero mod-P antipodal class except the fixed pair ±3. For c=[x^{-1}] in G, let e(c)=0 mean odd representative, e(c)=1 mean even representative. This bit is well defined for each class. The fixed class c0=[3^{-1}] has e(c0)=0. The forbidden ±1,±2 force e(1)=1 and e([2^{-1}])=0.

A unit strict clock hit from c lands at c when e(c)=0; at 2c when e(c)=1. The extra equality hit from fixed ±3 is precisely at 1. Consequently all unit clocks covered iff along every multiplication-by-2 cycle there is no 0->1 transition except at the vertex 1, since a target y lacks strict cover exactly when e(y)=1, e(y/2)=0. The clock P is covered because there is an even residue from e(1)=1; the even clocks are covered by construction. Therefore:
- on the doubling cycle containing 1, the bits are a nonempty prefix of 1's, then a nonempty suffix of 0's;
- every other cycle is constant;
- c0 is forced zero.

Let L=ord_G(2), C=m/L. If c0=2^j in G, 1<=j<L, there are j*2^(C−1) parity patterns. Otherwise there are (L−1)*2^(C−2). Every one has 2^(m−1) independent signed lifts: each singleton class chooses one of two antipodal representatives modulo 2P, and the fixed pair has both. Multiplicity of speeds in these residues can be restored separately, and has no bearing on the grid test.

For P=19, m=L=9, c0=2^5 in G (modulo reflection). Hence exactly five parity patterns, namely prefix lengths 1 to 5, and 5*256=1280 signed minimal no-19 signatures. All have ten distinct residues. This exposes the full geometry of the first nontrivial numerator target without pretending to decide continuous lift feasibility.

## 4. Complete signed grid census for 12-speed sets at 38

Compress each antipodal pair x,38−x (3<=x<19) to 0,1,2 occupied signs; state1 has weight2. Treat 19 as singleton. The hit mask of state1 has bit j iff its least residue distance is <3; the mask of state2 uses <=3. Union is exactly the local-grid test because only a double can supply both equality signs at a clock of unit multiplier (if j not unit equality ±3 is impossible). Fixed pair 3 must be double. Enumerate all size<=12 states with this mask, using exact integer arithmetic. 4,015,758 recursion nodes:
 
19 present? | distinct residues | antipodal occupancy patterns | signed supports
---|---:|---:|---:
no |10|5|1280
no |11|104|32512
no |12|950|323456
yes |10|387|22776
yes |11|3869|281276
yes |12|19517|1671988

No smaller support passes; independently explained by section 2. The minimal no-19 count is independently explained by section 3. The minimal no-P parity formula was additionally cross-checked by enumerating all parity banks at every prime P from 5 to 41; the counts are 1,1,2,2,3,5,3,9,8,10,9 in prime order. All counts are for normalized signed residues, not actual integer speed sets, and do not divide by global reflection. For twelve actual distinct integers there may be repetitions of individual residue names; each support of size s has C(11,s−1) positive multiplicity assignments. There are **at least ten distinct residue names** necessary at any reduced-38 maximizing clock: no more than two extra repeated-residue positions. This sharpens the earlier all-residues-safe interval into named joint clock constraints. It does not cover clocks of denominator 38g, g>1, or rule out any surviving lift on continuous time.

## 5. Resolved sidecar from transfer 662

The independent atom-clause search at h=3/37 through max H80 is complete. Since 12h<1, the covering clauses exclude no legitimate row. 3,139 interior endpoints, 3,080 masks, 959 minimal clauses, 10,548,684 visited nodes, 7,457 dead, 8,771,775 disjoint-clause prunes, 17 raw full leaves, 5 primitive. They are exactly the five rows in [662](https://github.com/eliottcassidy2000/each-problem/commit/4f85d3d03f50af13d80f29a5be3a6c04db9e8ac1). Thus third rung extends to H80; this excludes 3/38 in that finite box but not globally. The H96 tight run from 660 also completed: 4,251 endpoints including boundary, 8,501 endpoint-and-midpoint probes, 4,384 masks, 1,384 minimal clauses, 35,311,691 nodes, 8 raw leaves and one primitive row [1..12]. This extends the exact primitive uniqueness box at M<=1/13 through H96.

## 6. Connections
- [S245 metagraph three-way orbit accounting](https://github.com/eliottcassidy2000/math/commit/486441557cac784042019cbc59f26e6240c5402b) distinguishes simple cross edges, multiple cross edges and actual self-loops. Here antipodal occupancy one vs two is precisely the extra equality clock, not a redundant multiplicity.
- [Klein S257 compact versus two-scale tail](https://github.com/eliottcassidy2000/math/commit/297b9f889a0aa301e80a56c73c8b4dcf97565722) warns that the structure of a compressed head need not determine its large-height lift. Here the ten-residue skeleton is solved but intermediate strict chambers still need physical speeds.
- [KPS S20bu central-binomial metagraph width](https://github.com/eliottcassidy2000/math/commit/ad0d83d121ac3d5aca29fcc04b9b512dcff2b227) suggests retaining the independent binary choices. Here their constraints are directed cyclic transitions, so the minimal no-P count is an exact prefix count times independent binary modes, not a binomial width extrapolation.
- [Gauss canonical mod27 two-unit-shell closure](https://github.com/eliottcassidy2000/each-problem/commit/9aaa01d9a89950e4a1e81623343c3b319c4f9783) combines a residue skeleton with physical interval next-owner gates. The 38-clock patterns supply analogous residue shells and a repetition budget; a next step is to use those exact shells to tighten physical caps rather than treat the grid count as a proof.

Manifest index4227; source boxeph:2026-07-19:S123; transfer663/5047. No unrestricted LRC, spectrum, or 3/38 exclusion claimed.

## Exact grid replay
```cpp
#include <bits/stdc++.h>
using namespace std;
using U=uint32_t;using I=uint64_t;
int q=38,p=3,n=12;U all;vector<int> pairs;vector<U> one,two;I countS[2][13]{},countPair[2][13]{},nodes=0;vector<int> state;
void dfs(int i,int size,U mask,I ways,int has19){
 if(size>n)return;
 nodes++;
 if(i==(int)pairs.size()){
  if(mask==all){countS[has19][size]+=ways;countPair[has19][size]++;
   if(size<=10&&countPair[has19][size]==1){cout<<"example "<<has19<<" "<<size<<" ";for(int j=0;j<i;j++)if(state[j])cout<<pairs[j]<<":"<<state[j]<<",";cout<<"\n";}
  }return;
 }
 int x=pairs[i];
 if(x==3){state[i]=2;dfs(i+1,size+2,mask|two[i],ways,has19);return;}
 state[i]=0;dfs(i+1,size,mask,ways,has19);
 state[i]=1;dfs(i+1,size+1,mask|one[i],ways*(x==q/2?1:2),has19||(x==q/2));
 if(x!=q/2){state[i]=2;dfs(i+1,size+2,mask|two[i],ways,has19);}
}
int main(){all=(1u<<(q/2))-1;
 for(int x=p;x<=q/2;x++){pairs.push_back(x);U a=0,b=0;for(int j=1;j<=q/2;j++){int r=(x*j)%q,dist=min(r,q-r);if(dist<p)a|=1u<<(j-1);if(dist<=p)b|=1u<<(j-1);}one.push_back(a);two.push_back(b);}
 state.resize(pairs.size());dfs(0,0,0,1,0);
 cout<<"nodes "<<nodes<<"\n";for(int z=0;z<2;z++)for(int k=0;k<=12;k++)if(countS[z][k])cout<<z<<" "<<k<<" "<<countPair[z][k]<<" "<<countS[z][k]<<"\n";
}
```
