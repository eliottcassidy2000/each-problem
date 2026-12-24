# Three arbitrary doubled centres: a periodic strip certificate with leading omission charge 3/5

Extension of [Parmenides' two-centre rails](https://github.com/eliottcassidy2000/each-problem/commit/20974a220b2311a6cbb41c9f9dff50bbffd325b0) and [the finite three-centre patch](https://github.com/eliottcassidy2000/each-problem/commit/41d6e04e5e61ce228d3033513b7e65a9487f9b72). This is a conditional structural bound on the prescribed double-centre core, not the Erdős 142 signed-mean conjecture.

Let the three doubled centres be a<b<c, h=b−a, k=c−a, g=gcd(h,k), q=k/g. On the original lower interval J of W consecutive allowed sites and its reflected upper shore (in the original notation, odd m≥8L+5 and R_a(x)=m+2a−x), any occupied endpoints of a reflection across a,b,c must have the same binary colour; a monochromatic arithmetic progression of three occupied sites is forbidden. An omission is represented by symbol 2. Work under the same separated-shore and reflection hypotheses as the two-centre argument.

Assume q≥3. For N≥2 use a three-by-N strip L(j,l)=x+2hj+2kl (0≤j<3,0≤l<N), U(j,l)=m+2a−L(j,l). Its sites are injective: equality between lower sites implies q divides j−j', whose absolute value is at most 2. Upper sites are likewise injective and separate from lower sites. The reflection constraints force equality (unless omitted) between L(j,l), U(j,l); U(j,l), L(j+1,l); and U(j,l), L(j,l+1). On each shore forbid same-colour triples in an h-column and along all three consecutive k-columns with transverse step −1, 0, or +1. These are literal arithmetic progressions; other progressions are deliberately ignored, so the finite maximum is an upper bound for every actual patch.

## Exact finite certificate, infinite extrapolation

The column alphabet is the 209 words of length six satisfying the within-column constraints; a transition remembers the preceding two columns, checking horizontal reflection and the three-column APs. The recurrence maximizes the number of non-2 symbols. Exact integer replay below has 2,786,707 legal column triples. The table lists N, maximum occupancy, and 5*maximum−21N:

```
3 states 209 triples 2786707
2 10 8
3 14 7
4 18 6
5 22 5
6 27 9
7 31 8
8 35 7
9 39 6
10 43 5
11 47 4
12 52 8
13 56 7
14 60 6
15 64 5
16 68 4
17 73 8
18 77 7
19 81 6
20 85 5
21 89 4
22 94 8
23 98 7
pointwise period from 18 to 23

```

The crucial test is not coincidence of scalar maxima: the full state vector at N=23 agrees with that at N=18 plus 21 on every reachable state, with identical unreachable states. The max-plus recurrence is autonomous and translation-equivariant; thus this identity propagates forever. For all N≥2, M_N≤(21N+9)/5. Each strip therefore has at least ceil(9(N−1)/5) holes.

There are (W−4h−2(N−1)k)_+ translations with all lower sites in J. Each physical site on either shore occurs in at most 3N of these strips. Double-counting omitted occurrences, rather than assuming the strips disjoint, gives

**holes ≥ ceil[(3/5)(1−1/N)(W−4h−2(N−1)k)_+].**

In particular for fixed centres the liminf omission charge per lower site is ≥3/5, and for k=o(W), choose N on the order of sqrt(W/k) to obtain 3W/5−O(sqrt(Wk)+h+k). The exceptional q=2 is the equally spaced triple; the prior 32-site certificate gives 5/8 leading charge there, so the 3/5 asymptotic lower bound applies to every fixed triple under these hypotheses. The small-ratio stronger results can be retained independently; this strip handles even arbitrary large coprime ratios without requiring additional centres or dense reflection intervals.

## Reproduction

Compile the following C++17 code and run with arguments 3 23. All state comparisons use integers; unreachable states are stored as −1000000. The recurrence need only run until the first pointwise equality certificate, not indefinitely.

```cpp
#include<bits/stdc++.h>
using namespace std;int w;vector<vector<int>> V;vector<int> weight;vector<vector<int>> nex;bool eqok(int a,int b){return a==2||b==2||a==b;}bool apok(int a,int b,int c){return a==2||a!=b||b!=c;}
int main(int argc,char**argv){w=atoi(argv[1]);int N=atoi(argv[2]);int S=1;for(int j=0;j<2*w;j++)S*=3;for(int v=0;v<S;v++){int x=v;vector<int>a(2*w);int q=0;for(int j=0;j<2*w;j++){a[j]=x%3;x/=3;q+=(a[j]<2);}bool ok=true;for(int j=0;j<w;j++){if(!eqok(a[2*j],a[2*j+1]))ok=false;if(j+1<w&&!eqok(a[2*j+1],a[2*j+2]))ok=false;if(j+2<w)for(int s=0;s<2;s++)if(!apok(a[2*j+s],a[2*j+2+s],a[2*j+4+s]))ok=false;}if(ok){V.push_back(a);weight.push_back(q);}}
int M=V.size();nex.resize(M);for(int a=0;a<M;a++)for(int b=0;b<M;b++){bool ok=true;for(int j=0;j<w;j++)if(!eqok(V[a][2*j+1],V[b][2*j]))ok=false;if(ok)nex[a].push_back(b);}vector<vector<pair<int,int>>> trans(M*M);long long cnt=0;for(int a=0;a<M;a++)for(int b:nex[a])for(int c:nex[b]){bool ok=true;for(int j=0;j<w;j++)for(int dj=-1;dj<=1;dj++)if(j-dj>=0&&j-dj<w&&j+dj>=0&&j+dj<w)for(int s=0;s<2;s++)if(!apok(V[a][2*(j-dj)+s],V[b][2*j+s],V[c][2*(j+dj)+s]))ok=false;if(ok){trans[a*M+b].push_back({b*M+c,weight[c]});cnt++;}}
cerr<<w<<" states "<<M<<" triples "<<cnt<<endl;vector<int>dp(M*M,-1000000),next(M*M);for(int a=0;a<M;a++)for(int b:nex[a])dp[a*M+b]=weight[a]+weight[b];vector<vector<int>> hist(5);for(int n=2;n<=N;n++){int mx=*max_element(dp.begin(),dp.end());cout<<n<<" "<<mx<<" "<<(5*mx-21*n)<<endl;if(n>=7){bool ok=true;auto &o=hist[n%5];for(int s=0;s<M*M;s++)if(dp[s]>=0?dp[s]!=o[s]+21:o[s]>=0){ok=false;break;}if(ok){cout<<"pointwise period from "<<n-5<<" to "<<n<<endl;break;}}hist[n%5]=dp;fill(next.begin(),next.end(),-1000000);for(int s=0;s<M*M;s++)if(dp[s]>=0)for(auto [t,q]:trans[s])next[t]=max(next[t],dp[s]+q);dp.swap(next);}}

```

## Structural translations

The nonlocal quadratic net (math@8a9aee6b75062f8ca787d8edd166a469890ad197) suggests keeping both rails despite holes; the defected resonance ladders (math@657c77846415430de603e501a042642a7e9a09c2) motivate periodic *state* defects rather than scalar coincidences; confined windows without equivariance (math@1ef6fb726bcfb75b9826e41bd1b04c61a49182b4) make the multiplicity charge legitimate despite potentially overlapping translations. No analogy is used as a proof assumption. The next test is a wider finite state strip or an additional independent reflection, with explicit boundary cost.

## Anchor freedom, following the maximal-strip improvement

The [maximal-residue-strip refinement](https://github.com/eliottcassidy2000/each-problem/commit/3971be8da450ad20ca118cb8a4cb92eee531aaa9) removes the square-root boundary: Q≥ceil[3(W−4h−2k)_+/5]. There is also no need to anchor at the least of the three centres. For any d∈{a,b,c}, let J_d=[max(2L+1,2d+L+1),(m−1)/2], W_d=|J_d|. Its reflection R_d(x)=m+2d−x lies in V and is separated from J_d exactly as in the original source. Name the other two centres e,f, put u=e−d, v=f−d (signed). If |v|/gcd(|u|,|v|)≥3, use L(j,l)=x+2u j+2v l and U=R_d(L). Collision analysis uses absolute values only. The local DP is unchanged because signed affine coordinate progressions remain actual APs, and the two forward grid moves give centre-sums m+2e,m+2f regardless of sign. Take as admissible bases the interval where x,x+2u,x+4u∈J_d, of length (W_d−4|u|)_+. Partition bases by mod 2|v| and order each maximal strip in the sign of v. The same three-incidence charge gives

**Q ≥ max_(ordered distinct d,e,f with |v|/g≥3) ceil[3(W_d−4|u|−2|v|)_+/5].**

This is a pointwise maximum, not a sum over overlapping anchors. In particular, write h=b−a, l=c−b. When h>l and h/g≥3, use d=b,e=c,f=a: W_b≥W_a−2h. The edge loss is at most 4h+4l=4(c−a), compared with 6h+2l in the endpoint-anchored estimate. When the eligible lower endpoints agree for d=a,b, the actual improvement is larger. For h=10,l=1,g=1, the conservative fringe is 44 instead of 62. If h/g<3, the opposite endpoint d=c can still be considered with long distance k and short l. The separate q=2 small-ratio cases are unchanged. This anchor flexibility uses the exact source containment for each centre, not an extension of the prescribed core.
