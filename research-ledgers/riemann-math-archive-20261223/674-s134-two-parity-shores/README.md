# Transfer 674 — the two-shore gate and a zero-free non-AP lift

[Archive S134](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L1365), [actual gate script](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/04-computation/lrc14_x14_gate_thinning_boxeph_S134.py). Source fixes p=43 and calls a board improper modulo14p if every scale has at least one distance <=p. Search caps invalidated its old zero-budget stratification. The present reduction has no node cap.

**Theorem (two parity shores).** Let ell,p be distinct odd primes, L=2ell, Q=Lp, each base speed r_i nonzero modulo p; orient each to a canonical signed representative (one sign per label is harmless). Choose its lift c_i modulo L. Write Z={i:c_i=0}, S={i:c_i=ell}, T={i:ell does not divide c_i}, k=|T|. If k<ell, the full positive-scale gate for b nonzero modulo p is EXACTLY two Boolean covers of (Z/p)^*/{±1}. At t≠0, let y_i be L r_i t mod p in 1..p-1, and define A_i(t)=1 iff y_i or y_i-p is 0 mod L; B_i(t)=1 iff one is ell mod L. The gate holds iff

  union_{i in Z∪S} A_i = FULL,
  (union_{i in Z} A_i) ∪ (union_{i in S} B_i) = FULL.

Proof: write b≡Lt mod p and read its c=b mod L. The only two integers in [-p,p] congruent to y_i modulo p are y_i and y_i-p. They differ by p, odd and prime to L. A zero-class speed hits all c if A_i, none otherwise. An ell-class speed hits the whole even shore if A_i, or the whole odd shore if B_i, or neither (A and B disjoint). Any other speed hits at most one c on each parity shore: for a unit multiplier, the two target residues have opposite parity; for gcd(c_i,L)=2, at most one target is even and its two solutions are separated by ell. A shore not covered by zero/ell-type speeds therefore has ell sites and at most k<ell occupied: a literal missing scale certificate. Conversely the two covers suffice without inspecting the phases of T at all. The A and B masks are invariant under simultaneous t→-t; no need to inspect both signs.

For b≡0 mod p, if Z nonempty it covers all such scales. A lift is primitive modulo L iff it has T nonempty and at least one odd c_i. With Z nonempty, the number of canonical lifts of a fixed type pattern satisfying both covers is (L-2)^k if S nonempty, otherwise (L-2)^k-(ell-1)^k. When Z empty (and S nonempty, as in the 13-slot, k<=6 case), the pure L scales are covered iff T meets every folded unit shell and at least one nonzero even residue. Indeed the ell-class speeds cover all even scales; odd unit scales require a unit speed giving ±1, whereas the odd nonunit scale ell requires an even speed. Thus in the zero-free case the multiplicity W(k) is the number of assignments meeting (ell-1)/2 unit categories of size2 and one even category of size ell-1; ordinary inclusion-exclusion gives it exactly. For ell=7: W(4)=1152, W(5)=34560, W(6)=691200, W(k)=0 for k<4. In the theorem k is the count not divisible by ell, NOT the count not divisible by 2ell. It can capture mostly ell-class sheets while excluding all-ell dilation. The seven-ordinary boundary is genuine additional information, not decided by this reduction.

**Exact census at p=43, ell=7.** Regenerate all 40 S134 seed-1443 level-one bases and add the canonical AP and GW controls (fold 24→19). Enumerate every labeled type pattern in {0,7,ordinary}^13 with 1<=k<=6, using two 21-bit shore masks rather than a 14^13 phase search. Among 42 bases there are 55,994 surviving type patterns (50,233 with the zero set alone NOT a cover). They represent 8,843,022 canonical signed lifts, including 1,152 zero-free ones. Every base admits a primitive lift in this sector; the exact minimum number of zero sheets within this sector has histogram 0:1, 1:17, 2:10, 3:12, 4:2. All 42 admit a pattern where at least one 7-owner is indispensable as a class. This answers the withdrawn zero-budget measurement for the restricted sector, not the complete 13-slot gate. Counts are labeled canonical-signed residues, not isomorphism classes, and are summed over the sample multiset of bases. A simultaneous sign choice for each slot doubles the labeled choices per slot; distinct actual integer speed representatives may be separated by multiples of Q.

**Non-AP zero-free witness.** Base 36 (0-indexed with AP/GW first) is [3,4,5,10,12,14,15,16,17,18,19,20,21]. One of its 1152 lifts, in that order, is

  [175,133,435,483,227,229,273,231,189,147,105,450,21].

All residues are distinct, gcd=1; nine divisible by 7 but none by 14, four others are 1,3,5,2 mod14. Direct exact verification of all 301 folded scales b mod602 gives a hit at distance<=43. This is not an ordinary AP; a zero-free lift does not imply AP rigidity. It is a modular improper board, not an actual continuous tight set. Zero-budget counts alone therefore miss the 7-seam.

Replay: all 55,994 positive type patterns independently checked on representative physical choices via 301-bit masks; a further sampled set of rejected patterns gives 70,420 direct comparisons in total. Each ordinary representative can be changed freely when Z nonempty and primitivity retained, or under the pure-L shell test when Z empty. Random direct checks at p=17,29,43,71 complement the analytic argument. No result for k>=7 is claimed.

Sidecar from 673: the global 13-set, H80, covering duties and M<=3/41 run finished: 6747190 nodes,437 dead,5492542 packing prunes,11 raw leaves,3 primitive (the two known 1/14 boards and [1..11,13,36] at 3/41); same as H64. None admits the physical 55 band. The older H96 n13 4/55 job has no completed footer and is NOT claimed.

Cross-session:
- [S548 zero-branch star peeling](https://github.com/eliottcassidy2000/math/commit/2264cf3469c23d0c575cb97057b967361a2e1c59) shows local zero branches cannot carry cyclic endpoint information; here the ell-sheet cover supplies a genuinely new complementary shore.
- [S13 Cartan commutant](https://github.com/eliottcassidy2000/math/commit/71ba4d8b34225be14690a907cf47c064658fb26b) separates operators by invariant sectors, not scalar rank. The two parity shores are literal projections, not an asserted Cartan identification.
- [S18h Bernoulli-Coxeter chain](https://github.com/eliottcassidy2000/math/commit/10dfe17cd0ccd0b2389c487e518d2149cc476645) arithmetic first appearance depends on p-1; the local pure-L gate requires actual signed units, not numerical coincidence with the six or seven rungs.
- [S339 Golomb-Rice predictor](https://github.com/eliottcassidy2000/math/commit/19d6abe14eca2d1f12400d00ab121e7fdfb7a001) keeps contexts before coding residuals; the 3-type quotient is exact only for k<ell, and the pure-L residual is explicit.
- Peer [literal H3 detector](https://github.com/eliottcassidy2000/each-problem/commit/ce3ee9cc3a43de3c2a9d81e5c8e71c3fa9e934ec) asks if a named owner detector replaces enumeration. Here a missing shore bit yields a scale by choosing a c unhit by the fewer-than-ell ordinary names and applying CRT. It is a capacity obstruction, not a homology or linear functional equality.
- Active lookup [unit-anchor atlas](https://github.com/eliottcassidy2000/abstract-structures/blob/main/atlas/hardy-cross-session-index.md), [14=2·7](https://github.com/eliottcassidy2000/numerology/blob/main/first-42/README.md), [proper coset-cover label budget](https://github.com/eliottcassidy2000/translations/blob/main/dirichlet-grh/elementary-abelian-minimal-proper-coset-cover.md): counting capacity in a specified fiber is transferable, but their invariants are different.

## Replay
Compile the C++ checker with -O3; feed the 42 base lists produced by Python after stripping its first diagnostic line.

### r674.py
```python
import random
from collections import Counter
from itertools import product
P=43;Q=14*P;HP=P//2;FULL=(1<<HP)-1
def dist(a,q):return min(a%q,-a%q)
def masks(r):
 e=o=0
 for t in range(1,HP+1):
  # CRT b=14t modulo p, parity marked independently
  y=14*r*t%P
  ys=(y,y-P)
  e|=int(any(a%14==0 for a in ys))<<(t-1)
  o|=int(any(a%14==7 for a in ys))<<(t-1)
 return e,o
def bases():
 rng=random.Random(1443)
 hitters={b:[r for r in range(1,HP+1) if dist(r*b,P)<=P//14] for b in range(1,HP+1)}
 for j in range(40):
  chosen=[];unc=set(hitters)
  while unc:
   b=min(unc,key=lambda x:len(hitters[x]));c=hitters[b][:];rng.shuffle(c);r=c[0];chosen.append(r)
   unc={x for x in unc if dist(r*x,P)>P//14}
  while len(chosen)<13:chosen.append(rng.randrange(1,HP+1))
  yield sorted(chosen)
def direct(v):return all(any(dist(x*b,Q)<=P for x in v) for b in range(1,Q//2+1))
def crt(r,c):return r+P*((c-r)*pow(P,-1,14)%14)
def test(base,typ):
 z=s=e=o=0
 for r,c in zip(base,typ):
  a,b=masks(r)
  if c==0:z|=a
  elif c==7:e|=a;o|=b
 return z|e==FULL and z|o==FULL
rng=random.Random(674)
for p in (17,29,43,71):
 P=p;Q=14*p;HP=p//2;FULL=(1<<HP)-1
 for j in range(1000):
  a=[rng.randrange(1,HP+1) for _ in range(13)]
  typ=[rng.choice((0,7)) for _ in a]
  for i in rng.sample(range(13),rng.randrange(1,7)):typ[i]=rng.choice([c for c in range(14) if c%7])
  if 0 not in typ:continue
  assert direct([crt(r,c) for r,c in zip(a,typ)])==test(a,typ),(p,a,typ)
print('4000 attempted randomized direct comparisons')
P=43;Q=14*P;HP=P//2;FULL=(1<<HP)-1
for a in [list(range(1,14)),list(range(1,12))+[13,19],*bases()]:
 print(*a)

```

### r674-check.cpp
```cpp
#include <iostream>
#include <array>
#include <cstdint>
#include <bitset>
#include <cassert>
#include <random>
using namespace std;
uint32_t A[13],B[13],FULL=(1<<21)-1;
uint64_t hist[14][7],essential[14][7],counts[14][7],p12[7],p6[7],W[7];std::bitset<301> physical[13][14];uint64_t checks=0;std::mt19937 rng(674);int types[13],bestZ=14,bi;bool found;
void rec(int i,int z,int s,int k,uint32_t Z,uint32_t E,uint32_t O){
 if(k>6)return;
 if(i==13){
   bool pass=k&& (z||W[k]) && ((Z|E)==FULL)&&((Z|O)==FULL);
   if(pass || rng()%4096==0){
    if(k && (z||W[k])){
      std::bitset<301> unionmask;int j=0;
      int ports[]={1,3,5,2,6,8};
      for(int i=0;i<13;i++){
        int c=types[i]==0?0:types[i]==1?7:z?1:ports[j++];
        unionmask|=physical[i][c];
      }
      assert(unionmask.all()==pass);checks++;
    }
   }
   if(!pass)return;
   ++hist[z][k];if(Z!=FULL)++essential[z][k];
   counts[z][k]+=z?(p12[k]-(s?0:p6[k])):W[k];
   if(Z!=FULL&&!found){found=true;cout<<"ESSENTIAL "<<bi<<" z "<<z<<" s "<<s<<" k "<<k<<" types ";for(int x:types)cout<<x;cout<<"\n";}
   if(z<bestZ){bestZ=z;}
   return;
 }
 types[i]=0;rec(i+1,z+1,s,k,Z|A[i],E,O);
 types[i]=1;rec(i+1,z,s+1,k,Z,E|A[i],O|B[i]);
 types[i]=2;rec(i+1,z,s,k+1,Z,E,O);
}
int main(){p12[0]=p6[0]=1;for(int i=1;i<=6;i++){p12[i]=12*p12[i-1];p6[i]=6*p6[i-1];}for(int k=1;k<=6;k++)for(int mask=0;mask<16;mask++){int d=12;for(int j=0;j<4;j++)if(mask>>j&1)d-=j==3?6:2;uint64_t a=1;for(int j=0;j<k;j++)a*=d;if(__builtin_popcount(mask)%2)W[k]-=a;else W[k]+=a;}int x;
 uint64_t total[14][7]={},es[14][7]={},cts[14][7]={};int nmin[15]={};int ne=0;
 while(cin>>x){int a[13];a[0]=x;for(int i=1;i<13;i++)cin>>a[i];for(int i=0;i<13;i++){for(int c=0;c<14;c++){
   physical[i][c].reset();int v=a[i]+43*((c-a[i]+42)%14);
   for(int t=1;t<=301;t++){int r=v*t%602;if(r<=43||602-r<=43)physical[i][c].set(t-1);}
  }
  A[i]=B[i]=0;for(int t=1;t<=21;t++){
 int y=14*a[i]*t%43;
 if(y%14==0||(y-43)%14==0)A[i]|=1<<(t-1);
 if(y%14==7||(y-43)%14==-7)B[i]|=1<<(t-1);
 }}
 for(auto& row:hist)for(auto& c:row)c=0;
 for(auto& row:essential)for(auto& c:row)c=0;
 for(auto& row:counts)for(auto& c:row)c=0;
 bestZ=14;found=false;rec(0,0,0,0,0,0,0);
 cout<<"BASE "<<bi<<" minZ "<<bestZ<<" essential "<<found<<"\n";
 nmin[bestZ]++;ne+=found;
 for(int z=0;z<=12;z++)for(int k=1;k<=6;k++){total[z][k]+=hist[z][k];es[z][k]+=essential[z][k];cts[z][k]+=counts[z][k];}
 bi++;}
 cout<<"BASES "<<bi<<" essential "<<ne<<" MIN HIST ";for(int z=0;z<=14;z++)if(nmin[z])cout<<z<<":"<<nmin[z]<<" ";cout<<"\n";
 uint64_t tt=0,te=0,tc=0;
 for(int z=0;z<=12;z++)for(int k=1;k<=6;k++)if(total[z][k]){cout<<z<<" "<<k<<" "<<total[z][k]<<" "<<es[z][k]<<" "<<cts[z][k]<<"\n";tt+=total[z][k];te+=es[z][k];tc+=cts[z][k];}cout<<"TOTAL "<<tt<<" "<<te<<" "<<tc<<" CHECKS "<<checks<<"\n";
}

```

### r674-bases.txt
```text
4000 attempted randomized direct comparisons
1 2 3 4 5 6 7 8 9 10 11 12 13
1 2 3 4 5 6 7 8 9 10 11 13 19
1 2 6 8 10 11 13 14 16 16 19 20 21
1 3 4 6 9 10 12 13 16 18 19 19 21
2 3 3 5 8 9 14 15 17 18 19 20 21
2 3 5 6 6 12 14 14 16 17 18 20 21
2 6 9 10 10 11 12 12 13 14 16 19 20
1 5 6 6 8 10 10 13 16 17 18 19 21
1 2 3 6 7 10 11 12 14 15 17 18 19
1 2 6 7 11 12 14 15 16 17 19 20 21
1 1 2 6 7 10 10 11 11 12 17 18 19
1 4 4 7 9 10 11 12 13 14 16 17 21
1 4 5 6 7 8 8 15 17 18 19 20 21
1 2 3 4 7 9 11 13 15 15 18 19 20
1 2 4 6 7 8 10 16 18 19 20 21 21
2 4 5 6 7 14 16 17 17 17 18 20 21
1 4 5 6 9 11 13 13 19 19 20 20 21
1 4 9 10 11 13 15 15 17 18 18 19 21
3 4 8 9 11 14 15 16 17 18 19 20 20
1 4 5 6 7 8 8 10 12 13 14 16 17
1 2 4 6 9 9 10 11 14 16 16 17 19
2 3 4 6 7 8 8 9 11 14 15 20 21
1 1 2 3 4 5 6 7 9 10 12 13 16
1 2 3 4 5 7 8 9 11 13 18 19 20
1 2 3 4 5 8 9 10 16 17 18 19 21
1 2 3 8 9 10 11 12 17 17 19 20 21
1 2 3 5 8 9 11 13 18 18 19 20 21
1 2 2 5 8 9 10 12 13 14 17 18 18
1 3 4 5 11 12 13 17 17 18 19 20 21
1 2 5 6 7 10 12 14 16 16 17 19 20
3 4 5 5 8 11 13 14 15 18 19 19 21
1 2 3 5 7 8 9 10 12 15 15 17 18
1 2 4 5 5 6 7 9 11 16 19 19 20
1 5 6 8 9 11 14 15 17 18 19 20 21
1 2 3 4 5 6 8 12 17 17 18 20 21
1 3 4 7 8 9 11 13 14 15 17 18 21
3 4 5 10 12 14 15 16 17 18 19 20 21
3 6 7 8 9 10 11 13 13 14 16 19 21
1 4 5 9 12 13 15 16 17 18 19 20 21
1 3 4 5 6 7 9 10 11 14 15 16 19
1 4 6 7 10 11 12 14 15 17 18 19 21
1 1 4 6 8 9 10 11 13 14 19 20 21

```

### r674-check.out
```text
ESSENTIAL 0 z 10 s 2 k 1 types 0000000100012
BASE 0 minZ 1 essential 1
ESSENTIAL 1 z 9 s 3 k 1 types 0000000110210
BASE 1 minZ 1 essential 1
ESSENTIAL 2 z 10 s 2 k 1 types 0000010001002
BASE 2 minZ 3 essential 1
ESSENTIAL 3 z 8 s 4 k 1 types 0000001011120
BASE 3 minZ 2 essential 1
ESSENTIAL 4 z 10 s 2 k 1 types 0000020100010
BASE 4 minZ 2 essential 1
ESSENTIAL 5 z 10 s 2 k 1 types 0000100200001
BASE 5 minZ 1 essential 1
ESSENTIAL 6 z 10 s 2 k 1 types 0000000100120
BASE 6 minZ 4 essential 1
ESSENTIAL 7 z 10 s 2 k 1 types 0000001021000
BASE 7 minZ 3 essential 1
ESSENTIAL 8 z 8 s 4 k 1 types 0000010121001
BASE 8 minZ 1 essential 1
ESSENTIAL 9 z 10 s 2 k 1 types 0000000100102
BASE 9 minZ 1 essential 1
ESSENTIAL 10 z 10 s 2 k 1 types 0000001021000
BASE 10 minZ 3 essential 1
ESSENTIAL 11 z 9 s 3 k 1 types 0000000011012
BASE 11 minZ 3 essential 1
ESSENTIAL 12 z 10 s 2 k 1 types 0000000011200
BASE 12 minZ 2 essential 1
ESSENTIAL 13 z 10 s 2 k 1 types 0000000001102
BASE 13 minZ 3 essential 1
ESSENTIAL 14 z 10 s 2 k 1 types 0000010000012
BASE 14 minZ 1 essential 1
ESSENTIAL 15 z 10 s 2 k 1 types 0000000002110
BASE 15 minZ 3 essential 1
ESSENTIAL 16 z 10 s 2 k 1 types 0000000100120
BASE 16 minZ 1 essential 1
ESSENTIAL 17 z 10 s 2 k 1 types 0000000101200
BASE 17 minZ 1 essential 1
ESSENTIAL 18 z 8 s 4 k 1 types 0000001101102
BASE 18 minZ 3 essential 1
ESSENTIAL 19 z 9 s 3 k 1 types 0000000001211
BASE 19 minZ 3 essential 1
ESSENTIAL 20 z 10 s 2 k 1 types 0000010100200
BASE 20 minZ 4 essential 1
ESSENTIAL 21 z 10 s 2 k 1 types 0000001100002
BASE 21 minZ 1 essential 1
ESSENTIAL 22 z 10 s 2 k 1 types 0000000000121
BASE 22 minZ 2 essential 1
ESSENTIAL 23 z 10 s 2 k 1 types 0000001000021
BASE 23 minZ 1 essential 1
ESSENTIAL 24 z 10 s 2 k 1 types 0000001002100
BASE 24 minZ 1 essential 1
ESSENTIAL 25 z 10 s 2 k 1 types 0000000001120
BASE 25 minZ 3 essential 1
ESSENTIAL 26 z 10 s 2 k 1 types 0000000001021
BASE 26 minZ 1 essential 1
ESSENTIAL 27 z 10 s 2 k 1 types 0000000021001
BASE 27 minZ 1 essential 1
ESSENTIAL 28 z 10 s 2 k 1 types 0000000011020
BASE 28 minZ 2 essential 1
ESSENTIAL 29 z 10 s 2 k 1 types 0000010001020
BASE 29 minZ 3 essential 1
ESSENTIAL 30 z 8 s 4 k 1 types 0000101110020
BASE 30 minZ 3 essential 1
ESSENTIAL 31 z 10 s 2 k 1 types 0000000000112
BASE 31 minZ 2 essential 1
ESSENTIAL 32 z 10 s 2 k 1 types 0000000011020
BASE 32 minZ 1 essential 1
ESSENTIAL 33 z 10 s 2 k 1 types 0000000001012
BASE 33 minZ 2 essential 1
ESSENTIAL 34 z 10 s 2 k 1 types 0000010102000
BASE 34 minZ 2 essential 1
ESSENTIAL 35 z 10 s 2 k 1 types 0000000010102
BASE 35 minZ 3 essential 1
ESSENTIAL 36 z 10 s 2 k 1 types 0000000010201
BASE 36 minZ 0 essential 1
ESSENTIAL 37 z 10 s 2 k 1 types 0000001000021
BASE 37 minZ 2 essential 1
ESSENTIAL 38 z 10 s 2 k 1 types 0000000100210
BASE 38 minZ 1 essential 1
ESSENTIAL 39 z 10 s 2 k 1 types 0000000001102
BASE 39 minZ 1 essential 1
ESSENTIAL 40 z 10 s 2 k 1 types 0000000110002
BASE 40 minZ 1 essential 1
ESSENTIAL 41 z 8 s 4 k 1 types 0000110102001
BASE 41 minZ 2 essential 1
BASES 42 essential 42 MIN HIST 0:1 1:17 2:10 3:12 4:2 
0 4 1 1 1152
1 1 235 235 2820
1 2 239 239 34416
1 3 60 60 103680
2 1 904 904 10848
2 2 754 754 108576
2 3 152 152 262656
3 1 2297 2297 27564
3 2 1527 1527 219888
3 3 248 248 428544
3 4 1 1 20736
4 1 4190 4190 50280
4 2 2267 2267 326448
4 3 290 290 501120
4 4 3 3 62208
5 1 5764 5764 69168
5 2 2626 2626 378144
5 3 285 285 492480
5 4 9 9 186624
6 1 6302 6302 75624
6 2 2467 2467 355248
6 3 242 242 418176
6 4 16 16 331776
7 1 5792 5792 69504
7 2 2086 2086 300384
7 3 196 196 338688
8 1 4609 4609 55308
8 2 1686 1686 242784
8 3 156 156 269568
9 1 3286 2986 39432
9 2 1404 954 202176
9 3 300 0 518400
9 4 75 0 1458000
10 1 2101 889 25212
10 2 1212 0 174528
10 3 404 0 610848
11 1 1038 0 12456
11 2 519 0 56052
12 1 251 0 1506
TOTAL 55994 50233 8843022 CHECKS 70420

```
