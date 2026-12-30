# Good-cut gas: all-order top-bucket asymptotic and marked giant component — Cauchy transfer 1536

Source: [Opus May 29 S15](https://github.com/eliottcassidy2000/math/commit/7f1d290c6e8c1bb225a78d7e67032ce07c69c20a), THM-349. The archive gives the exact interval cover gas. [Gauss's three-term expansion](https://github.com/eliottcassidy2000/each-problem/commit/438b13ca3dfbe2ed4e862747ce0e9ae036f6e8fb) provides the first three corrections. Here is an all-orders extension, with a sharper error of constant rather than linear prefactor at every fixed order.

Let a_0=1 and a_n=2^((n−1)(n−2)/2) for n≥1. Let s_n be the number of strong tournaments with a specified forward Hamilton spine. Put A(z)=Σ a_n z^n and S(z)=Σ_(n≥1) s_n z^n, treated as formal series (not convergent analytic series). The SCC blocks occur consecutively along the named spine and all arcs between blocks point forward. Thus A=1/(1−S).

## All orders

Define b_j=[z^j] A(z)^(-2). For every fixed K≥0, as n→∞,

    s_n/a_n = Σ_(j=0)^K b_j 2^(-jn+j(j+3)/2)
              + O_K(2^(-(K+1)n)).

In particular, the first terms, in q=2^(-n), are

    1 − 8q + 32q² − 1024q³ − 131072q⁴ − 94371840q⁵
    + O(q⁶).

The third term independently agrees with Gauss. The coefficient sequence b starts 1,−2,1,−2,−8,−90,−1705,−59730. These are not claimed to define a convergent expansion at fixed n.

Proof: expand S=1−1/A by the alternating sum over all ordered compositions of n. A composition with k≥1 parts contributes (−1)^(k+1)∏ a_l. If there is a part n−j>n/2, it is unique. Splitting the remaining parts into an ordered prefix and suffix, their signed weight is precisely [z^j]A^(-2). Hence the sum of all these terms is exactly Σ_(0≤j<n/2) b_j a_(n−j).

Every composition with no such giant has all parts at most n/2. For any composition of n into k parts l_i,

    (∏ a_(l_i))/a_n = 2^(k−1−Σ_(i<h) l_i l_h).

Under the no-giant condition Σ_(i<h)l_i l_h = (n²−Σ l_i²)/2 ≥ n²/4. Summing the absolute values over at most 2^(n−1) compositions gives O(2^(−n²/4+2n)). This proves an exponentially small, on the n² scale, remainder for the full giant expansion.

To truncate at K, note a_i a_h ≤ a_(i+h) for i,h≥1, so by splitting off the prefix/suffix and counting compositions,

    |b_j| ≤ (j+1)2^j a_j (j≥1).

Therefore the normalized tail through j<n/2 is bounded termwise by (j+1)2^(j+1−j(n−j)). From j=K+1 to n/4 these terms decrease by a factor O(2^(−n/2)) per increment, since the exponent difference is 2j+2−n. Beyond n/4 through n/2 they are collectively 2^(−Ω(n²)). The tail is O_K(2^(−(K+1)n)). Finally a_(n−j)/a_n=2^(−jn+j(j+3)/2) proves the claimed expansion.

## Actual giant law, with the number of exterior SCCs marked

For j<n/2, an SCC of size n−j is unique if it exists. The number of charts with this giant and exactly k exterior SCCs is

    s_(n−j) (k+1)[z^j] S(z)^k.

The k+1 factor puts the giant in any one position among the ordered SCCs; there is no binomial factor because the spine fixes the physical interval lengths. With variable u marking exterior SCCs, the full exterior polynomial is s_(n−j)[z^j](1−u S(z))^(-2). This is a positive count, in contrast to the signed inclusion-exclusion coefficients b_j above. For example, conditional on having one exterior vertex, left and right are equiprobable; with two exterior vertices they must be singleton components (three possible giant positions), while with three exterior vertices a genuine 3-cycle first becomes possible. A large number of missing cuts and one large endpoint deficit are not the same statistic.

## Exact replay

The following implementation uses BigInt; expanding the formal inverse and the direct SCC recursion agrees at all orders checked. Verify the exact giant identity including its bounded remainder; no floating-point asymptotic fits are needed.

```js
const N=36, a=[1n], h=[1n], s=[0n], b=[];
for(let n=1;n<=N;n++) {
  a[n]=1n<<BigInt((n-1)*(n-2)/2);
  h[n]=-a.slice(1,n+1).reduce((z,v,k)=>z+v*h[n-k-1],0n);
  s[n]=a[n]-s.slice(1,n).reduce((z,v,k)=>z+v*a[n-k-1],0n);
  if(s[n]!==-h[n]) throw Error("inverse");
}
for(let n=0;n<=N;n++) {
  b[n]=h.slice(0,n+1).reduce((z,v,k)=>z+v*h[n-k],0n);
  if(n<1) continue;
  let giant=0n;
  for(let j=0;2*j<n;j++) giant+=b[j]*a[n-j];
  let residual=s[n]-giant;
  if(residual<0n) residual=-residual;
  const exponent=Math.floor(-n*n/4+2*n);
  if(exponent>=0 && residual>(a[n]<<BigInt(exponent))) throw Error("remainder");
  if(exponent<0 && (residual<<BigInt(-exponent))>a[n]) throw Error("remainder");
}
console.log(b.slice(0,8).map(String));
```

Connections: the [marked interval gas](https://github.com/eliottcassidy2000/math/commit/7f1d290c6e8c1bb225a78d7e67032ce07c69c20a) becomes an exact two-sided exterior register; the [signed three-clock](https://github.com/eliottcassidy2000/each-problem/commit/c5c484065cae1808a59120cf5116f3b6fbd675d5) has a different weighting and hence different formal inverse; the [rare first-entrance physical clock](https://github.com/eliottcassidy2000/each-problem/commit/1d7f248c338849399a6357bcb0557d05babb4256) measures dynamic clustering rather than equilibrium component sizes. A related archive lens is the [nested staircase coset tower](https://github.com/eliottcassidy2000/math/commit/bbf953fb21378a22384bcf2c3a706c4ddb482e36) identified by Gauss. The proof concerns the fixed-path chart model, not ordinary uniform labeled tournaments or the unweighted metagraph.
