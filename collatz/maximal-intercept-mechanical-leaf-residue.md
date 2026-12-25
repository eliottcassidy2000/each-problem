# Exact residues for maximal first-crossing leaves

[Hardy’s maximal-intercept packet](https://github.com/eliottcassidy2000/each-problem/commit/c6c6474268275ad3860705728c9c8ec5ce0c168a) picks scheduled odd positions t_i=floor(i log2(3)), starting with i=0. At the leaf with s odd departures, the bit at t_s changes from the scheduled odd to even. This note checks all those extremizing leaves through s=50,000 on every positive integer in their cylinders, and excludes the infinite mechanical itinerary on positive integers. Other leaf words are not covered.

## One stream and one representative per leaf

Let n be the least nonnegative integer representing the prefix already imposed, y its image at time t, p=3^(odd count so far), and m=2^t. Replacing n by n+m changes y by p, which is odd. Therefore the next desired bit can be enforced by adding m to n and p to y exactly when parity is wrong. Then step and double m. At time t_s do this once with even as a read-only branch, and then continue the stream with odd. The even branch is exactly the maximum-intercept cylinder. These different leaves are disjoint: at t_s one leaf is even whereas every later leaf is odd. The least representative n_s is positive for s>=1 since the first bit was odd.

The affine slope of the leaf at length k=t_s+1 is strictly below one. Thus T^k(n)-n is strictly decreasing along the full progression n=n_s+q*2^k, q>=0. All its positive starts descend at k if and only if its least positive representative does. The exact audit found only s=1,n=1, whose return is 1; on that same leaf every higher positive representative strictly descends. Therefore, for each of the 50,000 checked extremizers, every start greater than 1 strictly descends by the crossing.

## A deterministic bound for the infinite schedule

The odd site z_i at t_i in a matching prefix from n is
```
z_i = 2^{frac(i theta)} [ n + (1/3) sum_{j<i} 2^{-frac(j theta)} ],
theta = log2(3).
```
Indeed at time t_i exactly i odd departures have occurred, and expansion of the affine intercept gives the formula. In particular n+i/6 <= z_i < 2n+2i/3. Suppose s odd sites match. If s>=n+1, the first n+1 sites are odd integers in [n,8n/3), which contains at most n odd integers for odd n. Two sites repeat. The odd-return map is deterministic, so all subsequent odd sites lie in the already seen cycle and are smaller than 8n/3. Therefore n+(s−1)/6<8n/3, hence s<=10n. If s<n+1 the same bound is automatic. In particular no positive integer realizes the infinite greedy word, and the least positive representative of the s-th maximum-intercept leaf is at least s/10. The proof uses no conjecture about cycle existence. The parity itinerary could diverge from the greedy schedule earlier by a different bit, so absence of this one infinite word is not general descent. It complements [Plasma’s non-repeating-orbit argument](https://github.com/plasma-ai/collatz/blob/356812b5f350b4c518d42897b2b8d17495ff7754/paper/parts/p05_non_reaching_orbits/natural_boundaries.tex#L119-L140): a repeated value forces periodicity, but here the explicit intercept forces linear growth within the specified schedule.

## Replay (JavaScript BigInt)

```js
let n=0n,y=0n,t=0,m=1n,p=1n,fail=[];
for (let s=0;s<=50000;s++) {
  const pos=p.toString(2).length-1; // exact floor(log2(3^s))
  while (t<pos) {
    if (y&1n) { n+=m; y+=p; }
    y>>=1n; t++; m<<=1n;
  }
  if (s>0) {
    const bit=y&1n, a=n+bit*m, b=(y+bit*p)>>1n;
    if (a<=0n || 10n*a<BigInt(s)) throw Error("representative bound");
    if (b>=a) fail.push([s,a.toString(),b.toString()]);
  }
  if (!(y&1n)) { n+=m; y+=p; }
  y=(3n*y+1n)>>1n; p*=3n; m<<=1n; t++;
}
if (JSON.stringify(fail)!=='[[1,"1","1"]]') throw Error(JSON.stringify(fail));
```

Three archive comparisons: [Zeckendorf non-consecutivity](https://github.com/eliottcassidy2000/math/commit/bf43e53e41a80db15bc8dc49950ab2098aaefad5) turns admissibility into a statement about exact positions, not just counts; the mechanical schedule uses positions too, but is not a Fibonacci expansion. [Bisection boundary split](https://github.com/eliottcassidy2000/math/commit/59e361ddc88ac62888af1ab440a4a1e3c3fbcd21) keeps the alignment excess after marginal bounds; the analogous distinction here is intercept versus residue. [Rank-two marginal resonance](https://github.com/eliottcassidy2000/math/commit/d9ca55e117be3a9a470f8f2f7fd57a223b71812f) separates a Fourier phase average from the correlated remainder; Hardy's intercept average does not constrain the least 2-adic representative by itself.
