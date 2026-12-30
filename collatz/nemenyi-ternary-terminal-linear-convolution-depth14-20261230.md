# Linear-time ternary terminal convolution and certified depth-14 ghost envelope

This strengthens [the exact terminal law and four-step bound](https://github.com/eliottcassidy2000/each-problem/commit/05228909e35921702581769690f2537df06183ae). Scope: independent geometric halving-count cylinders (2-adic Haar initial distribution), not deterministic descent.

Let p_r(y) be the terminal law modulo 3^r. Set M=3^(r-1), L=2M, and index the unit group by powers of 2. Define g_j=p_(r-1)(x) if 2^j=3x+1 mod 3^r, and zero otherwise. Since 2 is primitive and x∈Z/M, this is well-defined. Write q_j=p_r(2^j). The source recurrence gives the cyclic exponential convolution
    q_j= Σ_(k≥1) 2^(-k) g_(j+k)
       = (Σ_(k=1)^L 2^(L-k) g_(j+k))/(2^L−1).
In particular the *backward* convolution is
    q_j=(q_(j+1)+g_(j+1))/2.
One initial convolution at j=0 plus a backward pass now replaces the quadratic sum by O(3^r) arithmetic operations. Exact rational numerator replay through r=9 matched all earlier values and confirms the same ghost winner.

## Certified fixed-point pass, not floating point
Use scale S=2^60. At depth r store an integer lower enclosure for every mass, with max error 2r/S. If the previous table has error E/S, initialize q_0 by taking the floor of its finite-period geometric sum for L≤60; otherwise truncate after 60 geometric terms and round down. Truncation adds at most 1/S because the omitted total weight is 2^(-60), and flooring adds less than 1/S. Thus initialization has error <= (E+2)/S. Each backward step averages the current value and a predecessor table entry and rounds down. Error <= ((E+2)+E)/2+1=E+2 units. Induction proves the uniform certified enclosure, even over millions of coordinates. This allows fixed memory per coordinate, with no exponential-size rational denominators. Index positions are exact integers.

At each depth compare the lower enclosure of y=−1 to the upper enclosures of every other y≡2 mod3. The gap remained strictly positive through depth 14. The other unit class is related by the exact identity p_r(y/2)=p_r(y)/2 for y≡2, so −1/2 is uniquely maximal there. This is not an induction asserting maxima at all depths.

At final depth 14, n=4,782,969, y=4,782,968 wins, runner-up y=1,771,469. The final normalized mass has lower integer 102868223832555 and upper 102868223832583 over 2^60. By the previous block submultiplicativity (c_b=max p_(b+1)/p_1), we now have an all-depth bound
    max_y p_r(y) = O(0.5035517^r).
Indeed c_13≤3·102868223832583/(2·2^60), and exact integer comparison
    3·102868223832583·10^91 < 2·2^60·5035517^13
proves c_13<(5035517/10^7)^13 (the denominator power is 7·13=91). The previous O(0.511^r) is thereby sharpened. Lower bound 2^(−r) still holds from all-one valuation words. The true rate =1/2 remains unproved.

The rescaled ghost mass 2^r p_r(−1) is strictly increasing: the k=1 term alone retains 2^(r−1)p_(r−1)(−1), and a positive other odd-k term also exists (k=5 predecessor −11 is a unit, hence has positive mass at every depth). It rises from 4/3 at r=1 to approximately 1.4618453837 at r=14. This is neither a proof of boundedness nor an extrapolated limiting value.

## Exact replay
```js
const B=60,S=1n<<BigInt(B);let P=new BigUint64Array([S]),M=1,E=0n;
for(let r=1;r<=14;r++){
 let n=3*M,L=2*M,idx=new Int32Array(n),units=new Int32Array(L),y=1;
 for(let j=0;j<L;j++){idx[y]=j;units[j]=y;y=y*2%n}
 let G=new BigUint64Array(L);for(let x=0;x<M;x++)G[idx[3*x+1]]=P[x];
 let q=0n;
 if(L<=B){for(let k=1;k<=L;k++)q=2n*q+G[k%L];q/=((1n<<BigInt(L))-1n)}
 else{for(let k=1;k<=B;k++)q=2n*q+G[k%L];q>>=BigInt(B)}
 let Q=new BigUint64Array(n);Q[1]=q;
 for(let j=L-1;j>=1;j--){q=(q+G[(j+1)%L])/2n;Q[units[j]]=q}
 E+=2n;let max=0n,second=0n,ym=-1,ys=-1;
 for(let j=2;j<n;j+=3){let a=Q[j];if(a>max){second=max;ys=ym;max=a;ym=j}else if(a>second){second=a;ys=j}}
 if(max-second<=E||ym!==n-1)throw Error("ghost");
 console.log(r,ym,ys,String(max),String(max+E));
 if(r===14&&!(3n*(max+E)*10000000n**13n<2n*S*5035517n**13n))throw Error("rate");
 P=Q;M=n;
}
```
All 7,174,452 address slots across depths 1–14 covered by the bounded integer pass. The table below gives enclosures, not an unverified float comparison:
```text
r max runner_up lower upper
1 2 -1 768614336404564650 768614336404564652
2 8 2 402607509545248150 402607509545248154
3 26 20 204817807340042891 204817807340042897
4 80 71 103457463697540485 103457463697540493
5 242 152 52084426648540145 52084426648540155
6 728 593 26137604980140977 26137604980140989
7 2186 890 13099444228366249 13099444228366263
8 6560 4616 6560599526070705 6560599526070721
9 19682 16766 3284627964084575 3284627964084593
10 59048 54674 1643540130526687 1643540130526707
11 177146 170585 822251954399255 822251954399277
12 531440 255878 411309066379332 411309066379356
13 1594322 1180979 205707798549817 205707798549843
14 4782968 1771469 102868223832555 102868223832583
```

## Structural sources
- [8th wedge and cubic coordinate](https://github.com/eliottcassidy2000/math/blob/dad137c0f78f87a4d10e7d975c0a1f4cf2d0231c/05-knowledge/results/micro_macro_descent_atlas_20261205/THE-EIGHTH-WEDGE-AND-THE-CUBIC-COLLATZ-COORDINATE.md) distinguishes the named table from the orbit value.
- [Base-eleven fifth-power Tate chart](https://github.com/eliottcassidy2000/math/blob/dad137c0f78f87a4d10e7d975c0a1f4cf2d0231c/05-knowledge/results/base11_fifth_power_tate_golden_105_20261208.md) gives another finite primitive-power clock plus a separate additive report; here the geometric weights give the exact cyclic first-order filter.
- [Golden all-radix minimality](https://github.com/eliottcassidy2000/proven-conjectures/commit/55053b0e30db1a4637cdfe1851fd346435594212) retains both the periodic divisor-layer register and transient boundary cuts. The new filter retains the names, rather than summing over endpoints.
- [Shared-phase rounding](https://github.com/eliottcassidy2000/each-problem/commit/c683f0edac6edf5d15ea7b1eb929d3211384d852) separates the true joint error from the aggregate read. Here rounding down with a provable uniform error makes the extreme ranking mathematically certified.

The computation is on probabilistic cylinders, not full integer orbits. The deterministic Collatz conjecture and pointwise first-passage claim are unchanged.
