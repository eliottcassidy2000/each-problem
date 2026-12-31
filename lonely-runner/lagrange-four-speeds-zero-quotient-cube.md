# Four moving speeds: zero safe mass by a quotient cube of volume eight

A short independent reduction to **speed sum at most 1000**, using [Euclid's collision-line argument](https://github.com/eliottcassidy2000/each-problem/commit/f399ce06a59ab7a26a3afec5d2666f195b0cb25b) and the primal quotient in [the three-speed shift proof](https://github.com/eliottcassidy2000/each-problem/commit/ae1960be29aff639bcce4b1f4294e81e8b80ef2a). The finite proof needs no Fourier truncation. This is not a priority claim: see Yi, Gill, Kim and Bu's [much stronger spectrum preprint](https://arxiv.org/abs/2610.40694) and the [missing-two example](https://github.com/eliottcassidy2000/each-problem/commit/3712a157e08e58b1298b635f4ef11bbef82d946a).

For four distinct positive integer speeds divide by their gcd and write v=(a,b,c,d) increasingly, S=a+b+c+d. Let f(t)=min_i ||v_i t|| with circle distance to integers. Safe mass is the length of {t mod 1:f(t)≥1/5}, unchanged by removing a common factor.

**Result.** This mass vanishes exactly for the two primitive sets {1,2,3,4} and {1,3,4,7}. For either set the only safe phases are the four nonzero fifths. All other primitive sets have mass at least 1/3,100,000 (not claimed sharp).

## Quotient transport

In ℝ⁴/ℝv, project parallel to v onto the first three coordinates at fourth coordinate zero. The projected integer lattice is ℤ³+ℤ(a,b,c)/d, covolume 1/d by primitivity. The quotient sup-norm unit ball is the cube [−1,1]³ plus the segment from −(a,b,c)/d to (a,b,c)/d. Its volume is 8S/d: moving the cube along that segment adds the three swept forward faces, of area 4 and respective normal travel 2a/d,2b/d,2c/d (their interiors partition the added part by first entry time).

Let λ be the shortest nonzero lattice norm. Translates of half the λ-scaled ball have disjoint interiors. Thus λ³ S/d≤1/d, giving w∈ℤ⁴ independent of v and α∈ℝ with

    ‖w−αv‖∞ = λ ≤ S^(−1/3).

The rational two-plane spanned by v,w contains an integer direction with all entries nonzero and a pair equal up to sign. Indeed choose two independent coordinate forms x,y. If both lines x=±y are blocked by zeros of the other coordinates those must be A(x+y),B(x−y) in some order, AB≠0. Instead solve x=±A(x+y). The two y/x slopes sum to −2 so cannot both be blocked by the remaining forbidden slopes 0 and 1. Clear denominators. By the standard three-moving-speed theorem this direction has a phase with all distances ≥1/4 (signs and repetitions do not matter).

Every torus point on the plane is tv+uw modulo one with |u|≤1/2, hence within λ/2 of (t+αu)v. In particular

    max f ≥ 1/4 − 1/(2 S^(1/3)).

This exceeds 1/5 for S>1000. The circle then has positive safe mass by continuity. This is transport to the actual one-dimensional orbit, not a switch to measuring the whole plane.

## Small-sum certificate

For S≤1000, try the first 1024 reduced fractions p/q∈(0,1/2] ordered by denominator then numerator, ending at 27/82. Bit j at speed v records 5 min(pv mod q,q−pv mod q)>q. Bitwise AND tests a common strict witness, with no floating point. The C++17 loop below visits 1,705,044,764 ordered-by-size quadruples; only 166 have empty intersection and just two of those are primitive. The listing includes a redundant final pair-sum test. It prints

    1 2 3 4
    1 3 4 7
    counts 1705044764 166 2

The two survivors have exactly the stated safe sets. On [0,1/2] the speeds 1,3,4 leave {1/5} and [2/5,9/20]. Speed 2 or speed 7 reduces the latter to its left endpoint. Reflect for the other half.

## A concrete positive gap

For S≤1100, when there is a strict witness the maximum occurs where two opposite-slope pieces meet. At a half-turn peak supported by a single coordinate the value would be 1/2, impossible here if not all speeds are odd, and harmless otherwise. Thus the margin above 1/5 is ≥1/(5S) by the pair-sum denominator. Since f is d-Lipschitz the mass is ≥2/(5S²)>1/3100000. For 1100<S<8000 the displayed transport gives margin >1/700 (cube the inequality), so the mass is ≥2/(700·8000).

For S≥8000 put e=w−αv. Let t be uniform mod 1 and u uniform on [−1/2,1/2], independently. Then tv+ue is Haar on the plane torus, by absorbing the shift −αu into t. Two independent Haar points land in the same one of 40⁴ half-open mesh boxes with probability ≥40^(−4) by Cauchy. Their difference is Haar, so that much mass lies at sup distance <1/40 from zero, and hence also from the plane's 1/4 witness by translation. In that event tv is within another 1/40 because |u|λ≤1/40. Thus the actual safe mass is ≥40^(−4)>1/3100000.

## Exact replay

```cpp
#include <algorithm>
#include <cstdio>
#include <numeric>
#include <cstdint>
using namespace std;
using U=uint64_t;
int main(){
 const int B=1000;
 U T[B+1][16]={};
 int i=0;
 for(int q=2;i<1024;q++)for(int p=1;2*p<=q && i<1024;p++)if(gcd(p,q)==1){
  for(int v=1;v<=B;v++){
   int a=v*p%q;
   if(5*min(a,q-a)>q) T[v][i/64]|=1ULL<<(i%64);
  }
  ++i;
 }
 long long count=0,pass=0,prim=0;
 for(int a=1;4*a+6<=B;a++)
 for(int b=a+1;a+3*b+3<=B;b++)
 for(int c=b+1;a+b+2*c+1<=B;c++){
  U Q[16];for(int j=0;j<16;j++)Q[j]=T[a][j]&T[b][j]&T[c][j];
  for(int d=c+1;d<=B-a-b-c;d++){
   ++count;
   int j=0;while(j<16 && !(Q[j]&T[d][j]))++j;
   if(j!=16)continue;
   ++pass;
   if(gcd(gcd(a,b),gcd(c,d))>1)continue;
   ++prim;
   int V[]={a,b,c,d};bool good=false;
   for(int s:V)for(int t:V){
    int q=s+t;
    for(int p=1;2*p<=q;p++){
     bool ok=true;
     for(int v:V){int k=p*v%q;if(5*min(k,q-k)<=q){ok=false;break;}}
     if(ok){good=true;break;}
    }
    if(good)break;
   }
   if(!good)printf("%d %d %d %d\n",a,b,c,d);
  }
 }
 printf("counts %lld %lld %lld\n",count,pass,prim);
}
```
