# Transfer 738 — Klein S136b: one puncture destroys the first-supercritical wall

Named source index 3020, [S136b](https://github.com/eliottcassidy2000/math/commit/04119211eb8728ea31b84934b504dc7bed225e6e) actual addendum [LRCTeethR.lean L450–480](https://github.com/eliottcassidy2000/math/blob/04119211eb8728ea31b84934b504dc7bed225e6e/04-computation/lean/TournamentH7/TournamentH7/LRCTeethR.lean#L450-L480). The 1/14 legacy tooth is definitionally the fixed-radius instance. Extend [Transfer 737](https://github.com/eliottcassidy2000/each-problem/commit/c49daf312481a377534a5e0d14a9579ce609ff11) and Littlewood's [bounded co-offset physical transport](https://github.com/eliottcassidy2000/each-problem/commit/5f7129abb0fbbe8d4af13dd32a975b8f9de1c494). The distinction from [Gauss's private AP gap](https://github.com/eliottcassidy2000/each-problem/commit/0d44b9943a9936e06251155014174a50354db5bd) is that we study the largest gap of the *co-offset phases*, not the minimum distance of punctured unshifted runner speeds.

## Exact theorem

For N>=5 and 0<j<N, let E={0,...,N} minus {j}. For EVERY real t the largest cyclic gap of {e t mod 1:e in E} is at least 1/(N-1). Thus any internal puncture of a block of N+1 offsets retaining N removes ALL the first-supercritical universal blocking windows at bad arc length alpha<=1/(N-1). This is stronger than a finite census. At radius 1/14 the 8-offset banks of span 8 all have zero strict universal-block mass; only an endpoint puncture, yielding an ordinary consecutive 8-bank, can have the 44/735 mass of Transfer 737.

Proof: in an open Farey cell of order N, neighbors a/b<c/d yield x=bt-a,y=c-dt with dx+by=1, and full successor on 0..N given by +b when possible, else -d when possible, else +b-d. Gaps x,y,x+y have counts N+1-b,N+1-d,b+d-(N+1). Deleting j merges its incoming and outgoing gaps; all other gaps are unchanged. Assume strict max<1/(N-1) after deletion. Then the full maximum was also smaller.
- If b,d<=N-1 and b+d>N+1, the third gap x+y is present and has endpoint values 1/b,1/d both >=1/(N-1). Impossible.
- If b,d<=N-1 and b+d=N+1, x+y is likewise >=1/(N-1), so the two merged gaps must both be x or both y. In the x case, 2x<1/(N-1), y<1/(N-1), and dx+by=1 force d<4. But two x gaps adjacent to j require b<=j<=N-b, hence 2b<=N, contrary to b=N+1-d>=N-2 for N>=5. Reflect for two y.
- Otherwise b=N or d=N. Reflect to b=N. The sole x gap joins 0 to N, so an internal j has incident gaps only y or x+y. If d=1 there are only x,y; 2y and x both <1/(N-1) would imply dx+Ny<(1+N/2)/(N-1)<=1. If 2<=d<=N-2, x+y is present and the merged gap >=2y, hence 1=d(x+y)+(N-d)y<(N+d)/(2(N-1))<=1. If d=N-1, no internal point has two y gaps incident (incoming y requires j<=N-d=1, outgoing y requires j>=d=N-1). So the merged gap >=x+2y, which is [1+(N-2)y]/(N-1)>=1/(N-1).
This exhausts open cells; strict violation at a rational boundary would persist into an open cell by continuity of the largest circular gap. Endpoints j=0,N recover the consecutive case. N=3,4 genuinely have interior counterexamples at alpha=1/(N-1).

In particular for the first-supercritical radius alpha between 1/N and 1/(N-1), on ANY open core-safe interval a punctured offset block has a strict positive common-phase gap somewhere. Indeed equality in the last theorem can occur only at finitely many t modulo one: on each Farey cell every retained gap is affine with nonzero slope (the distinct endpoint labels), so no gap can equal the threshold on an interval. The exact marked physical transport in Littlewood's proof then gives a finite height cutoff at fixed offset shape, with the actual gap endpoints. This is a special above-duty-wall recovery, not a universal large-speed-only bound. At N=8 the computed minimum maximum gaps for deletions j=0..8 are 1/8,1/7,1/6,2/11,2/13,2/11,1/6,1/7,1/8. The minima were obtained by evaluating the upper envelope of the collapsed affine gap forms at each Farey boundary and pairwise intersection; no claim about a general closed form for those sharper minima.

## Shared master compiler, all deletion sets and cardinalities

On the Farey cell of order M retain the full cyclic successor map for {0,...,M}. Any subset E is obtained by collapsing deleted runs: a retained gap is the sum of the original gap lengths along its run, so is A x+B y with nonnegative integral A,B. If r sites deleted, at most r+1 original gaps per retained gap, hence 0<=A,B<=r+1. The maximal gap envelope retains only coordinatewise maximal (A,B) pairs, at most r+2 such types. For a physical Vt diagonal, do not discard the identity of the actual endpoints: a smaller gap can still contain the physical phase, even if its form is dominated. The Pareto compression is exact for the *universal blocking test*, not equivalence of physical witnesses.

A more useful shared-cardinality count avoids enumerating individual deletion sets. At a frozen t whose full offset order is x_0=0<x_1<...<x_M<1, require the anchor 0 retained. Let D_k(j) be number of k-point strictly-blocking paths from 0 ending at position j, before the wrap test. D_1(0)=1, other initial entries 0. Then
```
D_k(j)=sum_{i<j, x_j-x_i<alpha} D_(k-1)(i).
C_k(t)=sum_{j:1-x_j<alpha}D_k(j).
```
Each predecessor set is a consecutive interval, whose lower end is found by a monotone two-pointer scan, and the sum is one prefix difference. Thus all cardinalities are counted in O(M^2) integer operations at a fixed t, unlike 2^M enumeration. Literal cyclic order and strict gap lengths make this a bijective count. For rational alpha the finite wall bank is t=(l or l±alpha)/d for 1<=d<=M; the same exact midpoint counts apply throughout each open cell. Integral of C_k gives the sum of universal blocking masses across all anchored k-offset subsets; divide by C(M,k-1) to get their mean. This is an aggregate, not a per-bank extremum or a uniform guarantee on a named core. Restricting to intervals from the actual small core is done by adding its walls before computing the same prefix recurrence.

At alpha=1/7, exact averaged masses:
[
  {
    "M": 7,
    "den": 7,
    "cells": 126,
    "bruteCells": 126,
    "layer": {
      "7": "0/1",
      "8": "44/735"
    },
    "punctures": [
      "0/1",
      "0/1",
      "0/1",
      "0/1",
      "0/1",
      "0/1",
      "0/1",
      "0/1"
    ]
  },
  {
    "M": 8,
    "den": 7,
    "cells": 154,
    "bruteCells": 154,
    "layer": {
      "7": "0/1",
      "8": "11/1470",
      "9": "47/294"
    },
    "punctures": [
      "0/1",
      "0/1",
      "0/1",
      "0/1",
      "0/1",
      "0/1",
      "0/1",
      "0/1",
      "44/735"
    ]
  },
  {
    "M": 14,
    "den": 7,
    "cells": 448,
    "bruteCells": 0,
    "layer": {
      "7": "0/1",
      "8": "10903/24048024",
      "9": "1240942/315630315",
      "10": "44531723/2525042520",
      "11": "49195/924924",
      "12": "8013211/65585520",
      "13": "318128/1366365"
    }
  },
  {
    "M": 20,
    "den": 7,
    "cells": 896,
    "bruteCells": 0,
    "layer": {
      "7": "0/1",
      "8": "7969800493/63161277379200",
      "9": "56656481701/51318537870600",
      "10": "48105627/9126946400",
      "11": "7799282269/448018981410",
      "12": "188770055921/4276544822550",
      "13": "1345740738593/14662439391600"
    }
  },
  {
    "M": 30,
    "den": 7,
    "cells": 1946,
    "bruteCells": 0,
    "layer": {
      "7": "0/1",
      "8": "969785177853241/16595461861818840000",
      "9": "1097735089486687/2168725129669507500",
      "10": "3785831219767001/1534594974795382500",
      "11": "294076190653500817/34988765425334721000",
      "12": "39703798368894887/1802880809549820000",
      "13": "877275784382988773/18554648331616897500"
    }
  }
]
For M=8 the sole anchored 8-set with strict blocking mass is the endpoint-deleted consecutive set. Exact DP agrees with literal all-subset census on the full wall banks M=7..12. The seven-site aggregated mass is zero throughout, as forced by average circular gap. Two-hole internal puncture test through N=18 (width N+1, N retained, alpha=1/(N-1)) finds for 7<=N<=18 only holes {1,N} with positive mass; at N=8 the mass is 62/2205. This is finite evidence, NOT an all-order two-hole law.

Replay (integer cell arithmetic):
```javascript
const gcd=(a,b)=>b?gcd(b,a%b):a,lcm=(a,b)=>a/gcd(a,b)*b;
function frac(n,d){let g=gcd(n,d);return String(n/g)+"/"+String(d/g)}
function bin(n,k){let a=1n;for(let j=1;j<=k;j++)a=a*BigInt(n-j+1)/BigInt(j);return a}
function doM(M,brute=false){let D=1n;for(let d=1n;d<=M;d++)D=lcm(D,d);D*=7n;
let W=new Set([0n,D]);for(let d=1n;d<=M;d++)for(let j=0n;j<=7n*d;j++)W.add(j*D/(7n*d));
let X=[...W].sort((a,b)=>a<b?-1:a>b?1:0),out=Array(M+2).fill(0n);
for(let c=1;c<X.length;c++){let a=X[c-1],b=X[c],T=2n*D,pts=Array.from({length:M+1},(_,i)=>[BigInt(i)*(a+b)%T,i]).sort((a,b)=>a[0]<b[0]?-1:a[0]>b[0]?1:0);
let low=Array(M+1).fill(0);for(let j=1,i=0;j<=M;j++){while(i<j&&7n*(pts[j][0]-pts[i][0])>=T)i++;low[j]=i}
let A=Array(M+1).fill(0n);A[0]=1n;let counts=Array(M+2).fill(0n);
for(let k=2;k<=M+1;k++){let P=[0n];for(let x of A)P.push(P.at(-1)+x);let B=A.map((_,j)=>j?P[j]-P[low[j]]:0n),count=0n;for(let j=1;j<=M;j++)if(7n*(T-pts[j][0])<T)count+=B[j];counts[k]=count;out[k]+=(b-a)*count;A=B}
if(brute){let C=Array(M+2).fill(0n);for(let mask=0;mask<(1<<M);mask++){let last=0n,k=1,ok=true;for(let j=1;j<=M;j++)if(mask&(1<<(pts[j][1]-1))){let x=pts[j][0];if(7n*(x-last)>=T){ok=false;break}last=x;k++}if(ok&&7n*(T-last)<T)C[k]++}for(let k=2;k<=M+1;k++)if(C[k]!==counts[k])throw Error("bad DP")}}
return Array.from({length:M},(_,i)=>[i+2,frac(out[i+2],D*bin(M,i+1))])}
for(let M of [7,8,9,10,11,12,14,20,30])console.log(M,doM(M,M<=12))
```

Three fresh archive lenses: [largest consecutive orbit gap law](https://github.com/eliottcassidy2000/math/commit/33da6129741c30a3aa5b518f5b1e4345bc4b67e8) gives the full unpunctured geometry; [signed interval flux prefix sums](https://github.com/eliottcassidy2000/math/commit/3a88cb647008fe34d5515a8f3e0373dcb27b59b6) distinguishes counts from recovery; [Dedekind merge-versus-fresh-cut width](https://github.com/eliottcassidy2000/math/commit/62a46e91a5e3a01fbc174d09bdfb990670869c0b) suggests comparing a merged named gap representation to a new aggregate one. No unrestricted LRC result or Lean replay.
