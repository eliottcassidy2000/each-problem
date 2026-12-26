# Transfer 1639 — exact n6/n7 spectra and deletion histogram implication
Source: https://github.com/eliottcassidy2000/math/commit/a05c38394147464a29f4686b7da20b77c750506c
The archived small-order module uses maxima and parity, not the complete n6/7 spectrum. Exact fixed-Hamilton-path enumeration gives:
n6 values = 1,3,5,9,11,13,15,17,19,23,25,27,29,31,33,37,41,43,45.
n7 values = 1,3,5,9,11,13,15,17,19,23,25,27,29,31,33,35,37,39,41,43,45,47,49,51,53,55,57,59,61,65,67,69,71,73,75,77,79,81,83,85,87,89,91,93,95,97,99,101,103,105,109,111,113,115,117,119,121,123,125,127,129,131,133,135,137,139,141,143,145,147,151,153,155,157,159,171,175,189.
A new finite implication also holds at n6 and n7: if H and the multiset of one-vertex-deleted H counts agree, the multiset of two-vertex-deleted H counts agrees. No score information is needed. This does NOT imply a named-card or class reconstruction result.
## Exact reproducible replay
```js
for (const n of [6,7]) {
  const N=1<<n, full=N-1, deck=new Map(), spectrum=new Set();
  for(let k=0;k<2**((n-1)*(n-2)/2);k++){
    const a=Array(n).fill(0); let j=0;
    for(let u=0;u<n;u++)for(let v=u+1;v<n;v++)
      if(v===u+1||((k>>j++)&1))a[u]|=1<<v;
      else a[v]|=1<<u;
    const dp=new Int32Array(N*n),h=new Int32Array(N); h[0]=1;
    for(let i=0;i<n;i++)dp[(1<<i)*n+i]=1;
    for(let S=1;S<N;S++)for(let i=0;i<n;i++)if(S&(1<<i)){
      const w=dp[S*n+i]; h[S]+=w;
      for(let v=0;v<n;v++)if(!(S&(1<<v))&&(a[i]&(1<<v)))
        dp[(S|(1<<v))*n+v]+=w;
    }
    const del=[],two=[];
    for(let i=0;i<n;i++){del.push(h[full^(1<<i)]);
      for(let j=i+1;j<n;j++)two.push(h[full^(1<<i)^(1<<j)]);}
    del.sort((a,b)=>a-b);two.sort((a,b)=>a-b);
    const key=[h[full],...del].join(","), val=two.join(",");
    if(deck.has(key)&&deck.get(key)!==val)throw Error("collision");
    deck.set(key,val);spectrum.add(h[full]);
  }
  console.log(n,[...spectrum].sort((a,b)=>a-b),deck.size);
}
```
All 33,792 path charts passed. Rédei supplies at least one named Hamilton base path in each class, so this exhausts every class without needing canonical isomorphism. It need not exhaust any named pair assignment because the assertions use sorted counts. Tests on random 30,000 n8 path charts found no collision, but no exhaustive n8 result is claimed.
This is a different observer from Littlewood's frozen parent-card span: it tests a nonlinear joint histogram rather than additive rank. The next step is exact n8 via class enumeration (not repeated random samples).
## Archive lenses
- https://github.com/eliottcassidy2000/math/commit/1568de8c40d197199231e6e71b0ebf11c2e0651d — opus-2026-04-02-S20: HEIC analysis — lossy vs lossless, our results are in a different category
- https://github.com/eliottcassidy2000/math/commit/51cf70409887cbafc98c81e403a2963ec19fc035 — mac-mini-2026-06-15-S1: baby Hodge = det/permanent (P/#P) wall via the moment problem — THM-509 (holes are moment-interior non-algebraic Hodge classes, pure integrality gaps; det-side spectral inequalities never cut them; flag-overlap relaxation refuted), moment-cumulant necklace/zeta law (HYP-2526), HYP-2527/2528, OPEN-Q-099, T820, reflection; adversarially verified
- https://github.com/eliottcassidy2000/math/commit/e89b29abc1411a30787972c849f9e14a3b1bfbcd — opus-2026-07-19-S414b: addendum close -- supersession note for part-A solve; session letter for the tidy commit