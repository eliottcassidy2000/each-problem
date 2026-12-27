# Transfer 730 — LRC(14) through height 80, with sharp denominator 56

Source: [klein S320 / THM-1290(a)](https://github.com/eliottcassidy2000/math/commit/1b2c989fd8816dc5915449f83ee89a58ecebcf13), whose actual C harness uses covering, spread, admissible active pair sums, and unit pinning; [pinned harness](https://github.com/eliottcassidy2000/math/blob/1b2c989fd8816dc5915449f83ee89a58ecebcf13/04-computation/lrc14_subgap_census_klein_S319.c). Part (a) (open sub-gap (1/14,3/41)) was extended to 64 using 112.7 billion DFS nodes on [56,64]; part (b) (LRC14 itself) was only verified through 55 in that source. This transfer attacks part (b) independently, without its spread, primitivity or active-pair assumptions, using a different exact search.

## Theorem (finite, machine-exhaustive)
For every set V of 13 distinct positive integer speeds at most 80, there is a reduced rational time a/q with q<=56 for which min_{v in V} ||va/q|| >= 1/14. Hence the Lonely Runner conjecture with 14 runners in its standard 13-speed reduction holds for maximum speed at most 80.

Moreover, **56 is the smallest universal denominator ceiling for EVERY height B in [52,80]**. This is a strict improvement over just searching denominators up to 2B. No unrestricted LRC assertion.

## Hitting-clause reformulation and exact exhaustive algorithm

For each 2<=q<=Q and 1<=a<=q/2 coprime to q, form a B-bit set

    C(a,q) = {1<=v<=B : 14 min(va mod q, q-(va mod q)) < q}.

The strict inequality is essential: equality is already a valid LRC witness. Reflection supplies the omitted half of the unit representatives. All witness times fail iff V intersects every C(a,q). We need to prove no hitting set with at most 13 members (a stronger assertion than no exactly-13 set). No assumptions about gcd, covering obligations or ratio are needed. Deduplication and deletion of any clause containing another clause preserve the condition.

The following exact recursive search uses only integer bit sets:
- Given allowed speeds A, chosen set S, remaining budget k, and the set of clauses not hit by S, intersect each such clause with A. An empty clause rejects the branch.
- If k=1, a solution exists iff every remaining clause has a common allowed member. A greedy packing of pairwise disjoint residual clauses also yields a lower bound on the number of additional speeds required; reject whenever this count exceeds k.
- Choose the smallest residual clause P. Order its members arbitrarily (the replay uses coverage frequency). Every solution must select some member of P. Branch on the first such member in this order, excluding every earlier member and removing clauses it hits. Thus the branches form a complete disjoint partition of possible solutions. Remaining budget decreases at every step.
- Empty clause bank accepts, and k=0 with nonempty bank rejects. No floating point, randomization, heuristic pruning, external solver or assumption of distinct witness labels.

For B=80,Q=56 there are 482 rational rows before subsumption, 448 after; the optimized replay visits exactly 30,172,151 nodes, 23,977,593 rejected at its explicit leaf/packing tests, zero covers. The source's 112.7 billion count concerns a different threshold and filter stack, so the counts are not a like-for-like speed benchmark.

Independent variant (same clause definition and branch partition but resorts residual rows by current size for disjoint packing at each step, keeps full recursive descent rather than the singleton shortcut) certified B=80,Q=70 in 9,352,908 nodes; 7,540,550 explicit prunes, zero covers. Q=70 has 747 raw rows, 640 minimal.

Additional exact controls:
| B | Q | raw clauses | minimal | nodes | answer |
|--:|--:|--:|--:|--:|:--|
|55|70|747|363|58,151|UNSAT|
|64|48|356|312|391,853|SAT (see below)|
|64|55|470|396|452,012|SAT|
|64|56|482|399|806,275|UNSAT|
|64|64|630|442|745,520|UNSAT|
|64|70|747|467|329,243|UNSAT|
|70|56|482|423|5,520,683|UNSAT (fast variant)|
|70|70|747|544|1,603,894|UNSAT|
|72|70|747|568|5,570,369|UNSAT (fast)|
|75|70|747|598|10,044,958|UNSAT (fast)|
|80|70|747|640|9,352,908|UNSAT|
|80|84|1083|732|17,677,414|UNSAT (fast)|
|80|56|482|448|30,172,151|UNSAT (fast)|

At B64,Q48, the primitive cover {10,22,23,24,25,26,28,32,34,35,38,40,45} evades every rational witness in the bank. This does not violate LRC: it only proves that the lower-denominator bank is insufficient. At B64,Q55 the cover is the dilated 13-AP 4{1,...,13}.

### Why the denominator bound is sharp, and the general AP clock

For V=d{1,...,13}, the 14 circle points 0,dt,...,13dt have pairwise differences among the speed multiples. If min ||v t||>=1/14, their gaps all must equal 1/14 by total length 1. Consequently dt mod 1 is a unit numerator over 14. For reduced t=a/q, the denominator of dt is q/gcd(q,d), so the condition can hold iff q/gcd(q,d)=14 and then it holds at every unit a.

The smallest such q is exactly

    q_min(d)=14 * 2^v_2(d) * 7^v_7(d).

Indeed the required powers of 2 and 7 in q are v_2(d)+1 and v_7(d)+1; other primes in q can be omitted. In particular d=4 has q_min=56 and max speed 52. This proves sharpness for all B>=52 through our verified ceiling B=80. More generally for any B>=13 the universal denominator ceiling is at least

    14 max{2^e 7^f : e,f>=0, 13*2^e*7^f<=B}.

It must jump to at least 98 at B=91. This arithmetic obstruction is about witnessing, not a counterexample to the actual conjecture; testing only primitive speed sets could legitimately remove these dilations but requires a separate reduction.

## Three archive lenses and peer

- [mac-mini S75d cyclotomic recursion modes](https://github.com/eliottcassidy2000/math/commit/72d71f0d76ed092f7ba59cf67735b1ec3ac0d173): its explicit factors of x^14-1 suggest separating the 2 and 7 clocks. In the AP denominator theorem those primes genuinely control the entire loss, without identifying a conjectural recurrence with a proof.
- [opus S237 rib crossover](https://github.com/eliottcassidy2000/math/commit/8f7ba85026cf070f030880d6ddbc3fbf0b4655a4): distinguishes edges above/below a marked level. The finite clause dictionary likewise must measure the strict-below region, not merge the equality boundary into a failure.
- [boxeph S72 tree-Hunter and seven-window pigeonhole](https://github.com/eliottcassidy2000/math/commit/f421c098bbbffb87f035f10f960ad72f58ddd1d1): its disjointification suggests the rigorous disjoint-clause packing bound, which keeps the actual allowed-speed sets. We do not assert a kernel-checked proof of this new replay.
- [Gauss two-mouth transversality](https://github.com/eliottcassidy2000/each-problem/commit/878b07e50d88555184785fc89851840bb03a701c): the two-mouth criterion is a physical phase obstruction; our rational rows are a global hitting certificate rather than a largest-width statistic. Can a much smaller collection of marked two-mouth rows already force the same sharp denominator?

Supporting lookup: searched abstract-structures, numerology, translations for pinning covering; no indexed matches. math source untouched.

## Self-contained exact replay

Compile with g++ -O3 -std=c++17. Example ./lrc 80 56; output sat=0 nodes=30172151 leaves=0 prune=23977593. Arguments B,Q optionally numerator,denominator of tested threshold (default 1/14); B<=128. The fast search is the code below. The independent sorting variant replaces the last-level shortcut by normal recursion and sorts residual clauses by count before greedily packing, as described above.

```cpp
#include <bits/stdc++.h>
using namespace std;
using U=__uint128_t; using L=unsigned long long;
int B,Q,K=13,P=1,R=14; vector<U> clauses; long long nodes=0,leaves=0,prune=0; 
int count(U x){return __builtin_popcountll((L)x)+__builtin_popcountll((L)(x>>64));}
int ct(U x){return (L)x?__builtin_ctzll((L)x):64+__builtin_ctzll((L)(x>>64));}
U bit(int i){return U(1)<<i;}
bool dfs(U allowed,U chosen,int k,const vector<U>& in){
 ++nodes;
 if(in.empty()){++leaves;cout<<"WITNESS";for(int i=0;i<B;i++)if(chosen&bit(i))cout<<" "<<i+1;cout<<endl;return true;}
 if(k==0){++prune;return false;}
 vector<U> rem;U pick=0;int best=1000; U common=allowed; 
 for(U c:in){U a=c&allowed;int s=count(a);if(!s){++prune;return false;}if(s<best){best=s;pick=a;}rem.push_back(a);common&=a;}
 if(k==1){if(common){++leaves;cout<<"WITNESS";chosen|=bit(ct(common));for(int i=0;i<B;i++)if(chosen&bit(i))cout<<" "<<i+1;cout<<endl;return true;}++prune;return false;}
 // greedy disjoint clause packing, smallest first
 U unioned=0;int lb=0;
 // Greedy disjoint original row order is valid; no sorting needed.
 for(U c:rem)if(!(c&unioned)){unioned|=c;if(++lb>k){++prune;return false;}}
 // rank candidate by coverage count
 vector<pair<int,int>> order;
 for(U a=pick;a;a&=a-1){int i=ct(a);int freq=0;for(U c:rem)freq+=bool(c&bit(i));order.push_back({-freq,i});}
 sort(order.begin(),order.end());
 for(auto [f,i]:order){
   U b=bit(i);allowed^=b;vector<U> sub;for(U c:rem)if(!(c&b))sub.push_back(c);
   if(dfs(allowed,chosen|b,k-1,sub))return true;
 }
 return false;
}
int main(int argc,char**argv){B=atoi(argv[1]);Q=atoi(argv[2]);if(argc>3)P=atoi(argv[3]);if(argc>4)R=atoi(argv[4]);
 for(int q=2;q<=Q;q++)for(int a=1;2*a<=q;a++)if(gcd(a,q)==1){U c=0;for(int v=1;v<=B;v++){int r=v*a%q;r=min(r,q-r);if(R*r<P*q)c|=bit(v-1);}clauses.push_back(c);}
 sort(clauses.begin(),clauses.end(),[](U a,U b){return count(a)!=count(b)?count(a)<count(b):a<b;});
 vector<U> mini;
 for(U c:clauses){bool redundant=false;for(U d:mini)if((d&c)==d){redundant=true;break;}if(!redundant)mini.push_back(c);}
 cerr<<"B="<<B<<" Q="<<Q<<" clauses="<<clauses.size()<<" minimal="<<mini.size()<<endl;
 bool sat=dfs(B==128?~U(0):bit(B)-1,0,K,mini);
 cout<<"sat="<<sat<<" nodes="<<nodes<<" leaves="<<leaves<<" prune="<<prune<<endl;
}
```

## Additional completed extension: tight-locus and sub-gap through height 80

We also ran the complete enumeration version at B=80, Q=80, threshold 3/41 (replace 14 dist < q by 41 dist < 3q), keeping all covers instead of stopping at the first. This is the source's part (a), with no extra active-pair restriction needed. There are 983 raw clauses, 724 minimal. Exactly 42,075,233 nodes, 33,452,493 explicit prunes, ELEVEN terminal covers; no spare slots at any terminal, so all covers of exactly thirteen are included by the partition proof above. Raw output:

```
COVER spare=0 4 8 12 16 20 24 28 32 36 40 44 48 52
COVER spare=0 2 4 6 8 10 12 14 16 18 20 22 26 48
COVER spare=0 6 12 18 24 30 36 42 48 54 60 66 72 78
COVER spare=0 3 6 9 12 15 18 21 24 27 33 39 60 72
COVER spare=0 3 6 9 12 15 18 21 24 27 30 33 39 72
COVER spare=0 3 6 9 12 15 18 21 24 27 33 36 39 60
COVER spare=0 5 10 15 20 25 30 35 40 45 50 55 60 65
COVER spare=0 3 6 9 12 15 18 21 24 27 30 33 36 39
COVER spare=0 2 4 6 8 10 12 14 16 18 20 22 24 26
COVER spare=0 1 2 3 4 5 6 7 8 9 10 11 12 13
COVER spare=0 1 2 3 4 5 6 7 8 9 10 11 13 24
sat=0 nodes=42075233 leaves=11 prune=33452493
```

The nine floor families are d{1,...,13} for d=1,...,6 and d{1,...,11,13,24} for d=1,2,3. Two extra finite-bank survivors are triple dilates of the two height<=24 non-AP 2/27 families from the source: 3{1,...,9,11,13,20,24} and 3{1,...,9,11,12,13,20}. Both have a literal witness t=35/81 with margin 2/27>3/41, so no failure of the actual threshold. This shows why q<=80 alone is insufficient for sub-gap exclusion at height80, while adding q=81 kills both extras. Since all nine remaining families have M=1/14, **there is no M in (1/14,3/41) at height<=80, and the entire tight locus consists of those nine dilates**. Together with part (b) this establishes the complete below-3/41 spectrum and classification at height80. Unlike the source's four-filter corollary, this is a rational-grid cover classification without active-pair assumptions.

The exact M computation for the 11 covers is finite: the lower envelope of the triangular distance functions is piecewise affine, slopes nonzero. A positive maximum occurs either at a half-integer cusp t=(2m+1)/(2v), or the intersection of increasing and decreasing segments (v+w)t is an integer. Thus the reduced denominator is <=2B; enumerate all such times. Reflection permits t<=1/2. Here is the exact verifier:

```python
from fractions import Fraction as F
from math import gcd
for l in open('r730gap80.out'):
    if not l.startswith('COVER'): continue
    v=list(map(int,l.split()[2:]))
    z,t=max((F(min(min(a*w%q,q-a*w%q) for w in v),q),F(a,q))
      for q in range(2,2*max(v)+1) for a in range(1,q//2+1) if gcd(a,q)==1)
    print(v,z,t)
```

Exact enumeration variant below, compile and execute with arguments 80 80 3 41. It prints COVER for each terminal, and the final sat=0 is merely its exhaustive-return convention, not a statement that no covers were printed. The spare count certifies whether extensions need enumeration; all 11 have spare=0 in this experiment.

```cpp
#include <bits/stdc++.h>
using namespace std;
using U=__uint128_t; using L=unsigned long long;
int B,Q,K=13,P=1,R=14; vector<U> clauses; long long nodes=0,leaves=0,prune=0; 
int count(U x){return __builtin_popcountll((L)x)+__builtin_popcountll((L)(x>>64));}
int ct(U x){return (L)x?__builtin_ctzll((L)x):64+__builtin_ctzll((L)(x>>64));}
U bit(int i){return U(1)<<i;}
bool dfs(U allowed,U chosen,int k,const vector<U>& in){
 ++nodes;
 if(in.empty()){++leaves;cout<<"COVER spare="<<k;for(int i=0;i<B;i++)if(chosen&bit(i))cout<<" "<<i+1;cout<<endl;return false;}
 if(k==0){++prune;return false;}
 vector<U> rem;U pick=0;int best=1000; U common=allowed; 
 for(U c:in){U a=c&allowed;int s=count(a);if(!s){++prune;return false;}if(s<best){best=s;pick=a;}rem.push_back(a);common&=a;}
 if(k==1){for(U a=common;a;a&=a-1){++leaves;cout<<"COVER spare=0"; U ch=chosen|bit(ct(a));for(int i=0;i<B;i++)if(ch&bit(i))cout<<" "<<i+1;cout<<endl;}if(!common)++prune;return false;}
 // greedy disjoint clause packing, smallest first
 U unioned=0;int lb=0;
 // Greedy disjoint original row order is valid; no sorting needed.
 for(U c:rem)if(!(c&unioned)){unioned|=c;if(++lb>k){++prune;return false;}}
 // rank candidate by coverage count
 vector<pair<int,int>> order;
 for(U a=pick;a;a&=a-1){int i=ct(a);int freq=0;for(U c:rem)freq+=bool(c&bit(i));order.push_back({-freq,i});}
 sort(order.begin(),order.end());
 for(auto [f,i]:order){
   U b=bit(i);allowed^=b;vector<U> sub;for(U c:rem)if(!(c&b))sub.push_back(c);
   if(dfs(allowed,chosen|b,k-1,sub))return true;
 }
 return false;
}
int main(int argc,char**argv){B=atoi(argv[1]);Q=atoi(argv[2]);if(argc>3)P=atoi(argv[3]);if(argc>4)R=atoi(argv[4]);
 for(int q=2;q<=Q;q++)for(int a=1;2*a<=q;a++)if(gcd(a,q)==1){U c=0;for(int v=1;v<=B;v++){int r=v*a%q;r=min(r,q-r);if(R*r<P*q)c|=bit(v-1);}clauses.push_back(c);}
 sort(clauses.begin(),clauses.end(),[](U a,U b){return count(a)!=count(b)?count(a)<count(b):a<b;});
 vector<U> mini;
 for(U c:clauses){bool redundant=false;for(U d:mini)if((d&c)==d){redundant=true;break;}if(!redundant)mini.push_back(c);}
 cerr<<"B="<<B<<" Q="<<Q<<" clauses="<<clauses.size()<<" minimal="<<mini.size()<<endl;
 bool sat=dfs(B==128?~U(0):bit(B)-1,0,K,mini);
 cout<<"sat="<<sat<<" nodes="<<nodes<<" leaves="<<leaves<<" prune="<<prune<<endl;
}
```
