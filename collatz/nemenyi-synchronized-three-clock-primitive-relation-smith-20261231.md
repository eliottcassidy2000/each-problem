# The synchronized physical Collatz clocks have a primitive three-way affine relation

2026-12-31. The [sharp synchronized 6/7/8 inverse clocks](https://github.com/eliottcassidy2000/each-problem/commit/3d4a61cce150b66a80eb23b98128e7e11fa9cd2b) give three distinct positive 3-unit predecessors of a single fertile root. Compare the actual [GLn Fibres source](https://github.com/constantterm/gln/blob/9924a353b78b2920c20fdf585ae0e302d6206451/Challenge.lean#L13441-L13640), where tendsto_overlap and tendsto_corank are separate axioms and the Chinese-remainder assertion is multiway. This note exhibits a literal finite affine-coefficient rank model from the physical clocks. It is not an identification with the source's geometric fibers.

## Literal primitive relation, every root and clock

Fix one root residue y0 in {1,2,4,5,7,8} mod 9 and y=y0+9t. Write L=6,7,8. The three selected inverse words are E^L and E^a O E^(L-1-a), E^b O E^(L-1-b), where a<b are the two fertile positions from 0..5 for L=6,7, or 1..6 for L=8. Since 2 generates units modulo 9, b-a is exactly 2 or 4. Put S=2^L, B=2^(L-1-b), A=2^(L-1-a)=2^(b-a) B. Their actual endpoints are the integer affine functions
    F0(t)=S y, Fa(t)=(S y-A)/3, Fb(t)=(S y-B)/3.
Consequently the following exact simultaneous three-way relation holds for EVERY integer t with positive y:
    (1 or 5) F0 + Fa = (4 or 16) Fb,
where the paired coefficients are (1,4) when b-a=2, (5,16) when b-a=4. This is simply
    ((2^(b-a)-1)/3) F0 + Fa - 2^(b-a) Fb = 0.
The integer relation is primitive (coefficient of Fa is one). Every pair of affine polynomials spans a 2-dimensional Q-space, since their slopes/intercepts have nonzero determinants. Yet their joint span has dimension 2; the sum map from the three named coefficient lines has exactly a one-dimensional kernel. Thus a genuine higher-order linear dependency already exists in the actual three-branch clock. Pairwise zero intersection of these lines is NOT probabilistic independence of the three values at one common root; in fact any named value determines the root.

## Exact integral finite-precision register

Represent the functions by integer coefficient columns (coefficient of t, constant):
    M = [[9S,3S,3S],
         [S y0,(S y0-A)/3,(S y0-B)/3]].
Its three 2x2 minors are -3SA,-3SB,S(A-B). Because A/B=4 or16, their gcd is 3SB. Every entry is divisible by B; the last intercept has exactly that 2-adic content (its quotient by B is odd), and S y0 is a unit at 3. The gcd of ALL entries is therefore B. The Smith factors of M are exactly
    (B,3S).
The integer right kernel is the primitive vector above. At modulus p^E the right-kernel population is exactly
    p^(E+min(E,v_p(B))+min(E,v_p(3S))).
For p odd other than 3 the full read has two independent coordinates and exactly the single primitive relation. At p=5 the odd/odd two-column read loses rank precisely for the gap-four rails, although the full three-column read still has rank 2. At p=3 the full read has one extra unit of Smith loss; at p=2 its two marked loss lengths are L-1-b and L. This separates the integral relation and bad-reduction losses.

Tensoring the three coefficient lines with an arbitrary independent r-dimensional Q-register gives pairwise trivial intersections, total dimension 2r instead of 3r, and joint relation dimension r. This realizes the sharp three-space rank obstruction algebraically; it does NOT turn r independent algebraic parameters into r physical Collatz roots. For actual integer endpoints the one common root parameter is retained throughout.

## Coherent extension to any finite physical tree

All choices of a,b at every node through macro level h are fixed by a root residue modulo 3^(h+1). This follows from the unit-slope affine action at each E-only macro and loss of at most one ternary digit at each O-containing macro; every next choice needs only mod 9. Hence every chosen descendant endpoint is an affine polynomial in the common integer parameter of that root cylinder. The common parameter plus the constant 1 span the coefficient register. The three-way relation can be used locally at every node; to reconstruct the FULL kernel of all endpoint functions, instead retain one affine edge equation for every nonroot vertex plus the constant and root marks. These edge equations solve recursively for every child, are independent by triangular ordering, and span the entire rational relation kernel when including those two marks. A local sibling relation alone does not generate all cross-family comparisons. This is the precise distinction between independent path addresses and affine coefficient rank, and does not identify these marked functions with global sections or prove Collatz descent.

## Exact replay
```js
let checked=0
const gcd=(a,b)=>{a=a<0n?-a:a;b=b<0n?-b:b;while(b)[a,b]=[b,a%b];return a}
for(const L of [6,7,8])for(const y0 of [1,2,4,5,7,8]){
 let ks=[]
 for(let k=L===8?1:0;k<=(L===8?6:5);k++){
   let r=(2**(k+1)*y0)%9;if(r===4||r===7)ks.push(k)
 }
 let [a,b]=ks, S=2n**BigInt(L), A=2n**BigInt(L-1-a), B=2n**BigInt(L-1-b)
 let q=2n**BigInt(b-a),Y=BigInt(y0)
 let M=[[9n*S,3n*S,3n*S],[S*Y,(S*Y-A)/3n,(S*Y-B)/3n]]
 let dd=M.flat().reduce(gcd,0n)
 let minors=[[0,1],[0,2],[1,2]].map(([i,j])=>M[0][i]*M[1][j]-M[0][j]*M[1][i])
 if(dd!==B||minors.reduce(gcd,0n)/dd!==3n*S)throw Error("Smith")
 for(let t=0;t<1000;t++){
   let y=Y+9n*BigInt(t),f0=S*y,fa=(S*y-A)/3n,fb=(S*y-B)/3n
   if((q-1n)/3n*f0+fa!==q*fb)throw Error("relation")
   checked++
 }
}
console.log(checked)
```
All 18 Smith matrices and 18,000 physical relation checks pass. The proof is exact over the full residue cylinders.

## Three archive lenses
- [Shared versus independent inverse-tree Galois memory](https://github.com/eliottcassidy2000/math/commit/beab7d6214c575b82f005ccbe643f95e99091ee6): repeated use of a shared parameter collapses independent-looking branches; similarly all our endpoint functions have one physical root parameter.
- [Mixed-prime affine clock relators](https://github.com/eliottcassidy2000/math/commit/d63e8676d38cf31627ff39db65f86a247a6e2b92): few coherent relations can be stronger than a list of isolated projections; here the integer Smith losses record their true reduction.
- [Half-turn affine endpoint splitting](https://github.com/eliottcassidy2000/math/commit/67fca88bf3f1db714e3c29a878d2a39fc3a1d251): literal polynomial identity between two phases supplied the sharper shared clock; the present 4/16 relation is a different exact three-phase identity.

The [three-line rank-profile hierarchy](https://github.com/eliottcassidy2000/each-problem/commit/9e13870031d47750908002867d5838914f262501) describes the general rank obstruction; now it has a particular physical affine carrier. No implication for all the source's hypotheses or global Collatz.
