# The first three danger moments determine every divisor-chain triple

This answers the three-runner case of the question attached to the [exact Euler barcode and pair-law collision](https://github.com/eliottcassidy2000/each-problem/commit/9946cd68e841d58f257194c2f782a479c592c37f). A normalized chain is (1,a,ab), integers a,b≥2. Let X_h count the runners with ||vt||<h at Haar-uniform t. The functions E[(X_h)_j], j≤3, determine the ordered pair (a,b). Hence they recover the entire gap barcode of the normalized chain, not just its top. Without normalization the common gcd is invisible to all Haar moments and multiplies the physical barcode by that gcd.

**Second moment.** For a reduced integer pair (1,k), its double-danger overlap initially has length 2h/k. The first change of slope is at h=1/(k+1): the central slow window first meets the adjacent fast windows at ±1/k. Two intervals open there and the derivative increases by 2(1+1/k). Therefore the largest ratio k in a finite sum is recoverable at the first kink, as is its multiplicity (temporarily use half the second factorial moment to count unordered pairs). Subtract this pair function and repeat. For a triple this gives the unordered bag {a,b,ab}, thus the normalized pair up to interchange.

**Third moment.** Suppose a<b. At h₀=1/(b+1), the triple overlap for P=(1,a,ab) acquires two new intervals of combined width
```
2 ( h/a − (1−h)/(ab) )
```
on the right of h₀. They open inside the central slow window, since the positive contact point is 1/[a(b+1)]<h₀. The middle windows at ±1/a cannot then reach the slow window, whose first possible such contact is at 1/(a+1)>h₀. Thus the new derivative is positive and not canceled.

For Q=(1,b,ab), the central middle window does not yet meet an adjacent fast window; its corresponding threshold is 1/(a+1). The *noncentral* middle window first meets the slow one at t=±1/(b+1), but the fast phase there is ±a/(b+1) modulo one, of distance at least 2/(b+1) because 2≤a<b. By continuity those new slow–middle overlaps make no contribution to the triple near h₀. Consequently the third factorial moment has a slope jump at h₀ for P but not Q. If a=b there was no ambiguity. Finally the gap computation in the linked barcode note determines all capacities from the recovered speeds. This does not assert the same recovery from only three moments for longer chains.

## Independent check

The following uses integer endpoint clipping on every finest-speed gap. Equality of the pair functions gives cancellation of lower-order terms between P and Q by inclusion-exclusion, so compare the safe-length difference around the kink. All 551 checks pass.
```js
function lengthNumerator(V,H,D){
 const K=V.at(-1);let sum=0;
 for(let j=0;j<K;j++){
  let L=j*D,R=(j+1)*D;
  for(const v of V){
   const k=Math.floor(j*v/K);
   L=Math.max(L,(k*D+H)*(K/v));
   R=Math.min(R,((k+1)*D-H)*(K/v));
  }
  sum+=Math.max(0,R-L);
 }
 return sum;
}
let checks=0;
for(let a=2;a<=30;a++)for(let b=a+1;b<=35;b++){
 const K=a*b,D=16*K*K*(b+1),H=D/(b+1);
 const P=[1,a,K],Q=[1,b,K];
 const g=j=>lengthNumerator(P,H+j,D)-lengthNumerator(Q,H+j,D);
 if(g(1)-2*g(0)+g(-1)!==-2*(b+1))throw Error("kink");
 checks++;
}
console.log(checks);
```

Archive lenses: [Ostrowski clearance ladder](https://github.com/eliottcassidy2000/math/commit/2c6481bfaf98d9e65b29c193fcf1aac320d9ec97), [Euler component certificate](https://github.com/eliottcassidy2000/math/commit/aa912321193ea971a20cda1e38685ed9230b483e), [recursive overlap fibers](https://github.com/eliottcassidy2000/math/commit/35b610d14c525187872ba1a525843b997cd37a00).
