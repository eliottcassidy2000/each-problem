# Transfer 242 — mac-mini S99b: compact residual and the four-tail threshold

Archive position 3806 (zero-based), mac-mini 2026-07-14 S99b, source [bb40163](https://github.com/eliottcassidy2000/math/commit/bb40163d5a60b38ec0f5cc6f2c57b5db183db740). S99b sampled 2500 covering rows with runner 1 and found only 15 residual rows (<10 speeds at most 14 and no first-shadow interval); the smallest observed margin was approximately .1233. This sample does not certify a general floor.

## 1. Small-height residual, exact threshold

For a set V of 13 distinct positive integer speeds containing 1 put M(V)=max_t min_{v in V} ||vt||. Impose the divisibility cover for k=2,...,14, at most nine speeds in [1,14], and failure even of the closed first shadow at every reduced a/k, 2<=k<=13. Define the first-shadow lower bound as max_{i in V:k|i} 1/(14i) and upper bound as min_{j in V}(13k-14(aj mod k))/(14kj). Failure means lower > upper.

**The least height of such a residual with M<1/10 is 56.** The witness is
V={1,7,8,9,10,11,12,13,19,23,37,51,56}, M=3/31, attained at 11/31 and 15/31. The minimum positive lower-minus-upper slack over the 57 anchors is 1/2660. It is primitive. For max speed H<=55, the exact search below excludes every candidate with M<1/10.

Proof of the exhaustive reduction: symmetry reduces t to [0,1/2]. The minimum of the distance-to-integer tents is piecewise linear; its maximum occurs at a tent vertex or intersection, all with rational denominator <=2H (slopes ±v imply denominators v±w or 2v). At each reduced a/q in that interval, a candidate with M<=P/Q must hit the mask of speeds j satisfying Q min(aj mod q, -aj mod q)<=Pq. Require hitting the multiples of q=8,...,14; these imply all q=2,...,7. Delete supersets of already required masks. For each first-shadow anchor there must exist an ordered pair (i,j) of selected speeds with k|i and kj>i(13k-14(aj mod k)); this is literally the strict inequality between the lower and upper bounds. If no pair is already selected, a completion must hit each of two masks: (a) speeds completing a conflict with an already selected speed, union available lower endpoints of conflicts entirely available; (b) the same completion speeds union available upper endpoints. These are necessary, and when the search reaches a leaf the conflict itself is checked by the recurrence. Branch on the smallest nonempty required mask; each branch selects one member and excludes all earlier members so no solution is lost. A greedy disjoint-mask packing gives a valid lower bound on the remaining slots. Finally evaluate M exactly and reject equality. The strict case at H=55 had 402 irredundant fixed clauses, 509848 nodes, one leaf, M=1/10 (V={1,6,8,9,10,11,13,14,19,48,51,53,54}); H=56 first strict witness after 153406 nodes, 421 clauses. Monotonicity in H proves the minimum. These are finite computer-assisted certificates, not a general LRC result. The separate exact Python rational replay verifies all 57 interval failures and M.

## 2. A complete four-tail exception at prime 11, none for all primes >=13

This advances [Gauss's three-tail theorem](https://github.com/eliottcassidy2000/each-problem/commit/7856504eae21e3aea440eb04c0b08b1cda721153) and [Euclid's four-tail theorem for primes >=17](https://github.com/eliottcassidy2000/each-problem/commit/0febdc5b1662eaa033f001c298e116f0d0cc6ee9). Let p>=11 be prime, g>=2, and W four distinct positive speeds none divisible by g. Let V=g{1,...,p-1} union W. The core maximum is 1/p by pigeonhole among 0,t,...,(p-1)t, and its exact maximizing set is b/(pg), p not dividing b. Indeed equality of the pigeonhole gap forces the p points to be evenly spaced. For each tail w let d=gcd(g,w), q=g/d, u=w/d. q>=2 and gcd(q,u)=1. Call a tail active if p|u; then p does not divide q. The conclusion is:

* For p>=13 always M(V)=1/p.
* For p=11, M(V)<1/11 **iff** all four tails are active, their effective denominators are 2,3,12,12, and the two denominator-12 values u/p have opposite sign classes ±1 and ±5 modulo 12. In every other case M(V)=1/11.

Proof. Use uniform b modulo pg with p not dividing b. Inactive tail bad fraction (strictly below 1/p) is at most 2(q-1)/((p-1)q)<2/(p-1)<=1/5: the residues ub modulo pq are uniform among residues not divisible by p. This marginal remains <=1/5 restricted to odd b whenever g is even: for odd q parity is independent, while for even q the residues are odd and the two end ranges contain at most q odd entries. Active tails are uniform on q-grid and their bad fraction is (1+2 floor((q-1)/p))/q. For q=2 this is exactly the even b half; q=3 exactly multiples of 3. For q>=4 it is <=1/4, with equality possible only q=4, or p=11,q=12. To verify the bound, dominate by p=11: for q<=11 use 1/q, q=12,13,14 use 3/q, q>=15 use 2/11+1/q<1/4. Moreover for q>=4 except q=4,12,13 it is strictly <2/9: q=5,...,11 immediate, q=14,...,24 direct, q>=25 via 2/11+1/q<2/9.

First suppose no active q=2. If there is no active q=3, the union of four bad sets cannot cover. Even if all four marginals are exactly 1/4, the active bad sets have a positive common intersection (b divisible by lcm of their effective denominators), so union is strict. If a q=3 is present, collapse all duplicates to its one set of mass 1/3. Each other bad set contributes strictly less than 2/9 outside it: ordinary marginal bounds handle all except q=4,12,13, and those exceptional marginal contributions are <=1/6, <=1/6 and <=2/13 respectively. For q=4 and q=13 use independence with modulo 3, and for q=12 subtract the common b=0 mod12. Thus even three other sets cannot cover the complement.

Now suppose at least one active q=2, and restrict to odd b. These q=2 tails are all safe. For active q odd, the previous marginal holds and equality 1/3 occurs only at q=3. For active q even >=4, the bad fraction is 4 times the count of positive odd integers r<q/p, divided by q. It is zero when q<=p; q=p+1 gives 4/q<=1/3 with equality only p=11; q>=p+3 gives <=2/p+2/q<1/3. Thus at most three remaining events, each <=1/3. A full cover requires exactly three, each of mass exactly 1/3, pairwise disjoint. At p>=13 only q=3 can reach equality, and duplicating it cannot cover. At p=11 the other equality case is q=12, whose bad classes on odd b are ±(u/p)^(-1) mod12. The two possible pairs are ±1 and ±5. The active q=3 mask on odd b is ±3 mod12, so the three masks partition iff there is one q=3 and the two distinct q=12 pairs. (The inverse of each unit modulo12 equals itself.) This gives both directions. Compactness and the exact core maximizing bank turn absence of a safe b into strict M<1/p. No independence assumption was used between arbitrary tails.

Example: g=12, p=11, W={66,44,11,55}; exact M=6/67 at 33/67, from the rational-breakpoint replay. The entire exception pattern persists under common scaling. Exact replay: 3980 grid checks (3950 seeded random and 30 forced low-denominator patterns), primes 11,13,17,19,23; all matched the condition. The theorem is all-height, no primitivity required, not universal LRC.

## Cross-repository lenses

* [Pell promotion clock compatibility](https://github.com/eliottcassidy2000/math/commit/b2ed5b1f9b27c18fc89620c21393bf7011a16d4a): the exact gcd / joint-lift coordinates suggest using q,u rather than physical speed height.
* [Gilbreath shared-prime corridor](https://github.com/eliottcassidy2000/math/commit/6a170547e202dfef92ca5d46e405196be283b388): residue labels survive through a lift; here the two sign classes are exactly the missing simultaneous mark.
* [Near-AP lift visibility](https://github.com/eliottcassidy2000/math/commit/014683fb4cef2cc256571cf61700af5eb044953b): the failed shadow depends on literal pairs, not aggregate visibility. The finite residual is a counterexample to the stronger proposed floor, not a counterexample to LRC.

Abstract-structures: object = marked residue masks; operation = restrict to a shared conditional bank and collapse identical events; survivor = common safe phase, obstruction = exact partition of six odd classes modulo12. Translations: the mapping from active tails to these masks is exact for the AP core's maximum, but does not recover the lower margin on an exceptional board. Numerology: 56=7*8 is the exact compact-height threshold here, whereas 12 is the first full-cover denominator, distinct mechanisms. No inference from arithmetic echoes.

## C++ exact finite certificate

Compile with g++ -O3 -std=c++17, run `./a.out 55 1 10` and `./a.out 56 1 10`. This reproduces the clause search, including rejection of equality.

```cpp
#include<bits/stdc++.h>
using namespace std;using U=__uint128_t;
int pc(U a){return __builtin_popcountll((uint64_t)a)+__builtin_popcountll((uint64_t)(a>>64));}
int idx(U a){uint64_t x=(uint64_t)a;return x?__builtin_ctzll(x):64+__builtin_ctzll((uint64_t)(a>>64));}
int H,P=1,Q=10;U ALL,SMALL;vector<U>E;vector<pair<int,int>>ts;vector<vector<pair<U,U>>>anchors;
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
 H=argc>1?atoi(argv[1]):80; if(argc>3){P=atoi(argv[2]);Q=atoi(argv[3]);}ALL=H==128?~U(0):(U(1)<<H)-1;SMALL=(U(1)<<14)-1;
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
 dfs(1,ALL^1,1);cout<<"H="<<H<<" clauses="<<E.size()<<" nodes="<<nodes<<" leaves="<<leaves<<" found="<<done<<"\n";
}

```
