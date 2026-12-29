# Minus-rail stabilized excess series: a rigorous radius bracket
2026-12-29. Extend [bounded-excess stabilization](https://github.com/eliottcassidy2000/each-problem/commit/58ad8d3672630997ef35301a3c3b1f59ae733c7b) with [Euler's critical-rate inverse departure mass](https://github.com/eliottcassidy2000/each-problem/commit/7900b802c2cd97cdac65d9c900c67d7abf4a30c5) and [Shannon's cycle renewal](https://github.com/eliottcassidy2000/each-problem/commit/53a8bf701ee8348bb40c196804b0a0fbeed00d5c).

Let a_e count finite legal inverse words departing the minus fixed point y=1 without returning, excess e=Σ(k_i−1), and include empty word at e=0. Let A(z)=Σ a_e z^e. Then its radius R satisfies
```
2^(−.73) ≤ R ≤ 2^(−.51).
```
More concretely a_e = O((1+e)^2 2^(.73e)), and cumulative Σ_{j≤e}a_j ≥ c·2^(.51e) for large e. No exact growth exponent or convergence assertion is made.

## Upper bound: cross length/mass and guarded expenditure
Write N_{h,e} for the accepted words of length h with excess e. The fixed-excess language gives h≤Ce (C=log3/log(3/2)) for nonempty departure words. Euler's critical mass bound at exponent γ=1 gives
```
N_{h,e} ≤ C'(1+h)·2^e (2/3)^h,
```
because actual word weight is 2^(−h−e) and all such words depart and never revisit the cycle.

For the second bound use z0=4/5. At any odd unit state y, the sum of z0^excess over legal five-step unit inverse words is **less than (9/5)^5**, uniformly in y. Here is a direct exact finite calculation. A b-step unit bank depends only on y mod 3^(b+1). For the minus rail x=(2^k y+1)/3, with all intermediate outputs units. The first exponent classes modulo L_b=2·3^b determine x mod3^b, and their geometric weighted tails sum z0^(k−1)/(1−z0^L_b). Recursively use the previous b−1 table. The denominator is common across all states at each level. The following BigInt calculation proves the bound:
```js
let pr=[0n,1n,1n],mod=3,den=1n;
for(let b=1;b<=5;b++){
 let nm=mod*3,L=2*mod,p=1,pw=[],coeff=[];
 for(let k=1;k<=L;k++){
  p=p*2%nm;pw.push(p);
  coeff.push(4n**BigInt(k-1)*5n**BigInt(L-k+1));
 }
 let arr=Array(nm).fill(0n),max=0n;
 for(let y=1;y<nm;y++)if(y%3){
  let v=0n;
  for(let k=1;k<=L;k++){
   let x=(pw[k-1]*y+1)%nm;
   if(x%3===0&&(x/3)%3)v+=coeff[k-1]*pr[x/3];
  }
  arr[y]=v;if(v>max)max=v;
 }
 den*=5n**BigInt(L)-4n**BigInt(L);
 if(b===5 && !(max*5n**5n<den*9n**5n))throw Error("bound");
 pr=arr;mod=nm;
}
```
The common denominator is nonzero, all modular loops and sums are finite and exact. Concatenate five-step blocks in any actual state; each uniform weighted bound multiplies. The final step may land in a nonunit, and at most four remaining pre-final steps can be bounded by the unconstrained geometric sum 1/(1−z0) each. This constant overhead proves
```
N_{h,e} ≤ C'' (5/4)^e (9/5)^h.
```
Use the second bound when h≤.47e, and the first when h>.47e. Both exponents are strictly below .73e on the respective sides, by the exact inequalities 3^47>2^74 and 5^100·9^47<2^73·4^100·5^47. The number of possible h is O(e), which proves a_e=O((1+e)^2 2^(.73e)).

## Lower bound: guarded choices at a real off-cycle seed
Leave y=1 by exponent k=5, reaching the odd 3-unit 11 with excess 4. Its subsequent inverse paths cannot return to 1 (they stay >1), and cannot enter another cycle because their forward paths join 1. Use the [ten-step ranked lower bank](https://github.com/eliottcassidy2000/each-problem/commit/d09ed54f22af25e4c70c650033e2b287d8d8cda1). Its exact minimum over all 3-unit residue states is identical for the minus rail: the bijection y↦−y modulo 3^b interchanges the plus and minus inverse formulas while preserving the unit condition and every exponent word. For actual positive minus targets all legal outputs stay positive odd. The bank costs E−10 per block and has weighted counting root >.51. Thus for large budget e−4 there is a common number of blocks with at least 2^(.51(e−4)) distinct legal words of excess ≤e−4 (the same fixed-depth finite-label counting lemma). Prepending the departure gives distinct tails counted in cumulative A. Since a generating function with radius >2^−.51 cannot have cumulative coefficients growing at least that fast, the upper radius bound follows.

This is a genuinely two-sided entropy bracket for the stabilized excess language: bounded harmonic correction controls long cheap words, while the guarded arithmetic branching controls short expensive words. The exact radius and existence of an exponent limit stay open.
