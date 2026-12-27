# Transfer 698 — lower-half deletion plus unbounded outlier: exact three-residue loss law

Source [death-star S59f / THM-1276](https://github.com/eliottcassidy2000/math/commit/9c06423dbac4c6839d60d6a5776fc02e9a50af0d) confirms the canonical high rungs 9/540557, 9/810827, 10/5105119 and asks for non-tower tests. Those upper-half rungs are now covered by [Transfer 696](https://github.com/eliottcassidy2000/each-problem/commit/d1af2d3cb4ebb709c2e88ae9644df9db7ab8eb2d), with the tight terminal identity in [697](https://github.com/eliottcassidy2000/each-problem/commit/86b696ff042cddd3877e0a20adb77156f053927c). This session moves to the OTHER deletion half, using the independently proved [Gauss/Euler lower-deletion theorem](https://app.slack.com/archives/C0CR5PHT4LR/p1798384466651939) and [Opus marked slope law](https://github.com/eliottcassidy2000/math/commit/0c7aea432440d95012db98a7ace2a551786a2bb3). We prove an exact all-height plateau and an arithmetic formula for every sufficiently large outlier in the remaining three residue classes. In particular these conclusions do not require evaluating all times with denominators proportional to the outlier.

## 1. Setup and bare deletion (independent Farey proof)

Let N>=3, 1<=i<=N/2, B=[1,N] without i, V=B union {x}, x>N. Define
```
s = min{b>N-i:gcd(b,i)=1}, Q=2i+s, R=2/Q,
L=2i, S=s, a=i^{-1} mod Q (least positive residue).
```
Then s<=N, Q<=2N, R>h0=1/(N+1), and gcd(i,Q)=1. The bare deletion has M(B)=R, exactly two reflected maximizers a/Q and 1-a/Q, only owners L,S at distance R. L!=S since equality would require i=1,s=2,N=2, excluded.

Proof: the order-N Farey graph has adjacent fractions with denominators b,c, determinant one and b+c>=N+1. Omitting i changes the danger radius of a reduced denominator-i center to h/(2i), since 2i is retained; all other centers keep radius h/b. For h>h0, all gaps with endpoints of denominator different from i are covered by the two endpoint danger arcs. In any gap next to a denominator-i center, with other endpoint of denominator b, the surviving interval is contained in
```
[p/i+h/(2i), p/i+1/(ib)-h/b]
```
on the right (or its reflection on the left). Thus h<=2/(2i+b)<=R. This is upper containment even if third-party arcs cross a Farey center; no claim of exactness of two arcs is required at h>1/N. Equality forces b=s, and the determinant-one relation determines the pair of reflected sides uniquely. In the case i=1 these are the two sides of zero modulo one.

At t=a/Q, both owners L and S have residues +2 and −2. Every retained speed is between 1 and N<Q; rank 1 preimages are i (deleted) and Q−i=i+s>N. Thus no retained speed has residue magnitude <2. The only rank-two preimages are 2i and s. This proves the full bare-deletion theorem as well as the named maximizers, in the convention where the original AP is [1,N], not [1,n−1].

## 2. Exactly three residue classes ever lose the bare optimum

For arbitrary x>N:
```
M(V)=R iff x is NOT congruent to 0, +i, -i mod Q.
```
Indeed at the two maximizing times for B, the tail sees ±xa/Q. If its residue norm is >=2, nothing is lost. If 0 or 1, neither maximizing time survives, and compactness gives strict loss. This plateau is exact at EVERY x with a good residue. Its natural density as x increases is (Q−3)/Q. It includes x that are not multiples of i as well as those that are. The two reflected times remain the only maximizers.

## 3. Exact three-class correction at arbitrary height above a finite cutoff

For a bad residue write r in {-1,0,1} with xa ≡r (mod Q), and let
```
E_- = (2+r)L/[Q(x+L)],
E_+ = (2-r)S/[Q(x+S)],
E = min(E_-,E_+).
```
Whenever x>6N² (or whenever the smaller explicit E below is sufficiently small),
```
M(V)=R-E.
```
The maximizing time nearest a/Q lies to the left when E_-<E_+, to the right when E_+<E_-. Its displacement from a/Q has magnitude E/L or E/S respectively. Its reflected partner is the other maximum. For x>6N² the two losses cannot tie: for r=0 a tie would require L=S, impossible; for r=+1, equality would require (S−3L)x=2LS, and for r=−1, (L−3S)x=2LS. A positive denominator is at least 1, so x<=2N² in either equality case.

### Proof of the explicit near-top band, including off-grid tails

Put
```
gamma=min(R−h0, 2/[Q(Q+1)], min(L,S)/(2QN)).
```
For 0<e<gamma, the entire B-good set at h=R−e has exactly two intervals, one around a/Q
```
[a/Q-e/L, a/Q+e/S],
```
and its reflection. The Farey upper argument excludes every neighboring denominator b>s since h>2/(Q+1); the surviving pair of sides gives these endpoints. Other retained speeds have norm >=3/Q at the center and lose at most N e/min(L,S)<1/(2Q). The two binding linear phases at the center are ±2/Q, and they obey the endpoint inequalities exactly on this small interval. To see sufficiency even in the possible cusp case Q=5, the nondecreasing branch remains good for such a displacement: e/min(L,S)<1/(2QN), so any wrap past 1/2 still stays above R−e (the distance 1−2R≥1/Q). Here Q>=5 since N>=3. This proves equality for the entire band.

On the interval near a/Q the tail starts with signed phase r/Q. Move left a distance delta, the height cap from the base becomes R−L delta. The first exit from the tail's danger interval occurs when r/Q−x delta=−(R−L delta), equivalently delta=(2+r)/[Q(x+L)]. Before this first exit the tail is too close to an integer; after it the base can never improve. The right exit is symmetric with delta=(2−r)/[Q(x+S)]. For E<gamma the smaller loss is in the certified band; no point outside that band can do better. This is an exact piecewise-affine certificate, not a small-loss linear approximation. The reflected band has the same optimum. If the worse exit lies outside the band, it cannot give a better value than the smaller one.

For a simple uniform cutoff note E<=3min(L,S)/(Qx) <=3N/(Qx). If x>6N², E<1/(2QN). This is at most gamma, because Q<=2N, L,S>=1, R−h0>=2/[Q(N+1)] and 2/[Q(Q+1)]>=1/(2QN). So all three residue formulas apply. No finite-height assumption on the outlier is needed once above this bound. One can instead directly require E<gamma, which gives a much smaller exact cutoff on many rows.

## 4. Three arithmetic asymptotic constants and genuine small-height exceptions

Along the three exceptional congruences x≡ri mod Q, as x→infinity,
```
x(R-M(V)) -> min((2+r)2i, (2-r)s)/Q.
```
For all other residues the loss is identically zero. Thus the lower-defect spectrum has an exact plateau plus three reciprocal tails, unlike the upper-defect spectrum (696) with its special tight floor. For r=0 the smaller owner slope is decisive; for ±1 the residue sign decides which owner is charged once and which three times.

This local formula does NOT hold indiscriminately for small outside speeds. For example N=5,i=2,x=9 has Q=9, r=0, predicted by the unguarded local formula 2/13, but the actual maximum is 1/6. That is a different physical cell. Exact finite replay through N=16 found 147 such mismatches among 1,428 small-height rows. All 1,000 high rows (complete residue periods above 6N² for every lower defect on these orders) agree, including 189 bad and 811 plateau cases, using 6,908,323 candidate rational evaluations across both banks. The remaining middle-height problem is finite for each N, but not yet reduced to an N-independent fixed list of named cells.

## 5. Archive connections

- [KPS S3 certificate completeness](https://github.com/eliottcassidy2000/math/commit/e4d93e69d26d0a5c8f3c09d773cc56654aace9ba): a real margin can be turned into a bounded integer certificate. Here the literal two affine slope owners give the exact rational witness with no grid refinement.
- [Opus S327 fertility field](https://github.com/eliottcassidy2000/math/commit/7ae646f9866383ead8b16ed34c6d5b71c7ab4f6e): aggregate symmetry suppresses the accessible extensions of a tournament class; here only three named modular classes can suppress the entire bare-deletion optimum, while the other Q−3 preserve it exactly.
- [Opus S208 detuned structure](https://github.com/eliottcassidy2000/math/commit/e95c937a7998e3105b0f1899fa15343f9a93454f) warns that speed magnitude alone cannot determine the safe mass. This theorem quantifies the same separation with a finite residue gate at ANY tail magnitude and a direction-sensitive loss above a proven threshold.
- The [peer's marked slope pair](https://github.com/eliottcassidy2000/math/commit/0c7aea432440d95012db98a7ace2a551786a2bb3) now prices the exact perturbation by an extra runner. In contrast to 697's fully invisible tight replacements, a bad tail moves the marked maximum and exposes one of the two physical slope owners.

Searches of abstract-structures for Farey chamber, numerology for inverse modulus, translations for lower deletion gave no indexed matches. Actual archive and peer material were read instead. This is a single-defect plus one-tail theorem, not unrestricted Lonely Runner.

## 6. Exact replay (C++)

```cpp
#include <bits/stdc++.h>
using namespace std;
using ll=long long;
int norm(ll x,int q){int r=x%q;return min(r,q-r);}
struct Fr{ll a,b;};
bool lt(Fr x,Fr y){return x.a*y.b<y.a*x.b;}
bool eq(Fr x,Fr y){return x.a*y.b==y.a*x.b;}
int main(){
 ll cases=0,grid=0,good=0,bad=0,small=0,smallfail=0;bool showed=false;
 for(int N=3;N<=16;N++)for(int i=1;2*i<=N;i++){
 int s=N-i+1;while(gcd(s,i)>1)s++;int Q=2*i+s,a=1;while(1LL*a*i%Q!=1)a++;
 vector<int> V;for(int v=1;v<=N;v++)if(v!=i)V.push_back(v);
 // Inspect one complete high residue period plus small heights.
 vector<int> X;for(int x=6*N*N+1;x<=6*N*N+Q;x++)X.push_back(x);for(int x=N+1;x<=3*N;x++)X.push_back(x);
 for(int x:X){
  int r=(1LL*x*a)%Q;if(r==Q-1)r=-1;
  Fr want{2,Q};
  if(abs(r)<=1){Fr l{(2+r)*2LL*i,Q*(x+2LL*i)},h{(2-r)*1LL*s,Q*(x+1LL*s)};Fr e=lt(l,h)?l:h;want={2*e.b-Q*e.a,Q*e.b};}
  V.push_back(x);Fr best{0,1};
  set<int> qs;for(int u:V)for(int v:V)if(u<v)qs.insert(u+v);
  // Seed best with literal maximum at base point, so no invalid pruning.
  int c=Q;for(int v:V)c=min(c,norm(1LL*v*a,Q));best={c,Q};
  for(int q:qs)for(int p=1;p<=q/2;p++){
   int y=q;for(int v:V){y=min(y,norm(1LL*v*p,q));if(1LL*y*best.b<best.a*q)break;}
   if(lt(best,{y,q}))best={y,q};grid++;
  }
  if(x>6*N*N){assert(eq(best,want));cases++;if(abs(r)<=1)bad++;else good++;}
  else{small++;if(!eq(best,want)){smallfail++;if(!showed){cout<<"first small mismatch "<<N<<","<<i<<","<<x<<" pred "<<want.a<<"/"<<want.b<<" exact "<<best.a<<"/"<<best.b<<"\n";showed=true;}}}
  V.pop_back();
 }
 }
 cout<<"high cases "<<cases<<" good "<<good<<" bad "<<bad<<" grid "<<grid<<" small "<<small<<" small mismatch "<<smallfail<<"\n";
}
```
