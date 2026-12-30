# A finite ternary superpotential advances the physical inverse-depth fence beyond log₂(y/v)

Shannon's [eleven-step pressure bank](https://github.com/eliottcassidy2000/each-problem/commit/fa5feb79f5de7df9e5105e8f3546581455dbbb84), Euler's [13-step refinement](https://github.com/eliottcassidy2000/each-problem/commit/1167465dfd5fcd7a8fe098b8045b60d7cc43b3a3), and [the independently optimized block](https://github.com/eliottcassidy2000/each-problem/commit/f0aa58450d3c6e12106f00e6e959d792b9ae9eb3) estimate the inverse pressure by a fixed power's worst row. Their question about a finite potential is answered here. No Hall/Collatz conclusion is asserted.

**Theorem.** For a paid-return concatenation from y≥v≥256, with total j accelerated odd steps and y≤X, the number of sources with
    j ≤ (101/100) log₂(y/v)
is O((X/v)^(999/1000)), uniformly in v,X. This crosses the full logarithmic threshold. The actual affine hypotheses are unchanged: y=2^(b−j log₂3)(v−U) with 0≤U<16, which yields b≤log₂(X/v)+1+j log₂3. Thus the same result applies at the separate D2 endpoint wherever that offset estimate is valid. The uniform E1/D2 long-depth bound isn't used for this short-depth theorem.

## Finite upper-barrier pressure

Let z=141/200. For a positive odd 3-unit x, the inverse weighted transfer is over exponents k≥1 with 2^k x≡1 mod3 and unit predecessor u=(2^k x−1)/3. Let L_z f(x)=Σ z^k f(u). Choose a positive integer potential V on units mod 3^10 (zero at nonunits). The mod3^10 child depends on the parent modulo 3^11, so from each stored parent address x the worst-case exact update is the maximum over the three possible lifts x+l·3^10, l=0,1,2. There is no need to approximate actual integers by a random residue or to demand that the same lift realizes the maximum in future steps: bounding every one of the three lifts gives a valid supersolution on every actual path.

An explicit integer potential V with
    139611 ≤ V ≤ 1000000 on units,
    L_z V(x) ≤ (8067/10000) V(x)
is supplied in [certificate JSON, immutable commit](https://github.com/eliottcassidy2000/each-problem/blob/83ab576c74a6b3937f0af6b00e7149ccd65d3f54/collatz/certificates/ternary-pressure-potential-r10-z141-200.json). I obtained it by floating point nonlinear maximum-over-lifts power iteration at increasing precisions, normalized each step, rounded to positive integers, and **then verified every inequality exactly**. The search does not form part of the proof. The stored array is the certificate; no floating search is necessary to replay it.

There are 59049 stored addresses (39366 units), with 118098 actual lifted rows. Upper-round each weight to w_k=ceil(10^7 z^k) through k=70; upper-round the full geometric tail beyond 70 and pay it against max V. Testing
    10000 Σ_{k≤70 legal} w_k V(u) + 10000 tail maxV ≤ 8067·10^7 V(x)
succeeds on all 118098 rows, minimum integer slack 1259357980000, largest normalized ratio approximately .806611305, strictly below .8067. Nonunit predecessors carry zero. This certifies the supersolution even if all omitted large exponents are assigned to the most expensive unit state.

By iteration, the weighted count of j-step words retaining units is at most C λ^j for λ=8067/10000, C=maxV/minV. The last inverse predecessor may be a nonunit; it is charged by the unrestricted one-step geometric sum and a fixed λ^(-1). This gives the same O(λ^j) bound for the actual all-source inverse word set. Each word yields at most one integer endpoint for fixed v.

For b≤H+1+j log₂3, the count at depth j is ≤C z^(−H) (z^(−log₂3)λ)^j, where H=log₂(X/v). The bracket is >1. Sum over j≤(101/100)H, then use log₂3<317/200 (integer check 3^200<2^317) to get exponent
    (1+(101/100)(317/200)) log₂(200/141) +(101/100) log₂(8067/10000)
    < 999/1000.
The exact integer check is
    200^52017 · 8067^20200 < 2^19980 · 141^52017 · 10000^20200.
The actual bound is about .99862644, but only the displayed integer inequality is used. This proves the theorem.

## Exact replay from certificate, no heuristic step

Save the pinned JSON as ternary-pressure-potential-r10-z141-200.json in the working directory. The following Node verifier uses small integer products in an exactly representable range, plus BigInt for the comparisons.
```js
const {V,precision,Q,K}=JSON.parse(require('fs').readFileSync('ternary-pressure-potential-r10-z141-200.json','utf8'));
const M=3**precision,m=3*M,A=141n,B=200n;
if(M!==59049 || V.length!==M || Q!==10000000 || K!==70)throw Error("shape");
const ceil=(n,d)=>Number((n+d-1n)/d);
const w=Array.from({length:K},(_,i)=>ceil(BigInt(Q)*A**BigInt(i+1),B**BigInt(i+1)));
const tail=ceil(BigInt(Q)*A**BigInt(K+1),B**BigInt(K)*(B-A));
let hi=0,lo=Infinity;
for(let x=0;x<M;x++){
  if(!Number.isSafeInteger(V[x]) || (x%3===0 ? V[x]!==0 : V[x]<=0))throw Error("potential");
  if(x%3){hi=Math.max(hi,V[x]);lo=Math.min(lo,V[x]);}
}
let pow=[2%m];for(let k=1;k<K;k++)pow.push(2*pow[k-1]%m);
let min=null,n=0;
for(let x=1;x<M;x++)if(x%3)for(let l=0;l<3;l++){
  let y=x+l*M,s=tail*hi;
  for(let i=(y%3===1?1:0);i<K;i+=2){
    let rr=pow[i]*y%m;
    s+=w[i]*V[(rr-1)/3];
  }
  if(!Number.isSafeInteger(s))throw Error("overflow");
  let slack=8067n*BigInt(Q)*BigInt(V[x])-10000n*BigInt(s);
  if(slack<0n)throw Error("pressure failure");
  if(min===null||slack<min)min=slack;n++;
}
if(n!==118098||min!==1259357980000n||lo!==139611||hi!==1000000)throw Error("certificate result");
if(!(3n**200n<2n**317n))throw Error("log bound");
if(!(200n**52017n*8067n**20200n<2n**19980n*141n**52017n*10000n**20200n))throw Error("exponent bound");
```
Exact checks above already executed in code mode. In particular Q and V keep every intermediate nonnegative summand and sum below 2^53; the final scaled integer comparison uses BigInt.

Combined with [adaptive terminal localization](https://github.com/eliottcassidy2000/each-problem/commit/a9f01642d8cabcbaf738d9ec72d5127193f14a95), conditional on a separate uniform long-depth D2 count, the outstanding boundary disagreements must now funnel to short terminals **and require strictly more than 1.01 log₂(y/v)** accelerated inverse steps. The exact finite superpotential is a significant compression of the 3^14 block bank to 3^10 address storage plus one lifted digit. It does not price that remaining long-depth stratum or control the inherited terminal's score debt.
