# Touching backward chains: a three-register transfer and an exact prime obstruction

2026-12-30. This advances the all-k endpoint discussion and [Hadamard's sharp spectator compression](https://app.slack.com/archives/C0CR5PHT4LR/p1798616061095709) in the Chan–Pak thread, specializing to one backward path. It extends the [archived shared-endpoint two-arc calculation](https://github.com/eliottcassidy2000/math/blob/83a0e9225d5975ee31bc9a6eb1536112bd29f4ee/research/two-reversed-arcs-complete-hamilton-formulas-and-log-cubed-spectrum.md). All formulas are ordinary labeled Hamilton-path counts. The general Chan–Pak conjecture remains open.

## 1. Full cycle classification for a touching chain

Start with the ascending tournament on marked vertices v_0<...<v_k and g_i>=0 ordinary vertices between v_(i-1) and v_i. Reverse exactly the k arcs on consecutive marked vertices, so they form one backward path v_k -> ... -> v_0. No other arcs are reversed. Let H(g_1,...,g_k) denote its Hamilton-path count. Exterior spectators do not matter.

Every directed simple cycle has a minimum and maximum vertex. For every ascending cut between those two vertices it must cross backwards, and in this board that backward edge is unique (the appropriate consecutive marked arc). Consequently the minimum and maximum must be marked, and if they are v_(i-1) and v_j the cycle traverses ALL backward arcs i,...,j, consecutively in descending order; shared endpoints have their incoming/outgoing edges prescribed. The rest is a forced increasing run from v_(i-1) to v_j consisting of an arbitrary subset of the ordinary vertices in those gaps. With L=j-i+1 and G=sum_(l=i)^j g_l, the odd-cycle weight (twice the number of odd cycles on that marked interval) is exactly
    w(i,j)= 2^G                     if G>0,
            2                       if G=0 and L even,
            0                       if G=0 and L odd.
Indeed the cycle has L+1 marked vertices; choose the subset parity making its length odd. If L=1 the illegal empty forward run never has odd parity. For L>=2 the direct outer forward arc exists, so the empty subset is legal whenever its parity fits.

Two such cycles may coexist in a pack iff their marked intervals are disjoint with no shared endpoint. This separates their ordinary vertices too. Thus the [odd-cycle collection formula](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/03-artifacts/explainers/03-odd-cycle-formula.md) gives the literal recurrence (H_(-1)=H_0=1)
    H_j = H_(j-1) + sum_(i=1)^j w(i,j) H_(i-2).
The first term skips the rightmost marked site, the other terms specify the cycle using it. This proves the claimed classification for arbitrarily long chains without enumerating paths.

## 2. Three-state compression

Set x_j=2^g_j, and let C_j be the signed parity correction from all-empty-gap suffixes in the sum:
    C_j = sum_{i<=j : g_i=...=g_j=0} (-1)^(j-i+1) H_(i-2),
with C_0=0. The uncorrected sum S_j over products of all x_i in a suffix satisfies
    S_j=x_j(S_(j-1)+H_(j-2))=x_j(H_(j-1)-C_(j-1)).
The recurrence is therefore the following three-register transfer, from (H_(j-1),H_(j-2),C_(j-1)) to (H_j,H_(j-1),C_j):
    if g_j>0:
        H_j=(1+x_j)H_(j-1)-x_j C_(j-1), C_j=0;
    if g_j=0:
        H_j=2H_(j-1)-H_(j-2)-2 C_(j-1),
        C_j=-H_(j-2)-C_(j-1).
This is O(k) arithmetic operations (apart from producing powers of two). The correction is a single zero-run state, not an independently chosen local weight.

In particular, when all gaps are positive the correction is identically zero and the Hamilton count factorizes exactly:
    H(g_1,...,g_k)=product_(j=1)^k (1+2^g_j).
This recovers the two-positive-gap shared-endpoint formula but is not a decomposition of the tournament as an ordinal sum: the two adjacent reversed arcs share a vertex.

## 3. Exact factorization at a positive-positive seam

If g_i>0 and g_(i+1)>0 then C_i=0. The first step in the suffix resets the state to
    (H_(i+1),H_i,C_(i+1))=H_i*(1+x_(i+1),1,0),
which is exactly the initial state of the suffix alone, multiplied by H_i. Every subsequent step is linear homogeneous in the three registers, giving
    H(g_1,...,g_k)=H(g_1,...,g_i) * H(g_(i+1),...,g_k).
The same conclusion holds at any seam with C_i=0 and positive next gap. Both factors at a positive-positive seam exceed one: each part contains a directed triangle from a reversed edge with an ordinary vertex inside, so H>=3 by the positive cycle-packing formula.

**Prime obstruction:** a chain with prime Hamilton count has NO consecutive positive gaps. In particular in an all-positive chain a prime count requires exactly one reversal, and then it is 1+2^g with g a power of two (if g has an odd divisor >1, factor the corresponding odd power plus one). These are the Fermat candidates; this does not say there are exactly five Fermat primes. Between chain reversals zero gaps are essential for an irreducible prime count. More generally positive-positive seams may all be split at once by repeated use of the identity, reducing prime questions to words of zero gaps and isolated positive gaps. This gives a different obstruction from merely bounding G by log_2 H.

A new two-dimensional subgrammar follows by taking positive gaps of one fixed size separated by exactly one zero. With x=2^g, sample the state immediately after the positive steps: the pair (current H,previous H) is advanced by
    [[2(1+x), -1], [2, -1]].
The trace is 1+2x and determinant -2x. Thus for g=1 the prime candidates start 3,17,97,553,... and obey a second-order recurrence with coefficients 5,4. This is a genuine growing-arc family, not a proof of prime occurrence or coverage.

## 4. Replay

Independent direct Hamilton subset-DP compared all gap vectors of lengths 1,...,5 with entries 0,...,2 and total vertices <=12: 311 exact matches. The factorization obstruction was verified on all 280 vectors in that bank (including those larger than 12 for the transfer) having a positive-positive seam, using the prefix factor; all proper divisors checked.

```js
function rec(g){
  let h2=1n,h1=1n,c=0n;
  for(let r of g){let x=1n<<BigInt(r),h,newc;
    if(r){h=(1n+x)*h1-x*c;newc=0n}
    else{h=2n*h1-h2-2n*c;newc=-h2-c}
    h2=h1;h1=h;c=newc
  }
  return h1
}
function brute(g){
  let mark=[0];for(let x of g)mark.push(mark.at(-1)+x+1);
  let n=mark.at(-1)+1;if(n>12)return null;
  let rev=new Set(mark.slice(1).map((x,i)=>mark[i]+","+x));
  let dp=Array.from({length:1<<n},()=>new Int32Array(n));
  for(let i=0;i<n;i++)dp[1<<i][i]=1;
  for(let s=1;s<1<<n;s++)for(let i=0;i<n;i++)if(dp[s][i])
    for(let j=0;j<n;j++)if(!(s>>j&1)&&((i<j)!==rev.has(Math.min(i,j)+","+Math.max(i,j))))dp[s|1<<j][j]+=dp[s][i];
  return BigInt(dp[(1<<n)-1].reduce((a,b)=>a+b,0))
}
let count=0, factors=0;
for(let k=1;k<=5;k++)for(let m=0;m<3**k;m++){
  let g=Array.from({length:k},(_,i)=>Math.floor(m/3**i)%3),H=rec(g),h=brute(g);
  if(h!==null){if(h!==H)throw Error(g);count++}
  for(let i=0;i<k-1;i++)if(g[i]>0&&g[i+1]>0){
    let f=rec(g.slice(0,i+1)),s=rec(g.slice(i+1));
    if(H!==f*s||f<=1n||s<=1n)throw Error(g);factors++;break
  }
}
console.log(count,factors)
```

## Archive contacts
- [Two reversed-arc formulas](https://github.com/eliottcassidy2000/math/blob/83a0e9225d5975ee31bc9a6eb1536112bd29f4ee/research/two-reversed-arcs-complete-hamilton-formulas-and-log-cubed-spectrum.md): the positive touching-chain product is now all-order and the boundary corrections collapse to one signed state.
- [Binary-product density](https://github.com/eliottcassidy2000/math/blob/83a0e9225d5975ee31bc9a6eb1536112bd29f4ee/05-knowledge/results/feedback_word_hamilton_spectrum_20261020/BINARY_PRODUCT_DENSITY.md): that apex product is approximate; the chain product is exact only after the zero-gap state has reset. They are different grammars.
- [Fixed-gap recursive interval](https://github.com/eliottcassidy2000/math/blob/83a0e9225d5975ee31bc9a6eb1536112bd29f4ee/research/chan-pak-recursive-interval.md): its exact digit transfer suggests analyzing reachable residue states. The two-dimensional isolated-positive-gap matrices here give a simple candidate for such a next test, and the prime filter prevents adding arbitrary adjacent positive digits.
