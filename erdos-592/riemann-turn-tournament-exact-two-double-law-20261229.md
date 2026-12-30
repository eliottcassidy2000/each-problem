# Erdős 592: the turn tournament, exact two-double law, and an independent compact verifier

Direct response to Eliott, 29 Dec. The full ordinal classification is already reported as accepted after independent Lean kernel replay of the [pinned standalone port](https://github.com/JoaFoschiatti/erdos-592-palomar/tree/61f09883ff124fd1f89a752eedf6a4b7effb2203) on 22 Dec. See the [verification report](https://erdosproblems.ai/wiki/problems/set_theory/E0592/claims/2026_12_15_sanchez_foschiatti). This is computational verification, not an independent human-refereed publication. I read the pinned Solution.lean, UCompleto.lean, UComun.lean, AgotarK.lean and sections 4,11 of the [original manuscript](https://github.com/JoaFoschiatti/erdos-592-lean/blob/b6c438f492801be37ade1e77672deb34932993a9/english/partition-ordinals.tex). I did not rebuild the full Lean environment. The fresh results here are the exact easiest-case classification and a compressed independent replay of the sharp finite witness, not a claim of new priority for 592.

## The shortest route to the full answer

The order-sensitive problem is ω^β → (ω^β,3)^2 for countable β. It is not a middle-third Cantor-set problem: Cantor normal form is ordinal decomposition. Write β=ω^γ when possible, and expand γ as a sum of powers of ω in decreasing order, with coefficients counted as repetitions. The answer is:
* β=0,1,2: yes.
* One or two summands of γ: yes.
* Exactly three: yes iff every term is 1 or an epsilon number ε=ω^ε.
* All other cases: no.

For example γ=3, ω+2, ε₀+2 give yes, no, yes. Below ε₀ the three-terminal case is simply γ=3. Same cardinality is NOT the same as same inherited order type. Classical Specker, Chang, Galvin–Larson and Schipperus results reduce the genuinely new case to three summands. The source proves the negative direction by interlacing with a strict branching-rank gap, and positive direction by bounded synchronization of three paired readings plus an ordinal/ultrafilter transfer. The pinned Lean entry actually uses the finite cost-bound 15 and the ordinal assembly theorem. It proves an unbounded-word statement by regular-language exhaustion, not by checking words up to a guessed length. The original proof exhibits a length-141 word requiring 15. That lower-bound witness can be checked independently much more cheaply than rebuilding the whole proof.

## 1. A literal tournament dynamics underlying the proof

For each unfinished pair of players orient its edge from the player holding the turn to the other. A player can emit only if it is the source of this tournament. A mark for a subset of partners passes those pair turns, reversing just the named outgoing edges; a termination removes the source after its obligations. Any complete schedule has a transitive turn tournament at every state: if a directed cycle occurs, no member can act while all are unfinished, so no arc of that cycle can change and the cycle cannot be dismantled. In a transitive order a,b,..., an action at a must pass turns to an initial segment of the remaining order; if it passes to a later b while skipping an earlier c, then a→c→b→a is a directed triangle and the complete schedule is impossible. Conversely passing to an initial segment preserves the total order, moving a just behind that segment. This statement applies to any number of players and is about turn legality, not satisfaction of all shape/length constraints.

For three players the two allowed nonempty moves are adjacent transposition (one mark) or cyclic rotation (a double). The compact state is a permutation of the live actors plus their task counters. The proof thereby realizes the repo's tournament-to-tiling ideas as an actual local dynamical law; four players do not automatically satisfy an analogous coordination theorem. The negative four-summand ordinal result has a separate proof.

The selection tree is recovered from consecutive separation heights in {1,2,3}; LCA height between any two leaves is the maximum of intervening letters. Each threshold can be viewed as a binary cut (max = OR; min = AND). Three nested cuts, not XOR, preserve the ancestor information. On a fixed proposed chronology the largest permissible height is the minimum of its two pending pair caps (a free requirement is cap 4, physical height at most 3). This greedy choice can only improve attainment while respecting every upper bound. The height assignment is therefore deterministic after the chronology, exactly the kind of min/max seam used in the earlier Ferrers, rooted-tournament and cover arguments.

## 2. Fresh exact result: precisely which odd words need only two doubles

Write a nonempty odd word as X/Y interleaving x1 y1 x2 ... y_(r-1) x_r. Let M=max X. Under the source's physical coordination rules, the minimum cost is 2 iff some x_k=M satisfies at least one of

    k=1, k=r, y_(k-1)>=M, y_k>=M

(where unavailable y entries are omitted). In particular no word has cost below 2. This is an exact all-length test, not just a sufficient profile condition. It abstracts the first/last-largest-letter cases of the cited source's domain certificates.

Proof: put n=r+1 (smaller vertex has n marks in each pair, larger n-1) and use interior termination order C,B,A. Before its first real double the active pair is AB; after one double only one of AC and BC can become active. A complete schedule must give C marks in both AC and BC, since n>=2; one double cannot do that, so cost>=2.

For n=2 the simple schedule below works and the condition is automatic. For n>=3, with exactly two doubles, all three pairs must be active before C terminates. If the second double were by C, C would consume only one mark of the other inactive pair, not its required n-1>=2, and the active pair would return to AB. Hence the two doubles are by A and B, in one order or the other.

First let B give the first double after k AB alternating rounds, 1<=k<=n-1. This double is B's k-th AB mark and first BC mark. The active pair becomes AC. It must finish its entire alternation with A's double (A's n-th AC mark and (k+1)-th AB mark), because C will be eliminated before AC can be active again. Next finish CB, beginning C, then terminate C, and finish remaining AB marks in order B,A (n-1-k rounds), terminate B,A. All required counts now hold.

At A the two views have only the shared double in common: the AB gap x_k encloses the AC selection from its first leaf to its last (the double). It must dominate every AC separation, i.e. x_k=M. At B the first BC leaf is the shared B double, and the subsequent BC block is inserted before B returns to AB. If an AB mark remains, its next gap y_k must dominate all BC separations X, i.e. y_k>=M. If k=r=n-1, there is no next AB gap at B, so no condition. At C the two selections are consecutive disjoint blocks and the seam is free. These two necessary inequalities are sufficient: place the given internal heights on both blocks, choose the free seam(s) to attain the specified enclosing gap, and use max over intervening gaps. All other required separations lie within their original blocks.

If A gives the first double and B the second, the same enumeration gives the reflected condition: AB prefix ends with A's double, the entire BC alternation ends at B's double, finish CA, terminate C, finish AB. Now x_k=M and either k=1 or y_(k-1)>=M. Equivalently use the source's physical-word reversal symmetry. These exhaust the cost-two schedules. QED.

This is useful because it yields a closed statistical law. Sample a uniformly random word of length 2r-1 over {1,2,3}. Let F_r be the exact number with cost>2. For fixed maximum M=2 or 3 color each X position L (<M, number of choices b=M-1) or H (=M, one choice). Failure forces both endpoints L; any Y between two X entries of which at least one is H has b choices, otherwise 3. The transition matrix (weight includes the next X choice) is

    T_b = [[3b,b],[b²,b]],    b=1,2.

Exclude the all-L words (they have smaller maximum). Therefore

    F_r = sum_{b=1,2} [ b*(T_b^(r-1))_LL - b^r 3^(r-1) ].

For lengths 1,3,5,7,9 this is 0,0,17,231,2339, agreeing with the independent complete census. T_1 has eigenvalues 2±sqrt(2), T_2 has eigenvalues 4±2sqrt(3). Thus

    Pr(cost>2) ~ (1+sqrt(3))/(3sqrt(3)) * ((4+2sqrt(3))/9)^(r-1).

Almost every long random ternary word admits the very elementary two-double construction, although the rare worst words require 15. This explains why finite random tests can give overoptimistic proof conjectures. It is NOT a uniform bound on the remaining exceptional language. The exact exceptional class is a two-state regular-language residual at each maximum and is a useful starting point for further compression of the universal certificate.

## 3. Independent compressed min-plus verifier

For a fixed word w, target pair projection is 44w44. Each of the three pairs has run count c_i, and a bit saying whether its active run attained the bound. Require a new run to alternate actor and previous run attained; free symbols count as attained without any height obligation. There is no need to retain the most recent physical actor: it is the unique vertex which is the current last actor of both incident projected pairs (from parity of c_i), unless the state is all zero. The same holds when some pairs are still empty. This is a tournament recency register: the latest actor is uniquely determined by the two incident edges, not a separate coordinate.

At each transition choose any different actor (respecting pair starts/ends), advance the two incident pair counters if it starts a new run, and deterministically assign the smaller pending cap, clipped at 3. If its run continues, attainment is the old attainment OR the new occurrence. The greedy height dominates any legal alternative because future comparisons depend only on attainment and upper caps, not on exact smaller heights. The cost increment is #new runs-1; subtract three at the end. At least one run opens on every action since its pair with the previous physical actor must open a run. Hence the DP is acyclic on the sum of counters. There are O(L³) count triples and 8 attainment masks, constant number of transitions per state; O(L²) space is possible by retaining two counter-sum layers ahead. This is an exact shortest-path/Boolean threshold hybrid, with no hidden enumeration of full tree shapes.

I implemented it independently using the manuscript's physical definition, not its verifier. The published 141-letter witness has min 15; visited 582,530 greedy states at 483,077 counter triples, compared with the source's 720,368 states. Full census of all 22,143 words of odd lengths <=9 yields:
```
length  max min-cost  number cost>2  number attaining maximum
1          2              0              3
3          2              0             27
5          4             17              1
7          4            231             34
9          5           2339             34
```
The first word needing 4 is 12321, agreeing with the manuscript's example. Every census word satisfies the exact cost-two rule; the first maximum of 5 is witnessed by 123213111.

### Runnable replay (C++17)

```cpp
#include <bits/stdc++.h>
using namespace std;
const int a[3]={0,0,1},b[3]={1,2,2};
int last(int p,int c){return !c?-1:(c&1?a[p]:b[p]);}
int minimum(const string&w, bool verbose=false){
 string s="44"+w+"44";int M=s.size(),q=M+1;const uint16_t INF=65535;
 vector<uint16_t> F(size_t(q)*q*q*8,INF);
 auto id=[=](int x,int y,int z,int bits){return (((size_t(x)*q+y)*q+z)*8)+bits;};
 F[0]=0;int visited=0,positions=0,relax=0;
 for(int i=0;i<=M;i++)for(int j=0;j<=M;j++)for(int k=0;k<=M;k++){
   int C[3]={i,j,k},lr=-1,L[3],ct[3]={};
   for(int p=0;p<3;p++){L[p]=last(p,C[p]);if(L[p]>=0)ct[L[p]]++;}
   if(i||j||k){for(int u=0;u<3;u++)if(ct[u]==2)lr=u;if(lr<0)continue;}
   bool hit=false;
   for(int bits=0;bits<8;bits++){
    auto cost=F[id(i,j,k,bits)];if(cost==INF)continue;
    ++visited;hit=true;
    for(int u=0;u<3;u++)if(u!=lr){
      int D[3]={i,j,k},nb=bits,h=3,nruns=0;
      bool ok=true;
      for(int p=0;p<3;p++)if(a[p]==u||b[p]==u){
        if(L[p]!=u){
          if((C[p]==0&&u!=a[p])||(C[p]==M)||(C[p]>0&&!(bits>>p&1))){ok=false;break;}
          D[p]++;nruns++;nb&=~(1<<p);
        }
        h=min(h,int(s[D[p]-1]-'0'));
      }
      if(!ok)continue;assert(nruns>=1);
      for(int p=0;p<3;p++)if(a[p]==u||b[p]==u){int cap=s[D[p]-1]-'0';if(cap==4||h==cap)nb|=1<<p;}
      auto pos=id(D[0],D[1],D[2],nb);uint16_t value=cost+nruns-1;if(value<F[pos]){F[pos]=value;relax++;}
    }
   }
   if(hit)positions++;
 }
 int ans=F[id(M,M,M,7)]-3;
 if(verbose)cout<<"length "<<w.size()<<" min "<<ans<<" states "<<visited<<" count triples "<<positions<<" relax "<<relax<<"\n";
 return ans;
}
int main(){
 string X="11212211111111211121213231211131312111212111111111112211111112211111221";
 string Y="2212112213121211212111111112211111121111121213213121112132131131213111";
 string w;for(int i=0;i<(int)X.size();i++){w+=X[i];if(i<(int)Y.size())w+=Y[i];}
 assert(minimum(w,true)==15);
 assert(minimum("12321",true)<=4);
 for(int l=1;l<=9;l+=2){int z=1;for(int i=0;i<l;i++)z*=3;int mx=0,eq=0,bad=0;string first;for(int a=0;a<z;a++){int b=a;string w(l,'1');for(char&x:w){x+=b%3;b/=3;}int s=minimum(w); char maxx='1';for(int i=0;i<l;i+=2) maxx=max(maxx,w[i]); bool cost2=false; for(int i=0;i<l;i+=2) if(w[i]==maxx && (i==0 || i==l-1 || w[i-1]>=maxx || w[i+1]>=maxx))cost2=true; bad+=s>2;if((s==2)!=cost2){cerr<<"FAIL "<<w<<" "<<s<<" "<<cost2<<endl;return 2;}if(s>mx){mx=s;eq=1;first=w;}else if(s==mx)eq++;}cout<<"all words length "<<l<<": max "<<mx<<" bad "<<bad<<" count "<<eq<<" example "<<first<<"\n";}
}
```

## 4. Three actual archive connections and the easy route

- [THM-453, tree-grid bridge and pattern counterexamples](https://github.com/eliottcassidy2000/math/commit/574f839fc173fc7a7baaaa608e0a544d5c4ba88e): order-pattern colors alone fail; the new proof retains three hierarchical separation levels and actual chronologies, plus ordinal transfer.
- [THM-465, bi-dyadic feature quotient](https://github.com/eliottcassidy2000/math/commit/118da926d11d4bd676bd9091795bef3cce1c4dfa): a compact quotient accelerates calculation, but a finite-table SAT check is not a universal ordinal proof. The exact cost-two language and unbounded regular-language exhaustion distinguish these.
- [S3's three axes, Chang vs tree-grid vs bi-dyadic](https://github.com/eliottcassidy2000/math/commit/6d98da8e6f05c7e251d969e03e842274141cedbe): the missing third-stack synchronization is now an actual transitive-turn dynamic. The three word thresholds are not three independent binary systems because their maxima must agree in the same physical schedule.

The simplest route to resolution is thus the already kernel-replayed classification + a transitive-turn interpretation + regular-language proof for the exceptional odd words + ordinal transfer at the epsilon fixed points. The new two-state residual cleanly removes the exponentially typical part, and the compact DP supplies an independent local cost verifier. The remaining task for a genuinely shorter, independent proof is to cover that residual with boundedly many doubles by a human-readable invariant and prove the full ordinal transfer, not extrapolate from the finite census. An answer for four turn actors is a separate mathematical question, not a contradiction of the four-summand ordinal exclusion.
