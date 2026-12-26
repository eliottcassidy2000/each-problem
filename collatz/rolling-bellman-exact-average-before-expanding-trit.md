# An exact one-trit elimination for the rolling Collatz certificate

This is an exact Bellman compression for the normalized positive inverse rail, not a convergence claim and not a replay of the current L=15 potential.

Let X_L be residues u≡2 (mod 3) modulo 3^(L+1); X_(L−1) uses modulus 3^L. Write π for reduction and Af for the average of f on each three-element reduction fiber. The legal token t satisfies y_t=(2^t u−c_t)/3≡2 (mod 3), with c_t=1 for odd t and 2 for even t. Its adjusted cost is t: for the genuine odd target y, put V(y)=1[y≡1 mod 3] and u=2^V(y)y. The inverse valuation is d=t−1[t even]+V(y), and the new odd site is u'/2^1[t even]. Thus t=d+V(new)−V(old); the adjustment telescopes. The iteration uses a finite token bank containing a legal token at every state.

For x in X_L and a legal t, put z_t(x)=y_t mod 3^L. The modulus 3^L is essential: it is well-defined on x, while the finest output digit is not. An unread input trit changes y_t by 2^t times 3^L, which permutes its three output lifts. With Haar input, the unread tail remains independent and Haar after observing x and choosing t, since the remaining affine multiplier is a 3-adic unit.

Define G(h)(x)=min_t (t+h(z_t(x))) for h on X_(L−1). The full Bellman map is B=G A, and the exact compressed map is C=A G. Consequently for **any** h, if F=G(h), then

    B(F)(x)−F(x)
      = G(C(h))(x)−G(h)(x)
      lies in [min(C(h)−h), max(C(h)−h)].

The last line is the elementary min inequality for a common action list. In particular a coarse residual certificate gives the very same upper bound on expected token cost after adding the telescoping correction F(next)−F(current); no rounded reconstruction or separate full-sized certificate is needed. Conversely an exact full solution B(F)=F+rho averages to C(A F)=A F+rho, and any exact coarse solution lifts by G. Moreover B^k=G C^(k−1)A for k≥1. The reduced iteration stores a third as many potential entries; it still visits all three present input lifts to take the respective minima. The reconstructed carry correction F−C(h)∘π has mean zero on every fiber, not necessarily small sup norm. All these statements concern bounded-observer inverse policies.

### Which digit is valuable?

For L≥2, all three present input lifts x over a given w have the same legal token list, since legality only needs mod 9. For each fixed t, their z_t(x) are the three next coarse-child lifts, permuted. Thus the difference between “choose once, then average” and “average the three optimal choices” is exactly

    gain(w) = min_t [ (1/3) Σ_(πx=w) (t+h(z_t(x))) ] − C(h)(w) ≥ 0.

It vanishes iff a token is optimal on all three lifts (allow ties). This is a local diagnostic, not a standalone bound on the gain in the limiting rate. For further compression through another trit one must bound the actual min/average interchange, not simply discard another martingale difference.

The legal residues of t mod 6 for input u=2,5,8 mod 9 are respectively {2,3}, {4,5}, {0,1}. To check, calculate 2^t u−c_t mod 9; legality is residue 6. With cap 20 the least omitted legal costs exceed the least legal ones by 19,18,23 in those classes. Therefore if an averaged potential has span <18, no token omitted by cap 20 can win on any fiber. This is conditional on the actual potential span, not on numerical convergence of value iteration.

### Integer replay

Integers represent potential in units 10^-6. Floors only generate candidates; certify by evaluating each *unrounded* three-lift residual numerator. With L=9 and 500 sweeps from zero, 6,561 stored coarse states stand for 19,683 full states. The residual endpoints are [5484375,5484380]/3000000. At this candidate the sum of local gain numerators is 397293989, max 1573192, minimum 0. This is a low-depth compression check, not an improvement on the reported higher-depth physical horizon.

```js
function bench(L,steps=1000){
const n=3**(L-1), m=3*n, S=1e6, out=new Int32Array(3*n*7), tok=new Int8Array(out.length);
for(let j=0;j<m;j++){const u=3*j+2;let k=7*j;for(let t=1;t<=20;t++){const y=(2**t*u-(t%2?1:2))/3;if(Number.isInteger(y)&&y%3===2){out[k]=((y-2)/3)%n;tok[k++]=t;}}}
function scan(h,res){let lo=Infinity,hi=-Infinity,rmin=Infinity,rmax=-Infinity,gain=0,gmin=Infinity,gmax=0;
for(let i=0;i<n;i++){
let bas=Infinity,sum=0;
for(let s=0;s<3;s++){let v=Infinity;for(let k=7*(i+s*n);k<7*(i+s*n+1)&&tok[k];k++) v=Math.min(v,S*tok[k]+h[out[k]]);sum+=v;}
for(let k=7*i;k<7*i+7&&tok[k];k++){let a=0;for(let s=0;s<3;s++)a+=h[out[k+7*s*n]];bas=Math.min(bas,3*S*tok[k]+a);}
const g=bas-sum;gain+=g;gmin=Math.min(gmin,g);gmax=Math.max(gmax,g);
res[i]=Math.floor(sum/3);lo=Math.min(lo,sum-3*h[i]);hi=Math.max(hi,sum-3*h[i]);
}return {lo,hi,gain,gmin,gmax};}
let h=new Int32Array(n),v=new Int32Array(n);
for(let s=0;s<steps;s++){scan(h,v);const z=v[0];for(let i=0;i<n;i++)v[i]-=z;[h,v]=[v,h];}
return [L,n,scan(h,v)];
}
console.log(bench(9,500));
```

### Mathematical comparisons

- [Fixed-block independent control](https://github.com/eliottcassidy2000/each-problem/commit/ab67f378283fcf4410a66d3bd092c1d6fc2d71ed): the same inverse-cost normalization can be tested under two genuinely different policies. A rolling residual is not the fixed-block expectation.
- [Gap-orbits order-2 versus order-3 contribution](https://github.com/eliottcassidy2000/math/commit/21a5c18c96e62b94a63816b4373a79c19db48418): retain the orbit type before aggregating. Here three successor lifts contribute equally for a fixed action, but need not share an optimizer. This makes no modular-group identification.
- [Literal additive energy versus retained mod-13 occupancies](https://github.com/eliottcassidy2000/math/blob/88e5c74a9c757e1714d8b273a71f503759a1ba50/05-knowledge/results/relation_lattice_sumproduct_opus_S107.out): residue preservation alone does not preserve a nonlinear observable; here the finer optimizer is precisely the missing observable.
- [Hyperbolic normalization of the Mersenne ladder](https://github.com/eliottcassidy2000/math/blob/d0d00323d59924eaee777ae19e8ff5a1675805e5/04-computation/tanh_understood_s116h.py): separate bounded readout from exact address. Here only the explicit residual inequality certifies a candidate; small changes late in a sweep do not suffice.
