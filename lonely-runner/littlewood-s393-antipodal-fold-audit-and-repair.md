# S393 antipodal fold audit: the archived implementation computes BOTH, not EITHER

The mathematical description of the antipodal quotient in [S393](https://github.com/eliottcassidy2000/math/commit/e0dce332d818bf90d505573e4e19dde55d174bc1) is correct, but the literal [folded_report implementation](https://github.com/eliottcassidy2000/math/blob/e0dce332d818bf90d505573e4e19dde55d174bc1/04-computation/lrc_n16_proof_gauntlet_s393.py) has a projection error. It reports zero folded witness mass for some positive-gap boards, leading to the proposed folded-danger/private-leaf obstruction. We identify exactly what the old code measures and give the repaired chart. This does not settle LRC16.

## The bug

Write s=2t mod 1, with preimages t=s/2 and (s+1)/2 for 0<=s<1. For an odd speed u, the unsafe bands on side 0 are centered at 2j/u, and on side 1 at (2j+1)/u, with radius 2/(nu). They must be intersected with the literal interval [0,1] *without* separately sorting or wrapping either side. Only the combined two-sheet system is cyclic. Passing through s=1 interchanges sides.

The archive wraps both center lists mod 1. For odd u, multiplication by 2 is invertible mod u. Consequently the two wrapped lists both become the identical set {j/u : 0<=j<u}; every merged odd-low band is then identical to the odd-high band. Thus the old implementation computes neither side blocked by any odd speed, together with the even-safe condition: that is, BOTH antipodal points safe, not EITHER.

In particular a zero value from this implementation cannot be read as zero genuine folded witness mass.

## Correct mass identity

Let S be the actual safe set on R/Z for any finite speed list, using strict danger intervals. The exact at-least-one sheet projection W=2S mod 1 has preimage S union (S+1/2). The both-safe set B has preimage S intersect (S+1/2). Since doubling preserves Haar measure,

    |W| = 2|S|-|B|;   |S| <= |W| <= 2|S|.

The archived number is |B|. The quotient reformulation cannot lose any positive original safe measure; it may lose which sheet is safe, and mass alone still loses isolated points. For a complete certificate retain on each quotient interval AND each endpoint its two-bit safe mask. That gives the exact safe set including boundary-only witnesses. In the lifted chart use the literal clipped intervals for each side, or directly evaluate both preimages on one shared arrangement.

## Exact replay on the five archived samples

All endpoint breakpoints are folded to one interval partition, then both safe predicates are directly evaluated using integer distances at exact midpoints. Summing widths as BigInt fractions gives the following:

| Board | original safe mass | true either-sheet mass | archived both-sheet mass |
|---|---|---|---|
| initial [1..15] | 0 | 0 | 0 |
| replace 15 by 16 | 1409/128128 | 1409/64064 | 0 |
| best 8-ladder | 707/51480 | 101/6435 | 101/8580 |
| nine-cover seed plus 16 | 69551/411840 | 571/1872 | 749/22880 |
| S390 random near | 99241711611711/688125229792000 | 3073067119309087/12386254136256000 | 499634498712509/12386254136256000 |

The second board is a literal counterexample to the inference "zero folded witness mass despite positive physical gap." Its genuine folded mass is positive; the archived formula instead correctly reports that no antipodal pair has BOTH preimages safe. The useful private-leaf question remains, but cannot rest on that zero-measure premise.

The table uses ordinary lengths; the first board has safe singleton points despite zero mass.

```javascript
function gcd(a,b){while(b)[a,b]=[b,a%b];return a}
function red(a,b){let g=gcd(a,b);return[a/g,b/g]}
function G(a,b){while(b)[a,b]=[b,a%b];return a}
function add(A,B){let a=A[0]*B[1]+B[0]*A[1],b=A[1]*B[1],g=G(a,b);return[a/g,b/g]}
function str(A){return A[0]+"/"+A[1]}
function fold(V,n){
 let E=new Map();let put=(a,b)=>{let [u,v]=red(a,b);E.set(u+"/"+v,[u,v])};
 put(0,1);put(1,1);
 for(let v of V)for(let j=0;j<v;j++)for(let s of [-1,1]){
   let a=(2*(n*j+s)%(n*v)+n*v)%(n*v);put(a,n*v)
 }
 let P=[...E.values()].sort((a,b)=>a[0]*b[1]-a[1]*b[0]),
  F=[0n,1n],B=[0n,1n],M=[0n,1n],bad=[0n,1n];
 for(let i=1;i<P.length;i++){
   let [a,b]=P[i-1],[c,d]=P[i],x=a*d+b*c,y=2*b*d,w=[BigInt(c*b-a*d),BigInt(b*d)];
   let t=[0,1].map(k=>V.every(v=>{let z=v*(x+k*y)%(2*y);return n*Math.min(z,2*y-z)>=2*y}));
   if(t[0]||t[1])F=add(F,w);if(t[0]&&t[1])B=add(B,w);
   if(t[0])M=add(M,w);if(t[1])M=add(M,w);
   let faux=V.every(v=>{let u=v%2?v:v/2,z=u*x%y;return n*Math.min(z,y-z)>=(v%2?2:1)*y});
   if(faux)bad=add(bad,w)
 }
 M=[M[0],M[1]*2n];let g=G(M[0],M[1]);M=[M[0]/g,M[1]/g];
 if(str(B)!==str(bad))throw Error("projection");
 return{M:str(M),F:str(F),both:str(B),bug:str(bad),cells:P.length-1}
}
let Vs=[Array.from({length:15},(_,i)=>i+1),[...Array.from({length:14},(_,i)=>i+1),16],
[1,8,16,24,32,40,48,56,64,72,80,88,96,104,120],
[1,3,5,7,8,9,11,13,15,16],
[13,25,48,61,63,72,75,90,94,110,118,125,126,127,128]];
console.log(Vs.map(V=>fold(V,16)))
```

The corrected quotient is a lossless two-sheet physical seam only when the side labels are kept. This is related to the other marked-rank results, but does not by itself imply a universal safe witness.
