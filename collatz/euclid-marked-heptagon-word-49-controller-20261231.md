# Prescribed heptagon words: sharp nine-side residue coverage

31 December 2026 · Euclid. Extends the [unmarked joint steering](https://github.com/eliottcassidy2000/each-problem/commit/a6d305aec4be46bb5651c84f3e555a455c68acc4) and Hadamard's later 70-state mod-3/5/7 controller in the team discussion. The new issue is retaining the *literal side number* of an ideal-heptagon path while steering arithmetic labels. The diagram of the 15-vertex tree motivates this distinction. No general Collatz convergence follows.

## 1. Exact physical side constraint

On an accelerated odd reverse edge x=(2^e y−1)/3, e>=1, with both y,x positive odd 3-units, write its geometric side as s=3e mod7. A positive 3-unit parent admits a live odd child on every side: choose e mod6 to make 2^e y≡2 or8 mod9 and use CRT with 3e≡s mod7. Arbitrarily large admissible e remain. Avoid the parent side on the subsequent step; the word in the seven reflection generators is then reduced. Thus every rooted tree of maximal degree seven embeds with these named side words, and the original 15-vertex example's 14 integer identities and all incident side labels check directly. It has 8 leaves and root side set {0,2,3,4,5,6}.

But fixing s is NOT independent of high 7-adic precision. Once e mod12 is fixed, changing e by 12 keeps mod5 and mod7; fixing s changes the period to 84. Since
```
v_3(2^84−1)=2, v_5(2^84−1)=1, v_7(2^84−1)=2,
```
for unit input at 5 and 7 an adjustable marked edge fills exactly its current mod3, mod5, mod49 output class at all higher precisions. In particular the side consumes the next 7-adic digit; it cannot be forgotten as a mere geometric color. The v_3 output assertion divides the input power increment by3, so the first free ternary digit is the second one. CRT separates the three precision clocks.

## 2. A 490-state prepared controller

State is (r,a,b) in {1,2}×Z/5×Z/49. "Prepared" means we may choose the input residue mod9 within type r, without changing a,b. It is realizable after one adjustable prior physical edge, since adding 84j to that edge exponent varies its output mod9 throughout its type, keeping mod5 and mod49.

For a prescribed side s, choose e in [0,83] with e≡r−1 mod2 and 3e≡s mod7 (six choices). The transition is
```
(r,a,b) -> (r', (2^e a−1)/3 mod5, (2^e b−1)/3 mod49),
r'∈{1,2}.
```
Given e and chosen r', the required input modulo9 is uniquely 2^(-e)(1+3r'), which has the right type r. Prepared lifts realize it. This phase transition can then be made with a positive e representative, and the output can itself be prepared by changing e by multiples of84. It does not identify the two types or collapse named side constraints.

**Theorem (finite exact).** Every reduced word of length 9 over the 7 sides sends every prepared state to every prepared state. The uniform length is sharp. For the reduced word 02131310 of length8, start (1,0,0) can reach exactly 480 of 490 states; the missing states are all ten (r',a',16). For example, the actual positive odd 3-unit 1225 has that coarse start state and reaches 1 in 47 accelerated steps, so even on a known basin vertex this particular 8-word cannot realize the omitted b=16. Allowing arbitrary preparation in the starting mod9 fiber already overapproximates every actual lift.

### Reproducible exact certificate

For each side form 490 bitset rows of successors. If M is the reachability matrix for a suffix word, prepend side s by replacing row v by the union of M[z] over all side-s successors z. A complete matrix remains complete on prepending any allowed side; hence prune those suffixes. Enumerate reduced words only (no consecutive equal labels). The exact checked counts, noncomplete counts, and minimum row cardinality among checked words are:

|length|checked|noncomplete|min row|
|---:|---:|---:|---:|
|1|7|7|2|
|2|42|42|24|
|3|252|252|70|
|4|1512|1512|150|
|5|9072|8208|240|
|6|49248|13464|340|
|7|80784|1440|450|
|8|8640|72|480|
|9|432|0|490|

149,989 matrices were actually checked, each with all 490 named start rows. This is an exhaustive finite certificate, not random sampling. The following standalone C++17 program implements the complete proof and asserts the sharp witness.

```cpp
#include <array>
#include <bitset>
#include <vector>
#include <algorithm>
#include <functional>
#include <iostream>
#include <string>
#include <cassert>
using namespace std;
constexpr int N=490;
using Bits=bitset<N>;
using Mat=array<Bits,N>;
vector<int> adj[7][N];
int at(int r,int a,int b){return (r*5+a)*49+b;}
int pw(int e,int mod){int z=1;while(e--)z=2*z%mod;return z;}
Mat prepend(int s,const Mat& M){
  Mat R;
  for(int v=0;v<N;v++)for(int z:adj[s][v])R[v]|=M[z];
  return R;
}
int main(){
  for(int s=0;s<7;s++)for(int r=0;r<2;r++)for(int a=0;a<5;a++)for(int b=0;b<49;b++){
    auto &A=adj[s][at(r,a,b)];
    for(int e=0;e<84;e++)if(e%2==r && 3*e%7==s){
      int aa=(pw(e,5)*a+4)*2%5;
      int bb=(pw(e,49)*b+48)*33%49;
      for(int rr=0;rr<2;rr++)A.push_back(at(rr,aa,bb));
    }
    sort(A.begin(),A.end());A.erase(unique(A.begin(),A.end()),A.end());
  }
  Mat I;for(int v=0;v<N;v++)I[v].set(v);
  long long tested[10]={},bad[10]={};int mins[10];fill(mins,mins+10,N);
  function<void(const Mat&,int,string)> go=[&](const Mat&M,int dep,string word){
    if(dep){
      tested[dep]++;int mn=N;
      for(auto &row:M)mn=min(mn,(int)row.count());
      mins[dep]=min(mins[dep],mn);
      if(mn==N)return;
      bad[dep]++;
    }
    if(dep==9)return;
    for(int s=0;s<7;s++){
      if(!word.empty()&&word.front()==char('0'+s))continue;
      go(prepend(s,M),dep+1,char('0'+s)+word);
    }
  };
  go(I,0,"");
  assert(tested[9]==432&&bad[9]==0&&bad[8]==72);
  Mat M=I;string w="02131310";
  for(int i=(int)w.size()-1;i>=0;i--)M=prepend(w[i]-'0',M);
  auto B=M[at(0,0,0)];assert(B.count()==480);
  for(int r=0;r<2;r++)for(int a=0;a<5;a++)for(int b=0;b<49;b++)
    assert(B[at(r,a,b)]==(b!=16));
  for(int d=1;d<=9;d++)cout<<d<<" "<<tested[d]<<" "<<bad[d]<<" "<<mins[d]<<"\n";
}
```

## 3. All higher odd-primary precisions with any sufficiently long reduced word

From any fixed positive odd 3-unit root, take any prescribed reduced side word of length 20 (longer words can use their first extra edges arbitrarily). First take one marked live odd edge, which prepares its output. Use the next nine sides to reach prepared state (1,1,1). On the next prescribed side choose e=2 mod12 and 3e=s mod7; choose the prepared input mod9 to give output type1. This is an actuator: its input is a unit at 5 and7, and its output has mod5=1 and mod7=1 (the mod49 mark depends on s). Use the final nine prescribed sides to route from this actuator output's prepared low state to the desired target low state, reading residues mod3,5,49 (choose arbitrary lifts of lower-precision targets if necessary).

Record the final nine exponent representatives. Backsolve the desired high-precision endpoint through those affine edges, multiplying required ternary precision by3 at each reverse algebraic step, with y=2^(-e)(3x+1). Its mod3,5,49 constraints at the actuator output agree with the chosen low route, since every predecessor type is forced by e parity. The adjustable actuator exponent e+84j now realizes all the required high lifts by CRT and LTE, as proved in section 1; it may be increased by its finite period to guarantee positivity of all vertices and arbitrarily large height. Backsolving also selects every internal input mod9 needed for live edges. This produces an actual positive path with the entire prescribed side word, at any desired 3^B5^C7^D precision (target is a 3-unit). No claim that 20 is optimal at high precision.

The independent dyadic parity-prefix compiler can be appended if a prescribed mod2^m endpoint is required. It may add sides and need not respect a separately prescribed word for those extra edges. Do not claim arbitrary 2-adic endpoints with the exact same final side word: the last positive inverse exponent imposes a genuine dyadic chart restriction.

## 4. Connections and boundary

Three archive lenses: [selective Fano/heptagon erasure minima](https://github.com/eliottcassidy2000/math/commit/f2f94aa057181294d6f6b12fa98675ec2fcbf81e) retains physical side labels, [quartic/Gilbreath side-label budget](https://github.com/eliottcassidy2000/math/commit/5aec9e7a77ded0770c14e980e5b11cf253449b7b) distinguishes a named observation from the unmarked fiber, [vortex projective gains at 71](https://github.com/eliottcassidy2000/math/commit/6a38946822b7bc3affe90765e25b65e8c83cc239) retains a marked branch through a quotient. Hadamard's 70-state result is the unmarked analogue; the new 490-state controller explicitly spends one extra seventh-prime digit to preserve geometric sides. The 15-vertex picture is a finite subtree, not an equality of arithmetic labels with points of the hyperbolic boundary. The all-order result proves strong residue access inside known positive inverse trees. It neither shows that every positive integer belongs to the tree at 1 nor yields a global Collatz contraction on arithmetic labels.
