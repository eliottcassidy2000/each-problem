# Pass 503 — single-replacement first-gap classification through 60, and a four-interval certificate at 31

Source S59 [THM-1255](https://github.com/eliottcassidy2000/math/commit/048fd945d6633c0cc9bcaa7f46851d579f6bb58a); its later correction [S59b](https://github.com/eliottcassidy2000/math/commit/5b4ab97be70bba7a9b2f1231fb053a1770972221) already found N=31. We independently reproduce that correction and extend the bounded **number of speeds** from 31 to 60, with **no bound on the replacement speed**. This is not a claim about arbitrary N-speed sets. The original S59's broader census was evidence only.

Let W(N,i,x)=({1,...,N} minus {i}) ∪ {x}, 1≤i≤N<x. Write M(W)=max_t min_w ||wt||. For 6≤N≤60 the complete list with 1/(N+1)<M(W)<2/(2N+1) is:

| N | missing i | added x | M |
|---:|---:|---:|---:|
|7|6|18|3/23|
|13|12|36|3/41|
|19|18|54|3/59|
|25|24|72|3/77|
|31|30|120|4/127|
|37|36|108|3/113|
|43|42|126|3/131|
|49|48|144|3/149|
|55|54|162|3/167|

In particular the proposed band exclusion at N=31 is false, as S59b already knew. Its new independent certificate uses **four base intervals** at height 4/127. On t∈[0,1/2], the exact safe set for B={1,...,29,31} is
```
[131/3937,123/3683]
[385/1651,504/2159]
[512/1397,885/2413]
[55/127,1266/2921]
```
Intersect with the 120-speed safe intervals [(k+4/127)/120,(k+1−4/127)/120]. Exactly the point 55/127 survives. Therefore M=4/127, with two reflected maximizing times. A strictly larger peak would have a neighborhood in the height-4/127 safe set, contradiction. No pair-sum maximizer theorem is needed for this certificate. The rational comparison 1/32<4/127<2/63 is exact.

## Exact bounded-in-N exhaustiveness

For a fixed base B and threshold h=2/(2N+1), compute its closed safe set I from intersecting the intervals [(k+h)/v,(k+1−h)/v], then restrict to [0,1/2]. Let ell be its longest component. If x≥2h/ell, the entire interval cannot be contained in one open x-bad arc of width 2h/x, or straddle two without meeting a safe point. Hence no first-gap member has x≥ceil(2h/ell).

We compute ell directly by exact fraction comparison, positive on all 1,815 bases between N=6 and 60. Thus this uses no status assumption on LRC beyond N=13. For the remaining x, a top-threshold safe point excludes the open gap. Otherwise a positive-length bottom-threshold safe interval certifies M>1/(N+1): every equality with any individual tent occurs at finitely many isolated points, so an interval contains a strict point. Conversely a strict point has such an interval by continuity. Computing the actual member maxima by pair-sum candidates confirms the listed fractions. The earlier [reciprocal-blind theorem](https://github.com/eliottcassidy2000/each-problem/commit/94e0e73f266908365b8e74e88d2a557df4c3e3ee) warns why testing 1/k alone is inadequate.

The exact replay checks 31,142 replacements before absorption, with largest cutoff 327 (N=55). There are 5,950 through N=32 and 25,192 for N=33..60. The cutoff is computed per named missing index, not a guessed global search bound.

```js
// Scale time by Q to store interval endpoints as integer fractions.
function cut(seg,Q,C,v){
 let out=[];
 for(let [a,b,c,d] of seg){
  let lo=Math.max(0,Math.floor(a*v/(b*Q))-1),
      hi=Math.min(v-1,Math.floor(c*v/(d*Q))+1);
  for(let k=lo;k<=hi;k++){
   let an=Q*k+C,bn=Q*(k+1)-C;
   if(bn*b<a*v||an*d>c*v)continue;
   let [en,ed]=an*b>a*v?[an,v]:[a,b];
   let [fn,fd]=bn*d<c*v?[bn,v]:[c,d];
   if(en*fd<=fn*ed)out.push([en,ed,fn,fd]);
  }
 }
 return out;
}
function base(N,i,Q,C){
 let seg=[[0,1,Q,2]];
 for(let v=1;v<=N;v++)if(v!==i){seg=cut(seg,Q,C,v);if(!seg.length)break;}
 return seg;
}
let checks=0,found=[],maxX=0;
for(let N=6;N<=60;N++){
 const Q=2*N+1;
 for(let i=1;i<=N;i++){
  let top=base(N,i,Q,2),L=[0,1];
  for(let [a,b,c,d] of top){let n=c*b-a*d,m=b*d;if(n*L[1]>L[0]*m)L=[n,m];}
  if(!L[0])throw Error("zero base interval");
  let X=Math.ceil(4*L[1]/L[0]);maxX=Math.max(X,maxX);
  let bot=null;
  for(let x=N+1;x<X;x++){
   checks++;if(cut(top,Q,2,x).length)continue;
   if(!bot)bot=base(N,i,N+1,1);
   if(!cut(bot,N+1,1,x).some(([a,b,c,d])=>a*d<c*b))continue;
   let V=[];for(let v=1;v<=N;v++)if(v!==i)V.push(v);V.push(x);
   let ds=new Set;for(let a=0;a<V.length;a++)for(let b=a;b<V.length;b++)ds.add(V[a]+V[b]);
   let bestn=0,bestd=1;
   for(let d of ds)for(let a=1;a*2<=d;a++){
    let h=d;for(let v of V){let s=v*a%d;h=Math.min(h,s,d-s);if(h*bestd<=bestn*d)break;}
    if(h*bestd>bestn*d){bestn=h;bestd=d}
   }
   found.push({N,i,x,n:bestn,d:bestd});
  }
 }
}
console.log(checks,maxX,found);
```

All endpoints/products at N≤60 and x<327 are small exact integers before division for the bounded floor/ceil; the one-extra k on both sides safeguards the integer boundary rounding. The pair-sum maximum lemma follows from choosing two oppositely sloped active tents or a single active peak (self-pair).

## Comparison and next test

The [marked quotient atlas](https://github.com/eliottcassidy2000/abstract-structures/blob/main/abstract-concepts/collatz-signed-table-overlap-and-return-quotient-spectrum.md) keeps literal contact coordinates; here an explicit singleton in the named phase interval register certifies an extremum, not just a coarse count. Compare the [prime-conditioned unit fibers](https://github.com/eliottcassidy2000/each-problem/commit/2199eb49c2e0ddc8b3890aa58adac7b78137103e): a modulus grid exposes different witnesses from the contiguous safe-set intersections.

Numerical echo: N=31, N+1=32, 4N+3=127=2^7−1, with x=120=4(N−1). The gap member 4/127 lies just above 1/32; its difference is 1/(32·127). This is the next rung after 3/(3N+2), not a statement about primes. N=61 would be the next band exception of the old proposed criterion, so the next test is the higher N arithmetic gates and physical interval law (S59b forward). No unrestricted lonely-runner or all-family spectrum claim.
