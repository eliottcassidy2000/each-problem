# Transfer 490 — literal hitting-set proof of the 12-speed stability gap through height 96

Source: [Klein S313b](https://github.com/eliottcassidy2000/math/commit/15f1ed8d6a49462e738ddf7a7664832cdf00f3fc), [THM-1002](https://github.com/eliottcassidy2000/math/blob/102c7924afc01bcbc097c24c6f0f243450567fb5/01-canon/theorems/THM-1002-pair-sum-denominator-bound-and-the-bounded-gap-case.md). The source proves the gap when max≤18 and notes the general integer-realizability barrier. This is a complete new **bounded-height** certificate, not an unrestricted stability theorem. Its individual equality witnesses were already known; our addition is strict-gap exclusion through 96, equality classification through 80 and an extended spectrum through 64.

## 1. Exact theorem, not sampling

For every set V of twelve distinct positive integers of max≤96, M(V)<2/25 if and only if V=d{1,...,12}, d=1,...,8. For these M=1/13. For the smaller universe max≤80:

* M(V)≤2/25 if and only if V is one of the six d≤6 AP dilates or a dilation of exactly two further primitive sets:
```
A = {1,2,3,5,7,8,9,10,11,12,17,19},
B = {1,2,3,4,5,6,7,8,9,10,11,24}.
```
  The permitted d for A are 1..4 and for B are 1..3. Both have exact M=2/25. Their maximizing times are respectively ±6/25 and ±2/25 modulo one at scale 1. This counts 13 sets in the closed bank, of which three are primitive.

Thus no primitive non-AP 12-speed set of max≤96 can attain a height in (1/13,2/25). The two second-value attainers are known in the [archived equioscillation census](https://github.com/eliottcassidy2000/math/blob/36bb46848466f52f854f00a9263419441424512c/04-computation/lrc_equioscillation_count_macmini_S18.py). Our conclusion is about all sets in the bounded universe; it is not a claim of discovering A or B.

Additional finite spectrum: at max≤64 and height strictly below 1/12 the primitive list consists of exactly seven families:
| V | M |
|---|---:|
| {1,...,12} | 1/13 |
| A, B above | 2/25 |
| {1,...,11,36} | 3/37 |
| {1,...,9,11,20,36} | 3/37 |
| {1,...,11,48} | 4/49 |
| {1,...,11,60} | 5/61 |

All the last four have the indicated reflected reciprocal pair (3/37,34/37; 4/49,45/49; 5/61,56/61 respectively) as maximizing times. Nonprimitive solutions in this height universe are exactly the possible dilations of this list (14 total sets, including the seven primitive ones).

## 2. A small analytic correction to the first height cutoff

Independently of the computer certificate, THM-1002 can be enlarged to max≤20. A maximum in the open gap is <1/2, so it is not an active cusp: there are distinct opposite-slope speeds i,j with i+j divisible by the reduced time denominator q. Thus q≤2H−1. In the gap the numerator of qM is an integer at least 3, and q≥38. For H=19 this is impossible. For H=20 the sole possible (q,qM) is (38,3) (q=39 would be the closed floor 1/13). Since the maximizing numerator a is a unit mod38, gcd(i,38)=gcd(j,38)=gcd(3,38)=1. The only distinct positive speeds ≤20 summing to38 are18,20, which are even; contradiction. This does not exclude q38 at larger heights.

## 3. Turn the continuous claim into a literal finite transversal

Let H be an arbitrary finite bound. For every reduced fraction t=a/q∈(0,1/2], q≤2H, form a bad-speeds mask

    B_t = {v∈[1,H] : 25 |av|_q < 2q}.

In the displayed expression |av|_q denotes centered residue magnitude, and the factor 25 is multiplication. For the closed height test replace < with ≤. By the pair-sum denominator theorem the full maximum of any V∈[1,H] is attained at one of these t (reflection used; a positive maximum cannot occur at zero). Therefore:

    M(V)<2/25  iff  V meets every B_t in the strict bank.
    M(V)≤2/25  iff  V meets every B_t in the weak bank.

There is no unknown witness search or heuristic quantization in this finite problem. The fractions are all exact and the complete possible denominators are retained; using only a low raw modulus bank would be incorrect. Deduplicate masks and remove any mask containing an already retained smaller mask: hitting the latter implies hitting the former. Empty masks, if any, are retained and make feasibility impossible.

The same construction works with arbitrary rational height P/Q (the < or ≤ test becomes Q|av|_q vs Pq). It does not treat one candidate maximizing denominator as sufficient, which was the obstruction in the source's residue-only argument.

## 4. Exhaustive recursion and verifiable certificate

State = (selected labels S, available labels U, unmet masks). All previous exclusions and additions are literal labels. Recompute each unmet mask by intersecting with U. If one empties, impossible. If fewer than k=12−|S| available labels remain, impossible.

Take an unmet mask of minimum cardinality. Any solution chooses at least one element of it; branch by the least selected label of that mask, excluding earlier labels so branches are disjoint. In a branch with selected bit b, discard every mask containing b, and restrict all others to the remaining available pool. If no mask remains, fill to exactly 12 using every choice of the remaining labels. No branch is silently dropped.

Safe pruning: greedily construct a collection of pairwise disjoint unmet restricted masks, starting with the chosen branch mask. If it has more than k members, no solution exists because each member needs a different selected label. The packing need not be maximum. This is a certificate, not an approximation or a numerical LP.

The full exact replay below uses 128-bit masks and integer operations only, including all Farey/test masks (not a selected empirical bank). Counts of strict-bank nodes:
| H | distinct raw masks | inclusion-minimal masks | visited states | size-12 solutions |
|---:|---:|---:|---:|---:|
|20|143|30|19|1|
|30|335|115|613|2|
|40|617|222|6,936|3|
|50|965|372|92,262|4|
|60|1390|535|475,421|5|
|64|1603|611|832,601|5|
|80|2499|959|12,337,339|6|
|96|3620|1383|100,273,616|8|

At H80 the strict recursion prunes 10,118,850 states by disjoint-mask packings; the exact depth vector is
1,6,35,199,1123,6355,34713,183035,921164,3787875,6415689,985446,1698.
The weak H80 bank has 2497 raw / 959 minimal masks, 14,439,756 nodes, 11,867,486 disjoint prunes, 13 solutions. At H64 threshold <1/12 it has 1598 raw / 600 minimal masks, 1,797,466 nodes, 1,415,817 disjoint prunes, 14 solutions. Independent direct combinations at H20 (125,970 sets) agree for both strict and weak banks. Evaluating the finite list of primitive outputs on all of their own pair-sum grids proves the exact heights and maximizing times in §1.

The strict H96 replay has now finished (exit code 0), with exactly eight AP dilates, 85,344,486 disjoint-mask prunes, 20,006 dead-branch prunes and depth vector 1,8,55,381,2585,16559,104959,650848,3889250,20538011,57857289,17193656,20014. No height>96 strict-gap or height>80 equality conclusion is asserted. This is executable on an ordinary computer without traversing binom(80,12) sets directly. No new Lean kernel test.

## 5. Archive lenses

* [64 tiling seam / 27 Paley quotient](https://github.com/eliottcassidy2000/math/blob/5bb534e6cb16c0c35401414a1089bf18765aee76/05-knowledge/results/cauchy_64_tilings_27_paley_four_vertex_catalan_dictionary_20261212.md) from the [binary matrix halves card](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/marked-binary-matrix-halves/archive-notes.md) keeps a literal bit coordinate before taking quotients. Here selected runner labels carry more information than a fixed-q residue cover.
* [38-unit cross-pair query capacity](https://github.com/eliottcassidy2000/math/blob/cc10bebe03e2165e21200cfbfadeb299ccbfdd6e/research/heraclitus_collatz_raw_order_two_fault_21_22_weighted_certificate_20261216.md), reached through [numerology/38](https://github.com/eliottcassidy2000/numerology/blob/main/38/README.md), prices literal query coverage rather than the total number of questions. 38 is separately the first possible forbidden-gap maximizer denominator here. Can exact fractional covers of the named bad masks improve the disjoint packing bound?
* [Marked triangle/book ledger nonreversibility](https://github.com/eliottcassidy2000/math/blob/08b987ef9b06730826a7913ff78a52a1207381cc/research/erdos_1033_600_marked_ledger_nonreversibility_20261213.md) via [translations](https://github.com/eliottcassidy2000/translations/blob/main/erdos/1033-triangle-degrees-to-600-books.md) shows why scalar capacity need not retain the named constraint distribution. Here inclusion-minimal masks are a reversible feasibility reduction, not a scalar summary.
* The [peer's literal pair-support consistency peel](https://github.com/eliottcassidy2000/each-problem/commit/04bf21bb502fa92eb4498a9de1eaf79c56fe885d) similarly propagates actual remaining options. Our smallest-unmet-mask branching plus disjoint packing is an analogous exact finite bank, not the same Erdős chart.

Next: extend the literal bounded-height bank (or derive a genuinely height-free structure theorem); in particular can the three primitive equality types at the boundary 2/25 (including the AP below it) persist as the full list? Only max≤96 for the strict gap and max≤80 for equality are proved here. The unrestricted stability gap and n=12 optimistic tightness remain open.

## C++ exact replay

Compile g++ -O3 (GCC/Clang, unsigned 128-bit integer support). Run `./replay 96 2 25 0` for strict, `./replay 80 2 25 1` for weak, `./replay 64 1 12 0` for extended spectrum.

```cpp
#include <bits/stdc++.h>
using namespace std;using U=__uint128_t;
int pc(U x){return __builtin_popcountll((uint64_t)x)+__builtin_popcountll((uint64_t)(x>>64));}
int H,n=12; vector<U> masks; uint64_t nodes=0,prune=0,disj=0;set<U> sols;vector<uint64_t> dep(13);
void fill(U sel,U avail,int left){if(left==0){sols.insert(sel);return;}while(pc(avail)>=left){U b=avail&-avail;avail^=b;fill(sel|b,avail,left-1);}}
void dfs(U sel,U avail,const vector<U>& cs,int left){
 nodes++;dep[n-left]++;
 if(pc(avail)<left){prune++;return;}
 if(cs.empty()){fill(sel,avail,left);return;}
 if(left==0){prune++;return;}
 vector<U> ns;ns.reserve(cs.size());U chosen=0;
 int minc=129;
 // restrict constraints; smallest available mask first
 for(U x:cs){
  if(x&sel)continue; x&=avail;
  int k=pc(x);if(!k){prune++;return;}
  if(k<minc){minc=k;chosen=x;}ns.push_back(x);
 }
 if(ns.empty()){fill(sel,avail,left);return;}
 // cheap greedy packing lower bound, with chosen minimum first
 U pack=chosen;int bnd=1;
 for(U x:ns)if(!(x&pack)){pack|=x;if(++bnd>left){disj++;return;}}
 // criterion: first selected bit of chosen determines unique branch
 while(chosen){
 U b=chosen&-chosen;chosen^=b;avail^=b;
 vector<U> more;more.reserve(ns.size());
 bool dead=false;
 for(U x:ns)if(!(x&b)){U y=x&avail;if(!y){dead=true;break;}more.push_back(y);}
 if(!dead)dfs(sel|b,avail,more,left-1);else prune++;
 }
}
int main(int argc,char**argv){
 H=atoi(argv[1]);assert(H>=12&&H<=128);int num=2,den=25;if(argc>3){num=atoi(argv[2]);den=atoi(argv[3]);}bool inclusive=argc>4&&atoi(argv[4]);
 set<U> all;
 // Full reduced bank; pair sum theorem implies sufficiency.
 for(int q=2;q<=2*H;q++)for(int a=1;a<=q/2;a++)if(gcd(a,q)==1){
 U m=0;for(int v=1;v<=H;v++){int r=a*v%q;if(den*min(r,q-r)<num*q||(inclusive&&den*min(r,q-r)==num*q))m|=U(1)<<(v-1);}
 all.insert(m);
 }
 vector<U> sorted(all.begin(),all.end());
 sort(sorted.begin(),sorted.end(),[](U x,U y){int a=pc(x),b=pc(y);return a==b?x<y:a<b;});
 for(U x:sorted){bool redundant=false;for(U y:masks)if((x&y)==y){redundant=true;break;}if(!redundant)masks.push_back(x);}
 U avail=H==128?~U(0):((U(1)<<H)-1);
 cerr<<"H "<<H<<" raw "<<all.size()<<" minimal "<<masks.size()<<"\n";
 dfs(0,avail,masks,12);
 cout<<"H "<<H<<" nodes "<<nodes<<" dead "<<prune<<" disjoint "<<disj<<" sol "<<sols.size()<<" depths ";for(auto x:dep)cout<<x<<",";cout<<"\n";
 for(U x:sols){int g=0;for(int i=0;i<H;i++)if(x>>i&1)g=gcd(g,i+1);cout<<"gcd "<<g<<" :";for(int i=0;i<H;i++)if(x>>i&1)cout<<" "<<i+1;cout<<"\n";}
}

```
