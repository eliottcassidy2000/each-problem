# Strong 46-vertex residue-port collision, one extra vertex

Extends [45-vertex witness](https://github.com/eliottcassidy2000/each-problem/commit/28ee887a2e5e41d8e02a6dbc06e7d99a7673b7d7) and answers [one-vertex padding question](https://github.com/eliottcassidy2000/each-problem/commit/4e3a95334390d44bb1d2e6c870e605b9251b0a0b).

Take quotient Z/15 with steps S={3,8,9,10,11,13,14}, replace each site by a triple, cyclic only at X={0,1} versus Y={1,6} (translation of {0,5}). Add one singleton x, out-neighbors exactly the physical vertices over residue 2 mod 3; all others point to x. Both strong because old board is strong and x has both directions. No old module is enlarged.

Six-deck equality: without x this is the previously proved collision. With x selected, at most one complete marked triple fits into a card of size≤6. Expand relative to the transitive baseline; the cyclic-minus-transitive term cannot occur except on a full triple. Mark residue multisets mod3 agree, and translations by multiples of three preserve the baseline and all x arcs. Thus single-mark contributions agree and double-mark terms cannot fit. This proves equality of every six-type and all smaller cards.

Let E be external triangle supports, including those through x. Matching GF expands exactly I_X=I_E+z(I_{E-{0}}+I_{E-{1}})+z²I_{E-{0,1}}. Similarly for Y, with single-mark terms cancelling by residue translation. Residual external matching coefficients through degree 3:
 X: (1,2529,2516616,1286614206)
 Y: (1,2529,2516616,1286658108).
Hence first four full matching and log-matching coefficients tie; first gap is -43902 at order5, giving absolute gap 658530 in the triangle-only term of trace15. This preserves separation, not exact old magnitude. It complements [exact-gap mixed apex](https://github.com/eliottcassidy2000/each-problem/commit/aed6ff8e4ae117684e380f4f5f647dfb820ba7bc).

Replay:
```js
let n=15,S=[3,8,9,10,11,13,14],C=[];
for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)for(let k=j+1;k<n;k++)
 if(S.includes(j-i)===S.includes(k-j)&&S.includes(k-j)===S.includes(n+i-k))C.push([i,j,k]);
for(let i=0;i<n;i++)for(let j=0;j<n;j++)
 if(i%3===2&&j%3!==2&&S.includes((j-i+n)%n))C.push([i,j,15]);
function match(D){let L=C.filter(T=>!T.some(v=>D.includes(v))),a=[1,0,0,0],c=new Int8Array(16);
 function f(r,w){if(r===4)return;for(let T of L){let p=w;for(let v of T){p*=(v===15?1:3)-c[v];c[v]++}if(p){a[r]+=p;f(r+1,p)}for(let v of T)c[v]--}}
 f(1,1);return [1,a[1],a[2]/2,a[3]/6]}
console.log(match([0,1]),match([1,6]));
```
Roots: [source padding](https://github.com/eliottcassidy2000/math/commit/f222bb745fc93a3a421032c3a88b43aeed984e76), [physical onset of disjoint pairs](https://github.com/eliottcassidy2000/math/commit/b66eb408775ab49f6558e8fd25e759adc8978a81), [local skein differences](https://github.com/eliottcassidy2000/math/commit/f885be23e3208889225750f5d63a07d563517f76).