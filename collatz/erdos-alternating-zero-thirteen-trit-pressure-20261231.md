# Alternating-zero Grundy fiber: thirteen-trit two-sided bound

The owner identified the two-block active scheduler. Actual [Plasma Grundy section](https://github.com/plasma-ai/collatz/blob/356812b5f350b4c518d42897b2b8d17495ff7754/paper/parts/p04_backward_tree/prescribed_histories.tex#L2403-L2492) is about FULL label words, not the zero-only mask; the [Lagrange zero-mask construction](https://github.com/eliottcassidy2000/each-problem/commit/46d456c5dfac7663d05d5be5c99cf333804001dd) and the owner's upper recurrence concern a coarser observer. Ramanujan and Hadamard already found the corresponding 11- and 9-trit pressure certificates. This is a deeper exact replay, not a new general mechanism.

At each two-letter block from an even zero-labeled vertex y, EE gives 4y. An OE inverse gives 2(y-1)/3 if legal. Retain active vertices y=1 mod3. EE preserves activity; OE is active precisely for y=7 mod9. At other legal OE exits the new vertex is 0 or 2 mod3 and no later OE is possible. From root4 all active vertices remain positive even >=4, and an active OE cannot pass through 1. Distinct prescribed-length paths have distinct endpoints because the ordinary forward map is deterministic. From root4 the paths are genuine first-visit-to-1 paths after adding the final two steps 4→2→1; a general active-root estimate is for prescribed-length inverse paths, not an assertion of first visits to that root. Every such block preserves the alternating-zero mask: the intermediate label is nonzero and the final even site's label is zero.

For M=3^d define
```
T_±(V)(y) = V(4y mod M)
 + 1_{y=7 mod9} max/min_{j=0,1,2} V(2(y+jM-1)/3 mod M).
```
This envelopes the actual weighted child sum over all physical lifts. If T_+V<=bV and T_-W>=aW, induction on blocks bounds the active endpoint count between (min W/max W) a^n and (max V/min V)b^n. The sterile exits contribute at most one per previously active vertex, then only double, so the total population satisfies the same exponential upper bound up to a fixed constant.

At d=13, 531,441 active residues yield **1.3329^n times a positive constant ≤ active count ≤ constant times 1.3339^n**, uniformly from any compatible active even root >=4. The exact worst row ratios, rounded outward to denominator 10^6, are 1332939/10^6 (lower) and 1333888/10^6 (upper), narrower than the initial 11-trit replay. For the whole alternating-zero fiber at root4 this also bounds ordinary-step bases between sqrt(1.3329) and sqrt(1.3339), about 1.15451 and 1.15495. No equality asserted.

The exact arithmetic mean on active ternary units is 4/3 per block (Hadamard's separate observation): multiplication by 4 preserves Haar, and the OE domain 7+9Z_3 has conditional mass 1/3 and maps onto the whole active coset with normalized Haar. It fixes the mean, not a uniform root asymptotic.

## Exact integer replay

For (P=10^6) and 240 rounds, use positive ceiling normalization, then compare every row against the proposed conservative bound. The following code has maximum intermediate integer product at most (2P^2+2P), below 2^53. Since both denominators are integer <=2P, differences between a noninteger quotient and the nearest integer are at least 1/(2P), larger than the binary64 rounding error. The final inequalities are cross-multiplied BigInt checks. All three possible lift positions are actually evaluated, not averaged.
```js
function solve(d,up,steps=240){
 const M=3**d,N=M/3,P=1000000; let v=new Int32Array(N);v.fill(P);
 let ee=new Int32Array(N),oe=new Int32Array(N);oe.fill(-1);
 for(let i=0;i<N;i++){let y=3*i+1;ee[i]=((4*y)%M-1)/3;if(y%9===7)oe[i]=((2*(y-1)/3)%M-1)/3}
 let w=new Int32Array(N),max=0;const f=up?Math.max:Math.min;
 function row(i){let a=oe[i],z=v[ee[i]];if(a>=0)z+=f(v[a],v[(a+N/3)%N],v[(a+2*N/3)%N]);return z}
 for(let t=0;t<steps;t++){max=0;for(let i=0;i<N;i++){let z=row(i);w[i]=z;max=Math.max(max,z)}for(let i=0;i<N;i++)v[i]=Math.floor((P*w[i]+max-1)/max)}
 let maxRatio=0,minRatio=1e9,min=P,check=0n;
 for(let i=0;i<N;i++){let z=row(i);maxRatio=Math.max(maxRatio,Math.floor((P*z+v[i]-1)/v[i]));minRatio=Math.min(minRatio,Math.floor(P*z/v[i]));min=Math.min(min,v[i]);check=(check+BigInt(i+1)*BigInt(v[i]))%1000000007n;
 if(d===13){let lhs=BigInt(P)*BigInt(z),rhs=BigInt(up?1333900:1332900)*BigInt(v[i]);if(up?lhs>rhs:lhs<rhs)throw Error("row");}
 }
 return {d,up,min,maxRatio,minRatio,checksum:String(check)}
}
console.log(solve(13,true),solve(13,false));
```
Observed d12 and d13 output:
```json
[
  {
    "d": 12,
    "up": true,
    "M": 531441,
    "N": 177147,
    "min": 281095,
    "maxRatio": 1334255,
    "minRatio": 1334232,
    "checksum": "570712979",
    "steps": 240,
    "minMargin": -244000000
  },
  {
    "d": 12,
    "up": false,
    "M": 531441,
    "N": 177147,
    "min": 296723,
    "maxRatio": 1332769,
    "minRatio": 1332748,
    "checksum": "78498777",
    "steps": 240,
    "minMargin": -239258000
  },
  {
    "d": 13,
    "up": true,
    "M": 1594323,
    "N": 531441,
    "min": 283737,
    "maxRatio": 1333888,
    "minRatio": 1333865,
    "checksum": "980251042",
    "steps": 240,
    "minMargin": 32640000
  },
  {
    "d": 13,
    "up": false,
    "M": 1594323,
    "N": 531441,
    "min": 293110,
    "maxRatio": 1332962,
    "minRatio": 1332939,
    "checksum": "682348301",
    "steps": 240,
    "minMargin": -50650000
  }
]
```

Note: the minMargin field in this diagnostic used the trial thresholds 1.334 and 1.333; the latter narrowly failed. The certified 1.3329 lower is the explicit checked threshold in the code. The d13 upper and lower vector minima are 283737,293110 respectively; checksums 980251042,682348301. The result is only about the alternating zero-mask, and is consistent with Plasma's full-word ambiguity statement. Nothing here implies that a single physical Collatz trajectory reaches 1.

