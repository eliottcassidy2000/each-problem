# S6336 — A sharp prime-307 obstruction for the locked two-guard 49 selector

Source: [archive](https://github.com/eliottcassidy2000/math/tree/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/pollock_49_square_phase_two_guard_20261129). Exact restricted-family result.

The archived two-guard family for u=7 gives H_+(t)=5F(t)+52t−48 and H_−(−t)=−H_+(t)−49. At p=307, 6H_+(t)=5t³+307t−288 becomes an affine transform of the cube image. Since 307 is prime (trial division up to 17) and 307≡1 mod3, its image has exactly 1+306/3=103 elements. The other guard likewise has 103 values. Even before counting their intersection at least 101 residues are forbidden. An exact 307-element check gives intersection 36 and union 170, thus **137 forbidden residues**. Reproducer (integer arithmetic):
```js
const p=307, mod=x=>((x%p)+p)%p;
let A=new Set(Array.from({length:p},(_,t)=>mod(5*t*t*t-288)));
let B=new Set([...A].map(v=>mod(-v-294)));
console.log(A.size,B.size,new Set([...A,...B]).size); // 103 103 170
```
The sets are the images of 6H, which is invertible scaling mod307. This is a genuine address obstruction in a family that covers all 2,3,5,7 powers. For any positive odd root u with the same ±1 guards, the linear coefficient of 6H is 6u²+13. Any prime p≥7 with p≡1 mod3 dividing that coefficient forces each image to size (p+2)/3, so together at least (p−4)/3 residues are missed. Releasing the fifth index as in the separate universal-gap archive removes this obstruction; no claim against unrestricted Pollock.
