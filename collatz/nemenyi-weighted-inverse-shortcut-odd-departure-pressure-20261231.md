# Exact weighted inverse-shortcut pressure

For T shortcut Collatz on positive integers, weight each odd inverse step by u in (0,1), each even inverse step by 1. Let f_0(y)=1 and f_(t+1)(y)=f_t(2y)+1_(y=2 mod 3) u f_t((2y-1)/3). The two inverse children are positive whenever legal, and the odd child is odd. By induction this depends only on y mod 3^t. Let F_t=max_y f_t(y). Concatenating paths gives F_(a+b)<=F_a F_b. This is exact admissibility, no independent-bit model. 

For u=3/4, exhaustive integer recurrence on all 3^15 residue classes gives 4^15 F_15=64,203,876,016. Thus F_t<=C lambda^t, lambda=(64203876016/4^15)^(1/15)=1.3135423874... . A finite bank with at most h odd steps and total length <=L has at most C' u^(-h) lambda^L inverse paths per root, summing over actual lengths rather than padding.

In the six doubling-rail setting, for x<=X, fixed preceding parity word of length k, any endpoint in the bank has y+1<=(3/2)^(k+L)(X+1). For each of six fixed seeds there are O(log(X+1)+k+L+1) rail endpoints. Each prescribed prefix inverts uniquely. Consequently number of start residues covered modulo Q is at most
C''(log(X+1)+k+L+1) lambda^L (4/3)^h.

If X=Q^O(1), k fixed, L<=(2.006+o(1))log_2 Q, then covering any fixed positive fraction of Q/7 named residues requires
h >= [(1-2.006 log_2(lambda))/log_2(4/3) - o(1)] log_2 Q
= (0.50769800599... - o(1)) log_2 Q.
In particular h >= (0.507-o(1))log_2 Q. This last conservative constant is certified by the integer inequality below, not floating point. With 7/4 debt D=7h-4L this is one joint restriction on time and odd count; it is not a lower bound on every individual debt trajectory, or an unrestricted Collatz proof. For general L=c log_2 Q the same formula gives a linear pressure frontier (trivial if RHS negative).

## Replay

```js
let a=new Float64Array([1]),max=1;
for(let t=1;t<=15;t++){
 let b=new Float64Array(a.length*3);max=0;
 for(let y=0;y<b.length;y++){
  let v=4*a[(2*y)%a.length]+(y%3===2?3*a[((2*y-1)/3)%a.length]:0);
  if(!Number.isSafeInteger(v))throw Error("integer range");
  b[y]=v;if(v>max)max=v;
 }
 a=b;
}
if(max!==64203876016)throw Error("maximum");
let M=64203876016n;
if(!(M**2006n*4n**7605n < 2n**15000n*4n**(15n*2006n)*3n**7605n))
 throw Error("pressure certificate");
```

The loops use exact binary64 integers (every computed value checked safe), final inequality uses integer exponentiation.

This combines [mod-nine continuing-block pressure](https://github.com/eliottcassidy2000/each-problem/commit/63c22f3b9ba374e72125633d8bb7a5bf9ff6a9c0), [fixed repair physical-height quantiles](https://github.com/eliottcassidy2000/each-problem/commit/d0dfcdd68749bde1fa71447a39e8eafddec15e85), and [all intervening even runs](https://github.com/eliottcassidy2000/each-problem/commit/2f59bf7c5a6f7457ac9eebe063fda1b0b209b62c). Historical connections: [height-adaptive inverse fibers](https://github.com/eliottcassidy2000/math/commit/a00e92698bda7211663e12cc0954e5331f64ddc2), [composition entropy](https://github.com/eliottcassidy2000/math/commit/6c835029e07a0191c5cb21007db591705c90c1c1), [inverse-height Mellin register](https://github.com/eliottcassidy2000/math/commit/1dd714eaf48755c91068c5765c07fd8876daf234). The same-address shell law used a finite sampled horizon and a different weighting; no conflation with its measure.
