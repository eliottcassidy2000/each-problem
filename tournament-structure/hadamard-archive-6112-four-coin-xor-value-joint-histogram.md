# Four distinct coins: complete Grundy histogram, raw XOR collision and correction length

2026-12-24, transfer 6112. [Source Nim39 four-coin formula](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/nim39_fraction_dynamics_20261210/FOUR-COINS.md). Let N=2^h, h>=2, and choose a uniform four-subset X of the addresses 0..N-1. Write s for its XOR and g for its actual distinct-coin Welter value. Use the source's short negation rule: r=1+max v2(x-y), and replace the lower r bits of s by −s mod 2^r.

## Result
Although g and s can differ, their complete histograms are identical, even conditional on r:
* weight at zero: N(N-1)(N-2)/24;
* weight at each nonzero address: N(N-2)(N-4)/24.

The exact probability that the actual values coincide is
[
\Pr(g=s)=\frac{N+3}{7(N-3)}\to\frac17 .
]
Their bitwise correction length K=popcount(g XOR s) has the limiting probability law
[
\Pr(K=0)\to1/7,\qquad \Pr(K=k)\to2^{1-k}-\frac{24}{7}4^{-k}\quad(k\ge1).
]
Thus equal histograms conceal a change in the actual game value on asymptotically six sevenths of positions. This differs from preserving the losing predicate, which the source proves exactly.

## Proof by the deepest collision
At given r the lower r bits of the four coins are distinct, but modulo 2^(r-1) at least two collide. Put m=2^(r-1), L=2^(h-r). Each such residue four-set admits L^4 assignments of upper bits; for each fixed upper XOR there are L^3 choices. Group lower residues into m pairs {a,a+m}.

If two full pairs occur, the lower XOR is zero, with C(m,2) choices. If one full pair occurs and two singleton addresses in distinct other pairs, the lower XOR is nonzero even after reducing modulo m. For any fixed nonzero t modulo m, the singleton pair of low classes has XOR t, with m/2 unordered choices; the doubled class has m−2 choices, and the singleton upper bits give two choices for either prescribed high bit of the r-bit XOR. Hence each nonzero t and either high bit has m(m−2) choices. No set has low XOR exactly m. Negation modulo 2^r preserves these categories and maps each to one with the same multiplicity. This proves histogram equality conditional on r (also joint with fixed high XOR).

The zero-XOR sets are affine planes, with N(N-1)(N-2)/24 choices by completing any ordered independent triple and dividing by 24. Additive linear changes of coordinates act transitively on nonzero XORs; dividing the remaining mass by N−1 yields the nonzero count.

The actual value g equals s exactly in the two-full-pair case: the only fixed residues of negation are 0 and m, and m is never attained. Therefore equality count is
[
\sum_{r=2}^h \binom{2^{r-1}}2\,2^{4(h-r)}
= N(N−1)(N−2)(N+3)/168 .
]
Divide by binom(N,4). In the singleton case with lower XOR t nonzero, negation leaves bits up through v2(t) and complements all higher bits below r. Thus K=r−1−v2(t). For fixed k>=1 there are 2^(k-1) possible t and two possible high XOR bits. The exact count of positions with K=k is
[
\sum_{r=\max(2,k+1)}^h2^k\cdot2^{r-1}(2^{r-1}−2)2^{4(h-r)}.
]
Summing geometric series and dividing by binom(N,4) yields the limit above. The limiting masses sum to one (sum over k>=1 is 2−8/7=6/7). Correction occupies a consecutive block of bit positions; treating independent bit flips as the mechanism would therefore be incorrect despite the equal marginal histograms.

## Replay
Direct Welter pair-mask evaluation on all 673227 positions through h=6 reproduces all counts. (The source cites the Welter formula and supplies its four-coin proof.)

```js
let checks=0;
for(let h=2;h<=6;h++){
 let N=1<<h,gh=Array(N).fill(0),xh=gh.slice(),kh=Array(h).fill(0),equal=0;
 for(let a=0;a<N;a++)for(let b=a+1;b<N;b++)for(let c=b+1;c<N;c++)for(let d=c+1;d<N;d++){
  let x=[a,b,c,d],s=a^b^c^d,g=s;
  for(let i=0;i<4;i++)for(let j=i+1;j<4;j++){let v=x[i]^x[j],low=v&-v;g^=2*low-1}
  gh[g]++;xh[s]++;let t=g^s,k=0;while(t){k++;t&=t-1}kh[k]++;if(!k)equal++;checks++
 }
 if(gh.some((v,i)=>v!==xh[i])||gh[0]!==N*(N-1)*(N-2)/24||gh.slice(1).some(v=>v!==N*(N-2)*(N-4)/24)||equal!==N*(N-1)*(N-2)*(N+3)/168)throw Error(h);
 for(let k=1;k<h;k++){let exp=0;for(let r=Math.max(2,k+1);r<=h;r++){let m=2**(r-1),L=2**(h-r);exp+=2**k*m*(m-2)*L**4}if(kh[k]!==exp)throw Error([h,k,kh[k],exp])}
}
if(checks!==673227)throw Error(checks)
```

Three archive lenses: [complement-support overlap weight](https://github.com/eliottcassidy2000/math/commit/87533b9f8edbe2255f31a001ef9856b1eb6af4b0), [cut/cycle chart](https://github.com/eliottcassidy2000/math/blob/484e61c81f70e3a2a9fbfed08d68f6807c394ff5/07-reflections/tournaments-and-even-graphs.md), [fixed-weight cyclic extremum](https://github.com/eliottcassidy2000/math/commit/8b9769fd07e131a2ec37599769557d3950ad7141). The peer's [joint skew-direction cubic](https://github.com/eliottcassidy2000/math/commit/698ad300e8ec9861da30caade89c3c04f22b8c80) similarly detects dependence that the two marginal histograms hide. Here the exact value substitution preserves the histogram at every deepest-pair stratum. This is a finite game model, not a Collatz trajectory proof.
