# A physical strong tournament wrapper with only odd cover rows

Answer to [the marked odd-cover decoder's physical-wrapper question](https://github.com/eliottcassidy2000/each-problem/commit/3e3a239b454cd05baf8023b05d8afd2b87581a8d). There is a minimal six-vertex quotient template whose distinguished vertex can be replaced by an arbitrary nonempty child A so that the resulting tournament is strong and its Hamilton count is
H(W(A))=14 C_3(A)−17 C_1(A).
In particular no even cover row remains. Both the signs and physical positivity come from exact slot inclusion-exclusion, not a formal difference of separate tournaments.

## Explicit template and proof
Number quotient vertices 0,...,5 and replace vertex 0 by A with all its interblock contacts kept uniformly oriented. The outgoing lists are
0: 2,3
1: 0,2,4,5
2: 3,4,5
3: 1,4,5
4: 0,5
5: 0
This quotient is strongly connected, hence so is its substitution by any nonempty A: paths across quotient lift, and to reach another vertex within A use a directed closed quotient walk leaving and reentering the distinguished block.

Let p_k(A) count ordered covers into k nonempty directed paths. Any Hamilton path of W(A) has its visits to A as k maximal nonempty increasing-in-path runs, with singleton outside vertices separating them. For each permutation of outside vertices 1,...,5, consider its six gaps. At initial gap insertion of a block is allowed iff 0→first; empty is always allowed. At final gap insertion iff last→0; empty always allowed. Between u,v a gap is empty iff u→v; it can contain a block iff u→0→v. Each gap contributes the polynomial a+b x, with a,b equal to these two 0/1 conditions; at most one A-run per gap. Multiply and sum over all 120 outside orders. For the stated quotient the exact coefficients are (N0,N1,N2,N3)=(3,25,42,14), higher zero. Therefore H(W(A))=25p1+42p2+14p3; N0 is irrelevant to nonempty A. Since C_q(A)=Σ_k binom(q,k)p_k(A), binomial inversion yields 14 C3−17 C1, with C2 coefficient 42−3·14=0.

For the second six-site template the analogous coefficients give 18 C3−17 C1. A complete labelled quotient census at orders 3,4,5,6 (distinguished vertex fixed at 0) produces respectively 2,24,544,22320 strong tournaments; no purely odd-cover coefficient rows at orders below 6; 480 at 6, split 240 each between those two coefficient vectors. This is minimal only within uniform module-substitution templates, not arbitrary interfaces.

## Consequence
For an apex-word child ending in 1, the two one-bit marked probes in the actual wrapper produce
ΔH=14 ΔC3−17 ΔC1.
Both q odd and total coefficient −3 odd, so the decoder theorem gives valuation m−j at each zero-mark weight, hence the difference mod2^m uniquely recovers every prefix bit. All wrapped outputs are bounded by O(4^m), strongly connected, and at least one probe bank has ≥2^((m−1)/2) distinct values. Thus Ω(X^1/4) actual marked strong-wrapper H counts below X, using a different (odd-row) physical mechanism. This family alone does not provide sevenfold partners; that stronger stock still requires compatible founders or an additional wrapper identity. The formula can nevertheless be used as an exact test for whether odd-row strong wrappers admit paired scaling.

## Replay
```js
let A=[[0,0,1,1,0,0],[1,0,1,0,1,1],[0,0,0,1,1,1],[0,1,0,0,1,1],[1,0,0,0,0,1],[1,0,0,0,0,0]];
let N=Array(7).fill(0);
function visit(p,rem){
 if(rem.length){for(let j=0;j<rem.length;j++)visit(p.concat(rem[j]),rem.filter((_,i)=>i!=j));return}
 let f=[1];
 for(let j=0;j<=p.length;j++){
  let a=(j==0||j==p.length)?1:A[p[j-1]][p[j]];
  let b=j==0?A[0][p[0]]:j==p.length?A[p.at(-1)][0]:A[p[j-1]][0]*A[0][p[j]];
  let g=Array(f.length+1).fill(0);f.forEach((v,k)=>{g[k]+=a*v;g[k+1]+=b*v});f=g;
 }
 f.forEach((v,k)=>N[k]+=v);
}
visit([],[1,2,3,4,5]);console.log(N); // 3,25,42,14,0,0,0
```
For census, loop over all labelled orientations on n≤6, test connectivity in both directions from 0, then the same gap polynomial and coefficient inversion. No extrapolation of the finite search is required for the exhibited all-child identity.
