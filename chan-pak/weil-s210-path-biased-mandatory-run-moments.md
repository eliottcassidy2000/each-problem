# Path-biased mandatory-edge runs: all factorial moments and endpoint localization

Chronological transfer 580, archive index 5227, S196 (2026-11-05), source [session guide](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/00-navigation/S196.md) and [path-orbit mass](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/session196/symmetry/PROOF.md). Extend the [peer's mandatory-edge characterization and labeled EGF](https://github.com/eliottcassidy2000/each-problem/commit/017865c3a89ebc3ddaf01c43090e1a818ccfee0a) to the sampling measure which actually occurs in the fixed-Hamilton-spine cube. This is an all-order combinatorial result, not a spectrum coverage theorem.

## Exact marked moment law

Let b_0=1, b_n=2^((n-1)(n-2)/2) for n>=1, B(z)=sum b_n z^n as a formal ordinary generating series. There are b_n equally likely orientations with the fixed spine 1→2→...→n. On isomorphism classes this is precisely the measure proportional to H(T)/|Aut(T)| by the archive normalization (and on labeled boards it is H-size bias followed by relabeling a uniform Hamilton path). The peer proved an edge mandatory iff it connects consecutive singleton SCCs. Independently the key implication is that any other arc can be avoided: a Hamilton cycle in a nontrivial SCC provides paths starting or ending at each vertex and paths omitting each internal arc. Concatenate SCC paths in their forced order.

Write M for the number of mandatory edges, all necessarily among the n−1 fixed spine edges. For any h>=1,

    b_n E[binom(M,h)] = [z^n] sum_{r=1}^h binom(h−1,r−1) z^(h+r) B(z)^(r+1).   (1)

Indeed choose h marked mandatory spine edges, comprising r maximal consecutive runs of selected edges. Their positive edge lengths form a composition of h into r parts. A run of j selected edges is j+1 consecutive singleton SCCs. Distinct runs occupy disjoint intervals of vertices, even when separated by just one unmarked edge. All other vertices occupy the r+1 ordered gaps of arbitrary nonnegative lengths g_i. Force all arcs between successive pieces forward; within gaps independently select any spine-normalized board. Conversely every orientation with the selected edge marks arises uniquely this way. Product of gap masses gives the coefficient in (1), including when gaps are empty or contain additional unmarked mandatory edges. Thus the exact joint inclusion probability for a specified set of spine positions is product b_(g_i)/b_n. No independence assumption on adjacent marks.

The entire distribution follows from binomial inversion, or equivalently its polynomial-in-t OGF is

    sum_{n>=0} b_n E[t^M] z^n
       = B(z) + sum_{h>=1}(t−1)^h sum_{r=1}^h binom(h−1,r−1) z^(h+r) B(z)^(r+1)
       = B(z) + (t−1)z² B(z)² / (1−(t−1)z−(t−1)z² B(z)).

In particular the first two factorial series are z²B² and 2z³B²+2z⁴B³. The *algebra* is the same as the peer's EGF but the b_n are different; the ordinary rather than exponential product is essential.

## Rare-event endpoint localization at every fixed order h

For fixed k>=2, [z^N]B^k ~ k b_N. If at least two parts of a composition of N into k nonnegative parts are positive, the largest part a>=N/k and another b>=1 satisfy b_a b_b / b_(a+b)=2^(1−ab)<=2^(1−N/k). Merge the other parts (each additional ratio <=1). At most (N+1)^(k−1) compositions remain, so their aggregate is exponentially negligible. Terms with r>=2 in (1) are likewise negligible relative to b_(n−h−1), because b_(m−1)/b_m=2^(−m+2). Hence

    E[binom(M,h)] ~ 2 b_(n−h−1)/b_n
                    = 2^(- (h+1)n + (h+1)(h+4)/2 + 1).

Here n tends to infinity with h fixed. Since binom(M,h)−1_{M>=h} <= (h+1) binom(M,h+1), the same asymptotic holds for Pr(M>=h). The two endpoint events (first or last h+1 sites are singleton SCCs) each have probability b_(n−h−1)/b_n, and their intersection is negligible (it requires at least h+1 mandatory edges for large n). Thus conditional on M>=h, with probability 1−o(1) there are exactly h mandatory arcs, all forming one endpoint run, left/right asymptotically equally likely. The remaining board is asymptotically uniform in its normalized cube: under either exact endpoint event its distribution is exactly uniform. It is strong with probability 1−o(1), since a nonstrong normalized board has at least one forward cut and sum_{a=1}^{m−1} b_a b_(m−a)/b_m <= (m−1)2^(2−m).

For h=1, path-conditioned Pr(M>0) ~ 2^(−2n+6), versus the peer's uniform labeled n(n−1)2^(−2n+4). Their ratio is asymptotic to 4/[n(n−1)], a quadratic suppression of the rare invisible arcs by the physical path measure. This says nothing about equal conductances or lumpability.

## Replay

Standalone JS (Node or V8). Exhaust all 33,867 spine orientations of orders 2..7 and check every binomial moment by cuts.

```js
const b=n=>n<=1?1n:1n<<BigInt((n-1)*(n-2)/2);
const C=(n,k)=>{if(k<0||k>n)return 0n;let v=1n;for(let j=1;j<=k;j++)v=v*BigInt(n-j+1)/BigInt(j);return v};
const conv=(n,k)=>{if(n<0)return 0n;if(k===1)return b(n);let s=0n;for(let j=0;j<=n;j++)s+=b(j)*conv(n-j,k-1);return s};
for(let n=2;n<=7;n++){
 const free=[];for(let i=0;i<n;i++)for(let j=i+2;j<n;j++)free.push([i,j]);
 const hist=Array(n).fill(0n);
 for(let mask=0;mask<2**free.length;mask++){
  let cuts=Array(n+1).fill(true);
  for(let k=0;k<free.length;k++)if(mask>>k&1){let [i,j]=free[k];for(let p=i+1;p<=j;p++)cuts[p]=false;}
  let m=0;for(let j=1;j<n;j++)if(cuts[j-1]&&cuts[j]&&cuts[j+1])m++;
  hist[m]++;
 }
 for(let h=1;h<n;h++){let actual=hist.reduce((s,v,m)=>s+v*C(m,h),0n),expected=0n;for(let r=1;r<=h;r++)expected+=C(h-1,r-1)*conv(n-h-r,r+1);if(actual!==expected)throw Error('moment mismatch');}
 console.log(n,hist.map(String));
}
```

Order seven histogram by M=0..6 is (32642,110,13,2,0,0,1); order six is (1009,12,2,0,0,1). All 21 moment checks passed. The proofs, not the small census, establish the all-order law.

## Archive lenses and next test

- [OCR class weighting](https://github.com/eliottcassidy2000/math/commit/39724d73d3090c353a5e3cfec3a5298a6674e7fe): do not confuse a class census, a label census, or a path-conditioned mass.
- [First-return isolation](https://github.com/eliottcassidy2000/math/blob/ea527990b8322a229b4172e00a4cfc023ce7ab9f/01-canon/theorems/THM-1770-the-localisation-lemma-as-first-return-renewal-and-the-pair-only-closure.md): the endpoint localization follows from the whole marked renewal series, not independence.
- [Named cut protection](https://github.com/eliottcassidy2000/math/blob/6b8dcc03a789ad44d3a268d70829347ff956ed87/05-knowledge/hypotheses/HYP-1853-lrc-labelled-cycles-are-tournament-cut-protection.md): every selected spine arc constrains three physical cuts, retaining overlapping guards.

Next test: replace mandatory by exactly one avoiding Hamilton-path orbit; the exact cut law need no longer apply. Can the near-invisible mass still be controlled by small SCC pieces?
