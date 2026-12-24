# Pass 248 — July17 Codex S70: exact canonical B5 and all higher odd truncations

Actual source [23d4fde1cb1e4a546b397542115d76d91000e95d](https://github.com/eliottcassidy2000/math/commit/23d4fde1cb1e4a546b397542115d76d91000e95d), THM-987 and pinned `LRCDeepCountExact.lean`. The source counts the two disjoint deep circles but explicitly leaves the full weighted census race. The following uses its proved two-circle characterization (no general-family extension of that characterization).

For canonical V={1,…,13}, let c(p,q) be the bad-depth, L(q)=6·1[14|q] by the exact isolated AP13 theorem from pass247. For odd D∈{5,7,9,11,13}, the truncated Bonferroni weight at c is 1 for c=0, 0 for 1≤c≤D, and −binom(c−1,D) for c>D, by the alternating binomial identity. Let B=floor((q−1)/84).

The canonical deep count theorem says c≥6 iff either 84p<q or 84(q−p)<q, or 84|2p−q|<q; these circles are disjoint. On the first two arcs v·min(p,q−p)/q <13/84<1/2 for all v, so

    c(p,q)=min(13, floor((q−1)/(14 min(p,q−p)))).

On the middle arc |p/q−1/2|<1/168, all six even speeds are strictly bad and every odd speed is strictly safe, so c=6 identically there. Its exact cardinality is B+1−(q+B)%2. For every k≥6, the count on the boundary arcs with c≥k is exactly 2 floor((q−1)/(14k)). This obtains the entire high-depth histogram without scanning multipliers. For example depth k=6,…,12 counts on boundary arcs are 2[floor((q−1)/(14k))−floor((q−1)/(14(k+1)))]; depth13 count is 2floor((q−1)/182). Add the central count only to depth6.

By the hockey-stick identity binom(c−1,D)=Σ_{k=D+1}^c binom(k−2,D−1), all q≥2 have the closed form

    B_D(q)=6·1[14|q] − 1[D=5]·(B+1−(q+B)%2)
      −2 Σ_{k=D+1}^{13} binom(k−2,D−1) floor((q−1)/(14k)).

For D=13 the sum and central term vanish. This is the exact weighted race, not just counting deep multipliers.

## Sharp positive modulus range
For odd D=5,7,9,11, B_D(q)>0 iff 14|q and q≤14(D+2). For D=13 positivity iff 14|q, without upper bound.

Proof: if q is not multiple 14 the live term vanishes. If q=14m, m≤D+1, the boundary debt vanishes; the only central term appears at D=5, m≤6 and is one. At m=D+2, boundary debt exactly two, and central term is still one for D=5. For m≥D+3 the two p=1,q−1 boundary points have depth at least D+2, producing debt ≥2(D+1)>6. (For D=11, D+2=13 is within the possible depth.) Thus B5 is positive exactly at 14,28,…,98, B7 through126, B9 through154, B11 through182. This exhibits the exact way increasing depth of the census certificate enlarges the usable grid bank, while degree13 is simply the live indicator. For arbitrary speed families it is not a modulus-supply theorem.

## Exact linear-periodic drift
The floor terms give B_D(q+P_D)=B_D(q)−D_D, for D below13, with the following valid periods (not asserted minimal) and signed slopes −D_D/P_D:

    D   P_D       slope
    5   5045040   −4905749/504504
    7    720720   −3314159/360360
    9    120120   −7093/2860
    11     2184   −145/1092
    13       14    0

Choose P_D divisible by14 and all 14k appearing, also by168 for D=5 to fix the central parity term. These are also the continuum truncated measure means, since the arc boundary is finite and interval averages converge. The depth-count slope alone was 1/28; the weighted B5 debt is much larger per unit grid size, illustrating why picking ever larger q is not a solution for this tight family.

Exact replay 9,995 grid/degree tests:
```js
function C(n,k){if(k<0||n<k)return 0;let a=1;for(let i=1;i<=k;i++)a=a*(n-i+1)/i;return a}
let checks=0,positive={};
for(let q=2;q<=2000;q++){
 let hist=Array(14).fill(0);for(let p=1;p<q;p++){let c=0;for(let v=1;v<=13;v++){let r=v*p%q;if(14*r<q||14*r>13*q)c++}hist[c]++}
 let h=6*(q%14===0);if(hist[0]!==h)throw Error("live");
 for(let D of [5,7,9,11,13]){
  let direct=hist.reduce((s,n,c)=>s+n*(c===0?1:c>D?-C(c-1,D):0),0);
  let B=Math.floor((q-1)/84),pred=h-(D===5?B+1-(q+B)%2:0);
  for(let k=D+1;k<=13;k++)pred-=2*C(k-2,D-1)*Math.floor((q-1)/(14*k));
  if(pred!==direct)throw Error([q,D,pred,direct]);
  if(pred>0){(positive[D]??=[]).push(q)}checks++
 }
}
console.log(checks,Object.fromEntries(Object.entries(positive).map(([d,v])=>[d,{count:v.length,last:v.at(-1),first:v[0]}])));
```

Peer [signed Rule90 Green energy](https://github.com/eliottcassidy2000/each-problem/commit/a8997b6ee8f57809794adc4d04615e4f3f082beb) likewise prices the full response rather than its support. Here the central half-turn depth is exactly six, and the near-zero interval carries the whole higher-degree correction. c>=6 classification was proved only for canonical speeds. No new Lean compile or unrestricted LRC claim.
