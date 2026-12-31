# The sharp positive four-speed safe mass at 1/5 is 1/60

**Result for independent audit.** For four distinct positive integer speeds V divide by the common gcd. Write M(V) for the measure of {t mod 1: ||vt||≥1/5 for every v in V}. Then

* M=0 exactly at {1,2,3,4} and {1,3,4,7};
* **M=1/60 exactly at {1,7,8,9};**
* every other primitive set has M>1/60.

This is about measure, not the peak-clearance spectrum. It strengthens our [zero classification](https://github.com/eliottcassidy2000/proven-conjectures/commit/bb208e3ae20308276be9e8e0bddb361f8d32b146). The proof below includes its own zero check. It uses the small-pair estimates of [Euclid](https://github.com/eliottcassidy2000/each-problem/commit/356776fe2af87ab498c6e0d54e5176ba8e91ef71), the nonadditive triple estimate of [the S117 plane proof](https://github.com/eliottcassidy2000/each-problem/commit/cae09abecad0de92297b0929218cb9d1c1245fe1), and the idea of [signed slope changes](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L31485). The key quantitative step is a quadratic, one-sided error estimate under *transverse translation*, not threshold variation. The final finite part uses integer interval arithmetic.

## 1. Eliminate large common divisors

Write D_v for the danger arc event ||vt||<1/5. For two speeds i,j, g=gcd(i,j), we have

    |M(i,j)−9/25| ≤ g²/(3ij).

Indeed for the two centered indicators the common Fourier frequencies after reduction have harmonics (j/g)l,−(i/g)l. Bound by 1/(π|k|) and sum over l≠0. The same error applies to the danger overlap about 4/25. Every pair has M≥3/10. More precisely every reduced pair except 1,4 has danger overlap ≥2/15: the bound suffices for reduced product ≥13. For reduced pairs (1,b), b=2,…,12, the overlaps are 1/5, 2/15, 1/10, 4/25, 1/5, 6/35, 3/20, 2/15, 4/25, 2/11, 1/6. For (2,3),(2,5),(3,4) they are 2/15,4/25,1/6. These follow by clipping at the endpoints (5k+1)/(5v),(5k+4)/(5v).

Consequently M of any triple is at least 1/15: subtract the three dangers, add back two pair intersections (the third contains the triple intersection). Choose two pairs other than ratio four. If impossible, the triple is proportional to 1,4,16, with M=3/20 directly by the same interval clipping.

Assume now M(V)≤1/60. If a triple has gcd g>1, the remaining speed is coprime to g. Conditioning on gt gives at least floor(3g/5)/g≥1/3 safe fourth lifts in proportion, so M≥1/45. Thus every triple is primitive. For any pair with gcd g the other two speeds are now each coprime to g. Their simultaneously safe fraction conditional on gt is at least 1−2 ceil(2g/5)/g. For g=5,7 or g≥9 this is strictly greater than 1/18 (check 9 through 13 and use 1/5−2/g thereafter). Multiply by 3/10. Thus all pair gcds are in {1,2,3,4,6,8}.

## 2. The transverse error lemma

For a positive speed triple v and an integer vector w independent of v let

    F(s) = ∫ ∏_i 1[||v_i t + w_i s||≥1/5] dt ,
    Δ_ij = |v_i w_j−v_j w_i|,   g_ij=gcd(v_i,v_j).

The integral is over the unit time circle. Its average over s is Haar safe mass on the generated plane torus. We claim

    ∫F(s)ds − F(0) ≤ Σ_{i<j, Δ_ij>0} (Δ_ij²/12 + g_ij²/6)/(v_i v_j).      (1)

First add generic fixed phase offsets to the three coordinates. The mass is continuous piecewise linear in s: the moving left/right endpoints on the t circle have velocities −w_i/v_i. At a crossing of one left with one right endpoint the upward derivative jump is at most Δ_ij/(v_i v_j): locally one interval opens or closes with a positive-part length, or the crossing is masked by another runner. Two left endpoints or two right endpoints give a nonpositive jump (maximum of lower bounds or minimum of upper bounds). Parallel boundaries do not cross after generic perturbation. Coincident s values at separate t locations contribute additively. Taking offsets to zero is legitimate by dominated convergence, as each moving boundary is null for each fixed s.

For K(s)=(1/2−||s||)²/2 the periodic distributional second derivative is 1−δ₀. Thus ∫F−F(0) is the sum of slope jumps weighted by K, and we may discard negative terms. For each of two opposite-endpoint assignments the two boundary equations have Δ=Δ_ij solutions on the torus. Their s coordinates form a shifted grid of n=Δ/g points each repeated g times: the t-only kernel has g elements and the projected finite group is cyclic of order n. The grid sum of K is at most n/24+1/(12n), since its mean is 1/24 and its nonconstant Fourier coefficients are 1/(4π²k²). Multiplying by 2gΔ/(v_i v_j) proves (1).

## 3. A short weighted normal for a triple

If v is primitive, {v×w:w integer} is the full lattice of integer vectors perpendicular to v. Indeed extend v to a unimodular basis; crossing it with the other two basis vectors gives, up to signs, two dual basis vectors. The lattice has area ||v||₂. For v=(i,j,k) apply diagonal scaling diag(√i,√j,√k)/√(ijk). Its new area is √((i+j+k)/(ijk)), by the area multiplier |det D|·||D^(−T)v||₂/||v||₂. A planar lattice of area A has a nonzero vector of squared length ≤2A/√3: extend a shortest vector to a basis, reduce the other projection to half the shortest length, then the transverse component is at least √3/2 times the shortest length.

Use this short vector as the scaled normal v×w. Its squared length is Σ Δ_ij²/(v_i v_j). Thus (1) costs at most

    (1/10) √((i+j+k)/(ijk)) + (1/6) Σ g_ij²/(v_i v_j).                   (2)

Here 1/(6√3)<1/10. This is why highly unequal speeds do not need a comparable-height assumption.

## 4. Two ordinary triples force the second speed down

Write V=(a,b,c,d) in increasing order. Suppose ab≥5000 OR b≥600. Put P=max g_ij²/(v_i v_j) over the six pairs. Then P≤1/75, and

    (1/10)√(3/(ab)) + 2P/3 < 7/600.                                     (3)

Indeed if ab≥5000 use P≤64/5000. If b≥600 and a≥8 use ab≥4800 and P≤64/4800. For 1≤a≤8 and b≥600 use P≤a/600 (pairs not involving a cost at most 64/600²). The left bound is convex in a on [1,8], so check only 1 and 8, giving upper bounds 0.00819 and 0.01139 by squaring.

Call a triple nonadditive if no member is the sum of the other two. For each such triple the plane constructed in §3 has safe mass ≥1/5:

* If two coordinate characters are parallel, their reduced ratio is the original one. The third is independent uniform. The mass is ≥(3/5)(9/25−P/3)>1/5.
* Otherwise the three pairs are independent uniform. Take the primitive relation q C=u A+v B among the phases, choosing q the largest absolute coefficient. Nonadditivity gives q≥2. Conditional on A,B, the C-phase is uniform among q equally spaced lifts: the connected plane is the kernel of the primitive relation. At most half the conditional mass lies in danger for q=2 or q≥4 by rounding 2q/5 upwards. For q=3, average over A in danger with B fixed. The number of dangerous lifts is one, plus one when uA+vB mod 1 lies in an arc of length 1/5. The sweep length 2|u|/5 is 2/5 or 4/5 (|u|=1,2), or 6/5 (|u|=3). The extra arc occupies at most half in each case. Thus the triple danger intersection is at most (2/5)²/2, and inclusion-exclusion gives 1−6/5+12/25−2/25=1/5.

Consequently every nonadditive triple has actual safe mass at least 1/5−√(3/(ab))/10−P/2 by (2). At least two of the four triples are nonadditive: only c and d could be largest in an additive triple, and the earlier pair sums for d are distinct. The two nonadditive triples share a pair with mass ≤9/25+P/3. Within that pair's safe set their intersection is the four-speed event. Hence

    M(V) ≥ 1/25 − 2[√(3/(ab))/10 + 2P/3] > 1/60.

This contradiction leaves b<600 and ab<5000.

## 5. Exact finite closure with no arbitrary last-speed limit

For a union of K safe intervals of mass U, intersecting with the safe comb of speed x gives at least 3U/5−6K/(25x). The centered indicator has a periodic primitive of oscillation (3/5)(2/5)=6/25 before rescaling. Let the two smallest speeds a,b have safe mass U and K positive components. Of the other two speeds choose x with smaller M(a,b,x)=W, leaving y. Since the two triples intersect inside the pair,

    2W ≤ U+1/60,    x(U/10−1/120) ≤ 6K/25.

Consequently x<12K. If the triple has J positive components, then

    y(3W/5−1/60) ≤ 6J/25,

so y<11J. These denominators are positive by §1. The code need not demand x<y or compare which triple is smaller; admitting both only duplicates some hits. All intervals use a common denominator 5 times the product of the speeds included. When adding v, scale endpoints by v and clip them to translated copies of [N/5,4N/5] of period N in the new integer grid, where N was the old denominator. Isolated points are discarded throughout. K≤a+b and J≤a+b+x by counting left endpoints. The bounds a≤70, b<600, ab<5000, x<8040 and y<96000 keep even the scaled comparisons within signed 64-bit arithmetic.

In C++17 the replay checks 11772 pairs, 8130411 candidate third extensions, 8075 low triples and 2033742 final extensions. Early exit on the fourth intersection occurs only when its accumulated mass is strictly above 1/60. The complete output in (a,b,x,y) order is

    1 2 3 4 0/120
    1 2 4 3 0/120
    1 3 4 7 0/420
    1 7 8 9 42/2520
    1 7 9 8 42/2520
    counts 11772 8130411 8075 2033742 5

```cpp
#include <algorithm>
#include <cassert>
#include <cstdio>
#include <numeric>
#include <vector>
using namespace std;
using I=long long;
struct Seg { I l,r; };
using Bank=vector<Seg>;
I clip(const Bank &A, I N, int v, Bank &B, bool last){
 B.clear(); I M=0;
 for(auto t:A){
  I l=t.l*v,r=t.r*v,j=l/N;
  for(;j*N+N/5<r;j++){
   I a=max(l,j*N+N/5), b=min(r,j*N+4*N/5);
   if(a<b) {
    M+=b-a;
    if(!last)B.push_back({a,b});
    else if(60*M>N*v)return M;
   }
  }
 }
 return M;
}
bool ok(int x,int y){
 int g=gcd(x,y);
 return g<=4||g==6||g==8;
}
int main(){
 Bank A,B,X,Y;
 I pairs=0,tests=0,rare=0,finals=0,hits=0;
 for(int a=1;a*a<5000;a++){
  A.clear();
  for(int j=0;j<a;j++)A.push_back({5*j+1,5*j+4});
  for(int b=a+1;b<600&&a*b<5000;b++){
   if(!ok(a,b))continue;
   ++pairs;
   I N=5LL*a*b,P=clip(A,5*a,b,B,false);
   // x*(P/(10N)-1/120)<=6|B|/25
   for(int x=b+1;5LL*x*(12*P-N)<=144LL*N*(I)B.size();x++){
    if(!ok(a,x)||!ok(b,x)||gcd(gcd(a,b),x)>1)continue;
    ++tests;
    I D=N*x,Q=clip(B,N,x,X,false);
    if(120*Q>60*P*x+D)continue;
    ++rare;
    // y*(3Q/(5D)-1/60)<=6|X|/25
    assert(36*Q>D);
    for(int y=b+1;5LL*y*(36*Q-D)<=72LL*D*(I)X.size();y++){
     if(y==x||!ok(a,y)||!ok(b,y)||!ok(x,y))continue;
     if(gcd(gcd(a,b),y)>1||gcd(gcd(a,x),y)>1||gcd(gcd(b,x),y)>1)continue;
     ++finals;
     I H=clip(X,D,y,Y,true);
     if(60*H<=D*y){
      ++hits;
      printf("%d %d %d %d %lld/%lld\n",a,b,x,y,H,D*y);
     }
    }
   }
  }
 }
 printf("counts %lld %lld %lld %lld %lld\n",pairs,tests,rare,finals,hits);
}
```
