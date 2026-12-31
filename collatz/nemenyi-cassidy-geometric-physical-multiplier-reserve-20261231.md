# Physical multiplier shells and Cassidy-geometric 7/4 reserve

2026-12-31. Exact finite-horizon probability law, not an all-orbit density theorem.

Let C(n)=n/2 for even n and (3n+1)/2 for odd n. For its first j shortcut steps let J_j count odd steps, and D_j=7J_j-4j. Write M_L(n)=max_{0<=j<=L}D_j. Set rho=49846957/50000000=0.99693914, a rational calibration close to the proposed tournament rho (not an asserted exact transcendental identity).

Choose K>=0 with probability (1-rho)rho^K; conditional on K choose i uniformly from [2^K,2^(K+1)). For any fixed odd a>0 and v>=0, n=2^v a i has v initial even steps (possibly more), after which the next K parity letters are exactly uniform over all 2^K words. Indeed i covers every residue modulo 2^K; multiplication by odd a is a bijection, and the shortcut parity map modulo 2^K is a permutation by iterating the two inverse branches over 2-adic residues. This preserves the actual positive integers and their full marked finite prefixes.

Consequently M_{K+v}(2^v a i) has the law max(0,M_K-4v), where M_K=max of the first K partial sums of iid increments +3,-4, each with probability 1/2. The maximum includes zero. The special multiplier 2000=16*125 has v=4: for every integer h>=1 its tail is u_{h+16}. No odd factor, regardless of size, changes this law.

## Banach and exact harmonic root

Let u_h=P(M_K>=h), h>0, and u_h=1 for h<=0. Memorylessness gives
u_h=(rho/2)(u_{h-3}+u_{h+4}) for h>=1.
On bounded sequences with the prescribed boundary, this fixed point operator is a strict sup-norm contraction with constant rho; it has a unique bounded solution. Iteration has uniform error at most rho^t from initial lower 0 or upper 1. A rational sub/supersolution truncation gives exact certified enclosures without any conjectural orbit independence.

There is a unique r>1 with rho(r^3+r^(-4))/2=1 by convexity in log r, value rho<1 at 1 and divergence at infinity. Numerically r=1.092714631760929. Tilt to probabilities q_+=rho r^3/2, q_-=rho r^-4/2. Their sum is 1 and the tilted drift is strictly positive (the derivative at the upper crossing is positive). The first crossing of h occurs almost surely in this tilted walk; at crossing the overshoot lies in {0,1,2}. Summing stopped-word probabilities yields u_h=E_tilt[r^(-S_tau)], hence
r^(-(h+2)) <= u_h <= r^(-h).
For all h>=1 and v>=0 the exact multiplier reserve thus saves an exponential factor of order r^(-4v), with only an overshoot factor r^2 uncertainty. This is a valuation effect: 16 and 2000 have identical finite-prefix debt laws.

## Rational replay

Scale by S=10^15, truncate positive levels at H=512. The rational s=109/100 satisfies rho(s^3+s^-4)/2<1 and s^-512<1/S; stopped-word tilting or the nonnegative supermartingale with killing gives u_h<=s^-h. Thus for h>=H lower 0 and upper 1/S are legitimate. Starting at 0 and S on the interior, use directed rounding for 9000 iterations. Bounds remain valid inductively, and every row below is an interval in integer units 1/S:

|h|lower|upper|
|--:|--:|--:|
|1|796279335918190|796279335918258|
|5|597448237247844|597448237247977|
|9|422397956392646|422397956392836|
|13|290289271365545|290289271365778|
|17|205801039043732|205801039043993|
|21|144107209391840|144107209392121|
|25|100928008277201|100928008277495|
|33|49697210211078|49697210211389|
|65|2911612604733|2911612605055|

For 2000, strict positive debt occurs with probability in [0.205801039043732,0.205801039043993]; the zero-debt complement is about 79.4198961%. In particular zero debt is not forced even in this geometric randomized physical ensemble. The probability refers only to K+4 actual shortcut steps, not natural density, first passage to 1, the delta_1 target, or an approximation to an indefinitely long path. An even multiplier supplies a trivial immediate descent; it cannot alone prove descent of its odd part.

```js
const S=10n**15n,P=49846957n,Q=100000000n,H=512,T=9000;
if (!(P*(109n**7n+100n**7n)<Q*109n**4n*100n**3n)) throw Error("supersolution");
if (!(109n**512n>S*100n**512n)) throw Error("far wall");
let lo=Array(H).fill(0n),hi=Array(H).fill(S);lo[0]=hi[0]=S;
const get=(a,k,upper)=>k<=0?S:k>=H?(upper?1n:0n):a[k];
for(let t=0;t<T;t++){
  let l=lo.slice(),u=hi.slice();
  for(let k=1;k<H;k++){
    l[k]=P*(get(lo,k-3,false)+get(lo,k+4,false))/Q;
    u[k]=(P*(get(hi,k-3,true)+get(hi,k+4,true))+Q-1n)/Q;
  }
  lo=l;hi=u;
}
for(const k of [1,5,9,13,17,21,25,33,65]) console.log(k,String(lo[k]),String(hi[k]));
let tests=0;
for(let K=0;K<=13;K++){
  const seen=new Set;
  for(let i=2**K;i<2**(K+1);i++){
    let n=2000n*BigInt(i),d=0,m=0,w=0;
    for(let k=0;k<K+4;k++){
      let odd=n%2n;d+=odd?3:-4;m=Math.max(m,d);
      if(k<4&&odd)throw Error("prefix");
      if(k>=4)w=w*2+Number(odd);
      n=odd?(3n*n+1n)/2n:n/2n;
    }
    seen.add(w);
    let D=0,M=0;
    for(let k=K-1;k>=0;k--){D+=w&(1<<k)?3:-4;M=Math.max(M,D);}
    if(m!==Math.max(0,M-16))throw Error("debt");
    tests++;
  }
  if(seen.size!==2**K)throw Error("not uniform");
}
console.log(tests); // 16383
```

## Archived mechanisms and scope

- [Continuous envelope block renewal](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/research/euler-collatz-continuous-envelope-renewal-at-one-fifth.md): a finite lower-height register carries genuine affine survival; the present threshold is an exact additive debt observer, not that affine height.
- [Hidden digit fairness](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/research/collatz-positive-unbounded-offset-hidden-digit-fairness.md): fair parity alone can coexist with biased physical state. Here odd multiplication is bijective modulo the actual precision, but does not imply an unbounded-time integer trajectory distribution.
- [One-extra-halving physical minimum](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/research/kaczynski-collatz-all-order-one-extra-halving-contraction.md): globally injective height charging is an additional physical mark beyond the present finite fair histogram.

Related 2000 physical route: https://github.com/eliottcassidy2000/each-problem/commit/24c5c6bc4b00e7a1923aace8a72f6cd16692b3dd . The geometric shell measure differs from natural density and inverse-tree visual measure. The 7/4 charge is exactly retained; the unresolved step is extending the physically determined prefix past its available dyadic bits.
