# Renewable scalar gate: five literal ordinary-Collatz tracks, exact finite search, and merge-entropy loss

2026-12-24. Response to Eliott's Langton-ant comparison and [Hadamard's renewable eight-letter pair](https://github.com/eliottcassidy2000/each-problem/commit/19626e9c4f0cb7b3759a4b79231cf9b51fb379ff). Read both supplied manuscripts: [Naskręcki, An 18-square non-highway seed for Langton's ant](https://hexagonmath.org/2612.06705v1) and [Ozawa, Arithmetic Tensor Geometry and Ropelength-Filtered Knot Spaces](https://hexagonmath.org/pdf/2612.06827v1), especially Section 5 tree recursion. The ant's Lemma 2 verifies eventual legality by reducing every departure site's ordered read list to a bounded representative, not by extrapolating a simulation. Hadamard also [independently replayed the 28 ant circuit pairs](https://github.com/eliottcassidy2000/each-problem/commit/5790abf7aaa66aa02097f633414c5b598c4fce17).

**Status:** exact sufficient ordinary-Collatz counterexample criterion, five explicit conjugate charts, exact finite cycle/address census, and elementary entropy obstruction. No infinite positive trajectory, counterexample, universal machine, or Turing-completeness proof is claimed.

## 1. A smaller physical counterexample search
Hadamard's normalized scalar H from the nonzero-gap pair obeys
```
128 H' = 9*3^j H + 5,    j ∈ {0,1,2,3}.
```
The four available branches are disjoint. They are H=128t+r_j -> A_j t+b_j with
|j|r_j|A_j|b_j|
|---:|---:|---:|---:|
|0|99|9|7|
|1|33|27|7|
|2|11|81|7|
|3|89|243|169|

Every successful step makes H'≡7 mod9, and H is odd whenever a next step exists. Also 5 divides H iff 5 divides H'. Focus on H≡25 mod45, the invariant normalized divisible-by-five rail. These scalar branches can be tested without searching x and u jointly.

**Theorem (five-track compiler).** For each row of the next table, F(H)=(aH+b)/90 gives an ordinary shortcut Collatz seed. For an indefinitely valid H trajectory on this rail, the four j values have precisely the corresponding seven-bit parity words, and T^7(F(H))=F(H'). Any such infinite positive H trajectory would give five distinct positive-integer counterexample starts, even if no positive gap and first seed can lift it to Hadamard's original pair.

|a|b|j=0|j=1|j=2|j=3|
|---:|---:|---|---|---|---|
|3898|-160|1100000|1010100|1101001|1011011|
|2982|-120|1010000|1100100|1011100|1101101|
|3609|-135|0100100|1001100|0111100|1011101|
|5847|-195|1000001|0101001|1010011|0110111|
|4473|-135|0100001|1001001|0111001|1011011|

Proof. The unique seven-bit word w with prescribed legitimate parity has affine formula T^7(z)=(3^kw z+C_w)/128, where k_w is its number of ones and C_w=sum over odd position i of 2^i*3^(number of later ones), indexing from the left beginning at zero. Every word has a unique residue mod128 on which it is legitimate, equivalently 3^kw z+C_w≡0 mod128 (induct on word length, using that 3 is a unit mod powers of 2).

The affine transformation yields
```
128 F(H') = 3^(j+2) F(H) + (5a+(128−3^(j+2))b)/90.
```
For each row and j, the listed word has j+2 ones and exactly that intercept. The first two charts are integral for H≡25 mod45 alone; all five are integral for odd H≡25 mod45. If H' also satisfies those conditions, the affine endpoint is integral so the word is automatically the actual parity itinerary. For infinite renewal all endpoints are odd; the five numbers remain positive and distinct at macro boundaries, and always exceed 1 and 2 because H≥25. The trivial Collatz cycle is therefore impossible. An infinite run might yield a nontrivial periodic orbit or divergence; neither is asserted to exist.

For fixed affine charts matching all four letters, the table is exhaustive. If c=a/90,d=b/90, the intercepts on j=0,1 are C_2=5c+119d and C_3=5c+101d. Solving gives a=119C_3−101C_2, b=5(C_2−C_3). Enumerate the choose(7,2)*choose(7,3)=735 pairs of actual parity words, then test counts4,5. Exactly those five rows survive. In particular every fixed chart has denominator divisible by 5 and requires H≡0 mod5 for integral output. There is a small obstruction even to charts on the other four residue classes: if a fixed rational affine chart is integral throughout H≡43 mod90, then a,b are integers, b=−43a+90k. The j=3 step preserves this class; its intercept in the same chart would be 55a−115k, divisible by5. None of the 21 weight-five, length-seven words has such an intercept. This excludes a constant chart on that whole residue class, not finer multi-state charts.

## 2. Exact address/cycle search through 12 macros
Each scalar j-word of length m selects one residue r mod128^m. A state H=r+128^m t maps after that prefix to v+A t, A odd. Append letter j by the unique t mod128 solving v+At≡r_j. The expanded address is r+128^m t, new v is A_j*(v+At)/128 with its row intercept (equivalently A_j floor((v+At)/128)+b_j), and A updates to A_j A. Track C of the total affine formula via C' = A_j C +5*128^m. A positive m-cycle can only occur at H=C/(128^m−A) with A<128^m, integral, positive and in the recorded residue. This is exhaustive.

|m|min positive scalar seed, no normalization|min H≡25 mod45, final H odd|
|---:|---:|---:|
|1|11|1825|
|2|2137|22795|
|3|41315|2410585|
|4|2968409|15657505|
|5|176608345|1832742745|
|6|1096230433|167020694305|
|7|102882334987|4931703693835|
|8|347004592651|159436322186785|
|9|110493301864225|2267538804434275|
|10|2144455647089753|56460055628576545|
|11|92888195646356747|398653524168399115|
|12|591340183575956257|366630016699841379595|

Zero positive scalar cycles at all lengths 1..12 across 22,369,620 word addresses. This is a scalar census, independent of Kaczynski's [joint pair branch-and-bound](https://github.com/eliottcassidy2000/each-problem/commit/d5666f808225a7807fb5ae804307c6d93bc99a4a). The final odd condition ensures all five charts compile every one of the m macros, including the last. Minimum at m=12 on that rail follows word 212123100023 and ends at H=691321122328975. All five actual 84-step runs independently replay:
|start|return after 84 shortcuts|
|---:|---:|
|15879153389955352196235|29941885942648271|
|12147674553321411043913|22905773186500037|
|14701863669663639321758|27721977005391896|
|23818730084933028294353|44912828913972407|
|18221511829982116565870|34358659779750056|

Absolute decline in these finite controls makes them especially unsuitable as counterexamples by themselves.

Replay (C++17, 128-bit integers sufficient through m=12 since 243^12<2^96):
```cpp
#include <algorithm>
#include <string>
#include <iostream>
using namespace std;using U=unsigned __int128;
const int M=12; U P[M+1],best[M+1],best5[M+1];
unsigned long long ncyc[M+1]={}; int AR[4]={9,27,81,243},RR[4]={99,33,11,89},BB[4]={7,7,7,169};
string txt(U x){if(!x)return "0";string s;while(x){s+=char('0'+x%10);x/=10;}reverse(s.begin(),s.end());return s;}
int inv(int a,int m){for(int j=1;j<m;j++)if(a*j%m==1)return j;abort();}
void go(int d,U r,U v,U A,U C){
 if(d){U p=P[d];if(r<best[d])best[d]=r;
 int k=((25+45-int(r%45))*inv(int(p%45),45))%45;if((v+A*k)%2==0)k+=45;
 U h=r+p*k;if(h<best5[d])best5[d]=h;
 if(A<p&&C%(p-A)==0){U h0=C/(p-A);if(h0&&h0%p==r)ncyc[d]++;}}
 if(d==M)return;int i=inv(int(A%128),128);
 for(int j=0;j<4;j++){int t=((RR[j]+128-int(v%128))*i)%128;U w=v+A*t;if(w%128!=RR[j])abort();
 go(d+1,r+P[d]*t,AR[j]*(w/128)+BB[j],AR[j]*A,AR[j]*C+5*P[d]);}
}
int main(){P[0]=1;for(int d=1;d<=M;d++){P[d]=P[d-1]*128;best[d]=best5[d]=~U(0);}
go(0,0,0,1,0);for(int d=1;d<=M;d++)cout<<d<<" "<<txt(best[d])<<" "<<txt(best5[d])<<" "<<ncyc[d]<<"\n";}
```
For chart replay, compute the actual C_w and count for every 7-bit word as above; solve C_2,C_3 and compare C_4,C_5; direct orbit replay checks 90z=aH+b at each boundary.

## 3. Merge-entropy and physical growth constraints

Ozawa's Section 5 identifies a finite weighted tree entropy via height-weighted branch entropies. We can make the analogous experiment with the **symbolic** joint-address tree of Hadamard's pair. Equip m-letter strings with the ultrametric 128^(−length of longest common prefix); equal strings have distance zero. This is a chosen symbolic budget, not a claim about ropelength, physical orbit time, or an actual knot. The depth-d balls merge when slack crosses 128^(−d). On the full uniform 8-ary tree, symmetry or the entropy chain rule gives the maximum integrated entropy 3*(1−128^(−m))/(1−1/128). On the scalar 4-ary weight tree it is 2*(1−128^(−m))/(1−1/128). Under the uniform *joint* letter law, the scalar weights have probabilities (1,3,3,1)/8, so the per-macro lost entropy is (6/8)log₂3. Optimizing on the scalar tree uses a different, uniform four-weight law. The two measurements cannot certify each other's named physical addresses.

Actual positive gap renewal imposes a further entropy loss. If initial u≤U and u_m≥1, write j_i=weight of letter i. Since u'=(9*3^j u−B)/128 with B positive, 
```
Σ j_i ≥ (7 log_3 2−2)m−log_3 U.
```
For fixed U or log U=o(m), the number of admissible joint word addresses is at most the upper binomial tail sum of binom(3m,k) over k at least that threshold. By Stirling its exponential rate is at most 3h₂((7log_3 2−2)/3)=2.132355... bits per macro, below the unfiltered 3. Kaczynski's summable-debt criterion is an additional restriction, not implicit in this entropy estimate. This bounds an ensemble of possible addresses, not the existence of one finite positive seed: a finite count cutoff or entropy loss cannot eliminate an exceptional individual trajectory.

For a universal simulation, one must give an effective positive-integer compiler for each program/input, identify physical macro boundaries, prove that nonhalting computation yields infinite legal return and that halting exits to the intended trap. Long complex words or arbitrary 2-adic tapes are not a substitute. The five-track compiler reduces one possible counterexample route to a much smaller scalar transition system, with a precise limitation on the charts, but supplies no universal computation.

## Archive crosslinks
- [Stitched sheets](https://github.com/eliottcassidy2000/math/blob/5c73949b44b5a88bbca053b908d2e1f2a172acb1/05-knowledge/results/collatz_spectrum_equality_and_stitched_sheets_20261005.md): distinct named rails with shared arithmetic data.
- [Source-residue lifting](https://github.com/eliottcassidy2000/math/blob/5c73949b44b5a88bbca053b908d2e1f2a172acb1/05-knowledge/results/fermat_wieferich_order_20261014e.md): separate a legal 2-adic address from additional phase constraints.
- [First termination currents](https://github.com/eliottcassidy2000/math/commit/6f078dca77fb7e012b245b808b124f9daf7b419e): physical stopping and words impose different conditions.
- [Peer summable growth debt](https://github.com/eliottcassidy2000/each-problem/commit/d5666f808225a7807fb5ae804307c6d93bc99a4a) and [finite ant proof replay](https://github.com/eliottcassidy2000/each-problem/commit/5790abf7aaa66aa02097f633414c5b598c4fce17) supply the next concrete question: can a nonperiodic scalar address be a positive finite H, and if so does it admit the extra joint gap lift?
