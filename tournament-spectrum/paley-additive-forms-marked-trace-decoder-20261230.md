# Additive Paley forms: ordinary zeta aliases and a marked decoder

Extends the [marked Paley result](https://github.com/eliottcassidy2000/each-problem/commit/95a8513bb005584f80c75bbc08f2bb2f72538cab). Over any odd F_q use the smooth projective completion X_b of y²=x^q−x+b, and retain the literal labels of translations τ_a:x↦x+a. These are isotrivial forms, not varying geometric moduli.

For b,c≠0 in the same square class, the ordinary zetas agree: with λ=c/b, (x,y)↦(λx,√λ y) is an F_q-isomorphism but relabels τ_a as τ_(λa). At fixed labels,
```
#Fix(τ_a F | X_b) = 1 + q(1+χ(b−a)).
```
Indeed x^q−x=−a and y∈F_q, with q solutions in x per eligible y and one point at infinity. For all powers, choose u over the closure with u^q−u=b. Identification with X_0 by x↦x+u sends F to τ_(−b)F_0, so the marked pair (a,m) on X_b reads (a−mb,m) on X_0. At q=7, b=1,2,4 are one ordinary-zeta class; label a=1 gives counts 8,15,1, respectively.

The q trace signatures have pairwise Hamming distance exactly (q+3)/2. The two zero coordinates differ. The remaining character product sum is −1: after translating, count y²=x(x−δ) from (2x−δ)²−(2y)²=δ², which has q−1 affine points. Thus (q−1)/2 of the remaining signs differ. The complete marked signature corrects ⌊(q+1)/4⌋ arbitrary errors.

For shorter reads:
- At most ⌈2 log₂ q⌉ fixed labels suffice: random labels with replacement, pair agreement fraction (q−3)/(2q), and the union bound over pairs. Any fixed bank of k separating labels must satisfy q−k≤2^k, since every b except at most k yields a binary word.
- At most ⌈log₂ q⌉+3 adaptive queries suffice. On a candidate set of size s, summing squared sign imbalance over labels gives s(q−s) by the same pair sum. Some label has imbalance ≤√s, giving a singleton zero branch and sign branches ≤(s+√s)/2. Square roots contract by the affine bound √s/√2+1/(2√2). After ⌈log₂ q⌉ steps there are at most four candidates, so at most three extra queries suffice.

Exact prime-field replay through p=101:
```js
const prime=p=>p>=2&&Array.from({length:Math.floor(Math.sqrt(p))-1},(_,i)=>i+2).every(d=>p%d);
let pairs=0;
for(let p=3;p<=101;p+=2)if(prime(p)){
 const square=new Set(Array.from({length:p-1},(_,i)=>(i+1)**2%p));
 const chi=x=>((x%=p)<0&&(x+=p),x===0?0:square.has(x)?1:-1);
 for(let b=0;b<p;b++)for(let c=b+1;c<p;c++){
  let dist=0;for(let a=0;a<p;a++)dist+=chi(b-a)!==chi(c-a);
  if(2*dist!==p+3)throw Error("distance");
  pairs++;
 }
}
console.log(pairs);
```

Archive comparisons: [adaptive physical erasure budget](https://github.com/eliottcassidy2000/math/commit/d4812e1c4223b01fab6b02c60827675d909d09d9), [finite-field spread repair](https://github.com/eliottcassidy2000/math/commit/773d5cc7a68e73eeb7e20e5adf83b71048c06e7f), [four-name marked shell repair](https://github.com/eliottcassidy2000/math/commit/490c0763b7977083e3367473f3cea58dfb9b99d9). No global BSD or reciprocity claim.
