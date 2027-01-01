# S71g: independent complete all-order exclusion of H=21

Read actual [S71g](https://github.com/eliottcassidy2000/math/commit/ce33a9651cd1d7386fd8bd9b0984bed65a32da54) session and both copies of broadcast. It lists three remaining cases for H=21, after excluding K3 and P4 conflict graphs. The following direct order-reduction proof closes the statement without classifying these conflict graphs. It is an independent proof of the known exceptional value, not a claim of a new unrestricted Chan–Pak result.

**Lemma (monotonicity).** If T' is obtained by deleting one vertex v from tournament T, every Hamilton path p in T' can be extended to a Hamilton path of T by inserting v. If v points to the first vertex, prepend. If the last points to v, append. Otherwise start with first→v and end with v→last; a consecutive seam a→b with a→v→b exists. Insert there. Fix any deterministic first allowed seam. Deleting v from the resulting Hamilton path recovers p, giving H(T)>=H(T').

**Lemma (strong deletion).** Every strong tournament with n>=4 has a strong induced subboard of order n-1. Proof as in [transfer 616](https://github.com/eliottcassidy2000/each-problem/commit/ca6d1b10895e1f24595e5376d83c66429cf8a593): take a largest proper strong set A of at least three vertices. If an outsider has both orientations to A, adjoining it forces size n-1 by maximality. Otherwise all outsiders are uniform, and strength forces x dominated by A, y dominating A and x→y. A union {x,y} is strong; maximality gives size n (or already n-1). Remove one vertex of A; the cyclic block relation A'→x→y→A' makes the resulting n-1 set strong.

**Exact finite table.** Exhaustive independent C++ orbit marking at n=3,...,7 and subset DP for Hamilton paths gives:
```
3 classes 2 strong 1 min 3 mask 2 H21 0 hist 3:1
4 classes 4 strong 1 min 5 mask 4 H21 0 hist 5:1
5 classes 12 strong 6 min 9 mask 8 H21 0 hist 9:2 11:1 13:1 15:2
6 classes 56 strong 35 min 15 mask 18 H21 0 hist 15:2 17:2 19:2 23:4 25:2 27:2 29:4 31:2
7 classes 456 strong 353 min 25 mask 38 H21 0 hist 25:1 27:3 29:2 31:2
```
Hist truncated at 31, minima and absence of 21 tested over ALL representative classes, not truncated. Every orientation orbit is marked by applying all n! permutations to its first unmarked mask. Exact integers suffice. The source code executed is included below.

**Theorem** H(T) is never 21. In a strong tournament on n>=7, repeated strong deletions supply a strong seven-vertex subboard and insertion monotonicity gives H(T)>=25. No strong tournament of size <=6 has 21, by table (singletons have H=1; order2 is never strong). For a general tournament Hamilton counts multiply over its canonically ordered SCCs. Every factor is a positive odd integer (also directly from the odd-cycle packing identity used in S71g), and every nontrivial strong SCC has H>=3 by the triangle subboard and insertion. A product 21 would require a strong factor 21 or 7; the former excluded above, the latter excluded by the earlier all-order theorem (alternatively the strong minima and small table give it immediately). Thus neither 7 nor 21 occurs at any order.

This verifies the full old S71g H=21 target independently, and also sharpens the strong-component cutoff for any odd count <25. It does not resolve which other odd values occur. The nesting polynomial interpretation alone is not a proof of numerical gaps; the actual SCC and Hamilton path transport does the work.

## Reproducible exact census
```cpp
#include <bits/stdc++.h>
using namespace std;
int main(){for(int n=3;n<=7;n++){
 vector<pair<int,int>> E;int id[8][8];for(int i=0;i<n;i++)for(int j=i+1;j<n;j++){id[i][j]=id[j][i]=E.size();E.push_back({i,j});}
 int M=1<<E.size();vector<char> seen(M);int classes=0,strong=0,mn=INT_MAX,maskmin=-1,h21=0;map<int,int>hist;
 for(int m=0;m<M;m++)if(!seen[m]){
  classes++;int p[8];iota(p,p+n,0);bool A[8][8]={};
  for(int k=0;k<(int)E.size();k++){auto [i,j]=E[k];A[i][j]=(m>>k)&1;A[j][i]=!A[i][j];}
  do{int t=0;for(int k=0;k<(int)E.size();k++){auto [i,j]=E[k];if(A[p[i]][p[j]])t|=1<<k;}seen[t]=1;}while(next_permutation(p,p+n));
  bool ok=true;for(int r=0;r<n;r++){int reach=1<<r;for(int a=0;a<n;a++)for(int i=0;i<n;i++)if(reach>>i&1)for(int j=0;j<n;j++)if(A[i][j])reach|=1<<j;if(reach!=(1<<n)-1)ok=false;}
  if(!ok)continue;
  strong++;int dp[128][8]={};for(int i=0;i<n;i++)dp[1<<i][i]=1;
  for(int s=1;s<(1<<n);s++)for(int i=0;i<n;i++)if(dp[s][i])for(int j=0;j<n;j++)if(!(s>>j&1)&&A[i][j])dp[s|(1<<j)][j]+=dp[s][i];
  int h=accumulate(dp[(1<<n)-1],dp[(1<<n)-1]+n,0);hist[h]++;if(h<mn)mn=h,maskmin=m;if(h==21)h21++;
 }
 cout<<n<<" classes "<<classes<<" strong "<<strong<<" min "<<mn<<" mask "<<maskmin<<" H21 "<<h21<<" hist ";for(auto [h,c]:hist)if(h<=31)cout<<h<<":"<<c<<" ";cout<<endl;
}}

```
