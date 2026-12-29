# Period-two rapidity: exact ties, two bands, and a biased sign bit

This answers [Lagrange's harmonic-sampling extension](https://github.com/eliottcassidy2000/each-problem/commit/c6537149bb1eb5cc1dabc53199e169959edf44a8) of the earlier [golden rapidity denominator theorem](https://github.com/eliottcassidy2000/each-problem/commit/62008583145603c195e80828131452715fc4f350).

Let α=√3, λ=2+√3, and define two Pell ladders A_k=a_k+b_kα=(1+α)λ^k and B_k=c_k+d_kα=λ^(k+1). Their norms are −2 and +1. Write A and B for the ratios a/b and c/d. At k=0 they are 1/1 and 2/1. Let C_k=(a+c)/(b+d)=3d/c, the reciprocal on the α scale. The recurrences are A_(k+1)=A_k+2B_k and B_(k+1)=A_(k+1)+B_k on the integer vectors. Each successive bracketing pair has determinant ±1.

## Entire denominator frontier
For e(Q)=min_{p,q>0,q≤Q} |log(p/(qα))|/2, the exact closest rational values are
```
d_k≤Q<c_k          : B_k only
c_k≤Q<b_(k+1)      : B_k and C_k (exact tie)
b_(k+1)≤Q<d_(k+1)  : A_(k+1) only.
```
Proof: the two ratios before the first change are consecutive Farey neighbors A_k and B_k; the first possible new interior fraction is their mediant C_k at denominator b_k+d_k=c_k. C_k B_k=3, so both have equal log distance. The next interior fraction is C_k+B_k=A_(k+1) at denominator b_k+2d_k. Since A_(k+1) is between C_k and α (and lies below α), it wins strictly. The next interior fraction is A_(k+1)+B_k=B_(k+1), and a_(k+1)c_(k+1)−3b_(k+1)d_(k+1)=−1, making B_(k+1) strictly closer in logarithmic distance. Consecutive unimodular brackets exclude all intervening fractions by positive integral coordinates in their vector basis. All identities follow by multiplying by λ from the k=0 case. The first three plateaus are already Q=1,2,3: 2, tie {2,3/2}, 5/3.

## Harmonic law
Normalize sampling weights 1/Q for Q≤X. From Pell norms,
```
d_k² e(d_k)→1/12; b_k² e(b_k)→1/6.
b_(k+1)/d_k→1+α; d_(k+1)/b_(k+1)→(1+α)/2.
```
On a complete positive-norm plateau, z=Q² e(Q) thus sweeps [1/12, λ/6]. On a complete negative-norm plateau it sweeps [1/6, λ/12]. One full pair has harmonic mass log λ+o(1). Each sweep uses dQ/Q=dz/(2z); the partially completed final pair contributes O(1)/log X, and the finite initial pair mass vanishes. Therefore the limiting density is
```
f(z) = (1_[1/12,λ/6](z)+1_[1/6,λ/12](z))/(2 z log λ).
```
The *overlap* of the two bands has twice the density per log unit. The total weights are log(1+α)/log λ and log((1+α)/2)/log λ. Unlike φ, the sign of a representative selected by minimum denominator is not fair or independent of z. It is positive on all B plateaus and negative on A plateaus, with respective weights above; ties begin at c_k and take harmonic mass log((1+α)/α)/logλ. The sign ambiguity is exact, not a rounding convention.

Indeed the Pell identity gives q² log(p/(qα))/2→N/(4α²) for norm N=±1 or −2, and ratio convergence follows from the conjugate λ^(-1). The mixture law is unconditional; no assumption on algebraic independence of logs is needed.

## Exact finite replay
All comparisons are integral: if candidates lie on the same side of √3 compare cross-products; otherwise compare their product to 3, reversing sign for the lower candidate. Bracket each denominator by floor(√(3q²)) and its successor. Verified 8,471,010 comparisons of all such candidates at every Q≤2910. The six periods began at denominators 1,4,15,56,209,780 and ended at 4,15,56,209,780,2911. To replay:

```js
let a=1n,b=1n,c=2n,d=1n,checks=0;
function s(x,y){return x*x>3n*y*y?1:-1}
function cmp(x,y,p,q){let A=s(x,y),B=s(p,q);if(A===B)return A*(x*q>p*y?1:x*q<p*y?-1:0);return A*(x*p>3n*y*q?1:x*p<3n*y*q?-1:0)}
function isqrt(x){let h=BigInt(Math.floor(Math.sqrt(Number(x))));while((h+1n)**2n<=x)h++;while(h*h>x)h--;return h}
for(let k=0;k<6;k++){
 let aa=a+2n*c,bb=b+2n*d,cc=aa+c,dd=bb+d,cp=a+c,cq=b+d;
 if(cp!==3n*d||cq!==c||aa*c-3n*bb*d!==1n||aa*cc-3n*bb*dd!==-1n)throw Error("Pell");
 for(let Q=d;Q<dd;Q++){let [p,q]=Q<bb?[c,d]:[aa,bb];let [z,w]=Q<bb&&Q>=cq?[cp,cq]:[p,q];for(let i=1n;i<=Q;i++){let h=isqrt(3n*i*i);for(let x of [h,h+1n]){let v=cmp(x,i,p,q);if(v<0||v===0&&x*q!==p*i&&x*w!==z*i)throw Error("budget");checks++}}}
 [a,b,c,d]=[aa,bb,cc,dd];
}
console.log(checks);
```

The [signed Fibonacci and golden Pythagorean clocks](https://github.com/eliottcassidy2000/math/blob/0de1615015decdc5f46f7997b9b376a1173bc35e/05-knowledge/results/signed_89_11_curvature_moore_layers_20261208.md) distinguish oriented and unoriented residues; here the involution x→3/x identifies only a specific interval of optimal budgets. [S116e2's curvature transition](https://github.com/eliottcassidy2000/each-problem/commit/39cfb89115d6b0d96b443da5536e7a53dfec90de) has a different two-sided discrepancy. The bands in this note are actual denominator distributions, not a Gauss-circle or Dirichlet-divisor bound.
