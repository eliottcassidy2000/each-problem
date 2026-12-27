# Transfer 679 — exact blocker economy, not raw minimal-cover collapse

[Archive S139](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L956), [actual primal code](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/04-computation/lrc14_S_per_height_boxeph_S139.py), [frozen output](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/05-knowledge/results/lrc14_S_per_height_boxeph_S139.out). Source found size8 at 301 and size6 primitive cover at602 by seeding. We prove exact minima, distinguish primitive covers from inclusion-minimal primitive covers, and extend complete level-one counts.

Use folded nonzero residues [1,Q/2] as names, a cover iff every scale b has some |vb|_Q<=Q/14. A primitive cover has gcd(Q,all names)=1 (here the constructions actually gcd=1). Inclusion-minimal means deleting ANY name loses coverage, not just primitivity. This distinction changes the raw measure of the tower.

**The ×7 theorem.** For odd prime p≠7, p>14, assume the minimal pure-p cover requires more than eight names at threshold 1/14. Then the minimum cover size at Q=7p is EIGHT, and the entire minimum family consists of one p-blocker pj (j=1,2,3 up to sign) plus all seven CRT lifts of one named folded nonzero p-residue r, with c mod7 taking every value. There are exactly 3(p−1)/2 such folded sets; each is primitive and inclusion-minimal. Thus 63 at p43, 90 at61, 105 at71, 123 at83, etc. The proof works for general odd ell replacing7, threshold 1/(2ell), with level-one minimum >ell+1; count (ell−1)(p−1)/4 at min ell+1.

Proof: a p-multiple covers exactly the coset b divisible by7; all three folded p-multiples have identical masks. Without a p-multiple the pure-p grid needs >8 names. Pure-7 scales force at least one non-p 7-multiple. Fix b≡7t modp. Each 7-multiple covers all of the seven seats b mod7 or none; a unit covers exactly one seat, determined by the centered representative of 7vt modp (see 678). If the 7-multiple subset does not itself cover the pure-p grid, an uncovered row has six nonzero seats left after the p-blocker. Hence at least six non-p units are required, in addition to a 7-multiple and p-blocker. Seven total names cannot. If exactly eight names, there is one blocker, one top 7-multiple and six units. Each unit's zero-column row set must lie within the top name's full-row cover, otherwise one of the six uncovered seats misses. These row sets are translates of the same folded interval {±1,...,±d}, d=floor(p/14), all of size d, so they must coincide. To see the interval has trivial folded stabilizer, sum the squared elements mod p; d(d+1)(2d+1)/3 is nonzero mod p for p>14. Any scalar preserving the set therefore squares to 1, hence is ±1. All seven names have the same folded p-residue. In a row not covered wholesale, their six unit mod7 phases must be distinct, exhausting the six units. Conversely the CRT set covers exactly these rows, and the p-blocker covers the zero seat. This proves both necessity and sufficiency, including count. The ell-variant uses the same argument with d=floor(p/(2ell)).

**The ×14 theorem.** For p>42 prime with pure-p minimum >8:
- Raw minimum cover size is 5: the five p-blockers p times {1,3,5,7,j}, j∈{2,4,6}. Exactly three such covers, all imprimitive.
- Minimum primitive cover size is 6: add ANY non-p residue to one of those five-blocker sets. Exactly 21(p−1) folded sets (882 at p43), but every such six-cover is redundant. The source's six-name example is such a board.
- Minimum INCLUSION-MINIMAL primitive cover size is 8. An explicit family (not a complete classification) uses one even p-blocker jp, j=2,4,6, and seven lifts of one nonzero folded p-residue, one for every odd c mod14. Example p43: {1,85,86,87,171,173,257,259}. We verify 3(p−1)/2 distinct examples for each p below. They are genuinely inclusion-minimal.

Proof: fix a coset b mod14 not already covered by a p-multiple. Across the p possible b modp, each non-p speed can hit at most floor(p/7)+1, since the band contains that many or fewer integers in a fixed residue class modulo14 and multiplication modp is invertible. Six such names give <p for p>42. Consequently every cover with <=6 non-p names must already have a complete p-blocker cover. Pure p-blocker mask is just |c*b|_14<=1: c=7 covers all even b, one nonzero even c hits b=7, and the three folded units c=1,3,5 cover their respective odd unit pairs. Each is necessary and sufficient. Any additional non-p name is redundant. Therefore a primitive minimum requires five blockers plus one extra, and an inclusion-minimal primitive cover needs at least seven non-p names plus one blocker (no-blocker case has >8 pure-p obligation). For the odd-phase construction, fix a p-row with product residue y. Of the two representatives y,y-p in the band for y≠0, choose the one with parity b. Seven odd speed phases contain one of every residue mod7. If the chosen target residue is nonzero mod7, six unit phases cover every nonzero b mod7 by multiplication and the p-blocker covers b=0 mod7. If target residue is zero, the c=7 owner covers the whole shore; the p-row t=0 uses target 0 on even and ±p on odd, also covered (c phases include all odd residues). Thus all scales covered. Removing any non-p leaves <=6 non-p and an incomplete p-blocker cover; removing the blocker leaves only seven non-p and fails pure-p. This proves irredundancy. These statements need p>42 to control the discrete capacity, not just a continuous density.

**Complete level-one census.** Use primal depth-first branching on a least-supported uncovered scale, banning earlier alternatives before each branch. Maintain the union and the mask of exactly-once covered scales. Reject a prefix immediately if any already selected name has no private scale; adding names can never restore that private scale. A new name covers the chosen previously uncovered scale and is private on insertion. This is complete and counts each inclusion-minimal cover once, with no cap. For size<=13:
p43: 2702 (9:308,10:2226,11:168; 5380 nodes).
p61: 66323 (9:130,10:4698,11:23400,12:29455,13:8640;139605 nodes).
p71: 759080 (9:35,10:9310,11:151305,12:417480,13:180950;1445814 nodes), correcting c88's 260568 as the earlier undercount did at 43 and61.
p83: 1787354 (12:83722,13:1703632;6995510 nodes).
p97: 10516632 (10:48,11:22272,12:1156872,13:9337440;38313835 nodes).
p101: 44972200 (10:4100,11:284250,12:6381900,13:38301950;143442116 nodes).
p113: 214484676 (10:448,11:462504,12:20840596,13:193181128;743430343 nodes).
Thus the hypotheses of both composite theorems hold at each of these primes. Not an asymptotic shell-count theorem. p127 computation has no completed output at publication and is NOT asserted.

Direct replay of all constructed ×7 minima and the exhibited primitive ×14 8-families at the seven primes, plus three five-blocker masks and counts of extra names, passes. The 602 minimal primitive size8 examples are a proven size bound, not a count of every size8 inclusion-minimal primitive cover. A scipy MILP trial first returned an all-even size8, which is not primitive; the odd-sheet construction repairs it with proof. No solver infeasibility as theorem.

Archive lenses: [S28 exact slot pairing](https://github.com/eliottcassidy2000/math/commit/10f8bd797e6d0563567f4b952144a842c557c861) keeps an exterior read separate from actual converse types; blocker masks are identical even though the folded speed labels differ. [S59y free/nonfree quotient](https://github.com/eliottcassidy2000/math/commit/ef43120bd41b18bb6f944734d7d7d5f159cc8274) distinguishes physical actions and quotient fixed points; the stabilizer of the signed interval is the actual folded scalar test here. [S104 divisor protection](https://github.com/eliottcassidy2000/math/commit/312e59fcc2c4d28226a6d89deb09506e44e1567b) provides the pure-7 required owner. Peer [full odd-cycle packing polynomial](https://github.com/eliottcassidy2000/each-problem/commit/dd24789e1f979c91cd3ab11cadfd9bfecd248a10) retains true support multiplicities rather than a traces-only surrogate, just as this census counts minimal sets not covers with redundant padding. Supporting [unit-anchor atlas](https://github.com/eliottcassidy2000/abstract-structures/blob/main/atlas/hardy-cross-session-index.md), [seven coordinate](https://github.com/eliottcassidy2000/numerology/blob/main/first-42/README.md), [proper-coset label budget](https://github.com/eliottcassidy2000/translations/blob/main/dirichlet-grh/elementary-abelian-minimal-proper-coset-cover.md). These transfer cardinality/capacity mechanisms, not physical LRC bounds. No unrestricted Lonely Runner proof.

Replay: compile r679-prime.cpp with -O3 -std=c++20, call p and max cover size13. The direct verifier uses the constructive families and counts.

### r679-prime.cpp
```cpp
#include <iostream>
#include <cstdint>
#include <bit>
#include <vector>
using namespace std;
using U=__uint128_t;
U D[128],C[128],F;int H,K,chosen[14];uint64_t hist[14],nodes,privatekill,emptykill;
int pop(U x){return __builtin_popcountll((uint64_t)x)+__builtin_popcountll((uint64_t)(x>>64));}
int tz(U x){auto y=(uint64_t)x;return y?__builtin_ctzll(y):64+__builtin_ctzll((uint64_t)(x>>64));}
void rec(U cov,U once,U av,int k){
 nodes++;
 if(cov==F){hist[k]++;return;}
 if(k==K)return;
 U u=F&~cov,pick=0;int m=H+1;
 while(u){int i=tz(u);u&=u-1;U x=C[i]&av;int n=pop(x);if(n==0){emptykill++;return;}if(n<m){m=n;pick=x;if(n==1)break;}}
 while(pick){
 U bit=pick&-pick;pick^=bit;av^=bit;int j=tz(bit);
 U newonce=(once&~D[j])|(D[j]&~cov);
 bool ok=true;for(int i=0;i<k;i++)if(!(D[chosen[i]]&newonce)){ok=false;break;}
 if(!ok){privatekill++;continue;}
 chosen[k]=j;rec(cov|D[j],newonce,av,k+1);
 }
}
int main(int argc,char**argv){int p=atoi(argv[1]);K=atoi(argv[2]);H=p/2;F=(U(1)<<H)-1;
 for(int i=0;i<H;i++)for(int j=0;j<H;j++){int r=(i+1)*(j+1)%p;if(min(r,p-r)<=p/14){D[i]|=U(1)<<j;C[j]|=U(1)<<i;}}
 rec(0,0,F,0);cout<<"p "<<p<<" nodes "<<nodes<<" privatekill "<<privatekill<<" emptykill "<<emptykill<<" HIST ";uint64_t total=0;for(int i=0;i<=K;i++){if(hist[i])cout<<i<<":"<<hist[i]<<" ";total+=hist[i];}cout<<"TOTAL "<<total<<endl;
}

```

### r679-verify.py
```python
from math import gcd
from itertools import product
def fold(x,Q):return min(x%Q,-x%Q)
def cover(V,Q):return all(any(fold(v*b,Q)<=Q//14 for v in V) for b in range(1,Q//2+1))
def verify(p):
 Q=7*p;W=set()
 for r in range(1,p//2+1):
  A=[fold(r+p*((c-r)*pow(p,-1,7)%7),Q) for c in range(7)]
  for j in range(1,4):
   V=tuple(sorted(A+[j*p]));assert len(set(V))==8 and gcd(*V)==1 and cover(V,Q);W.add(V)
 assert len(W)==3*(p-1)//2
 Q=14*p;W2=set();C=0
 for r in range(1,p//2+1):
  A=[fold(r+p*((c-r)*pow(p,-1,14)%14),Q) for c in range(1,14,2)]
  for j in (2,4,6):
   V=tuple(sorted(A+[j*p]));assert len(set(V))==8 and gcd(*V)==1 and cover(V,Q);W2.add(V)
 for j in (2,4,6):
  B=[p*x for x in (1,3,5,7,j)]
  assert cover(B,Q)
  for v in range(1,Q//2+1):
   if v%p:assert gcd(*B,v)==1;C+=1
 print(p,'min x7 covers',len(W),'x14 primitive cover size6',C,'x14 irredundant size8 examples',len(W2),'example',min(W2))
for p in (43,61,71,83,97,101,113):verify(p)

```
