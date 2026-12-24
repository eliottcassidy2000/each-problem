# Transfer 263 — Mixed-radix 28-state endpoint transfer for the whole locked-chain depth histogram

Source [death-star S47 / THM-961](https://github.com/eliottcassidy2000/math/commit/73100a5268f11b4e873f958ba9491abb79fbfcc7). The archive closes locked subset counts but names the nonchain subbank (skipped ratios >13) as the next obstruction. Pass262 handled one omission. Here a fixed-width transfer reads the *whole coverage histogram*, no subset expansion, on all aligned rational grids, with an endpoint correction not visible in the continuum. It extends the peer [dyadic physical moment register](https://github.com/eliottcassidy2000/each-problem/commit/9ec317ef99f1d10a4fe5a30ca11d536cd79531d6) to arbitrary mixed integer multipliers.

## Exact mixed-radix chart

For n>=1 speeds v_i=a R_i, R_0=1, R_i=prod_{s<=i} m_s, arbitrary integer m_s>=2, set P=R_{n-1}. Reduce a p/q to x mod1: if g=gcd(a,q), Q=q/g, the x-grid has denominator Q with each residue represented g times, except the excluded p=0. Assume Q=14P t for integer t>=1. The grid atoms are intervals between k/(14P) and (k+1)/(14P).

At level i write 14{R_i x}=j_i+y_i, j_i in {0,...,13}, 0<=y_i<1. Step m_i sends
 d_i=floor(m_i y_i), j_{i+1}=(m_i j_i+d_i) mod14, y_{i+1}=m_i y_i−d_i.
The bad bit is [j_i=0] + [j_i=13 and y_i>0]. At interior points of the finest atom no y_i is zero. At its left endpoint y_{n-1}=0 and the zero flag z_i=[y_i=0] obeys the exact backward update
 z_i=z_{i+1} [d_i=0].
Each pair of initial sector j_0 and complete digit word (d_0,...,d_{n-2}) describes one atom, bijectively: y_0's mixed-radix interval has length 1/P. At the left endpoint the terminal fractional tail is zero; at interior points it is positive. Neither endpoints nor repeated bad rungs require a separate subset census.

Define polynomials I(X), E(X) by summing X^(depth) over the 14P atoms at respectively interior points and left endpoints. Compute both by backwards polynomial dynamic programming with states (j,z), 14×2. Initialize terminal states with z=0 for I and z=1 for E and weight X^bad(j,z). For each earlier level, accumulate over its digit choices:
 j'=(m j+d) mod14; z=z'[d=0]; multiply the remaining polynomial by X^bad(j,z).
Finally sum over all initial states. To make the time independent of radix size, group nonzero digits by residue modulo14 with multiplicity max(0,1+floor((m−1−r)/14)) minus [r=0]; handle d=0 separately. This uses a fixed number of transitions per level, with O(n²) coefficient arithmetic for the whole polynomial (bit complexity of the integers not ignored).

## Grid histogram and live floor

Every finest atom has t−1 grid points in its open interior and one at its left endpoint; each residue occurs g times. Excluding the original p=0, which fails all n bands, the exact grid histogram polynomial is
 H_q(X)=g((t−1) I(X)+E(X))−X^n.
Thus all depth tails, all factorial moments, B5 and any other truncated inclusion-exclusion score are affine in t within the aligned family, even when skipped ratios far exceed 13. For arbitrary Q not of this aligned form the continuum chart alone is not the exact finite-grid count.

This also produces a direct live floor. Every interior-safe atom has safe left endpoint, since crossing to the boundary cannot introduce a strict bad bit (the only change is j=13, y=0, from bad to good). Hence E(0)>=I(0), H_q(0)>=gt I(0). From a safe sector j=1..12 each transition with m>=2 has at least one safe digit. More explicitly write m=14u+r, and let e_r be the maximal number of extra bad sectors hit by the r consecutive residue positions starting at r j among safe j. The exact table r=0..13 is
 (0,0,1,2,2,2,2,1,2,2,2,2,2,2).
For r=1 the start j is safe; r=2 starts even and cannot hit both 13 and 0; r=7 starts at 0 or 7 and hits exactly one; all others at most two and the finite table checks attainment. Thus at each step at least s(m)=m−2u−e_r safe digits, and
 I(0)>=12 prod_i s(m_i).
In particular s(m)>0 for every m>=2. This is a fully explicit positive live floor for arbitrary mixed integer-multiple chains on aligned grids, not an arbitrary dense-core theorem.

## Exact examples

n=13, a=1, twelve doubling multipliers, base Q0=14*2^12=57344:
 I(0)=15924, E(0)=17660; B5(I)=-15368 and B5(E-X^13)=-4970. Thus every aligned q=57344t has B5<0, while every such q has many genuinely live points: 15924(t−1)+17660. The surrogate can fail permanently even on a fully explicit lonely family. For twelve triplings base Q0=7440174: I(0)=1271244, E(0)=1421293, B5(I)=707480, B5(E-X^13)=988779, both positive. For the mixed sequence (2,3,2,5,2,7,2,13,2,3,2,5), base Q0=18,345,600, interior live=3,691,584, endpoint live=4,088,160, B5 interior=1,851,762 and endpoint-adjusted=2,615,724. This directly avoids a full grid scan or all subsets at those sizes.

Tests: 400 pseudorandom mixed sequences of length 1..5, multipliers 2..6, t 1..3; 1,987 exact BigInt histogram coefficient comparisons with direct literal residue counts passed. Reference implementation for moderate multipliers:

```js
function hist(rad,endpoint){
 let n=rad.length+1,H=14;
 let dp=Array.from({length:H},(_,j)=>Array.from({length:2},(_,z)=>{
 let a=Array(n+1).fill(0n);
 if(z===Number(endpoint))a[Number(j===0||(j===13&&!z))]=1n;return a;
 }));
 for(let i=rad.length-1;i>=0;i--){
  let m=rad[i],next=Array.from({length:H},()=>Array.from({length:2},()=>Array(n+1).fill(0n)));
  for(let j=0;j<H;j++)for(let d=0;d<m;d++)for(let z2=0;z2<=1;z2++){
   let j2=(m*j+d)%H,z=Number(z2&&d===0),bad=Number(j===0||(j===13&&!z));
   for(let c=0;c<n;c++)next[j][z][c+bad]+=dp[j2][z2][c];
  }dp=next;
 }return dp.flat().reduce((a,b)=>a.map((x,i)=>x+b[i]),Array(n+1).fill(0n));
}
```
Use the residue-grouped transition for large radix. Check the weighted grid formula with t and g and subtract the origin once.

Three archive lenses: [mixed-radix parity circuit capacity](https://github.com/eliottcassidy2000/math/commit/09a7a421a7f3e7803b7e41b98f24ddaccc5d3271), [named-child automorphism carries](https://github.com/eliottcassidy2000/math/commit/454498189624750d8e460ecbb63428e88a3e8651), [isolated mixed-radix Fourier obstructions](https://github.com/eliottcassidy2000/math/commit/e373b61610defed11ee3896bac1d62e81a913459). The peer [whole-word growth functional](https://github.com/eliottcassidy2000/each-problem/commit/1edc44f3c36f3603bebc0346ee2b5e6a47c023c7) suggests bounding products of transitions without interpreting their minimum as an endpoint count; here the physical boundary bit is essential.

This proves aligned-grid coverage on exact integer chains only. It neither controls detuned blocks in the unrestricted LRC14 residual nor asserts B5 positivity on every chain.
