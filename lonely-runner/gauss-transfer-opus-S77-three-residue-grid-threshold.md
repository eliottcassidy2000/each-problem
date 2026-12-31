# Opus S77: exact three-residue obstruction on sufficiently fine grids
Source [S77](https://github.com/eliottcassidy2000/math/commit/549de851add52318f0809afbb07956ee130cb3e2) contains the strict integer witness gate and 144 finite lift rows, with the correction to 14/169. Here the all-height question is inverted: when can a fixed modulus produce NO strict witness, even though the physical single-lift bank is strict?

Let C_r={1,...,12} minus r, 1<=r<=12, and h=1/13. For q>=2 call the q-grid blocked at added speed x if NO numerator a modulo q has every distance strictly >h. We do not require a to be reduced; the least grid with a witness automatically has a reduced numerator.

## Theorem (sharp thresholds)
For each r there is an exact smallest threshold D_r such that for EVERY q>=D_r and EVERY positive integer x,
   q-grid blocked iff x equals 0,r,or -r modulo q.
The sharp D_r in order r=1..12 are:
53,157,157,313,261,573,183,209,235,261,287,391.

Proof. The three residues certainly block: zero vanishes identically and ±r restores the original AP distances, whose max is 1/13 by the elementary circle point pigeonhole bound. Conversely, C_r alone has a strict-safe open interval I of longest length L. At a/q in I, if the full q-grid is blocked, every such consecutive numerator must have xa/q inside the closed bad arc [-1/13,1/13] on the circle. Lift those phases to this single real interval. Since each consecutive difference lies in [-2/13,2/13], which has length <1, all differences are the same signed residue step s/q with |s|<=q/2. With N consecutive grid numerators in I, (N-1)|s|/q<=2/13. There are N>=qL-1; if qL>=4, N-1>=qL/2. Thus |s|<=4/(13L). This is a deterministic argument, not an equidistribution heuristic.

For all integers 1<=|s|<=floor(4/(13L)) except r, exact core clipping gives a positive open safe-cell length W_s for C_r plus |s|. (The already proved all-height one-outsider compiler supplies another route.) Let W=min W_s. If q>1/W, every such open cell contains a q-grid point. Since x and signed s have identical grid distances, a blocker with that s is impossible. This proves the large-denominator criterion beyond the preliminary bound max(ceil(4/L),floor(1/W)+1).

Compute the finite remaining denominators directly via the source's integer rule. The last extra blocked folded residue s!=r (modulo sign) is listed below, so the final threshold is SHARP. All arithmetic in the finite replay is exact integer comparisons with small bounded products. It tests every positive folded residue, not only proper mod-13 lifts.

```
r | L | folded residue cap | W | preliminary D | sharp D | extra residues at q=D-1
1 | 1/26 | 8 | 1/26 | 104 | 53 | 16,17,18
2 | 1/52 | 16 | 7/780 | 208 | 157 | 17
3 | 1/78 | 24 | 3/286 | 312 | 157 | 48,51,54
4 | 1/104 | 32 | 7/1560 | 416 | 313 | 34
5 | 1/130 | 40 | 1/182 | 520 | 261 | 80,85,90
6 | 1/156 | 48 | 1/572 | 624 | 573 | 13,19
7 | 1/52 | 16 | 1/182 | 208 | 183 | 14
8 | 2/143 | 22 | 1/208 | 286 | 209 | 16
9 | 1/65 | 20 | 1/234 | 260 | 235 | 18
10 | 1/91 | 28 | 1/260 | 364 | 261 | 20
11 | 1/117 | 36 | 1/286 | 468 | 287 | 22
12 | 1/143 | 44 | 1/455 | 572 | 391 | 13,25,37
```

For example, r=6 at q=572 genuinely admits the extra folded speeds 13 and 19 as grid blockers; at every q>=573 no extra residue survives. For r=12 the last extra obstruction is the three residues 13,25,37 at q=390. These are grid phenomena, not actual maximum equalities.

## Consequence: first-witness denominator is logarithmic in the worst height
Fix r and consider proper lifts x=r+13k (k>=1). Let d(x) be the least positive witness denominator; existence is already proved by the analytic [S74](https://github.com/eliottcassidy2000/each-problem/commit/58fa63c2fe1fe5e12b60e5f5ef0eb1e213253aa3) and [S76 cusp theorem](https://github.com/eliottcassidy2000/each-problem/commit/87fded13a180c819a8f72c58090fe143a7367b6c). The sharp threshold supplies an integer-only algorithm: finite pre-threshold grid checks, then the first q not dividing ANY of x,x-r,x+r. Search just one q-grid to recover a numerator when it passes. In particular no finite fixed rational witness bank can cover every proper lift: put x=r+13*lcm of all its denominators, which restores the AP residues on every supplied clock. This is why the source's finite rows must be paired with an actual adaptive window argument, not repeated forever as fixed times.

Let F_r(H)=max d(x) over proper lifts x<=H. As H tends to infinity,
 (1-o(1)) log H <= F_r(H) <= (3+o(1)) log H,
with natural logarithms. Upper: every prime between D_r and d(x)-1 divides x(x-r)(x+r), by the theorem. Since this product is <x^3, the Chebyshev theta function and the prime number theorem give d(x)<=(3+o(1))log x. The fixed omitted small primes cost only a constant. Lower: choose x=r+13*lcm(1,...,Q); all denominators <=Q are blocked because x equals r modulo each. The prime number theorem in its equivalent psi form gives log x=(1+o(1))Q. Choose Q just below (1-epsilon)log H and let epsilon decrease after the asymptotic limit. This proves the stated bounds, not a sharp constant between them. Importantly, the finite witness denominator grows only logarithmically, although the exact maximizing cusp's denominator can grow linearly in x.

Erdős's [first-free-divisor capacity](https://github.com/eliottcassidy2000/each-problem/commit/c4598fb4854f8cd7511b2b7979120bb3dc2df9b9) treats arbitrary blocker banks; here an entire grid above the threshold is classified by three actual residue tracks. Ramanujan's affine translation escape keeps a finite residue clock while moving continuous heights; the inverse problem here identifies all high-denominator clocks that can still fail. No unrestricted spectral gap or Lean replay is claimed.

## Exact standalone replay
```js
function g(a,b){return b?g(b,a%b):Math.abs(a)}
const F=(a,b)=>{let d=g(a,b);return [a/d,b/d]},cm=(a,b)=>a[0]*b[1]-b[0]*a[1],sub=(a,b)=>F(a[0]*b[1]-b[0]*a[1],a[1]*b[1]);
function clip(U,v){let V=[];for(let [a,b] of U)for(let j=Math.floor(a[0]*v/a[1]);j<=Math.floor(b[0]*v/b[1]);j++){
 let L=F(13*j+1,13*v),R=F(13*j+12,13*v),l=cm(a,L)>0?a:L,r=cm(b,R)<0?b:R;if(cm(l,r)<0)V.push([l,r])}return V}
function longest(U){return U.reduce((m,[a,b])=>{let w=sub(b,a);return cm(w,m)>0?w:m},[0,1])}
let out=[];
for(let r=1;r<=12;r++){
 let C=Array.from({length:12},(_,i)=>i+1).filter(i=>i!==r),U=[[[0,1],[1,2]]];for(let v of C)U=clip(U,v);
 let L=longest(U),B=Math.floor(4*L[1]/(13*L[0])),D0=Math.ceil(4*L[1]/L[0]),W=[1,1],worst=[];
 for(let s=1;s<=B;s++){if(s===r)continue;let w=longest(clip(U,s));if(!w[0])throw Error("strict cover");let c=cm(w,W);if(c<0){W=w;worst=[s]}else if(c===0)worst.push(s)}
 let D=Math.max(D0,Math.floor(W[1]/W[0])+1),last=0,lastExtras=[];
 for(let q=2;q<D;q++){let A=[];for(let a=1;a<=q/2;a++){if(C.every(v=>{let x=v*a%q;return 13*Math.min(x,q-x)>q}))A.push(a)}
 let z=r%q,rf=Math.min(z,q-z),extras=[];
 for(let s=1;s<=q/2;s++){if(s===rf)continue;if(A.every(a=>{let x=s*a%q;return 13*Math.min(x,q-x)<=q}))extras.push(s)}
 if(extras.length){last=q;lastExtras=extras}}
 out.push({r,L:L.join('/'),B,D0,W:W.join('/'),worst,D,sharp:last+1,lastExtras});
}
if(String(out.map(o=>o.sharp))!=="53,157,157,313,261,573,183,209,235,261,287,391")throw Error("regression");
console.log(out);

```

## Proper-lift-only sharpening
If x=r+13k, the extra folded residue s at q is realizable exactly when gcd(q,13)=1 or s≡±r (mod13). Filtering by that condition in the finite atlas gives sharper and again exact eventual grid thresholds for proper lifts: **39,140,135,279,191,573,150,188,187,238,263,391**, in hole order. Last extra folded residues respectively: [18,19], [17], [54], [34], [90,95], [19], [14], [16], [18], [20], [22], [25]. These follow by adding one filter in the finite replay immediately before testing each s: `if(q%13===0 && s%13!==r && s%13!==13-r) continue;` (and replacing the expected array). A compatible residue occurs on infinitely many positive proper lifts by generalized CRT, so these final thresholds really are sharp for that subfamily too. This does not alter the asymptotic logarithmic bounds.
