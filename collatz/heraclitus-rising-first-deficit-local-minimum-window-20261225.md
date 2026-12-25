# Plasma rising blocks complete: first deficit forces a nearby rising block at a named local minimum

Actual final source passage [rising_blocks.tex L1371–EOF](https://github.com/plasma-ai/collatz/blob/356812b5f350b4c518d42897b2b8d17495ff7754/paper/parts/p05_non_reaching_orbits/rising_blocks.tex#L1371) read: first-deficit return, two-bit exchange with the floor mechanical word, coprime rotation and noncoprime repetition contradiction, trichotomy and final rising-count characterization. The following removes the assumption of a whole cycle or a completely rise-free orbit from the local part. It does not assume the conjecture, and does not rule out escapes.

Let T be the shortcut map x→x/2 for even x, (3x+1)/2 for odd x. Put λ=log₃2 and J_i odd departures. Start at x≥3 and suppose that a first mechanical deficit occurs at i:
  J_j=ceil(λj) for 0<j<i, J_i<ceil(λi).
Assume the named sites x_0,...,x_(i−1) are distinct and x is a minimum through time i+ℓ, where ℓ=ceil(log₂(i/3)) when i≥24. Then **a rising block lies entirely in [i,i+ℓ)**. In particular this applies to any escape restarted at a future minimum IF its first ceiling deviation is a deficit; if its first deviation is an excess it already has a rising block before that deviation. It does not bound the waiting time to the first deviation.

Proof: J_i=floor(λi), the final parity is even, and the affine formula gives d=x_i−x∈[0,i/3), x_t<3x+i for t<i. The source's exact small-length congruence test applies at i<24 independently of future behavior: N(w)−2^i d divisible by D=2^i−3^J_i, with x≥3. I independently replayed every case by the integer recurrence below; none passes. Thus i≥24. The r=ceil(log₂(3x+i)) word block census also applies without any cycle assumption: all length-r subwords within the first i−1 parity bits are mechanical, at most r+1 types. Distinct sites less than 2^r force i−r≤r+1 by parity bijection. Hence exactly as in the source x>(2^((i−3)/2)−i)/3>i²/2.

If there is any prefix from x_i of length ≤ℓ with odd count above its ceiling, an inclusion-minimal such subinterval is a rising block wholly within the claimed interval (the paper's rising-block equivalence). Otherwise consider the first post-i deficit, if any, at t≤ℓ. Its earlier counts equal ceilings, so all its earlier normalized scores lie in [0,1). By the same affine estimate,
 x≤x_(i+t)≤(1−2^(-t))(x+d+t/3),
which forces x≤(2^t−1)(d+t/3)<4i²/9, contradiction. Thus all first ℓ counts from x_i equal ceilings. Because ℓ<i, they agree with the prefix from x. Parity bijection gives 2^ℓ | d, and 0≤d<i/3≤2^ℓ implies d=0. The named return now completes a lap (distinct sites before i). The paper's two-bit exchange and gcd argument in L1371–EOF prohibits such an integral mechanical cycle at x≥3: write w=1A0 and v=0A1, rotate them, their numerators differ by 2^(i−2); since D is odd, they cannot share any nonunit divisor of D. In the coprime case v rotates into w; in the noncoprime case the repeated v numerator shares the geometric series divisor of D. The return is impossible. Therefore the post-i excess must occur, proving the localized bound.

Note why the named minimum condition matters: a first deficit can instead be a genuine height descent on an ordinary trajectory; no rising block is forced in that case. Likewise this is a local first-deficit alternative, not a certificate that every orbit will reach a local minimum of the required type. The statement is meaningful precisely on the no-descent hypothesis through i+ℓ.

Independent finite table (integer JS):
```js
let m=0n,C=0n,bad=[],rows=[];
for(let i=1;i<24;i++){let P=2n**BigInt(i),D=P-3n**m;
 if(0n<3n*D&&3n*D<=C){let rr=[];for(let d=0n;d<=(C-3n*D)/P;d++){
   let R=(C-P*d)%D;rr.push(String(R));if(!R)bad.push([i,String(d)]);}
   rows.push([i,rr]);}
 if(3n**m<P){m++;C=3n*C+2n**BigInt(i-1)}
}
if(bad.length||rows.length!==10)throw Error("first deficit");
```
The ten source candidate lengths 5,8,10,13,15,16,18,20,21,23 match exactly. At the first candidate i≥24 a minimum-start segment has either earlier excess, height drop, named repetition (the special mechanical return is excluded), or forces a rise *inside the logarithmic window immediately after its first deficit*. This is a stronger locality statement than merely knowing a nontrivial cycle contains some rising block.
