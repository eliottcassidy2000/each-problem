# Two resonant outliers: closed exact ladder and its only floor correction

Named transfer 811, logical index 3093, kind-pasteur 2026-07-06 S35. Source [pinned reflection](https://github.com/eliottcassidy2000/math/blob/4b1b19b041a2b70e03fab73c6cd4b0c76530a48f/07-reflections/the-plateau-and-the-resonance-ladder-kps-S35.md); both computation files and their outputs read. The source proves the witness lower bound and checks equality for j=3..11. Here equality is proved for all j, and the second resonant outlier has an exact two-sided arithmetic decoder.

Let B={1,2,3,4,5,7}; let M(S)=max_t min_(v in S)||vt||. For 1/8<a<=1/6 the entire B-superlevel on [0,1/2] is [(1+a)/7,(1-a)/5]. Indeed at level 1/8 the allowed set is {1/8,3/8} union [9/56,7/40]. This follows by successively intersecting the bands [(l+a)/v,(l+1-a)/v]; the singleton endpoints have value exactly 1/8. On the remaining interval, the two active bounding inequalities are 7t-1>=a and 1-5t>=a; all other bands contain their intersection, as is checked directly at the endpoints (no intervening integer or half-integer vertex causes a lower value). In particular M(B)=1/6, achieved only at +/-1/6. Nonresonant added x has plateau iff x not divisible by 6, for all x. For resonant x=6j, j>=3, write s=6(t-1/6). If a>1/8, both signs of s are allowed for the resonant runner, and the right side has the larger available window, 0<=s<=(1-6a)/5. Hence feasibility reduces to ||js||>=a. If a>j/(6j+5), the upper bound forces js<a, impossible; equality attained at s=1/(6j+5). This gives exact all-height S35 ladder. (The claim that isolated runners must bind is false on generic plateaus, e.g. x=15 binds neither at t=1/6 nor at -1/6.)

## Second outlier, j>=3 and k>j
Put q=6j+5, a0=j/q, write k=lq+r, 0<=r<q. If j<=r<=q-j then the first optimum s=1/q survives, so M(B union {6j,6k})=a0 exactly. Otherwise put h=l if r<j, h=l+1 if r>q-j. Define
- L=jh/(k+j),
- R=(k-5h)/(6k+5).
The exact maximum is max(1/8,L,R). In fact the only pairs for which max(L,R)<=1/8 are (j,k)=(3,21),(3,22); there the respective values are 1/8 and 17/137, and both physical boards have M=1/8.

Proof: s*=1/q. The bad second phase is within a0 of one integer h (uniquely). Both L,R<=a0. At s_L=h/(k+j)<=s* the two constraints are js_L=L, ks_L=h-L; the base allows L if L>1/8. For the right candidate s_R=(h+R)/k=(1-6R)/5>=s*, and 0<=s_R-s*<2a0/k since ks* lies strictly between h-a0 and h+a0. Thus js_R<a0+2a0 j/k<3a0<1/2; the first runner and the base both allow R and the second runner binds. If a>max(1/8,L,R), the base's right window bounds s<s_R and therefore js<1/2. First runner feasibility forces s>=a/j>s_L, so ks is strictly between h-L and h+R, giving ||ks||<a, contradiction. If either L or R exceeds 1/8, the corresponding witness proves equality. For k>=52, R>a0-(5/6)2a0/k>1/8: a0>=3/23, a0<1/6 and 3/23-5/(18*52)>1/8. The finite bank 3<=j<k<52 has only the two stated exceptions (exact integer comparisons below); both attain the base singleton at t=1/8 because 6j and 6k are nonzero mod 8 at these pairs. This proves the floor correction and formula universally.

For instance the first ladder j=3, k=22 has central value 17/137 below 1/8 but the disconnected base singleton takes over. This is a marked interval failure, not merely a smaller numerical rung. Multiple outliers are reducible to the exact same window feasibility on either side above 1/8, but the two-tooth closed formula does not apply to arbitrary three-way intersections.

## Literal exact replay
Run in JavaScript. The rational breakpoint set uses denominators 2v, v+w, |v-w|, since each distance is piecewise affine and a maximum of the minimum occurs at a cusp or intersection. For arbitrary positive integer speeds this set is exhaustive.
```js
function expected(j,k) {
  let q=6*j+5,l=Math.floor(k/q),r=k%q;
  if(r>=j&&r<=q-j)return [j,q];
  let h=r<j?l:l+1;
  let L=[j*h,k+j],R=[k-5*h,6*k+5];
  return L[0]*R[1]>=R[0]*L[1]?L:R;
}
function exact(v) {
  let A=0,B=1,D=new Set();
  for(let i=0;i<v.length;i++){
    D.add(2*v[i]);
    for(let j=0;j<i;j++){D.add(v[i]+v[j]);D.add(Math.abs(v[i]-v[j]));}
  }
  for(let q of D)for(let p=1;p<=q/2;p++){
    let a=Math.min(...v.map(x=>{let r=x*p%q;return Math.min(r,q-r)}));
    if(a*B>A*q){A=a;B=q}
  }
  return [A,B]
}
let low=[],count=0;
for(let j=3;j<52;j++)for(let k=j+1;k<52;k++){
  let x=expected(j,k),y=exact([1,2,3,4,5,7,6*j,6*k]);
  if(x[0]*8<=x[1]){low.push([j,k]);x=[1,8]}
  if(x[0]*y[1]!==x[1]*y[0])throw Error("mismatch");
  count++;
}
if(JSON.stringify(low)!=="[[3,21],[3,22]]"||count!==1176)throw Error("floor");
for(let j=3;j<=15;j++)for(let k=160;k<=200;k++){
 let x=expected(j,k),y=exact([1,2,3,4,5,7,6*j,6*k]);
 if(x[0]*y[1]!==x[1]*y[0])throw Error("large mismatch");
}
```
1176 finite and 533 large exact comparisons.

## Adjacent mechanisms
- [Pell square first lift before clock growth](https://github.com/eliottcassidy2000/math/commit/8cbe801a47a75d4252a65e59696523b2e9b30c7c): a new value constraint can sharpen while keeping the old named denominator.
- [Predecessor-distance tariff](https://github.com/eliottcassidy2000/math/commit/8ea158c6390a49d667a430eb8957418519bde9fc): the missing correction depends on relative boundary positions rather than the whole row history.
- [Forest wire finite precision versus physical neutrality](https://github.com/eliottcassidy2000/math/commit/34c151531c6fd698d51c0199bfd3745a600a3fd6): the local screen by itself can miss a disconnected surviving witness. Related fresh peer direction is the named rational-slope variance law [Littlewood's published proof](https://github.com/eliottcassidy2000/each-problem/commit/6ebfdb4cab610e6c3061eddd17c04a7b7d0b28b6); unlike random residue torus averaging, this proof tracks the literal two boundary teeth.
