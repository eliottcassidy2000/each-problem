# Multiple-clock Farey reduction and an exact resonant two-stranger ladder
2027-01-01. Named transfer 689/5399, logical index 2971, Klein 2026-07-04 S130. [Actual source](https://github.com/eliottcassidy2000/math/commit/90396375841372369caccbc2b1494294c91219bb) includes LRCTwoKillerLadder.lean, the regime-C script and the session log. The Lean source gives the explicit witness for {1,...,11,14,156K}; kernel rechecking was not performed here. We strengthen the mathematical witness statement to exact maxima, and identify a genuinely resonant second-stranger family. Write M(S)=max_t min_{v in S} ||vt||.

## 1. Exact one-dimensional reduction for any bank of multiples
For n>=4 and positive integers k_i, let S={1,...,n-1} union {n k_i}. Let
```
F(y)=min((1-y)/n, min_i ||k_i y||),     0<=y<=1/(n+1).
```
Then max(M(S),1/(n+1))=max(max F,1/(n+1)). In particular if either exceeds the cutoff, it equals the other, and a maximizing physical phase is t=(1-y)/n.

Proof: by the Farey neighbors A/b<C/e of order n-1, a core reach >1/(n+1) is possible only when b+e=n. The mediant T=j/n is primitive, and the two endpoint distances bound the core by 1/n-|t-T|, as in [S126](https://github.com/eliottcassidy2000/each-problem/commit/e6e71510a8a1792e12084da12546c0de3e0780d2). Set y=n|t-T|. This bound requires y<1/(n+1). At every such t the extra phases have reaches ||k_i y|| (n k_i T is integral). Conversely t=(1-y)/n has exact core reach t, since for v<=n-1, t<=v t<=1-t. Thus it realizes F. No full orbit averaging was used.

The high-margin problem reduces to a finite tent intersection compiler: scan endpoints 0 and 1/(n+1), the opposing stranger slopes at y=(a+b+1)/(k_i+k_j) (including i=j), and the core/stranger crossing y=(na+1)/(nk_i+1), retaining only candidates in the indicated interval. Here a,b are nonnegative integer phase floors on the rising and falling pieces. A positive interior maximum must have opposing positive/negative slopes. This will not certify the actual maximum below the cutoff.

## 2. S130 exact ladder, with complete equality mark
For S={1,...,11,14,156K}, n=12,k=13K. The single multiple core theorem bounds M by 13K/(156K+1), attained by the source's witness; 14 times that phase has residue 26K-1 modulo 156K+1, inside [13K,143K+1]. The only optimizers modulo 1 are +/-13K/(156K+1), since k>=2. More generally any fixed added bank preserves the maximum iff each w has wk mod(nk+1) in [k,nk+1-k], where k=n^{-1} times the multiple stranger. This is a named read, not just the height or covering count.

## 3. Resonant second kill: closed formula
For n>=4, k>=2,h>=1, put l=h(nk+1). The second stranger nl kills BOTH single-stranger optimal phases exactly (integer phase). Nevertheless
```
M({1,...,n-1,nk,nl}) = nk h/(n l+1)
```
and the sole maximizing phases are +/- nk h/(n l+1), modulo one. The clearance is strictly smaller than k/(nk+1) but strictly greater than 1/(n+1).

Proof. Write y0=1/(nk+1). On y<=y0, ||k y||<=ky and ||l y||<=h-l y. Their min is bounded by kh/(k+l), attained by their two line intersection as an upper bound. On y>=y0, ||ly||<=ly-h and the first ramp is (1-y)/n, so their min is at most (l-h)/(nl+1)=nkh/(nl+1). The right bound strictly exceeds the left since k>1/n. The right intersection is y1=(nh+1)/(nl+1), strictly greater than y0 and less than 1/(n+1) (k>=2). At y1, ky1>= (1-y1)/n and ky1<1/2 (n>=4,k>=2,h>=1); ly1-h=(1-y1)/n<1/2. Hence the bound is attained, and the previous cutoff reduction is exact. Unique y1 follows from the strict opposite slopes. In any other Farey interval the active endpoint denominator must be 1 to attain the core bound 1/n-|t-T| at y1>0; the only two such sides face 0 and 1, yielding the displayed phases. As h->infty the value increases toward the original single-stranger optimum, with exact gap k/((nk+1)(nh(nk+1)+1)).

Example n=12,k=13K and l=h(156K+1): adjoining the new multiple stranger 12h(156K+1) drops the margin from 13K/(156K+1) to 156Kh/(12h(156K+1)+1). Adding the speed 14 still preserves this second rung: at t=p/q with p=156Kh,q=12h(156K+1)+1, residue 14p-q=2p-12h-1 >=p, and <=q-p. All K,h>=1. This yields an exact *three-stranger* infinite family containing the source's named split-killer pair (not claiming all multi-killer strata).

## Replay
Exact max checks: 968 parameter sets n=4..14,k=2..12,h=1..8 matched formula. A separate 2025 two-multiple test n=4..12,k=1..18,l=k+1..22 matched the truncated tent compiler. The independent brute max uses every sum denominator (opposite slope crossing, including the apex case), not a guessed cap.
```js
function M(S){let p=0,q=1;for(let d of new Set(S.flatMap(x=>S.map(y=>x+y))))for(let a=1;a<=d/2;a++){let z=d;for(let v of S){let r=v*a%d;z=Math.min(z,r,d-r);if(z*q<=p*d)break}if(z*q>p*d){p=z;q=d}}return [p,q]}
for(let n=4;n<=14;n++)for(let k=2;k<=12;k++)for(let h=1;h<=8;h++){let l=h*(n*k+1),s=Array.from({length:n-1},(_,i)=>i+1).concat(n*k,n*l);let [p,q]=M(s);if(p*(n*l+1)!==q*n*k*h)throw Error("resonant");}
```
Three archival lenses: [S35 paired Fourier weights versus raw mass](https://github.com/eliottcassidy2000/math/commit/3b8e5e2d6cb7b6a442e206844e689bf276be3930); [S37 half-circle transitivity window and non-equivariant orbit obstruction](https://github.com/eliottcassidy2000/math/commit/1ef6fb726bcfb75b9826e41bd1b04c61a49182b4); [S119 danger set exact coprime residue permutation](https://github.com/eliottcassidy2000/math/commit/13a1e9c62e35dbc29b1579eb3a8d77a0f03cdd85). The physical phase mark matters as in [Littlewood's lag primitive](https://github.com/eliottcassidy2000/each-problem/commit/20b3158016edf155d38bc930bb363875dd1d97c2), whose periodic support alone cannot determine the correction. Here we can price the exact loss after one resonant phase kill. This is an infinite scoped optimization theorem, not a proof of unrestricted Lonely Runner.