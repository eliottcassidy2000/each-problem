# What actually breaks global continuation: a three-to-one Jacobian degeneration and the 24-tile affine fence

User-directed comparison, Dec 29, 2026. Separate from the chronological transfer counter. Sources: [Thompson's pinned explicit cubic reduction](https://github.com/wtho704/explicit-cubic-homogeneous-jacobian-counterexample/tree/45a7616fdf5a20c065564f2676190093722696b9), [derivation](https://github.com/wtho704/explicit-cubic-homogeneous-jacobian-counterexample/blob/45a7616fdf5a20c065564f2676190093722696b9/derivation.md), [Freeman Slaughter's Mondrian rectangle](https://github.com/FreemanSlaughter/perfect-mondrian), and [exact coordinate certificate](https://github.com/FreemanSlaughter/perfect-mondrian/blob/main/construction/rectangular24_coordinates.csv). The results below concern the explicit maps and fixed layout, not the global two-dimensional Jacobian conjecture or a proof that the Moore/Fermat/Pollock problems are equivalent.

## 1. The actual Jacobian fiber is a cubic with its repeated roots deleted

For the Alpoge–Fable map let r=1+xy and write its outputs (a,b,c):

    a = r³ z + y² r (4+3xy),
    b = y + 3x r² z + 3xy²(4+3xy),
    c = 2x - 3x²y - x³z.

On x!=0 let w=r/x=y+1/x. Substitution into the three equations gives

    b = 4w-3cw²+2/x,
    a = (bw-2w²+cw³)/2.

Consequently, with P(w)=cw³-2w²+bw-2a,

    P(w)=0, x=2/P'(w), y=w-1/x, z=5/x²-3w/x-c/x³.

These formulas are mutually inverse on the named x!=0 chart. Simple roots of P and only simple roots give finite preimages on that chart. At x=0, the output equations instead give c=0,y=b,z=a-4b². Therefore the whole complex fiber can be read as all distinct simple roots of P plus that single exceptional affine point exactly when c=0. A generic c!=0 target has degree three. Double roots do not produce finite preimages: their derivatives vanish. At c!=0 the triple-root cusp occurs at w=2/(3c), b=4/(3c), a=4/(27c²) and has no preimage. This is an escape at infinity, not a finite ramification point.

We independently verify the constant determinant without expanding the full 3x3 expression. The coordinate change (x,y,z)->(x,w,c) has Jacobian -x³. The determinant of (a,b) with respect to (x,w) at fixed c is 2/x³: use b_x=-2/x², a_x=w*b_x/2, a_w=(2/x+w*b_w)/2. Thus det DF=-2 on x!=0, hence everywhere as a polynomial identity. In particular the provided collision is not merely a numerical experiment.

At a nontriple double root with c,b fixed, varying a transversely makes P'(w) vanish at rate |delta a|^(1/2); x diverges at reciprocal square-root rate. At the triple-root cusp the corresponding exponent is 2/3: P near w0 is c(w-w0)^3-2delta a, so P' is 3c(w-w0)^2. The local inverse remains nonsingular at every existing preimage, but the global inverse fails by escape to infinity. This is the precise local-to-global obstruction. In particular the original map is **three-dimensional**, not a planar polynomial counterexample. See [plane Keller map status](https://hexagonmath.org/pdf/2612.03184v1#page=1) and the explicit higher-dimensional families discussed in [arXiv:2608.00222](https://arxiv.org/abs/2608.00222). The generic cubic fiber description is also documented in [OpenMaths](https://openmaths.org/courses/jacobian-conjecture-and-affine-spaces/a-counterexample-in-dimension-three.html); it is not a new priority claim here.

## 2. The pinned 24-variable reduction gives a literal exact degeneration

Use the source notation for the 17-variable reduced map f_low=I+R2+R3, with R3=B*gamma, and its 24-variable homogeneous map

    G(X,W,tau)=(X+tau R2(X)+tau² BW, W-gamma(X), tau).

On a target slice (Y,W',tau), solving the W-coordinate gives W=W'+gamma(X). For tau!=0, the remaining equation is

    f_low(tau X) = tau(Y-tau² BW').

All seven stable polynomial equivalences in the source preserve fiber cardinalities (source and target automorphisms and identity stabilizations); so the generic degree on every nonzero tau slice is exactly three, not 24 or five. On tau=0 the map becomes the triangular polynomial automorphism (X,W)->(X,W-gamma(X)). Thus the generic fiber degree drops exactly 3->1 at the zero slice, without any finite Jacobian degeneracy. All of G has determinant one by the source's explicit reduction, including the zero slice. The dimension 24 is a certificate dimension, not the cardinality of a fiber.

### New exact rational family with escape exponent 7/2

Fix the target Y=(0,0,-1/4,0,...,0), W'=0, and tau=j^-2 for integers j>=1. Then f_low(tau X)=tau Y. In the original unnormalized map this is target (a,b,c)=(-1/(4j²),0,0), whose three preimages are

    (0,0,-1/(4j²)), (+j,-3/(2j),13/(2j²)), (-j,3/(2j),13/(2j²)).

The central branch gives the bounded preimage (Y,0,tau), independent of j in all other coordinates. For either signed u=+/- j, the complete low-chart lift U and gamma(U) are the following exact monomial vectors; the actual input to G is (j² U,j^6 gamma(U),j^-2):

    U = (u,-3/(2u),13/(2u²),-9/4,3/u²,3u/2,9/u²,
         3u/2,99/(4u³),3/2,-3/(4u),3/2,-45/(8u²),
         -13/(2u),u²/2,-9/(4u²),-u²),

    gamma(U)=(-15/(8u),567/(16u²),-9/2,13u/2,-39/(4u²),-3u/2).

These follow by substitution into the seven source/target steps and six gamma components, not by fitting an asymptotic sequence. In particular the w4 coordinate of the final input is +/-13 j^7/2. For j>=2 this is the largest coordinate in absolute value: every other displayed power of j and its coefficient is smaller. Hence the two noncentral preimages escape with EXACT sup norm (13/2) tau^(-7/2). The third remains bounded, and at tau=0 it is the unique preimage.

We evaluated all 24 coordinates of the pinned literal cubic polynomial at both noncentral preimages for every j=1,...,30 (1440 exact rational equality checks). The all-j proof is the displayed monomial substitution and stable-equivalence identity, not extrapolation from these checks. Replay below expects the pinned cubic_map.txt file.

## 3. The Mondrian rectangle has a different, finite obstruction

The linked certificate has 24 different ordered widths w_i and common tile area A. Apply anisotropic scaling (x,y)->(r x,s y) with positive rational r,s and clear denominators on both axes. It preserves coverage, disjoint interiors, equal areas, and ordered-width distinctness. The ONLY forbidden scale ratios r/s for strict nonsquare pairwise noncongruence (orientation disregarded) are

    r/s = A/(w_i w_j),    1<=i<=j<=24.

For i=j this is a square tile; for i!=j it is a rotated-congruent pair. Proof: original height h_i=A/w_i. The transformed widths are r w_i and heights s h_i, so equality of ordered dimensions is impossible for distinct widths. Rotated equality requires r w_i=s A/w_j and r w_j=s A/w_i, which are the same equation. This gives <=24*25/2 bad positive ratios (at most 300) in any such pattern, and all rational positive ratios outside this finite set produce exact perfect nonsquare partitions.

Independent replay of the linked integer coordinates verified all 24 equal tile areas, canvas coverage by equal total area and disjoint interiors, and 276 pairwise noncongruence/overlap tests. Their widths have gcd 1; heights have gcd 2. Halving the vertical coordinates is the primitive 16128 x 6600 pattern with tile area 4435200. For this primitive pattern there are **262 distinct bad ratios** among 300 indexed pairs. Maximal multiplicity is three (ratios 4/7,12/35,3/7,11/28). Four other useful literal outcomes:
- Ratio 1 has precisely rotated pairs (tiles 1,11) and (2,18), so the primitive pattern fails strict perfection.
- Ratio 2 has precisely pair (4,14), so doubling *only the horizontal axis* also fails.
- Ratio 1/2 has no forbidden pair; doubling only the vertical axis reproduces the 16128 x 13200 certificate.
- Since primitive horizontal widths and primitive vertical heights have gcd one, any rational scaling giving integer tile dimensions must have integer axis factors. Scale product 1 fails; of the two product-2 choices only (1,2) is legal. Hence this is the uniquely oriented least-area integer realization in the fixed affine pattern. Global minimality outside the pattern is not claimed.

This derives a complete finite degeneracy fence for the actual 24-piece certificate, not a proof that the 24 variables in the Jacobian reduction have any correspondence with the tiles. The source notes the minimum-piece exclusion is computer-assisted and separate from the construction verifier.

## 4. Where the 3->5 program is exact, and where it remains an analogy

For regular tessellations with face size p and vertex valence q, Euler curvature gives 1/p+1/q-1/2. Zero gives the three Euclidean regular tilings (3,6),(4,4),(6,3); positive gives the five spherical Platonic types (3,3),(3,4),(4,3),(3,5),(5,3). The hyperbolic side is negative. This three-to-five change is an actual global closure inequality, not an assertion about merely counting preferred numbers. In the diameter-two Moore graph setting, local balls have 1+d+d(d-1)=d²+1 vertices; exact closure gives C5 at d=2 and Petersen at d=3. Requiring no duplicate endpoints of short nonbacktracking paths converts a local growth count into a global structural constraint.

The useful unifying question is: what is retained by the local certificate, and what extra condition forces global closure? The proper local homeomorphism theorem gives a clean template for the Jacobian case: a proper everywhere-local-homeomorphism of connected complex affine space onto complex affine space is a covering, and the simply connected target forces degree one. The explicit map violates properness. The exact tau degeneration proves two sheets escape, so no finite local check of the determinant forces a global inverse. The Mondrian pattern preserves containment and equality under nonzero scaling but has a finite list of aspect ratios where noncongruence fails. Moore closure is yet another mechanism: a combinatorial injectivity condition on a finite ball. These are structurally comparable as control of *global collisions* after a local certificate, but the invariants, compactness conditions, and physical carriers differ. No implication from one open problem to another is asserted.

One concrete next direction for the planar Jacobian question is to try proving a dimension-two obstruction to the specific kind of asymptotic three-sheet escape above, not to infer that dimension 3 or 5 alone creates a counterexample. The original 3-variable map has an explicit discriminant deletion; a 2-variable Keller map would require a different argument. For the Fermat/Pollock program the corresponding missing step is an actual obstruction to all later rungs, rather than a finite list of geometrically attractive survivors.

Archive lenses:
* [First-hit/carry shell distinction](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session222_tiling_recursions_20261107/shells/REPORT.md) separates identical cell counts and actual incidence embeddings.
* [Signed dyadic square-sum spider](https://github.com/eliottcassidy2000/each-problem/commit/a2d39fcadc57beda1334e0eb73bd0e243475de9a) has exact finite arm structure and a five-site center mode despite unbounded arm count.
* [Rooted graft physical lattice](https://github.com/eliottcassidy2000/each-problem/commit/4889bd4683eab7085b552ae2f8c170a83d4c51ad) distinguishes an invertible local/state operation from realizing every physical input.
* [Riemann integral bad-prime fiber law](https://github.com/eliottcassidy2000/each-problem/commit/fe96799fdca9703c6b4379928ec47ec35bc2d372) is the arithmetic counterpart: nonzero constant determinant does not identify the integral fiber behavior without a precision gate.

## Replay code

JavaScript with pinned cubic text as src and linked CSV as csv; no CAS dependency.

```js
function gcd(a,b){if(a<0n)a=-a;if(b<0n)b=-b;while(b)[a,b]=[b,a%b];return a}
function rat(a,b=1n){if(b<0n){a=-a;b=-b}let g=gcd(a,b);return [a/g,b/g]}
function add(a,b){return rat(a[0]*b[1]+b[0]*a[1],a[1]*b[1])}
function mul(a,b){return rat(a[0]*b[0],a[1]*b[1])}
function pow(a,n){if(n<0)return pow([a[1],a[0]],-n);let x=[1n,1n];for(let i=0;i<n;i++)x=mul(x,a);return x}
function eq(a,b){return a[0]===b[0]&&a[1]===b[1]}
function evaluate(line,X){
 let s=line.split("=")[1].trim().replace(/\s+/g,"").replace(/\*\*/g,"^"),sum=[0n,1n];
 for(let term of s.match(/[+-]?[^+-]+/g)){
  let sign=term[0]==="-"?-1n:1n;term=term.replace(/^[+-]/,"");let [num,den]=term.split("/");
  let t=rat(sign,den?BigInt(den):1n);
  for(let f of num.split("*"))if(/^\d+$/.test(f))t=mul(t,[BigInt(f),1n]);else{
   let m=f.match(/^u(\d+)(?:\^(\d+))?$/);if(!m)throw Error(f);t=mul(t,pow(X[+m[1]-1],+(m[2]??1)))
  }
  sum=add(sum,t)
 }
 return sum
}
const U=[[1,1,1],[-3,2,-1],[13,2,-2],[-9,4,0],[3,1,-2],[3,2,1],[9,1,-2],[3,2,1],[99,4,-3],[3,2,0],[-3,4,-1],[3,2,0],[-45,8,-2],[-13,2,-1],[1,2,2],[-9,4,-2],[-1,1,2]];
const G=[[-15,8,-1],[567,16,-2],[-9,2,0],[13,2,1],[-39,4,-2],[-3,2,1]];
let checked=0;
for(let j=1n;j<=30n;j++)for(let sign of [1n,-1n]){
 let u=j*sign,X=U.map(([a,b,k])=>mul(rat(BigInt(a)*j*j,BigInt(b)),pow([u,1n],k))).concat(G.map(([a,b,k])=>mul(rat(BigInt(a)*j**6n,BigInt(b)),pow([u,1n],k))),[rat(1n,j*j)]);
 let Y=Array.from({length:24},(_,i)=>i===2?rat(-1n,4n):i===23?rat(1n,j*j):rat(0n));
 for(let i=0;i<24;i++){let got=add(X[i],evaluate(src.split("\n").find(l=>l.startsWith(`H${i+1} =`)),X));if(!eq(got,Y[i]))throw Error("collision");checked++}
}
let tiles=csv.trim().split(/\r?\n/).slice(1).map(r=>r.split(",").map(Number));
let W=16128,H=13200,A=8870400,area=0,pairs=0,bank={};
for(let [i,x,y,w,h] of tiles){if(w*h!==A||x<0||y<0||x+w>W||y+h>H||w===h)throw Error("tile");area+=w*h}
for(let i=0;i<24;i++)for(let j=i;j<24;j++){
 let [,x,y,w,h]=tiles[i],[,a,b,c,d]=tiles[j];
 if(i!==j){if(Math.max(x,a)<Math.min(x+w,a+c)&&Math.max(y,b)<Math.min(y+h,b+d))throw Error("overlap");if((w===c&&h===d)||(w===d&&h===c))throw Error("shape");pairs++}
 let p=BigInt(A/2),q=BigInt(w*c),g=gcd(p,q),key=`${p/g}/${q/g}`;(bank[key]??=[]).push([i+1,j+1])
}
if(area!==W*H||Object.keys(bank).length!==262||bank["1/2"])throw Error("aspect bank");
console.log({checked,pairs,forbidden:Object.keys(bank).length,unit:bank["1/1"],doubleX:bank["2/1"]})
```
