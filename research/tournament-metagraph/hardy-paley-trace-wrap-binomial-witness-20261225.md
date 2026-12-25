# The trace-wrap sign can be replayed without numerical eigenvalues

Transfer 377; [KPS S56c](https://github.com/eliottcassidy2000/math/commit/7409de8dc4b66858827f709b2e33d06acdef81d0) asserts unwrapped parity alternation for every odd length. The earlier corrected [wrap law](https://github.com/eliottcassidy2000/each-problem/commit/89e8ff7ec2f8d682cd1b261bc83a339e901fdc97) instead has the phase factor floor(k/(2p)). Here we give an elementary integer read of the magnitude as well as the sign.

For p=2m+1 prime, carousel I with steps1,…,m, closed walks of length k from any root are precisely words whose sum is a multiple q p. The generating polynomial is x^k(1−x^m)^k/(1−x)^k. Hence exactly

 tr(A_I^k) = p Σ_(q=ceil(k/p)..floor(km/p)) Σ_(j=0..min(k,floor((qp−k)/m))) (−1)^j C(k,j) C(qp−mj−1,k−1).

For Paley p≡3 mod4 the Gauss-sum eigenvalues give integer expression

 tr(A_P^k) = m^k + (p−1) 2^(−k) (−1)^k Σ_(j even) C(k,j)(−p)^(j/2).

The first formula is direct physical step-word enumeration with inclusion-exclusion, no spectral approximation. The second is exact binomial expansion of the conjugate Gauss eigenvalues. Subtraction independently recovers the phase-wrap result; it does not use approximate trigonometric sign tests. For p=7,11,19,23,31,43 and all odd 5≤k≤4p+5, 274 integer comparisons agree with sign (−1)^((k−1)/2+floor(k/(2p))). At the first beyond-wrap odd length 2p+1 (p=7,11,19), the differences are respectively 82810, 1013530052667, 524500111461264093358102409471, all positive rather than negative under unwrapped parity. This validates a finite bank, not an independent proof of the all-length SIGN theorem (the cited wrap proof gives that).

Replay code:
```js
const choose=(n,k)=>{if(k<0||k>n)return 0n;k=Math.min(k,n-k);let a=1n;for(let j=1;j<=k;j++)a=a*BigInt(n-k+j)/BigInt(j);return a};
const trace=(p,k)=>{let m=(p-1)/2,interval=0n;for(let q=Math.ceil(k/p);q<=Math.floor(k*m/p);q++)for(let j=0;j<=Math.min(k,Math.floor((q*p-k)/m));j++)interval+=(j%2?-1n:1n)*choose(k,j)*choose(q*p-m*j-1,k-1);interval*=BigInt(p);let paley=BigInt(m)**BigInt(k),r=0n;for(let j=0;j<=k;j+=2)r+=choose(k,j)*(-BigInt(p))**BigInt(j/2)*(k%2?-1n:1n);paley+=BigInt(p-1)*r/(2n**BigInt(k));return{interval,paley,delta:paley-interval}};
for(const p of [7,11,19,23,31,43]) for(let k=5;k<=4*p+5;k+=2) {
  const sign=1-2*(((k-1)/2+Math.floor(k/(2*p)))%2);
  if((trace(p,k).delta>0n?1:-1)!==sign) throw Error("sign mismatch");
}
```

This also clarifies the limitation of the additive-combinatorial trace observer: even exact step-word enumeration counts repeated vertices. The [27-site collision](https://github.com/eliottcassidy2000/each-problem/commit/0c0c203474ff422a60aeb9bd406c5c6a244ca3bb) demonstrates that the seventh trace can be identical while simple cycle counts differ. No Hamilton maximum can be deduced from the wrap sign alone.
