# Exact parity census for path signatures of low binary weight

Source: https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/tournament_frame_switch_modular_tiles_20261130/README.md

Let n have r nonzero binary digits. For an orientation signature D⊆{1,...,n−1} of the reference path, the source inversion and Lucas rule imply that E_D mod 2 is the parity of the number of chains of proper nonzero submasks of n contained in D, counting the empty chain. Indeed each released break set has odd multinomial iff its segment lengths use disjoint bit supports; equivalently partial sums run through an increasing inclusion chain of submasks. Signs disappear modulo two. Thus only 2^r−2 named breaks affect parity; every other break is a free bit.

For r=1 every signature is odd. For r=2, with two proper submasks, parity is 1+x+y, so half the signatures are odd. For r=3 use three singleton bits x_i and three two-bit submask bits y_ij. The parity polynomial is
1+Σ_i x_i+Σ_{i<j} y_ij(1+x_i+x_j)
over F2. For every x, at least one of the three y coefficients is nonzero: requiring all zero would give three equations x_i+x_j=1 whose sum is 0=1. Hence exactly half of the signatures are odd at r=3 too.

At r=4 the balance fails: exactly 7424 of 16384 assignments to the fourteen proper submasks are odd (29/64). The following exhaustive subset-chain recurrence is a complete finite certificate independent of tournament order:
```js
let max=15,odd=0;
for(let mask=0;mask<2**14;mask++){
 let f=new Uint8Array(16);f[0]=1;
 for(let a=1;a<max;a++)if(mask>>(a-1)&1)
   for(let b=0;b<a;b++)if((a&b)===b)f[a]^=f[b];
 let p=0;for(let a=0;a<max;a++)p^=f[a];odd+=p;
}
console.log(odd);
```
Multiplying by the 2^(n−1−(2^r−2)) free assignments gives all path signatures at order n. The same parity holds for fibre counts because tournament automorphism orders are odd. Higher binary-weight parity census remains a finite Boolean-chain problem, not a classification of Hamilton heights.
