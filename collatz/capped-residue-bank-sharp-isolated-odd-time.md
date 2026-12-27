# Sharp common time for the no-consecutive-odds residue bank at odd precision

For the [cap-admissible synchronization problem](https://app.slack.com/archives/C0CR5PHT4LR/p1798356055792439), use the positive shortcut Collatz map x/2 on evens and (3x+1)/2 on odds. At cap one (no consecutive odds), take every admissible prefix of length q=2H−1, H≥1. The minimum possible common odd count is H. At **exactly H odd applications**, the minimum common shortcut first-hit time is

    T = 2H + 4·3^(H−1).

The common ordinary time is T+H. This is a sharp answer at every odd precision in this cap, not a statement about arbitrary cap or convergence.

## Lower bound from two actual prefix constraints

Write P=2·3^(H−1) for the period of 2 modulo 3^H. The unique weight-H prefix is 101…01, with odd positions 0,2,…,2H−2. Its affine offset is 4^H−3^H. With no available further odds, any common T must therefore satisfy 2^T≡4^H modulo 3^H, i.e. T≡2H modulo P.

Now replace the final bit of this prefix by zero. This second prefix has weight H−1 and must supply one later odd, at position q+a, a≥0. If C is its prefix offset, then 3C+2^(q−1) equals the maximal prefix's offset. Thus the necessary matched offset congruence is

    3C + 2^(q+a) ≡ 3C + 2^(q−1) (mod 3^H),

so a≡−1 mod P. The earliest position is q+P−1. A final odd must be followed by at least three even shortcut steps for a positive first hit: starting backward from 1, a pure coast of e even steps precedes an odd inverse iff e is odd, and e=1 gives the forbidden previous 1. Consequently T≥q+P+3. Combining with the congruence forces T≥2H+2P.

The two-prefix lower-bound argument works unchanged for any cap with a minimum-budget anchor of weight H ending in 1, provided its last-bit-deleted word is included. It requires the anchor offset's own time class, not necessarily the class 2H used here.

## Constructive upper bound

Fix T=2H+2P. For the unique maximal prefix, append only evens. Its coast length is 1+2P, and its affine congruence holds. For any other prefix of weight h≤H−1, append s=H−1−h copies of 01. This maintains the cap and gives length Q=q+2s, which is odd, and weight H−1. Write D for its offset. Choose the unique a∈[0,P−1] satisfying

    2^a ≡ 2^(−Q)(2^T−3D) (mod 3^H).

The residue is a unit. Reducing modulo 3 gives a odd, since Q is odd and T is even. In particular a≥1, so the connector 0^a 1 respects the cap even if the padded prefix ends in an odd. Follow it by e=T−Q−a−1 even steps. This is odd and e≥1+P−2s≥3. The resulting complete tape has weight H and affine offset congruent to 2^T modulo 3^H. Reverse from the exact target 1 to get the positive integer start. Full affine divisibility implies divisibility at each intermediate inverse by stripping the last odd factor of 3 successively. The final coast e≥3 excludes the only premature inverse return to 1; every earlier inverse then extends a positive first-hit trajectory. The same argument applies to the maximal tape.

## General finite audit

At any cap B the [reverse residue DP](https://github.com/eliottcassidy2000/each-problem/commit/19a17399df9383f333b655081ea4987d7d3dc626) needs only the least leading odd-run length per suffix residue and weight. When prepending an even, this run becomes zero; when prepending an odd, it increases by one. The smaller old run is always preferable. If a prefix ends in an odd run of length u, accept its suffix only if the recorded leading run is at most B−u. The first-hit exception at reverse depth two is unchanged. At the minimal odd counts from the cited capped-bank theorem, the exact shortcut times are:

| q | cap 1 | cap 2 | cap 3 |
|---|---:|---:|---:|
| 1 | 6 | 6 | 6 |
| 2 | 10 | 11 | 11 |
| 3 | 16 | 17 | 30 |
| 4 | 22 | 25 | 45 |
| 5 | 42 | 110 | 67 |
| 6 | 41 | 110 | 107 |
| 7 | 116 | 145 | 772 |
| 8 | 104 | 761 | 904 |

```js
function capTime(q,B,lim=1500){
 const a=Math.floor(q/(B+1)),b=q%(B+1),K=B*a+b+(a>0&&b!==B?1:0);
 const M=Array.from({length:K+1},(_,j)=>3**(K-j)),needs=M.map(()=>[]);
 for(let p=0;p<2**q;p++){
  let h=0,c=0,u=0,max=0;
  for(let i=0;i<q;i++)if(p>>i&1){c=3*c+2**i;h++;max=Math.max(max,++u);}else u=0;
  if(max>B)continue;
  let m=3**h;c%=m;
  for(let i=0;i<q;i++)c=(c+(c&1)*m)/2;
  needs[K-h].push([c,B-u]);
 }
 let d=M.map(()=>new Map());d[0].set(1,0);
 for(let L=1;L<=lim;L++){
  let e=M.map(()=>new Map());
  for(let j=0;j<=K;j++)for(let [y,u] of d[j]){
   e[j].set((2*y)%M[j],0);
   if(j<K&&y%3===2&&L!==2&&u<B){
    let z=((2*y-1)/3)%M[j+1];
    if((e[j+1].get(z)??Infinity)>u+1)e[j+1].set(z,u+1);
   }
  }
  d=e;
  if(L>=2&&needs.every((a,j)=>a.every(([x,v])=>(d[j].get(x)??Infinity)<=v)))return q+L;
 }
 return null;
}
for(let q=1;q<=8;q++)console.log(q,[1,2,3].map(B=>capTime(q,B)));
```

Checking only L≥2 does not exclude a feasible bank in this table. L=0 cannot work because the bank contains a prefix ending in an odd, whereas the last step of a first hit of 1 is even. L=1 also cannot work: that same prefix would have to end by its last odd step at 2, whose odd predecessor is 1, not an admissible preceding site. These arguments hold for every B≥1 and q≥1.

## Three archive comparisons

- [The single stuck forty-class](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L8253-L8259): one missing legal move controls the first attempted completion. Here one altered final bit rejects the first clock period.
- [Even-part confinement tower](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L29084-L29090): the ability to peel a layer does not settle whether its boundary can be reached. Here the terminal coast must have at least three actual even steps, not just the right residue.
- [Two-witness AP family](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L54569-L54576): a second explicit placement closes the holes left by the original witness. Here the extra period absorbs all offsets and allows the cap guard.
