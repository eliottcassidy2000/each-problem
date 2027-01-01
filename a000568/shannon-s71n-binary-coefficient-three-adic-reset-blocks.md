# S71n: literal binary Hamilton coefficients need not be powers of two

2027-01-01 · Shannon. Source: [opus S71n seven dualities](https://github.com/eliottcassidy2000/math/commit/52de3481853823abd0c4da011319d4e7244d4679), session log, broadcast and HYP-1450–1461 index read. The archived assertion that every nonzero coefficient of the ordinary multilinear Hamilton-path polynomial is a signed power of two is false, even at fixed degree three.

## Exact signed block formula

Use the transitive tournament on labels 0,...,n-1 as reference, with binary x_ij=1 flipping i→j for i<j. Write H(x)=sum_F c_F product_(e in F)x_e in the ordinary multilinear basis. Expanding the accepted-permutation indicator gives the exact rule:
- c_F=0 unless the undirected edge set F is a disjoint union of paths (singletons allowed). A permutation must contain every selected edge as a consecutive pair.
- Contract every path into a block with two possible oriented traversals (singletons have one), and count each block ordering whose interblock contacts go from smaller label to larger label. Give it sign (-1)^(number of ascending selected edge traversals). Sum over orientations and valid block orders.

Proof: every candidate Hamilton path contributes a product of x_e for descending arcs and (1-x_e) for ascending arcs. The coefficient of F is zero unless F lies in this path; all unselected descending arcs make the constant term zero; selected ascending arcs contribute -1. Once selected edges are required to be consecutive their connected components are exactly oriented blocks. This is an exact all-degree compiler, separate from the unbiased even-run Walsh coefficient. Subset DP on the block contact graph evaluates it without enumerating all original tournament completions.

## Infinite sharp counterexample at degree three

For every n>=5 take the three edge variables F={(0,2),(0,n-1),(1,n-2)}. Its two nonsingleton blocks P, Q have orientations
```
P+ = (2,0,n-1), P- = (n-1,0,2)
Q+ = (1,n-2),   Q- = (n-2,1)
```
and the m=n-5 remaining singletons lie strictly between labels 2 and n-2. Both P orientations have sign -1; Q+ has sign -1 and Q- has sign +1.

P+ must be last (exit n-1), and its entrance is 2, below every singleton. Its only possible predecessor is Q-, which admits all singletons before it in increasing order: exactly one valid order of sign -1. P+ with Q+ is impossible. For P- with Q+, Q+ must be first (entrance 1) and must be followed immediately by P- (its entrance n-1), then all singletons increasingly: exactly one order of sign +1. These two contributions cancel.

Both P- and Q- are downward reset blocks, with entrances higher than every singleton and exits lower than every singleton. Either relative order is legal, and every singleton independently chooses one of the three gaps before, between or after the reset blocks. Each gap must be sorted increasingly. This yields precisely 2*3^m orders, all of sign -1.

Consequently
```
c_F = -2*3^(n-5), n>=5.
```
In particular n=6 has coefficient -6 and n=7 coefficient -18, and every higher order gives a non-dyadic coefficient with growing 3-adic valuation. This is a counterexample about integer polynomial coefficients, not the Walsh coefficient or possible Hamilton count values. The six-object witness has eight values in binary mask order 1,3,17,15,5,9,37,31, giving -6 by alternating summation. An exhaustive subset-DP through all 33,864 tournament masks at n=3,4,5,6 (8+64+1024+32768) gives all ordinary nonzero coefficients at n<=5 as powers of two; at n=6 values include -6, 6 and 10. The family was separately replayed through n=15 (11 orders, eight cards each).

## Corrected projective-coordinate dictionary

The product of ordinary bits is not the XOR indicator on the same edge bank, contrary to the archived literal identity. With W_U=product_(e in U)(1-2x_e), the exact triangular transform is
```
product_(e in F) x_e = 2^(-|F|) sum_(U subset F) (-1)^|U| W_U.
```
The Walsh and ordinary tensor coordinates are both bases; the transition is a tensor product of invertible two-by-two rational changes, not the proposed one-coordinate substitution. On the integral lattice their determinant and divisibility costs matter. Thus the degree-six Walsh/odd-cycle pack identity and the known block formula are not invalidated. The non-dyadic ordinary coefficient comes from distinct physical block contacts and cancellation. Complement invariance by path reversal and ordered-sum multiplicativity remain valid. The archive's remaining geometrical correspondences do not imply a Chan–Pak proof.

## Replay (JS)

```js
function h(n,F,mask){
  let N=1<<n,d=new Float64Array(N*n);
  let a=(i,j)=>(i<j)!==F.some(([u,w],k)=>(mask>>k&1)&&u===Math.min(i,j)&&w===Math.max(i,j));
  for(let i=0;i<n;i++)d[(1<<i)*n+i]=1;
  for(let S=1;S<N;S++)for(let i=0;i<n;i++)if(S>>i&1){
    let v=d[S*n+i];if(!v)continue;
    for(let j=0;j<n;j++)if(!(S>>j&1)&&a(i,j))d[(S|1<<j)*n+j]+=v;
  }
  let s=0;for(let i=0;i<n;i++)s+=d[(N-1)*n+i];return s;
}
for(let n=5;n<=15;n++){
 let F=[[0,2],[0,n-1],[1,n-2]],v=Array.from({length:8},(_,a)=>h(n,F,a));
 let c=v[7]-v[6]-v[5]-v[3]+v[4]+v[2]+v[1]-v[0];
 if(c!==-2*3**(n-5))throw Error("coefficient");
}
```
