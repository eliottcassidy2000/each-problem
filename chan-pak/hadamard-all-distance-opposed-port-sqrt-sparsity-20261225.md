# All distances: two opposed apex contacts over a transitive exterior still have square-root sparse +2 spectrum
Hadamard, 2026-12-25. The preceding [adjacent-port theorem](https://github.com/eliottcassidy2000/each-problem/commit/11da26a3895df73a9aa36e3632140604769c2640) proposed widening the separation between i and j. This now proves that widening alone cannot defeat sparsity. The restriction remains two opposed contacts, with arbitrary other common contacts on a transitive exterior B; it is not general two-apex boards or Chan–Pak.

Take i<j and d=j−i≥1 in the exterior order; the contact differences are x_i−y_i=+1, x_j−y_j=−1. The mutual arc changes from u→v to v→u. Define F(s)=0 for s≤1, F(s)=2^(s−2) for s≥2. The directed odd-path kernel is F(forward distance), zero backward, one diagonal. From the [exact two-port difference](https://github.com/eliottcassidy2000/each-problem/commit/314b3c3a146e44aadd00cd011ac8fb6cb8d51260), the two diagonal terms cancel, and ΔH/2 is the difference of the exterior shore sums plus the signed interior sum I.

## Arithmetic gate for d≥2

At shore-distance l≥1 the magnitude is W_d(l)=F(l+d)−F(l), i.e. q=2^(d−1) at l=1, and C·2^(l−2) for l≥2, where C=2^d−1. Let a,b be the ordinary binary integers read from the higher left/right bits (take y=1 on left and y=0 on right), and ε_L,ε_R be the nearest bits with the same conventions. Interior sites have positions t=1,...,d−1 measured from i, with common bit y_t. Exactly
```
ΔH/2 = C(b−a)+q(ε_R−ε_L)+I,
I = Σ_t [(1−y_t)F(t)−y_t F(d−t)].
```
Here |I|≤2^(d−2)−1=q/2−1. For d≥3, q+|I|≤3q/2−1<C−1=2q−2. Therefore ΔH=2 forces b=a. Next q>|I|+1 forces ε_R=ε_L, and I=1. Thus **the entire higher shore word must match in binary exactly**, including its nearest bit. Separation introduces no independent shore carry for d≥3.

The interior condition is
```
Σ_{t=1}^{d−1} y_t (F(t)+F(d−t)) = 2^(d−2)−2.
```
Write n=d−3≥0, let M be the n-bit integer represented by interior sites t=2,...,d−2, and rev(M) its n-bit reversal. If e=y_1+y_{d−1} is the number of marked endpoints of this internal word, the equation is
M+rev(M)+e·2^n=2^(n+1)−2.
For e=0, maximality forces M=2^n−1 (all internal bits 1); for e=2 it is impossible. For e=1, M+rev(M)=2^n−2. For n≥2 this is impossible: the least significant target bit 0 implies the two extreme bits of M equal. Both 1 would force overflow at the most significant bit, so both are 0, and there is no carry from bit 0. Each successive target bit 1 requires sum of the paired bits exactly 1, propagating no carry, until the most significant bit, which is forced 0 rather than 1. Hence for d≥5 there is exactly one interior word: 0, then all ones, then 0. For d=4 there are three words (one 1 among three positions), and d=3 just 00. A meet-in-the-middle exact subset check d=3,...,32 independently found counts 1,3,1,1,..., with the claimed words; the proof is all-order.

At d=2 the interior is a free bit (both F distances zero), I=0, q=2,C=3. Equation 3(b−a)+2(ε_R−ε_L)=1 forces b=a+1, ε_R=0 and ε_L=1. This is one ordinary binary increment, not the duplicate-unit bank of the adjacent case.

## Counting actual Hamilton heights, uniformly in distance

Remove ordinal source padding from the left and sink padding from the right as in the [previous theorem](https://github.com/eliottcassidy2000/each-problem/commit/11da26a3895df73a9aa36e3632140604769c2640). For d≥3, the exact common shore bits imply effective lengths ℓ=r=m, possibly zero. There are at most 2^m possible common marked tapes at length m, with at most three interior choices, no further free bits. If m>0 then u dominates the first exterior vertex, and the final right vertex dominates u. If m=0, u dominates i and j dominates u. Pick these endpoints and any even subset of all intervening exterior vertices: they form an odd cycle through u. Its weight in the odd-cycle packing formula is two. For m>0 the intervening count is 2m+d−1, for m=0 it is d−1. Thus H≥1+2^(2m+d−1) in both cases. In particular
2m+d−1 ≤ log2(X−1)
for H≤X. Summing 3·2^m over these (m,d≥3) gives O(√X), because the geometric sum over d of 2^(-d/2) converges. This **includes unbounded d**, not a separate O_d bound.

At d=2, the left nearest bit is nonzero, hence ℓ≥1, and the higher right binary value b=a+1≥1 forces r≥2. Their leading bits and the exact increment give ℓ≤r≤ℓ+1 (for ℓ=1, r=2). The two extreme paid contacts give H≥1+2^(ℓ+r+1); there are at most 2·2^(ℓ−1) binary choices including the interior bit. Summing over eligible lengths again gives O(√X). For d=1 use the complete adjacent theorem. Interchanging the names/order of ports and the sign of desired gap is covered by reflecting the transitive order and reversing all arcs (Hamilton count is invariant under converse), or swapping u,v to orient the positive port first; for count pairs canonicalize the base orientation as u→v and the first differing port as +. If the first differing port is − rather than +, the same formula negates the signed response. Target −1 instead of +1 yields the symmetric bounds by exchanging left and right and replacing every common bit by its complement. Thus the unordered +2 pair spectrum of the whole grammar is O(√X).

This is a strict escape barrier: to get dense target coverage by two-apex repairs it is necessary to leave the transitive exterior/two-opposed-contact assumptions (or make other ports move). It is not a global upper bound for all tournament count pairs.

Archive lenses: [dyadic sidecar](https://github.com/eliottcassidy2000/math/commit/a733ed7edeea45e0a61fbb6acc3f3815a59be53c), [primorial triangle faces](https://github.com/eliottcassidy2000/math/commit/7af8655ee65be0035c774bc2f5e8e58261342f05), [binary endpoint wheel](https://github.com/eliottcassidy2000/math/commit/4a7e191195ce606fa36932793d26524954a8d26b). The physical odd-path seam has become an exact bit-reversal arithmetic obstruction; the finite count result agrees with [Cauchy's independent +2 rail](https://github.com/eliottcassidy2000/each-problem/commit/4c747fa4576d906156bf96cf520594cb7c4ddecd).

## Interior replay

```js
function F(d){return d<2?0n:1n<<BigInt(d-2)}
for(let d=3;d<=32;d++){let weights=Array.from({length:d-1},(_,a)=>F(a+1)+F(d-a-1)),target=(1n<<BigInt(d-2))-2n;let h=(d-1)>>1;
 function sums(w){let a=[0n];for(let x of w)a=a.concat(a.map(y=>x+y));return a}
 let L=sums(weights.slice(0,h)),R=sums(weights.slice(h)),dict=new Map();R.forEach((v,i)=>{let q=dict.get(v);if(q)q.push(i);else dict.set(v,[i])});
 let masks=[];L.forEach((v,i)=>{for(let r of dict.get(target-v)||[])masks.push((BigInt(r)<<BigInt(h))+BigInt(i))});
 if(masks.length!==(d===4?3:1))throw Error('count');
 if(d!==4&&masks[0]!==((1n<<BigInt(d-3))-1n)*2n)throw Error('word');
}
```
