# A physical-independent uniform lower power law for the 3-adic stationary measure

The [stationary density criterion](https://github.com/eliottcassidy2000/each-problem/commit/df3eff4868f92e8fd77a97fa3323a8735857424d) needs a uniform constant lower density. [Global relative refinement losses cannot be summable](https://github.com/eliottcassidy2000/each-problem/commit/f714eeb28540ce4b07c34f3fa2885ed0c12ad902). Here we obtain a weaker but quantitative, unconditional lower power law on every cylinder, using a finite exact block rather than limiting extrapolation.

For the positive Haar-preserving density transfer P, let c_j=inf P^j 1 on Z_3^×. Positivity gives c_(j+l)≥c_j c_l. The finite table for P^j1 lives modulo 3^(j+1). Start integer Q=10^9 at both units mod3 and iterate the unmodified transfer (NO max obstacle), keeping exponents ≤31 and flooring each summand. This supplies certified lower values of c_j. Computed exact minima and attaining residues for the lower tables:
```
1 238095234 7
2 137123626 25
3 96398261 79
4 78453729 79
5 67653998 565
6 54553577 2023
7 48369264 2023
8 46438475 19519
9 43065491 34585
10 38461583 34585
11 35880653 87316
12 34180607 26809
```
In particular c_12 ≥ 34180607/10^9 > 1/30. The actual stationary mod3 density is at least2/3, and each lift is exactly application of P to the previous level. Hence for every k≥0 and cylinder mod3^(k+1), decompose k=12b+r, 0≤r<12. Its stationary density ratio is ≥ (2/3)c_12^b c_r ≥ (2/3)(1/30)^(b+1), since every c_r≥1/30 (r=0 understood as 1). Its Haar measure is 1/(2·3^k). Therefore with a uniform positive C,

ν(B) ≥ C·3^(−β k),   β=1+log_3(30)/12 <1.26.

Using the exact numerical rational lower c12 yields β≈1.25609 instead. This is a genuine all-scale lower power law for the stationary Borel measure on 3-adic units, not a uniform positive Haar density (β>1), and does not imply any ordinary integer descent or low-landing result. The finite estimate is much better than picking one arbitrary fertile exponent path at each level. An improvement to β=1 would still require a new idea; observing β approach1 through finite block experiments does not prove that limiting equality.

Exact integer replay:
```js
let Q=1e9,F=new Float64Array([0,Q,Q]);
for(let j=1;j<=12;j++){
 let mod=3**(j+1),G=new Float64Array(mod),min=Infinity,arg=0;
 for(let y=1;y<mod;y++)if(y%3){
  let u=y,s=0;
  for(let e=1;e<=31;e++){
   u=2*u%mod;let v=u-1;
   if(v%3===0&&v%9!==0)s+=Math.floor(3*F[v/3]/2**e);
  }G[y]=s;if(s<min){min=s;arg=y}
 }F=G;console.log(j,min,arg)
}
```
All operations exact for these levels: row weight sum≤2, thus each F≤Q·2^j, and every numerator below 2^53; dyadic division then floor is exact. Every omitted tail contribution nonnegative. This gives a named cylinder lower exponent, separate from the earlier reciprocal-antichain max recursion and its physical height guard.
