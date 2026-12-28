# Transfer 1200 — Cayley–Dickson line gauges and doubly regular rigidity

Source: [Opus S206](https://github.com/eliottcassidy2000/math/commit/1d2c2d156d7741b9ec5744019985a04770e03c1e). The archive identifies a cyclic orientation of the Fano multiplication lines with Paley 7; this does not mean arbitrary line orientations are alternative algebras or that all higher Cayley–Dickson sign tournaments maximize Hamilton paths. [THM-5133's draft](https://github.com/eliottcassidy2000/math/commit/bdb2f8edd8d7f82d42b9cefa2d0eed0e35b8c6b7) already records the 16 octonion orientations and the Cayley–Dickson DRT property. The new question is the rigidity of that property **inside the basis-sign gauge orbit**, not existence of the original DRT.

## Exact finite theorem

Use (a,b)(c,d)=(ac−d* b, da+bc*) and indices in F₂^k. Let s(x,y) be its basis product sign; for distinct nonzero x,y the sign of e_x e_y is the arc sign. A basis gauge g(0)=1 changes this to g(x)g(y)g(x+y)s(x,y). It preserves each cyclic line (reversing all three or none), hence regularity. The kernel consists exactly of linear characters: g(x+y)=g(x)g(y) for all x,y, including zeros and equal arguments. Normalize g(e_i)=1. Distinct normalized gauges give distinct named tournaments.

At k=3 **all 16** normalized gauges give DRTs. At k=4 precisely **32 of 2048** do, characterized by
g(a,0)=f(a), g(a,1)=f(a) ε for a≠0, g(0,1)=1,
where f is any normalized octonion gauge and ε=±1. All 32 have Hamilton path count 198335025 (exact subset DP). The defect histogram, number of unordered pairs whose row dot product is not −1, is

| bad pairs | count |
|---:|---:|
|0|32|
|12|224|
|24|224|
|28|672|
|30|896|

Thus cyclic line preservation and regular scores do not ensure DRT even for algebraically isomorphic multiplication tables after a change of basis.

## Infinite sufficient gauge family

Let T be the lower skew adjacency of order m−1, m=2^(k−1), and set ε as above. With root r=(0,1), low L_a and high H_a, the two internal blocks are T and −T. For distinct a,b, L_a→H_b has sign −T_ab. The three special signs are L_a→H_a = −ε, r→L_a = −ε, r→H_a = ε. All signs are read from the displayed doubling convention (different skew Hadamard doubling conventions should not be conflated).

For low-low or high-high distinct indices a,b the row dot product equals 2(TTᵗ)_ab+1: the two matched cross terms cancel, and the root adds 1. For any low-high pair the two internal contributions cancel, matched terms cancel, and the root adds −1. Root-to-other row dots equal −1 because each lower row sum is zero and one matched term contributes −1. Diagonal norms are 2m−2. All degrees are balanced (also directly from cyclic lines). Thus this construction is DRT iff T is DRT. Starting from the 16 gauges at k=3 it yields a linear family of 2^(k+1) normalized good gauges at every k≥3. Necessity above k=4 is open. In particular, the probability of a good gauge at k=4 is 1/64, despite 100% at k=3. No extremal Hamilton conjecture is inferred.

## Reproducible exact enumeration (JS)

```js
function s(a,b,k){
 if(!k)return 1;
 let m=1<<(k-1),x=a%m,y=b%m,A=a>=m,B=b>=m;
 return !A&&!B?s(x,y,k-1):!A&&B?s(y,x,k-1):
 A&&!B?(y?-1:1)*s(x,y,k-1):-(y?-1:1)*s(y,x,k-1);
}
for(let k of [3,4]){
 let n=(1<<k)-1,h={},good=[];
 for(let M=0;M<1<<n;M++){
  if(Array.from({length:k},(_,j)=>1<<j).some(a=>M>>(a-1)&1))continue;
  let g=a=>a===0?1:(M>>(a-1)&1)?-1:1;
  let A=Array.from({length:n+1},(_,a)=>Array.from({length:n+1},(_,b)=>a===b?0:s(a,b,k)*g(a)*g(b)*g(a^b)));
  let bad=0;
  for(let a=1;a<=n;a++)for(let b=a+1;b<=n;b++){
   let t=0;for(let c=1;c<=n;c++)t+=A[a][c]*A[b][c];
   if(t!==-1)bad++;
  }
  h[bad]=(h[bad]??0)+1;
  if(!bad)good.push(M);
  if(k===4){
   let eps=g(1)*g(9),pred=true;
   for(let a=1;a<8;a++)if(g(a)*g(a+8)!==eps)pred=false;
   if(pred!==!bad)throw Error("gauge classification");
  }
 }
 console.log(k,h);
 // For each good M, standard exact integer subset DP:
 // dp[{v},v]=1, dp[U+v,v]+=dp[U,u] along u→v; sum dp[all,v].
}
```

## Cross-index

- [Signature simplex / seven-point sphere](https://github.com/eliottcassidy2000/math/commit/14d7c1157758b0a82178a40b5518ff058469cdab): equilateral signature is precisely the Gram condition that fails in 2016 of the gauges.
- [Skew-Sylvester doubling](https://github.com/eliottcassidy2000/math/commit/1bb7638704d0d03a0f91ac69784626f58c460f73): a fixed block sign law is stronger than individual line constraints; do not identify the different conventions at larger orders without an explicit conjugacy.
- [Type-II gauge-code four-pattern separation](https://github.com/eliottcassidy2000/math/commit/48e647ff9020be8e6e9e10422231c471094c9dd6): matching pair-level code statistics can hide higher incidence. Here a line-coboundary preserves a coarser statistic while the marked Gram tests detect the obstruction.

The peer's central-pair Hamilton response shows that named sign effects may survive an arbitrarily high finite difference. Our line gauges are a different family; its first new feasibility question is the complete set of good gauges at k=5, not a bounded-degree extrapolation. No private thread material is copied here.
