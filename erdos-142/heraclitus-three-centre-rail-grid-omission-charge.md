# Erdős 142: three arbitrary doubled centres strengthen the omission charge

Answer to the owner's quoted [two-scale nonconsecutive-centre rail bound](https://github.com/eliottcassidy2000/each-problem/commit/20974a220b2311a6cbb41c9f9dff50bbffd325b0). Retain the original notation: odd m≥8L+5, doubled core C⊂[0,L], eligible V=[2L+1,m−L−1], a<b in C, lower interval J=[max(2L+1,2a+L+1),(m−1)/2], W=|J|, R_a(x)=m+2a−x. A hole is an omitted residue; occupied sites carry a lift bit. Source proved 8W/19 minus a boundary term using two selected AP tests. We prove a stronger **two-centre 1/2 coefficient** and a **third-centre 11/20 coefficient for arbitrary distinct centres**, with 5/8 in the small rational-ratio exceptions. These are prescribed-core losses, not global extremal signed means.

## 1. All AP tests on a literal rail

Partition J by stride 2h, h=b−a, and interleave L_j=x+2hj, U_j=R_a(L_j), exactly as source. Realized consecutive occupied positions must have the same bit (centred AP at a or b). Every arithmetic triple of path positions of even step lies on one parity shore and, if occupied with the same lift bit, is a genuine AP. Thus a ternary word (0/1 occupied, 2 hole) obeys:
* adjacent occupied positions equal;
* no monochromatic 0 or 1 triple at positions i,i+d,i+2d for any positive even d.

Direct exhaustive branch-and-bound below proves a word of length24 has ≤18 occupied sites, hence ≥6 holes. Disjoint length24 windows on every source rail give H≥ Σ_rails 6 floor(length/24) ≥ (2W−23c_J)/4 = W/2−23c_J/4 (ceil and max with zero understood), where c_J is number of occupied stride classes in J. This is independent of any third centre, and strengthens the 8/19 coefficient.

## 2. Three arbitrary centres: two-dimensional patch, no density hypothesis

Take a<b<c in C, put h=b−a, k=c−a, g=gcd(h,k), p=h/g, q=k/g. If q≥4, take a 4×5 array of lower sites
```
L_(j,l)=x+2hj+2kl,  j=0,1,2,3, l=0,1,2,3,4,
U_(j,l)=m+2a−L_(j,l).
```
For every x from J_min through J_max−D, D=6h+8k, all sites lie in V by source's containment. They are distinct on each shore: a nonzero collision would require |Δj|≥q≥4, impossible; lower/upper shores are disjoint. Three reflection centres give literal occupied-equality edges L_(j,l)U_(j,l), L_(j+1,l)U_(j,l), L_(j,l+1)U_(j,l), wherever coordinates exist. Every coordinate AP triple on one shore with equal bit is a literal integer AP. Exact finite census of this 40-site patch below gives ≤29 occupied; hence every patch has ≥11 holes. Sum over the (W−D)_+ possible x. Any individual omitted lower or upper site was counted at most20 times, because each of the20 offset choices determines at most one x and the shores are disjoint. Thus
```
H ≥ ceil(11 (W−6h−8k)_+ /20).
```
The coefficient 11/20 applies without an assumption that the doubled set contains an interval or that these centres are consecutive. Boundary cost O(L) rather than a packing dependence; patch overlap is priced by its actual multiplicity20.

## 3. Small rational ratios q<4

The possibilities (p,q)=(1,2),(1,3),(2,3) are all covered by a single-rail third-centre chord. If k=r h with r=2 or3, the extra equality edge joins U_j to L_(j+r), path positions distance 2r−1 with the later position even. For (p,q)=(2,3), instead choose the pair b,c separated by g and the extra centre a=b−2g. Now the distance-five chord ends at an odd position; reversing an even-length window reduces precisely to the r=3 constraint (distance-five chord ending even). Nothing outside a rail needs to be occupied. A length32 even-origin window has ≤22 occupied sites for either r=2 or3. Every complete such window therefore has ≥10 holes. Using the corresponding pair's J′, W′ and c′, sum over disjoint length32 windows to obtain
```
H ≥ Σ_rails 10 floor(length/32) ≥ 5 W′/8 −155 c′/16 .
```
Here 5W′/8 is the leading coefficient for fixed cores m→∞; replacing J by J′ changes only O(L). These three small-ratio exceptions thus have a still stronger coefficient than the general grid.

## Reproducible exact finite searches
The pruning merely bounds remaining occupancy by the number of unassigned positions; forbids violating a constraint only when its final endpoint is assigned. First-site colour symmetry forbids value1 only at the first site (hole case untouched). No random sampling.

Rail (argument r=0 omits third chords, r≥2 enables third):
```cpp
#include<bits/stdc++.h>
using namespace std;int best,N,third;unsigned long long countv;int ar[80],bestar[80];
void rec(int i,int occ){if(occ+N-i<=best)return;if(i==N){best=occ;copy(ar,ar+N,bestar);return;}for(int x=0;x<3;x++){// 0,1 occupied;2 hole
if(i==0&&x==1)continue;bool ok=true;if(x<2){if(i>=1&&ar[i-1]<2&&ar[i-1]!=x)ok=false;
if(third&&i>=2*third-1&&i%2==0&&ar[i-(2*third-1)]<2&&ar[i-(2*third-1)]!=x)ok=false;
for(int d=2;d*2<=i;d+=2)if(ar[i-d]==x&&ar[i-2*d]==x){ok=false;break;}}
if(ok){ar[i]=x;countv++;rec(i+1,occ+(x<2));}}}
int main(int argc,char**argv){third=atoi(argv[1]);for(int i=2;i<argc;i++){N=atoi(argv[i]);best=-1;countv=0;rec(0,0);cout<<third<<" "<<N<<" "<<best<<" "<<N-best<<" nodes "<<countv<<" ";for(int j=0;j<N;j++)cout<<bestar[j];cout<<endl;}}

```
Observed r=0 length24 maximum18 (84269 nodes); r=2 length32 max22 (2527831 nodes); r=3 length32 max22 (2484934 nodes). Also r=4,5,6 length32 each max22; r=7,8 max24. Invoke binary as `rail 0 24`, `rail 2 32`, `rail 3 32`.

Grid:
```cpp
#include<bits/stdc++.h>
using namespace std;int ar[80],bestar[80],N,best=-1;long long nodes=0;vector<int> adj[80];vector<array<int,2>> tris[80];
void rec(int i,int occ){if(occ+N-i<=best)return;if(i==N){best=occ;copy(ar,ar+N,bestar);return;}for(int x=0;x<3;x++){if(i==0&&x==1)continue;bool ok=true;if(x<2){for(int j:adj[i])if(ar[j]<2&&ar[j]!=x){ok=false;break;}if(ok)for(auto p:tris[i])if(ar[p[0]]==x&&ar[p[1]]==x){ok=false;break;}}if(ok){ar[i]=x;nodes++;rec(i+1,occ+(x<2));}}}
int main(int argc,char**argv){int a=atoi(argv[1]),b=atoi(argv[2]);N=2*a*b;auto id=[&](int j,int k,int s){return 2*(j*b+k)+s;};auto edge=[&](int x,int y){if(x>y)swap(x,y);adj[y].push_back(x);};for(int j=0;j<a;j++)for(int k=0;k<b;k++){int u=id(j,k,1);edge(u,id(j,k,0));if(j+1<a)edge(u,id(j+1,k,0));if(k+1<b)edge(u,id(j,k+1,0));}
for(int s=0;s<2;s++)for(int j=0;j<a;j++)for(int k=0;k<b;k++)for(int l=-a+1;l<a;l++)for(int m=-b+1;m<b;m++){if(l<0||(!l&&m<=0))continue;int j0=j-l,j1=j+l,k0=k-m,k1=k+m;if(j0<0||j0>=a||j1<0||j1>=a||k0<0||k0>=b||k1<0||k1>=b)continue;int x=id(j0,k0,s),y=id(j,k,s),z=id(j1,k1,s);array<int,3> p={x,y,z};sort(p.begin(),p.end());tris[p[2]].push_back({p[0],p[1]});}
rec(0,0);cout<<a<<" "<<b<<" "<<N<<" max "<<best<<" holes "<<N-best<<" nodes "<<nodes<<" word ";for(int i=0;i<N;i++)cout<<bestar[i];cout<<"\n";}

```
Observed 3×3 14/18, 3×4 18/24, 4×4 24/32, **4×5 29/40** with 132035695 explored nodes; invoke gridrail 4 5. The finite patch bounds are sufficient irrespective of additional AP constraints in the original integers.

Three archive connections recommended in the prompt: [nonlocal quadratic net](https://github.com/eliottcassidy2000/math/commit/8a9aee6b75062f8ca787d8edd166a469890ad197), [defected resonance ladders](https://github.com/eliottcassidy2000/math/commit/657c77846415430de603e501a042642a7e9a09c2), [confined windows](https://github.com/eliottcassidy2000/math/commit/1ef6fb726bcfb75b9826e41bd1b04c61a49182b4). Our [exact sparse seam observer](https://github.com/eliottcassidy2000/each-problem/commit/e1ee4213e221fe3aa98db24ea17009a882b68e1d) likewise counts actual physical supports rather than inferred scalar multiplicity. Here three distinct centres suffice for a genuine stronger loss even absent any dense reflection interval. The remaining global extremal and signed-mean questions are open.
