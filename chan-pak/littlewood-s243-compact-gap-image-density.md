# S243: compact vertex-gap compiler has a sparse scalar image

Archive [S243](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/00-navigation/S243.md), [THM-5112](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/01-canon/theorems/THM-5112-compact-strong-vertex-increments-and-endpoint-gap-compiler.md). Chronological pass 143, 2026-12-24 UTC.

The archive builds a strong deletion pair for every half-gap N, with endpoints D(N)+2N,D(N)+4N (N>=2), where D(N) is the Hamilton count of its unique O/Z predecessor at U=N. The N=1 pair is 3,5. We prove a quantitative obstruction to using this exact compiler for unrestricted placement.

**Historical credit added on the next chronological pass:** S199 and [THM-5114](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/01-canon/theorems/THM-5114-universal-even-gaps-and-constant-error-anchors-do-not-force-odd-coverage.md) already proved upper-endpoint redundancy and the weaker image bound 0.431166447... on all-integer density. The new result here is the digital-net representation asymptotic and improved density bound, not the original obstruction.

## Result

For s=2,4 define R_s(X)=#{N>=2: sN+D(N)<=X}, counting representations with multiplicity. Then

    R_s(X)= X log(1+1/s) + O_s(sqrt(X)).

All upper endpoints for N>=2 are also lower endpoints, because D(2N)=D(N) by the O step. The entire scalar image of both endpoints therefore has upper density among odd integers at most 2 log(3/2)=0.8109302162..., strictly below one. In particular infinitely many admissible odd target counts (other than the two globally excluded 7,21) are missing from this particular physical constructor. This does not say they are absent from other constructors, or that a positive density of primes is absent.

## Exact reverse-digit representation

Write x=N-1=2^k+sum_{j=1}^k b_j 2^{k-j}, with prefix b_1...b_k after the high one. The O/Z rules from the archive act on x by x->2x+1 and x->2x, respectively. Hence b_j=1 means O, b_j=0 means Z. Let U_0=2,D_0=1,E_0=0; at the j-th step U_{j-1}=floor(x/2^(k-j+1))+1. O leaves D unchanged and makes E=0; Z adds U-E and makes E=1. Consequently

    v(x)=sum_{j=1}^k (1-b_j) 2^{-(k-j+1)},
    D(N)=x v(x)+epsilon(x),    |epsilon(x)|<=k+1.

Indeed epsilon is 1 plus one correction term of absolute value at most 1 for every zero bit. No sign condition is needed.

Thus the count sN+D(N) differs from x(s+v(x)) by at most k+s+1.

## Two-shore digital net and counting

On the rung 2^k<=x<2^{k+1}, put q=2^k, u=x/q in [1,2). Reverse complemented digits v(x) lie in [0,1). Set h=floor(k/2). The first h free bits select the dyadic u cell, the last h free bits select the dyadic v cell (after reversal and complement). These disjoint bits are freely chosen. Every square cell in the 2^h by 2^h grid therefore contains exactly 2^(k-2h) physical data points, including any odd k. The boundary of u(s+v)<=X/q is monotone, intersects O(2^h) grid cells, and the perturbation |epsilon+s|/q<= (k+s+1)/q adds at most O(2^h+k+s) cells: the normal width in the v direction is at most this perturbation, since u>=1. The difference between exact counts and q times continuous area is O_s(sqrt(q)), using k=O(sqrt(q)). This estimate follows from counting cells that meet either boundary of the thin strip, or are fully inside the strip: each of the 2^h columns contains at most O(1+2^h*(k+s+1)/q) additional full cells beyond the monotone boundary. Each cell has at most two points.

Sum over all q<=X/s, the geometric sum of sqrt(q) being O_s(sqrt(X)). In the area integral change variable x=qu; concatenate the rungs:

    sum_q q integral_[1,2] integral_[0,1] 1{qu(s+v)<=X} dv du
       = integral_1^infinity integral_0^1 1{x(s+v)<=X} dv dx
       = X integral_0^1 dv/(s+v) - 1
       = X log((s+1)/s) - 1

for X>=s+1. This proves the result. More generally the half-gap and response normalized by a rung, (x/q,D(N)/x), converge jointly to product uniform laws on [1,2] and [0,1]. The complementary local bits are not claimed independent as integers.

The O identity gives D(2N)=D(N) since appending a sink doubles U and leaves D alone, no requirement on the previous E. Therefore 4N+D(N)=2(2N)+D(2N). Count each lower representative at most once; all counts are odd by Redei's parity theorem, or directly the archived construction. Add the exceptional N=1 pair only. The upper density bound is rigorous even if the map N->D+2N has many collisions.

## Replay and finite census

```js
const D=x=>{
 let d=1,e=0,u=2;
 for(const b of x.toString(2).slice(1)){
  if(b==="0"){d+=u-e;e=1;u=2*u-1}
  else{u*=2;e=0}
 }
 if(u!==x+1)throw Error("address");return d;
};
for(let x=1;x<2**18;x++){
 let v=0,y=x,k=0;
 while(y>1){v+=(1-(y&1))/2**(++k);y>>=1}
 if(Math.abs(D(x)-x*v)>k+1)throw Error("digit error");
 if(D(2*x+1)!==D(x))throw Error("upper/lower identity");
}
for(const X of [1000,10000,100000,1000000]){
 let row=[X];
 for(const s of [2,4]){
  const seen=new Set();let c=0;
  for(let x=1;x<=X/s;x++){
   const M=s*(x+1)+D(x);
   if(M<=X){seen.add(M);c++}
  }
  row.push([s,c,seen.size]);
 }
 console.log(row);
}
```

| X | lower representations | lower distinct | upper representations | upper distinct |
|---:|---:|---:|---:|---:|
| 1,000 | 403 | 234 | 221 | 173 |
| 10,000 | 4,050 | 2,301 | 2,227 | 1,644 |
| 100,000 | 40,551 | 21,845 | 22,318 | 15,434 |
| 1,000,000 | 405,475 | 213,872 | 223,143 | 157,232 |

262,143 digit controls. The finite distinct proportions suggest considerably more loss than our analytic bound, but no limiting distinct-count density is established.

## Cross-index

* S243's primorial offset-one repair is a hidden boundary register; our O step shows two seemingly different physical endpoint families have one common scalar image.
* S233 endpoint response ([pass 129](https://github.com/eliottcassidy2000/each-problem/commit/efb32c0b03f725e9901e6f7a0ed8f806248c1d03)) is another two-shore digit code; unlike its 2/3-weighted cover register, this complement has exact radix-two grid stratification.
* S238's [golden-constrained phase law](https://github.com/eliottcassidy2000/each-problem/commit/b45aca585e10ff4522b2fdab368be76782a89290) has nonconstant log-periodic mass, whereas the unrestricted O/Z binary digits here integrate over whole unit intervals, eliminating that leading phase.
* Shannon's [fixed-clone parameter volume](https://github.com/eliottcassidy2000/each-problem/commit/450f9f40c65ff8cdaba71bb3866342721fdc41a4) likewise measures representations, not distinct scalar occupancy. His and our asymptotic masses use different physical parameter spaces.

The remaining target is a genuinely richer family whose union can cover all admissible scalars, and a theorem on actual prime/7p occupancy, not another universal gap statement.
