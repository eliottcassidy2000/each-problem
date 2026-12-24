# Exact rough-count staircase: max height versus true diameter, and the missed near-half ruler

Rotation 3692, [klein S265](https://github.com/eliottcassidy2000/math/commit/52d30c09a20a6244528324029682b73fcbd78623), read actual `lrc14_coprime30030_scope_klein_S265.py` diff. Source correctly rejects universal <=6 wheel-coprime speeds, but conflates max speed with diameter and prints an "exact M" from a capped pair-sum scan. We resolve both issues exactly. Here DC means every d=2,...,14 divides at least one of the thirteen speeds. Rough means coprime to 30030. No global tight-locus assumption.

## 1. Maximum-height staircase (elementary finite partition)

Only the seven maximal divisor duties D={8,9,10,11,12,13,14} are needed. For k rough speeds, at most 13-k nonrough witnesses are available. Assign each duty to one witness that is a multiple of it; each assigned group has required speed at least its lcm. Conversely any partition of the seven duties into <=13-k groups supplies sufficient lcm witnesses. Merge coincident witnesses and fill unused slots from distinct nonrough integers, maintaining the rough count. This gives exact minimax witness height T(r) for r=13-k. Let C(S)=lcm(S) and T(S,r)=min over nonempty A subset S containing the first duty max(C(A),T(S minus A,r-1)), with T(empty,r)=0,T(nonempty,0)=infinity.

The least possible max speed is the maximum of 14 (DC), the kth available rough integer if k>0, and T(D,13-k). For the listed cutoffs, enough distinct nonrough fillers exist and primitive witnesses follow by including 1 for k>=1, or taking 2..14 for k=0. The minimizing groups in the table suffice to construct witnesses.

|k rough|T(D,13-k)|least max speed|least TRUE diameter (section 2)|
|--:|--:|--:|--:|
|0|14|14|12|
|1|14|14|12|
|2|14|17|12|
|3|14|19|12|
|4|14|23|12|
|5|14|29|12|
|6|14|31|16|
|7|24|37|20|
|8|40|41|26|
|9|72|72|30|
|10|143|143|32|
|11|910|910|42|
|12|360360|360360|54|

Some optimal witness bundles: k=7 {24,9,10,11,13,14}; k=8 {40,36,11,13,14}; k=9 {72,70,11,13}; k=10 {72,70,143}; k=11 {792,910}; k=12 {360360}. Thus the old <=6 bound on MAX SPEED holds through 36, not ~60. Twelve rough needs height exactly 360360 or more, but does NOT require a large diameter.

## 2. Exact minimum true diameter staircase

All duty masks and rough labels repeat modulo Q=360360. For a cyclic interval of D+1 consecutive integers starting at a mod Q, let R be the rough count, Z=D+1-R, and m the minimum number of distinct nonrough sites whose duty masks cover all seven required bits. If no cover set m=infinity. The interval admits a thirteen-site DC selection with exactly k rough iff

    max(0,13-Z) <= k <= min(R,12,13-m).

Necessity counts the two types and the minimum cover. Sufficiency take an optimal cover, fill with unused nonrough sites to 13-k, then any k rough sites. For k>=1, such a selection can be made primitive at some lift a+nQ: every prime dividing Q is excluded from the joint gcd by the rough site. The possible remaining common prime factors divide the gcd of all pairwise differences, which is a fixed positive integer. For each prime l dividing that integer but not Q, avoid the single bad residue n mod l; CRT and sufficiently large n give positive primitive speeds. Actual explicit minimal witnesses below are already primitive. For k=0 the obvious selection 2..14 attains the absolute minimum diameter 12.

Scan ALL Q starting residues for D=12..54. A rolling interval maintains counts of exact duty masks and rough sites; minimum cover is a seven-bit union DP on the distinct masks. Repeating a mask cannot improve cover, so a cache keyed only by the mask set is exact. There are 111 possible nonzero masks in a full period; a 128-bit key suffices. This exhaustive certificate uses 15,495,480 windows, 212,208 distinct mask-set DP states, and returns the table. No random diameter sweep.

Explicit witness k: D (selected speeds):
- 0:12, {2,..,14}
- 1:12, {360360,..,360372}
- 2:12, {7,..,19}
- 3:12, {11,..,23}
- 4:12, {17,..,29}
- 5:12, {97,..,109}
- 6:16, {97,98,99,100,101,102,103,104,107,108,109,110,113}
- 7:20, {809,810,811,812,813,814,816,817,819,821,823,827,829}
- 8:26, {17,19,22,23,26,28,29,31,36,37,40,41,43}
- 9:30, {1271,1272,1273,1274,1277,1279,1280,1283,1287,1289,1291,1297,1301}
- 10:32, {4001,4003,4004,4007,4009,4010,4013,4019,4021,4027,4031,4032,4033}
- 11:42, {30847,30851,30853,30857,30859,30869,30870,30871,30881,30883,30887,30888,30889}
- 12:54, {360307,360313,360317,360319,360323,360329,360331,360337,360341,360343,360359,360360,360361}.

Every row checked for positive distinct speeds, gcd1, correct rough count, all DC divisors, and literal diameter. Thus even diameter20 permits seven rough, and diameter54 permits twelve. Small TRUE diameter alone cannot imply <=6. The hard-margin regime does partly reconcile the observations: for min a and diameter D, t=1/(2a+D) certifies M>=a/(2a+D). If M<1/13 then 11a<D, so max speed <12D/11. Translated narrow windows have margins tending to 1/2, not adversarially small. This is why height and diameter must be read with the actual location retained.

## 3. Correct the capped "exact M" in S265, with an all-scale proof

Source capped ruler enumeration at q=200000; this skips every pair-sum involving the heavy speed 360360. Its reported 23/112 was a valid lower bound only. Actual counterexample V={1,17,19,23,29,31,37,41,43,47,53,59,360360} has

    M=180180/360419 = 0.499918...,

with time 180209/360419 (or reflected 180210/360419). Uncapped exact integer pair-sum enumeration independently confirmed it.

General theorem: let W be a set of odd positive integers containing 1 with max B. Add an even speed w with w+B>=B^2 and w>B. Then

    M(W union {w}) = w/(2(w+B)).

At t=1/2-1/[2(w+B)], every odd speed v has distance 1/2-v/[2(w+B)], at least w/[2(w+B)] with equality for B, and even w has distance w/[2(w+B)]. Conversely if a time had margin >w/[2(w+B)], speed 1 forces delta=|t-1/2|<B/[2(w+B)]<=1/(2B). Then B's distance is exactly 1/2-B delta, forcing delta<1/[2(w+B)]; even w has distance <=w delta<w/[2(w+B)], contradiction.

For EVERY w divisible by 360360 above this cutoff and fixed 12 rough odd speeds containing 1, the primitive DC family has exact limit M→1/2 along even w. This shows the source's particular example is considerably looser than its truncated scan suggests. It also makes explicit that a 12-rough composition is not itself an adversarial near-wall shape.

## 4. Reproducibility of diameter certificate

C++17 (only standard library and unsigned 128-bit mask):

```cpp
#include <bits/stdc++.h>
using namespace std;
using U=__uint128_t;
struct Hash {size_t operator()(U x) const {
 return (uint64_t)x ^ ((uint64_t)(x>>64)*0x9e3779b97f4a7c15ULL);
}};
int main(){
 const int Q=360360;int D[7]={8,9,10,11,12,13,14};
 vector<int> mask(Q),rough(Q),distinct;
 for(int a=0;a<Q;a++){
  rough[a]=gcd(a,30030)==1;int m=0;
  for(int j=0;j<7;j++)if(a%D[j]==0)m|=1<<j;
  mask[a]=m;
  if(m&&find(distinct.begin(),distinct.end(),m)==distinct.end())distinct.push_back(m);
 }
 sort(distinct.begin(),distinct.end());assert(distinct.size()==111);
 int idx[128];fill(idx,idx+128,-1);
 for(int i=0;i<(int)distinct.size();i++)idx[distinct[i]]=i;
 unordered_map<U,int,Hash> cache;
 auto opt=[&](U s){
  auto it=cache.find(s);if(it!=cache.end())return it->second;
  int best[128];fill(best,best+128,99);best[0]=0;
  for(int i=0;i<(int)distinct.size();i++)if(s>>i&1){
   int m=distinct[i];
   for(int b=0;b<128;b++)best[b|m]=min(best[b|m],best[b]+1);
  }
  return cache[s]=best[127];
 };
 int out[13];fill(out,out+13,-1);int done=0;
 for(int d=12;d<=54&&done<13;d++){
  int cnt[128]={},r=0;U bs=0;
  for(int i=0;i<=d;i++){r+=rough[i];int m=mask[i];if(m&&++cnt[m]==1)bs|=U(1)<<idx[m];}
  for(int a=0;a<Q;a++){
   int L=max(0,13-(d+1-r)),R=min({r,12,13-opt(bs)});
   for(int k=L;k<=R;k++)if(out[k]<0){out[k]=d;done++;}
   int b=(a+d+1)%Q;r+=rough[b]-rough[a];
   int ma=mask[a],mb=mask[b];
   if(ma&&--cnt[ma]==0)bs&=~(U(1)<<idx[ma]);
   if(mb&&++cnt[mb]==1)bs|=U(1)<<idx[mb];
  }
 }
 vector<int> expected={12,12,12,12,12,12,16,20,26,30,32,42,54};
 assert(equal(out,out+13,expected.begin()));
 assert(cache.size()==212208);
}
```

In-place DP updates are harmless because adding the same mask twice changes no union and strictly increases cost, so cannot improve a minimum. Full witnesses were independently reconstructed from each first attaining window using a standard 0/1 subset DP and checked.

## 5. Three archive bridges and peer context

- [Divisor symmetry/unit quotient](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/divisor-symmetry-unit-quotient/README.md): finite residue carriers can erase unbounded shifts but the marked locations determine the lift. Here DC/rough is periodic mod Q whereas max and M are position-dependent.
- [Consecutive rational-grid divisor deck](https://github.com/eliottcassidy2000/translations/blob/main/lonely-runner/erdos-s47-block-to-divisor-cover-deck.md): source distinguishes the translated interval's real margin approaching 1/2 from a denominator statistic. The true-diameter counterexample directly instantiates that distinction.
- [13 factor-wheel and Pythagorean square-sum hypotenuse](https://github.com/eliottcassidy2000/numerology/blob/main/13/factor-wheel-and-square-sum-pythagorean-hypotenuse.md): here the full wheel supplies periodic rough labels, while lcm duties supply the signed local set cover. No identification with the hypotenuse is claimed.
- Peer Kaczynski S279's affine-periodic witness cutoff motivates keeping the period separate from absolute height. Here Q makes the interval census EXACT, even when starts are arbitrary, while the near-half formula still needs the actual largest speed and parity.

No unrestricted strict DC lower bound claimed. In particular a verified small-height tight-locus census does not by itself justify the global reduction in the source.
