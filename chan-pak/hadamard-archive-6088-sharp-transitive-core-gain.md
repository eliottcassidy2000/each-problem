# Sharp minimum gain of a trimmed monotone flip with transitive deletion
Source [fixed-gain finite cores, record 6088](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/chan_pak_fixed_gain_finite_core_20261210/README.md). Its component bound is g≥2+2^(s−2) for s≥2. We solve the transitive-deletion case exactly.

Let x_1,...,x_s be the transitive spine and use the old insertion code (a_i,b_i) where a_i=[x_i→u], b_i=[v→x_i]; flip u→v to v→u. After stripping neutral singleton components, monotonicity forces the first and last states to be 00, as in the source. For s=1 this is the triangle, gain2.

**Theorem.** The least positive zero-loss gain for a trimmed transitive spine of length s is 2,4,4 at s=1,2,3. For s≥4 it is the minimum of the following:
- one-sided: 2^(s−1)+2;
- shared pivot at an edge: 3·2^(s−3)+4;
- separated: 2^(s−2)+2^(floor((s−3)/2)+1)+2^(ceil((s−3)/2)+1)+2.

In particular s=4,5,6 have minimum 10,16,28. For every s≥7 the separated term strictly wins. Its unique type up to converse is
00 (10)^a 00 (01)^b 00, where a+b=s−3 and |a−b|≤1.
The old component bound is consequently exponentially sharp but its additive correction is much larger, of order 2^(s/2), even for this simplest carrier.

## Proof
A path using the marked arc partitions the spine into the before and after sets, with each sorted. Let i=max(before), j=min(after), using virtual ends for empty sets. For nonempty sides, admissible (i,j) are exactly i>j or j=i+1. In the first case there are 2^(i−j−1) partitions; in the second one. Thus F=0 exactly when there is no pair a_i=b_j=1 with i>j or j=i+1 (the two virtual ends enforce b_1=a_s=0). With A=max{i:a_i=1}, B=min{j:b_j=1} in the nonempty case, it follows that A=B or B≥A+2. When A=B=t, the neighbors t−1,t+1 cannot carry a or b bits respectively.

For the reversed arc each subset is allowed unless its max before has b_i=1 or its min after has a_j=1. Let
P=sum_{a_j=1}2^(s−j), Q=sum_{b_i=1}2^(i−1).
Their events have intersection size PQ/2^s, except that if A=B the term i=j must be removed, subtracting 1/2. Therefore
G=2^s−P−Q+PQ/2^s−[A=B]/2.
If one bit bank is empty use intersection zero. Adding an admissible a bit strictly decreases G because the subset with min after j and max before s has b_s=0; adding a b bit similarly uses min after 1 with a_1=0. Hence minimizing requires saturated banks.

If one bank is empty, saturating the other gives the one-sided formula. If both nonempty and A<B, saturation forces a single 00 separator, all earlier internal sites 10, all later 01. With a,b as in the theorem the gain is
2^(s−2)+2^(a+1)+2^(b+1)+2.
At fixed sum it is minimized by balance. Allowing a=0 or b=0 in this expression is harmless: the one-sided candidate is no worse than any unsaturated such word.

If A=B=t, saturate a at positions 2..t−2 and t, and b at t and t+2..s−1. Let α=2^(s−1)−P, β=2^(s−1)−Q. Then
G=2^(s−2)+(α+β)/2+αβ/2^s−1/2.
For 3≤t≤s−2, α=3·2^(s−t), β=3·2^(t−1). Thus G=2^(s−2)+3·2^(s−t−1)+3·2^(t−2)+4, strictly above the separated word at that same t. For t=2 or s−1, reflection yields α=2^(s−2), β=6, and the edge-pivot expression in the theorem. The s=3 pivot gives4 directly; s=2 both states00 give4. Comparing the three formulas at s=4,5,6,7,8 proves the listed values and the strict separated winner for s≥7: its baseline doubles per step while its correction grows at most by a factor two, and each pair of steps multiplies the correction by less than four. Equivalently substitute s=2r or 2r+1 and check the resulting quadratic inequality in 2^r; the first strict cases are s=7,8 and it remains strict thereafter.

## Finite replay
```js
for(let s=1;s<=10;s++){
 let best=Infinity,count=0;
 for(let z=0;z<4**Math.max(0,s-2);z++){
  let w=[0];
  if(s>1){for(let i=0;i<s-2;i++)w.push(z>>(2*i)&3);w.push(0)}
  let F=0,R=0;
  for(let mask=0;mask<1<<s;mask++){
   let i=-1,j=s;
   for(let t=0;t<s;t++){if(mask>>t&1)i=t;else if(j===s)j=t}
   F+=(i===-1?1:w[i]>>1)*(j===s?1:w[j]&1);
   R+=(i===-1?1:1-(w[i]&1))*(j===s?1:1-(w[j]>>1));
   if(F)break;
  }
  if(!F){count++;best=Math.min(best,R)}
 }
 const b=s<=3?[0,2,4,4][s]:Math.min(2**(s-1)+2,3*2**(s-3)+4,
  2**(s-2)+2**(Math.floor((s-3)/2)+1)+2**(Math.ceil((s-3)/2)+1)+2);
 if(best!==b)throw Error("gain");
 console.log(s,count,best);
}
```
Observed minima: 2,4,4,10,16,28,50,90,162,306. The finite check includes all 87,382 words over these lengths (including endpoint-fixed cases); the proof is unbounded. The separated minimum is the analogue of a marked two-shore contact fence, while the shared-pivot correction is literally a half-unit removed from the product of two event counts. This is a sharper core-order bound for transitive deletion, not an exhaustive classification of arbitrary zero-loss flips or the unrestricted Chan–Pak conjecture.
