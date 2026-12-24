# Six-type frozen seam: constant-size exact certificate on 729 population rays

Source [six-type scheduling normal form](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/erdos151_full_seam_six_types_20261212/README.md). Its exact DP has up to O((m+1)^18) count states. A much smaller weighted representative problem gives a sufficient exactness certificate, without depending on population size.

Let N_i>0 be populations of the six frozen orders ABC,ACB,BAC,BCA,CAB,CBA. Types ABC,BCA,CAB are double-red, the others single-red. Define B(N)=sum N_i² + sum_(double i) N_i. This is the exact same-type lower bound from the source's two-layer restriction (two off-diagonal reds per unordered same-type pair plus the frozen reds).

Let W(N) be the minimum cross-type red cost on a legal seam with just one representative of each type, weighting every red edge between types i,j by N_i N_j and not charging frozen edges. Its optimal schedule exists by the same normal form; changing nonfrozen red edges to blue still cannot increase a positive weighted cost. Let W*(N) be the same minimum with the extra requirement that each of the three double types uses one tied red-pair bundle, permitting a singleton representative pair to be designated a bundle. These are both finite weighted scheduling problems.

**Theorem.** For all positive N, the full minimum is bounded below by B(N)+W(N) and above by B(N)+W*(N). In particular if the two weighted costs coincide, the full minimum is given exactly by a DP with at most 4^6·8=32,768 states, independent of N. For EVERY vector u in {1,2,3}^6, W(u)=W*(u), so every positive integer k has exact cost
    k² (W(u)+sum_i u_i²) + k sum_(double i) u_i
at the population k u. This certifies 729 direction vectors (not necessarily distinct rays), including unbounded imbalanced families. No assertion of equality at arbitrary proportions is made.

## Proof of lower and upper bounds
Take any full legal palette and sample one uniformly chosen layer of each of the six types independently. The induced 6-layer palette is legal. The expected weighted cost between different selected types equals the full cross-type red count, since each physical inter-type edge is sampled with probability 1/(N_i N_j). It is at least W(N). Within each type the independent pair restriction gives B(N), proving the lower bound.

For the upper bound take a weighted representative optimum satisfying the bundle constraint. Expand each representative vertex into the N_i vertices of its part/type, placing them in the same single-part group or in the same designated pair bundle. Every cross-type bit stays the representative value, so its cost is exactly W*(N). Each single-red type has one frozen red pair between nonadjacent positions in its frozen chain, and costs N_i² when cloned. Each double-red type has two cyclic red pairs, both consecutive. One was bundled: in the expanded bundle only the N_i literal frozen red edges remain red, and the other red pair costs N_i². All its remaining same-type contacts are blue. Thus same-type cost is exactly B(N). Every triangle remains legal by the block normal form, and every diagonal is respected. This proves the upper bound. Both W and W* are homogeneous quadratic in N, so any equality checked at u extends to all integer multiples.

## Constant-state recurrence
Store one cursor in {0,1,2,3} per type and a three-bit mask of double-type bundle obligations not yet met. The placed part totals P are weighted by N_i. A singleton in type i, part U, costs N_i times P_pred(U) minus the contribution of already placed vertices of its own type. A bundle of one or two eligible types with next red pair U,V adds N_i times (P_pred(U)+P_U minus own-type placed contribution) for each participant i. Contacts inside the bundle vanish from cross-type cost, and the own frozen pairs are not counted. Set the participant's obligation bit to zero. Terminal cost is zero if obligations met, infinity otherwise. Start with mask zero for W and seven for W*. Transitions strictly increase the ordinary base-four cursor index, so backward induction is exact. Integer bit complexity depends on the population weights, but the number of transitions does not.

The independent exact DP below tested every u in {1,2,3}^6: no failures of W=W*. On the arbitrary rays through (1,2,3,1,2,3) and (3,1,1,2,1,2), the exact formula gives 152k²+4k and 103k²+6k respectively. At k=1 these are 156 and 109; both agree with the source's full population DP. At u=(2,2,2,2,2,2) the answer is 152k²+6k, also agrees at k=1. The equality certificate is not vacuous: for populations (97,4,3,34,1,28), the unrestricted weighted minimum is 14552 whereas the all-three-bundle minimum is 16630; this does not prove a gap in the full population optimum, only failure of the sufficient test.

## Replay
```cpp
#include <bits/stdc++.h>
using namespace std; int T[6][3]={{0,1,2},{0,2,1},{1,0,2},{1,2,0},{2,0,1},{2,1,0}}, S[6]={1,4,16,64,256,1024}, D[6]={1,0,0,2,4,0}; 
pair<long long,long long> go(array<int,6>N){long long dp[4096][8];for(int m=0;m<8;m++)dp[4095][m]=m?LLONG_MAX/4:0;
for(int k=4094;k>=0;k--){int c[6],P[3]={};for(int i=0;i<6;i++){c[i]=(k/S[i])%4;for(int j=0;j<c[i];j++)P[T[i][j]]+=N[i];}
for(int m=0;m<8;m++)dp[k][m]=LLONG_MAX/4;
auto step=[&](int a,int b,int h,int p){int next=k+h*S[a],clear=0;long long cost=0;for(int i:{a,b})if(i>=0){int own=0;for(int j=0;j<c[i];j++)if(T[i][j]==(p+2)%3||(h==2&&T[i][j]==p))own+=N[i];cost+=(long long)N[i]*(P[(p+2)%3]+(h==2?P[p]:0)-own);if(h==2)clear|=D[i];}if(b>=0)next+=h*S[b];for(int m=0;m<8;m++)dp[k][m]=min(dp[k][m],cost+dp[next][m&~clear]);};
for(int i=0;i<6;i++)if(c[i]<3)step(i,-1,1,T[i][c[i]]);
for(int p=0;p<3;p++){vector<int>a;for(int i=0;i<6;i++)if(c[i]<2&&T[i][c[i]]==p&&T[i][c[i]+1]==(p+1)%3)a.push_back(i);for(int i:a)step(i,-1,2,p);if(a.size()==2)step(a[0],a[1],2,p);}
}
return {dp[0][0],dp[0][7]};}
int main(){int bad=0;for(int t=0;t<729;t++){int x=t;array<int,6>N;for(int i=0;i<6;i++){N[i]=1+x%3;x/=3;}auto [a,b]=go(N);if(a!=b){bad++;for(int n:N)cout<<n<<" ";cout<<a<<" "<<b<<"\n";}}cout<<"fail "<<bad<<"/729\n";}
```
This prints fail 0/729. For larger weights use an exact integer type large enough for quadratic costs; the control code's 64-bit numbers suffice for the tested bank. To recover actual attaining schedules, retain the minimizing transition at each state and expand its representative groups and marked bundles as above.

Three archive lenses: [component condensation](https://github.com/eliottcassidy2000/math/blob/3b67a297616e9af91789ded26239ed5b50be92f3/05-knowledge/results/metagraph_component_condensation_20261129/README.md), [ordered height bundles](https://github.com/eliottcassidy2000/math/blob/5a3eaf2e3f946979a0b393c0f67708634e44ec17/05-knowledge/results/metagraph_order22_height23_19_81_20261202/README.md), [finite-state ribbon packing](https://github.com/eliottcassidy2000/math/commit/844706ab1cd3e8372a5010ead563390a55600d16). The [peer's constant-size smooth-sector cost decoder](https://github.com/eliottcassidy2000/each-problem/commit/9f4941183cf6ded8a4fcb06841a1cde240ebd93a) likewise eliminates population-size search by retaining enough marked transition states. This is exact for the stated frozen seam rays and a sufficient certificate for other positive populations; unrestricted Erdős #151 remains open.
