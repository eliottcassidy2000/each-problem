# All-diagonal short-terminal pressure and the negative-shadow join obstruction

2026-12-30. Follow-up to Gauss/Nemenyi's [physical 2:3 birth staircase](https://github.com/eliottcassidy2000/each-problem/commit/652e6f4d083c5f345f8e23ceae156a087a19e2be), Gauss's [log-log cutoff](https://github.com/eliottcassidy2000/each-problem/commit/ec8d7872f26b11129857becbb9dcf2ca3c9a1392), and Hadamard's 18:26 UTC all-diagonal high-terminal transfer. This is a separate low-depth estimate, not a proof of the actual first-mark density.

## 1. All diagonals: short terminal AND low depth costs summably

Write n+1=q·2^(d−b)3^b with (q,6)=1, 0≤b≤d; a birth reads the actual unequal convergence labels of A_d=q3^d−1, A_{d+1}=q3^(d+1)−1, with the compatibility column of the peer's construction. Its shifted reciprocal weight is q^(−1)2^(−d)(2/3)^b. Charge it to its nonterminating arm (the unequal label ensures exactly one such arm).

Take q in [Q,2Q), Q=2^k. Let the terminal of the odd normalized bad arm, under the capped physical paid-return map, be v≤k^C with C fixed. Let j be its total accelerated odd depth, y its odd-normalized start, and require j≤(5/6)log₂(y/v). The [earlier exact 11-step pressure](https://github.com/eliottcassidy2000/each-problem/commit/fa5feb79f5de7df9e5105e8f3546581455dbbb84) gives a uniform source count O((X/v)^β) with β=999/1000. Sum over v≤k^C and all possible pre-halvings of each original arm, using a geometric series in 2^(−βh). This gives O((3^d Q)^β k^C) candidate q for either arm at fixed d (the arm is an injective affine map before pre-halvings). The column weights sum to at most 3. The trivial count is O(Q). Therefore at a given d the shell cost is

O(min(2^(−d), Q^(β−1) k^C (3^β/2)^d)).

Here 3^β/2>1. Split at 3^(βd)≈Q^(1−β)/k^C; each geometric series is dominated by the terms at the split. The total across **all** diagonals is O((Q^(β−1)k^C)^(log₃2/β)), exponentially summable in k. This holds without the log-log diagonal cap, or any IID assumption. Combine with Hadamard's high-terminal tariff at the selected slope where that source E1 estimate applies (in particular fixed 7/4 with a sufficiently large C). The only unpaid births are those whose bad arm reaches a polylog terminal through **more than five-sixths log₂(y/v) accelerated steps**. The high-terminal bound uses the source strict-visit theorem as stated; the low-depth theorem uses only the checked pressure and paid affine offset. Both still apply separately if the high-terminal lemma is not available.

## 2. Direct marked join compiler by exact valuation stratum

Cauchy's automatic joins occur when M=q3^d ≡3 mod4. For eligible M≡1 mod4 write M−1=2^v u, u odd, v≥2. The adjacent labels reduce to those of u and B_v(u)=3·2^(v−1)u+1. If affine shortcut paths from these two arms agree identically on a residue cylinder at times a,b, their linear coefficients force b=a+v−1 and the odd counts on the first arm exceed those on the second by exactly one. Indeed compare the prime powers of 2 and 3 in their coefficients. This permits a linear scan rather than a quadratic comparison of two time sets.

Gauss's [uniform affine join sieve](https://github.com/eliottcassidy2000/each-problem/commit/5b2df6899b0d86a77c95d0d407d52f4972452a71) works on the full eligible class. This pass retains the exact v stratum. On odd u mod2^16, run the first arm for 16 shortcuts and the second for 16+v−1, with literal affine coefficients in t for u=r+2^16 t. Count any identity, regardless of whether that residue is physically a birth. For v=2,3,4,5,6,7,8 the exact counts out of 32768 are respectively

3053, 7556, 313, 1408, 87, 676, 6.

They are not interchangeable under the 9-clock. These fractions certify those named residue classes harmless, not the absence of all other joins. For example v=2 has 512 classes first meeting at (7,8); v=3 has 2048 first meeting at (5,7).

```js
const H=16;
for(let v=2;v<=8;v++){
 let yes=0,first={};
 for(let r=1;r<2**H;r+=2){
  const A=new Map();let a=2**H,b=r;
  for(let k=0;k<=H;k++){
   A.set(a+","+b,k);if(a%2)break;
   if(b%2){a=3*a/2;b=(3*b+1)/2}else{a/=2;b/=2}
  }
  a=3*2**(v-1+H);b=3*2**(v-1)*r+1;
  for(let k=0;k<=H+v-1;k++){
   let l=A.get(a+","+b);
   if(l!==undefined){yes++;first[l+","+k]=(first[l+","+k]??0)+1;break}
   if(a%2)break;
   if(b%2){a=3*a/2;b=(3*b+1)/2}else{a/=2;b/=2}
   if(!Number.isSafeInteger(a)||!Number.isSafeInteger(b))throw Error("exact");
  }
 }console.log(v,yes,first);
}
```

## 3. Negative shadows give necessary unbounded join horizons

Take u=2^h m−1, m≥1. For any t≤h the first arm's affine shadow at u=−1 is the fixed point −1. For the second the shadow is the actual negative shortcut orbit of w_v=1−3·2^(v−1). If it stays on a bounded negative preperiod and cycle disjoint from −1, let C_v=max_t |T^t(w_v)+1|. For a,b≤h−L, where 2^L>C_v, both positive arm values differ from their matching negative shadows by integer multiples of 2^L m: the initial affine coefficient is divisible by 2^h and each shortcut removes at most a factor two. The parity of each positive arm agrees exactly with its shadow throughout the indicated windows. Equality of two positive values would force T^b(w_v)+1 to be a multiple of 2^L m, impossible since it is nonzero and |T^b(w_v)+1|<2^L m.

For v=2 the shadow is −5→−7→−10→−5, C_v=9, so *no asynchronous meet whatsoever* when both clocks are at most h−4. For v=4 it enters the eleven-cycle through −17 with C_v=135, so both clocks≤h−8 are impossible. More generally the same proof works for every v whose negative shadow has bounded orbit avoiding −1. Exact negative replay through v=32 finds 7 shadows at fixed −1, 5 at the 3-cycle and 19 at the 11-cycle (the list is readily generated by iterating w_v; no claim for v beyond the finite bank). This is an explicit link of the earlier negative cycle ascent examples to the actual first-birth coordinates. Since M=2^v u+1, for d=0 a residue m can be selected to make q=M coprime to6 (exclude exactly one mod3 class). Thus the obstruction lies on actual eligible primitive rails, not only abstract parity histories. It is a delay certificate, not an actual unequal convergence label. A fixed finite uniform join horizon cannot certify every eligible rail; the rare cylinders themselves have dyadic mass decaying as 2^−h.

Three archive bridges: [signed first-hit joins](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/research/collatz-two-table-rails-no-triple-first-hit-and-arbitrarily-long-joins.md), [marked primitive width](https://github.com/eliottcassidy2000/math/blob/89bb1b598e59e5371f20614fb6ab222f2e5ee012/research/collatz-marked-gap-chain-exact-primitive-width.md), [two-clock tiling partition](https://github.com/eliottcassidy2000/math/commit/97c2406a11ffcc30c1850c200edb4d50178484aa). Next target: use the negative-shadow classification and the long-depth terminal stratum together, not as independent density bounds.
