# Marked heptagrid cylinders in the physical 2000 geometric shell

## Exact scope

Use shortcut Collatz T(n)=n/2 for even n and (3n+1)/2 otherwise. Let rho=49846957/50000000, x=rho/2, and sample K with P(K=k)=(1-rho)rho^k. Conditional on K choose i uniformly in [2^K,2^(K+1)). Start at 2000i, delete the four forced even steps, and observe exactly K further shortcut steps from 125i. This is the physical finite-horizon measure from [geometric shell Banach reserve](https://github.com/eliottcassidy2000/each-problem/commit/027d77980d975714d2e31d96ba0fc01360afb9b9), not a claim about the eventual outcome or natural density of starting integers.

Use the [white/black Fibonacci sector chart](https://github.com/eliottcassidy2000/each-problem/commit/f681d960b20a3412a02e29e2654ddb8129eda810): B->B 1, B->W 0, W->B 11, W->W 0 or 10. At white state a final unfinished 1 is possible. Start at W.

## The joint law

For a named completed address w, concatenate its parity bits, let L be length, D(w)=7 times its odd count minus 4L, and A(w) the maximum of the same debt over ALL prefixes including the empty prefix and internal first bit of a white two-bit tile.

The probability of observing w is exactly x^L. For each K>=L the prescribed prefix occupies exactly 2^(K-L) of the 2^K residues, since odd multiplication by 125 is invertible modulo 2^K and shortcut parity histories are a bijection on residues modulo 2^K (induction on one parity bit). Sum over K. Conditional on observing w, the residual number of bits is again geometric with parameter rho, with fair independent available letters. This conditional statement does not extend the actual chosen horizon.

For h>0 let u_j be the unique bounded solution with u_j=1 for j<=0 and u_j=x(u_(j-3)+u_(j+4)) for j>0. The positive-index update is a contraction in sup norm, constant 2x=rho. Then the joint mass of observing w AND crossing positive debt h from original 2000i before the sampled horizon is
- x^L if A(w)>=h+16;
- x^L u_(h+16-D(w)) otherwise.
The four leading zeros contribute exactly -16. Prefix crossing is not measured solely at tile endpoints; in a white 10 the first bit increases debt by 3. There is no second survival factor for a prefix already observed.

The exact terminal mass for a completed w with leftover p (empty, or 1 at W) is (1-rho)x^(L+|p|). This sums to one because the tile code uniquely parses every finite string with that leftover convention. The observable tile-depth d mass is e_W^T M^d 1, with B,W order and M=[[x,x],[x^2,x+x^2]]. Its trace is 2x+x^2, determinant x^2, and Perron root x(2+x+sqrt(x^2+4x))/2 = 0.9959216297657081 approximately. This is a tile-horizon decay rate, not a Collatz convergence rate.

## Height-cut corollary for a separate fixed repair bank

Assume the exact minimum-witness list in [the six-rail physical-height theorem](https://github.com/eliottcassidy2000/each-problem/commit/d0dfcdd68749bde1fa71447a39e8eafddec15e85), with M0=Q/7 classes and minimal representatives n_i=(23*2^(19+18i)-19)/27, 0<=i<M0. Directly 2^(18+18i)<=n_i<2^(19+18i). Thus under a separate random *height cap* 2^K, the chance that class i can be witnessed below that cap is rho^(19+18i). The uniformly averaged coverage over classes is exactly
rho^19(1-rho^(18M0))/(M0(1-rho^18)).
Worst-class coverage is rho^(18M0+1). Average coverage is O(1/M0), with explicit constant approximately 17.57316124014. This is a cut inequality for that fixed bank, not a bound on arbitrary Collatz witnesses. A growing bank needs enough witnesses at genuinely affordable height; residue saturation alone cannot change this law. Do not identify the random height cap with the former random orbit without an explicit coupling.

## Replay (integer, JavaScript)

```js
let starts=0, checks=0;
for(let k=0;k<=12;k++){
 const counts=new Map();
 for(let i=2**k;i<2**(k+1);i++){
  starts++; let n=125*i,w="";
  for(let j=0;j<=k;j++){
   counts.set(w,(counts.get(w)||0)+1);
   if(j<k){let b=n%2;w+=b;n=b?(3*n+1)/2:n/2;}
  }
 }
 for(const [w,c] of counts){
  if(c!==2**(k-w.length))throw Error("prefix");
  checks++;
 }
}
for(let i=0;i<100;i++){
 const a=19+18*i, z=(23n*2n**BigInt(a)-19n)/27n;
 if(!(2n**BigInt(a-1)<=z&&z<2n**BigInt(a)))throw Error("height");
}
```
8191 physical starts, 16369 prefix multiplicities, 100 height brackets. The integer proof above covers every length.

Related historical mechanisms: [adaptive chart-return height](https://github.com/eliottcassidy2000/math/commit/9a203c0ddd7dff0484d54d16861e238eb290770f), [two-rail residual wait](https://github.com/eliottcassidy2000/math/commit/ec08030a6d6e666f9c8d48ca36a3f0dbb5957932), [complete first-spill marked slope and carry](https://github.com/eliottcassidy2000/math/blob/f5d54e9568204aa2fac704031d16ca93f485d79a/research/collatz-first-spill-exact-odd-budget-negative-tree-optimization.md). The shell law retains a finite address, its cost, and its prefix maximum. It does not imply positive-integer all-time descent, delta_1=1, or an isomorphism of the full Collatz graph and the heptagrid.
