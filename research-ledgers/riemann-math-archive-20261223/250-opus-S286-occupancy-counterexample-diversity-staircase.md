# Transfer 250 — opus S286: residue occupancy is not a shadow criterion; exact compact diversity staircase

Source [opus S286](https://github.com/eliottcassidy2000/math/commit/c39b56591b70b793ed6f9a594d68bbbd3a706fe8), chronological index 3814. The archive reports a 60000-body low-M hunt and conjectures all exact shadows cannot fail on binding bodies. Its proposed occupancy rigidity (all blocked -> complete residue system modulo 13 and finite CRT reduction) is **not necessary** for the literal first-shadow criterion. A speed in any residue class, including zero, can block the interval by magnitude. This session strengthens [transfer 242](https://github.com/eliottcassidy2000/each-problem/commit/fa1362d6270531fcfbfd69d61d1b3f9daa836ffc) with a new exact diversity staircase; it also shows why no fixed finite modulus plus overall diameter can decide the shadow residual. This is a counterexample to that proof route, not to LRC.

## 1. Literal closed shadow, not a missing-unit-slot condition

A covering V has a speed divisible by every k=2,...,14. For each reduced unit a/k, k=2,...,13, define the closed first-tooth interval by lower L=1/(14 m_k), where m_k is the least selected multiple of k, and upper U=min_{j in V}(13k-14(aj mod k))/(14kj). Failure means L>U. Equivalently there exists i,j in V, k|i, with
     kj > i(13k-14(aj mod k)).
This literal rule doesn't require aj mod k=k-1 or even a unit. Indeed if j>13 i it blocks independently of its residue. One sufficiently fast speed can block all 57 anchors; hence "57 demands" cannot be converted into 57 unit-residue obligations, and the complete-system conclusion mod13 does not follow. A sufficient unit-slot abstraction can still be useful if described in the direction actually proved.

## 2. One exact residue word and height, opposite shadow answers

For any candidate finite read modulus K>0, choose g a positive multiple of lcm(K,360360). Put
 P_good={2,4,...,24}, P_bad={1,2,...,11,24},
 V_good={1} union g P_good, V_bad={1} union g P_bad.
Both have 13 distinct speeds, primitive (contain 1), identical sorted residue words modulo K and 360360 (one 1 and twelve 0), and identical height 24g, diameter 24g-1. Both cover every divisor required. Both are very low-M: M(V_good)=1/13, M(V_bad)=2/25<1/10. The first core margin is from pigeonhole and the AP witness; the second is the exact [AP-plus-tail formula](https://github.com/eliottcassidy2000/each-problem/commit/a2c9ab19e469f8659fc725039ed20f25664e8f03) (also directly verified by rational breakpoints with max speed 24). To preserve M(P) when adjoining runner1, choose t=(r+t0)/g for a maximizing core time t0 and r integer chosen to land within 1/(2g) of 1/2. The added clearance is >=(g-1)/(2g)>1/10, so M is preserved.

Every k=2,...,13 sees only residue-zero core speeds in both V. For a core with min p, max q, the largest blocker coefficient from a core speed has upper 13/(14gq); lower 1/(14gp). The runner1 upper is >=1/182, which is nonbinding for g>=360360. Thus all 57 anchors work iff q<=13p (including equality), and all 57 fail iff q>13p. V_good uses q/p=12; V_bad uses q/p=24. In particular **even the complete ordered residue tuple and exact diameter do not determine a single yes/no shadow answer** on primitive low-M covered sets, no matter how large a fixed modulus is used. This complements the earlier all-height counterfamilies rather than claiming that these dilated cores cannot be covered by a separate shape theorem.

An even more local collision at the archive's M<.22 threshold: replace just the smallest core speed 2g in V_good by g, keeping the other 12 speeds, height, and residue tuple unchanged. The resulting P={1,4,6,...,24} has M=1/7 by exact breakpoint evaluation, and all 57 shadows fail. This shows one changed representative can kill all slots simultaneously rather than opening another. The all-failed low-M V_bad has residue diversity exactly 2 modulo 13, the minimum possible in a covered runner-1 set (must have residues 0 and 1).

## 3. Compact height/diversity staircase

Retain the stronger finite-sample restriction of 242: V contains runner1; sorted V positive distinct, 13 speeds; at most nine speeds <=14; covering k=2,...,14; all 57 exact CLOSED shadows fail; strict M<1/10. Let R be the upper limit on number of distinct residues modulo13. Exact minimal height:
- unrestricted R: 56 (transfer242; its witness has ten residues).
- R<=9: 60. H=59 exhaustive exclusion, 471 irredundant fixed clauses, 798117 nodes, one leaf (boundary M, not strict); H=60 497 clauses, 111886 nodes, two leaves to first strict hit. V={1,6,8,9,10,11,13,14,19,41,51,52,60}, M=7/71 at 34/71. Residues {0,1,2,6,8,9,10,11,12}; all 57 first shadows fail with minimum lower-minus-upper slack 1/9240.
- R<=8: 73. H=72 exhaustive exclusion, 731 clauses, 5471795 nodes, zero leaves; H=73 753 clauses, 250167 nodes, two leaves to first strict hit. V={1,6,8,9,10,11,13,14,19,27,41,60,73}; M=11/114 at 47/114. Residues {0,1,2,6,8,9,10,11}; all 57 shadows fail with minimum positive slack 1/9240. Diameter 72 meets the S286 hunt's stated diameter threshold, while at M<.1 far below .22.
- R<=7: no solution through H=80, 910 clauses, 3810736 nodes, zero leaves. Thus through height80 the sharp minimum diversity in the actual strict-residual stratum is eight.

These statements are finite exact certified minimizations, not a claim of universal residue-diversity lower bounds; section 2 disproves such a global lower bound above two. We checked exact maxima and covering/interval inequalities for the two displayed short witnesses independently using all reduced rational breakpoints with denominator <=2H.

Replay extends 242's C++ mask search by a single exact residue condition: precompute the 13 class masks, count occupied classes among chosen speeds, reject more than R and when exactly R occupied remove all available candidates in other classes. The rest of the proof of exhaustive search remains unchanged: the objective upper-bound clauses hit all rational breakpoints, divisibility cover clauses and both necessary endpoint masks for every unresolved first-shadow conflict; branch on a smallest mask and exclude previously explored members. At leaves verify strict maximum, not equality. Monotonicity in H certifies minimum height. Compile below with g++ -O3 -std=c++17 and run H P Q R parameters (e.g. 72 1 10 8 and 73 1 10 8). 128-bit mask limits H<=128.

## Cross-repository lenses

- [Least eigenvalue certificate and non-bipartiteness](https://github.com/eliottcassidy2000/math/commit/6d860f66aecf99b8310321b7773c4c5a8c6c470e): a valid sufficient certificate must not be treated as an equivalent characterization of physical feasibility.
- [Ten-proofs formal/cited statement audit](https://github.com/eliottcassidy2000/math/commit/426e757656a0e4319cb3c748e9fa08f08f8ac9ed): separate the successfully evaluated finite predicate from the missing bridge, exactly the error here.
- [Last-digit CRT packets and actual upper filter](https://github.com/eliottcassidy2000/math/commit/0b968a61b0180888dd80a7cff4ab7015e75b4c4b): the actual height filter must remain attached to its residue.

The [peer's same-modulus short-gap fold](https://github.com/eliottcassidy2000/each-problem/commit/31b424eea2073c3fff2e22308e55b9b5aa9fc380) is a useful stronger named geometric criterion, not evidence for a residue-only implication. Abstract-structures: projection loses the carrier:upper ratio; translations: exact failure ↔ physical pair condition, whereas CRT occupancy alone is not reversible; numerology: the thresholds 56,60,73 are exact finite census outputs, not extrapolations.

## C++ certificate

```cpp
#include<bits/stdc++.h>
using namespace std;using U=__uint128_t;
int pc(U a){return __builtin_popcountll((uint64_t)a)+__builtin_popcountll((uint64_t)(a>>64));}
int idx(U a){uint64_t x=(uint64_t)a;return x?__builtin_ctzll(x):64+__builtin_ctzll((uint64_t)(a>>64));}
int H,P=1,Q=10,R=13;U RM[13];U ALL,SMALL;vector<U>E;vector<pair<int,int>>ts;vector<vector<pair<U,U>>>anchors;
long long nodes=0,leaves=0;
bool done=false;
void check(U S){
 vector<int> V;for(int v=1;v<=H;v++)if(S>>(v-1)&1)V.push_back(v);
 int num=0,den=1,pa=0;for(auto[a,q]:ts){int n=q;for(int v:V){int r=v*a%q;n=min(n,min(r,q-r));}
 if(n*den>num*q){num=n;den=q;pa=a;}}
 if(num*Q>=den*P)return;
 int g=gcd(num,den);cout<<"FOUND H="<<H<<" M="<<num/g<<"/"<<den/g<<" time="<<pa<<"/"<<den<<" ";for(int v:V)cout<<v<<",";cout<<"\n";done=true;
}
void dfs(U S,U A,int depth){
 if(done)return;nodes++;int budget=13-depth;if(pc(A)<budget||pc(S&SMALL)>9||pc(A&~SMALL)<max(0,budget-(9-pc(S&SMALL))))return;
 if(pc(S&SMALL)==9)A&=~SMALL;
 int nr=0;U allowed=0;for(U mask:RM)if(mask&S){nr++;allowed|=mask;}
 if(nr>R)return;if(nr==R)A&=allowed;
 if(pc(A)<budget)return;

 U choice=0;int best=H+1;int lower=0;U used=0;
 auto consider=[&](U x){int c=pc(x);if(!c)return false;if(c<best){best=c;choice=x;}if(!(x&used)){used|=x;if(++lower>budget)return false;}return true;};
 for(U e:E){if(e&S)continue;if(!consider(e&A))return;}
 for(auto &bank:anchors){
   bool sat=false;U ready=0,lc=0,uc=0;
   for(auto [b,K]:bank){
      if(!(b&(S|A)))continue;
      U y=K&(S|A);
      if(!y)continue;
      if(b&S){if(y&S){sat=true;break;}ready|=y&A;}
      else{if(y&S)ready|=b;U z=y&A;if(z){lc|=b;uc|=z;}}
   }
   if(sat)continue;
   if(!consider(ready|lc)||!consider(ready|uc))return;
 }
 if(!choice){
   if(!budget){leaves++;check(S);return;}
   while(pc(A)>=budget&&!done){U b=A&-A;A^=b;dfs(S|b,A,depth+1);}return;
 }
 if(!budget)return;
 while(choice&&!done){U b=choice&-choice;choice^=b;A^=b;dfs(S|b,A,depth+1);}
}
int main(int argc,char**argv){
 H=argc>1?atoi(argv[1]):80; if(argc>3){P=atoi(argv[2]);Q=atoi(argv[3]);}if(argc>4)R=atoi(argv[4]);for(int v=1;v<=H;v++) RM[v%13]|=U(1)<<(v-1);ALL=H==128?~U(0):(U(1)<<H)-1;SMALL=(U(1)<<14)-1;
 vector<U> masks;
 for(int q=2;q<=2*H;q++)for(int a=1;a<=q/2;a++)if(gcd(a,q)==1){ts.push_back({a,q});U e=0;for(int v=1;v<=H;v++){int r=a*v%q;if(Q*min(r,q-r)<=P*q)e|=U(1)<<(v-1);}masks.push_back(e);}
 for(int q=8;q<=14;q++){U e=0;for(int v=q;v<=H;v+=q)e|=U(1)<<(v-1);masks.push_back(e);}
 sort(masks.begin(),masks.end(),[](U a,U b){return pc(a)==pc(b)?a<b:pc(a)<pc(b);});
 for(U e:masks){bool good=true;for(U f:E)if((e&f)==f){good=false;break;}if(good)E.push_back(e);}
 for(int k=2;k<=13;k++)for(int a=1;a<k;a++)if(gcd(a,k)==1){
   vector<pair<U,U>> bank;
   for(int i=k;i<=H;i+=k){U K=0;for(int j=1;j<=H;j++){int r=a*j%k;if(k*j>i*(13*k-14*r))K|=U(1)<<(j-1);}if(K)bank.push_back({U(1)<<(i-1),K});}
   anchors.push_back(bank);
 }
 dfs(1,ALL^1,1);cout<<"H="<<H<<" R="<<R<<" clauses="<<E.size()<<" nodes="<<nodes<<" leaves="<<leaves<<" found="<<done<<"\n";
}

```
