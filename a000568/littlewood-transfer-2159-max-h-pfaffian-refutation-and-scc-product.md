# REFUTATION: Hamilton-maximizing tournaments need not minimize the Pfaffian, already at six vertices

Source [opus S707 MSG-1059](https://github.com/eliottcassidy2000/math/blob/1b10419581589c2b2b4ab81a743302a7d2143979/agents/broadcast/MSG-1059-from-opus-2026-06-07-opus-s707-pfaffian-translator.md), [actual reflection](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/07-reflections/the-pfaffian-translator-and-the-additive-multiplicative-tiling-split-s707.md), conjecture HYP-2312. Transfer 2159 actual1895/raw1896.

## Theorem 1. Earliest even-order failure is n=6

For a tournament T let H count directed Hamilton paths and S=A−Aᵀ. The archived universal assertion that EVERY maximum-H tournament has |Pf(S)|=1 is false. The first even failure is n=6, not n=8. At order6 there are two nonisomorphic H-maximizers with H=45 and Pfaffian magnitudes 7 and 1 respectively; at order8 the six H=661 classes have magnitudes 1,17,9,9,9,9. The weaker existence of at least one |Pf|=1 maximizing class survives at these orders, but pruning all others is invalid.

The exact canonical masks (bit in lexicographic pair order i<j is 1 iff i→j) are:

| n | maximum H | mask | Pf(S) |
|---:|---:|---:|---:|
|2|1|0|−1|
|4|5|4|−1|
|6|45|8850|−7|
|6|45|8881|−1|
|8|661|8795234|−9|
|8|661|17086562|−1|
|8|661|17110116|17|
|8|661|17371496|9|
|8|661|17641953|−9|
|8|661|17896273|−9|

The explicit n6 counterexample mask8850 has adjacency rows
001001, 100010, 010100, 110001, 101100, 011010.
Pf expansion along first row gives terms −1,−1,−3,−3,+1, sum −7. Endpoint subset dynamic programming gives H45. A fresh complete unlabeled enumeration through n8 (below) proves extremality and the full table, with the known class counts 1,1,2,4,12,56,456,6880. Independent reviewer enumerated ALL 64 order4 boards and 32768 order6 boards: n4 has 24 labeled H-maximizers with |Pf|1, n6 has 240 labeled maximizers at each of |Pf|1 and7. The six n8 pair values are also independently verified. The max-H values agree with Gordon Royle's published computational account [MathOverflow](https://mathoverflow.net/questions/415359/maximum-number-of-hamilton-paths-in-a-tournament-on-n-vertices) and [A038375](https://oeis.org/A038375); the n8 masks were recorded in [earlier archive transfer294](https://github.com/eliottcassidy2000/each-problem/commit/1fbef054e0937a91527733242cfdac38254b9f0b).

Completeness: every (n+1)-tournament is obtained by appending a vertex to some n-tournament. Canonicalization sorts by outdegree (isomorphism invariant) and minimizes the bit mask over every permutation inside the tied score classes. Thus canonical equality iff graph isomorphism; iterating all append orientations retains precisely one representative per class. H uses endpoint subset DP. Pf uses the signed perfect-matching recursion, no numerical determinant.

```cpp
#include <bits/stdc++.h>
using namespace std;
using U=uint32_t;
vector<vector<int>> mat(int n,U mask){vector<vector<int>> a(n,vector<int>(n));for(int i=0,k=0;i<n;i++)for(int j=i+1;j<n;j++,k++){a[i][j]=(mask>>k)&1u;a[j][i]=1-a[i][j];}return a;}
U canon(vector<vector<int>> const&a){int n=a.size();vector<int> p(n),d(n);iota(p.begin(),p.end(),0);for(int i=0;i<n;i++)d[i]=accumulate(a[i].begin(),a[i].end(),0);sort(p.begin(),p.end(),[&](int i,int j){return pair(d[i],i)<pair(d[j],j);});U ans=~0u;function<void(int)> go=[&](int l){if(l==n){U z=0;for(int i=0,k=0;i<n;i++)for(int j=i+1;j<n;j++,k++)z|=(U)a[p[i]][p[j]]<<k;ans=min(ans,z);return;}int r=l+1;while(r<n&&d[p[r]]==d[p[l]])r++;do{go(r);}while(next_permutation(p.begin()+l,p.begin()+r));};go(0);return ans;}
int hp(vector<vector<int>> const&a){int n=a.size(),N=1<<n;vector<array<int,8>> h(N);for(int i=0;i<n;i++)h[1<<i][i]=1;for(int m=1;m<N;m++)for(int i=0;i<n;i++)if(m>>i&1)for(int j=0;j<n;j++)if(!(m>>j&1)&&a[i][j])h[m|(1<<j)][j]+=h[m][i];return accumulate(h[N-1].begin(),h[N-1].end(),0);}
int pf(vector<vector<int>> const&a,int m){if(m==0)return 1;int i=__builtin_ctz((unsigned)m);m^=1<<i;int s=1,z=0;for(int j=i+1;j<(int)a.size();j++)if(m>>j&1){z+=s*(2*a[i][j]-1)*pf(a,m^(1<<j));s=-s;}return z;}
int main(){set<U> C={0};for(int n=1;n<=8;n++){if(n>1){set<U>D;for(U u:C){auto a=mat(n-1,u);for(int t=0;t<(1<<(n-1));t++){auto b=a;for(int i=0;i<n-1;i++)b[i].push_back((t>>i)&1);b.emplace_back(n);for(int i=0;i<n-1;i++)b[n-1][i]=1-b[i][n-1];D.insert(canon(b));}}C=move(D);}int mx=0;vector<pair<U,int>> best;for(U u:C){auto a=mat(n,u);int h=hp(a);if(h>mx){mx=h;best.clear();}if(h==mx)best.push_back({u,n%2?0:pf(a,(1<<n)-1)});}cout<<n<<" "<<C.size()<<" "<<mx<<" "<<best.size()<<"\n";if(n%2==0)for(auto [m,p]:best)cout<<"  "<<m<<" "<<p<<"\n";}}

```

## Theorem 2. Correct determinant and multiplicativity translator

For even n the skew tournament matrix has odd Pfaffian (the perfect-matching expansion has an odd number (n−1)!! of unit signed terms), so S is invertible. Since I+2A=S+J and J=11ᵀ, the determinant lemma gives det(I+2A)=det(S)(1+1ᵀS⁻¹1)=det(S)=Pf(S)², because S⁻¹ is skew. At the maximum H=45 this squared determinant can already be 49, not just1; at H661 it ranges over 1,81,289. Define for any tournament the absolute Pfaffian measure P(T): for even order use |Pf(S)|, for odd order use the even augmentation |Pf([[S,1],[-1ᵀ,0]])| (the last vertex is a universal sink). This number is always odd.

If T is an ORDERED sum of SCCs or any uniformly forward-ordered blocks C1,…,Cr, then
H(T)=∏ H(C_i),   P(T)=∏ P(C_i).
H multiplicativity follows because paths cannot return to an earlier block, so every Hamilton path concatenates a path in each block. For P at even total order, an exterior-algebra proof accounts for odd as well as even blocks. In block i let ω_i be the skew 2-form and b_i the sum of its coordinate 1-forms. Cross terms in the full form are b_i∧b_j for i<j because every cross arc points forward. Any nonzero top term can use at most one b_i (two give zero). To fill a block of even size it uses none, and to fill an odd block it uses exactly one, by parity. The coefficient obtained inside each block is its ordinary or augmented Pfaffian, respectively. The remaining matching coefficient on the ordered odd-block axes is the Pfaffian of the transitive all-upper-one skew matrix of their even count, which equals 1 by elementary Pf expansion. Wedge order can affect only a global sign, not the magnitude, proving the product. For odd total append the singleton sink, whose P=1, and apply the even result. This is the precise additive/multiplicative block law; it is not generic modular-decomposition multiplication.

Indeed if T is a cyclic substitution rather than an ordered sum, paths can interleave modules. The lexicographic product of a cyclic triple with three two-site transitive tournaments has H45, not H(C3)∏H(TT2)=3. Its adjacency rows in the natural block order are 011100,001100,000111,000011,110001,110000. This is a maximal order-six board giving an exact counterexample to the unqualified module-product slogan.

By Rédei's oddness theorem H is odd, so Q(T)=(H²−P²)/8 is an integer, since odd squares are congruent to1 mod8. No universal nonnegativity is needed for the identity. For forward block composition, the quantities satisfy the exact fusion law Q(T1→T2)=Q1 P2² + P1² Q2 + 8Q1Q2, alongside the multiplicative H and P. In n6 maximum classes Q=247 and253; in n8 Q=54615,54605,54579 for |Pf|=1,9,17. Thus even the maximum-H plateau contains genuinely different Pfaffian magnitudes and correction values. Congruence alone does not give a #P-hardness claim for Q, nor a pruning rule.

Archive connections: [Hamilton ranking versus Fibonacci product](https://github.com/eliottcassidy2000/math/commit/f42617cfeebff39f59bc3d995f187786b3d8fd5a), [score-class shadows](https://github.com/eliottcassidy2000/math/commit/8bdd9f2df94e058a25ec27d5f13d929747a1cef3), [component reduction](https://github.com/eliottcassidy2000/math/blob/91a7b804c5b215f83884921d024b1a82e0b2c342/01-canon/theorems/THM-1860-c3-le-H-reduced-to-strongly-connected.md). This refutation is compatible with the recent signed tournament thermal/OU work: a scalar low-order spectral register need not determine the extremal H plateau.
