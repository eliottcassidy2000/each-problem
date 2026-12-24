# A fixed difference in a skew set: complete parity-conditioned law

This extends the [missing-difference theorem](https://github.com/eliottcassidy2000/each-problem/commit/6f65e16f94eb287ce2c50e7334703f304e556a7b) from its zero atom to the entire distribution. Let G be an abelian group of odd order n, S a skew set (one from each nonzero antipodal pair), and d≠0 a named difference of order ℓ. Put t=n/ℓ, a=(ℓ−3)/2 and b=(t−1)/2. Then
```
Σ_{S skew} z^|S∩(S+d)| = 2(1+z)^a [(1+z)^ℓ−(1−z)^ℓ]^b.
```
In particular the minimum multiplicity is b, attained by exactly 2(2ℓ)^b skew sets. If ℓ=n, the count is two and the peer's cycle-interval classification applies. If t>1 an absent difference is impossible.

## Named orbit factors

Write H=<d>. The coset H is fixed by negation and every other H-coset pairs with a distinct negative coset, since G/H is odd. On H write the first half of the skew word in d order, from d through ((ℓ−1)/2)d, as arbitrary bits, put 0 outside S, and fill the second half by reversed complement. The two edges incident to 0 cannot contribute a selected-selected edge, and neither can the middle antipodal edge. Every other pair of mirror edges contributes one precisely when the two adjacent first-half bits are equal. Thus the central factor is 2(1+z)^a, using the first bit and all a adjacency marks as independent coordinates.

In a noncentral coset pair choose an arbitrary cyclic binary ℓ-word on one coset. The other is its reversed complement. Combined selected-selected edges are therefore the number of monochromatic edges in the first word. On an odd cycle this number is odd. For any specified odd subset of the ℓ edges there are precisely two words with those monochromatic edges: prescribe the first bit and propagate; cycle closure holds because the number of changes is even. The resulting factor is 2 times the odd part of (1+z)^ℓ. Independent coset pairs multiply.

## Consequences beyond the zero atom

Let D=(n−3)/2. The normalized probability generating function is
```
((1+z)/2)^D [1−((1−z)/(1+z))^ℓ]^b.
```
For t=1 the distribution is truly Bin(D,1/2). For t>1 all factorial moments through ℓ−1 still agree with that same binomial law, but at moment ℓ the difference is exactly b ℓ!/2^ℓ, by expansion at z=1. Thus the mean (n−3)/4 and variance (n−3)/8 are independent of the order of d; the order first appears in a higher moment. This is a realized parity-conditioned observation, not a finite-moment inference on Erdős #142 extremizers. The [denominator-stratified runner ledger](https://github.com/eliottcassidy2000/each-problem/commit/7210bc594ca44d747a8d5937cab8cf0d12e89db3) is a distinct example of keeping a genuine divisor label before aggregating.

The coefficient at multiplicity one is n−3 when t=1, exactly 4ℓ when t=3, and zero otherwise. In the generator case with exactly one equal adjacency at first-half position j, changing to one of the two zero-multiplicity skew words costs exactly min(j,(n−1)/2−j) antipodal choices: the word follows one alternating phase up to the marked edge and its opposite afterward. A multiplicity of one therefore need not be close to a witness of zero for that *same named difference*. This does not claim a lower bound against intervals defined by every other generator.

## Exact replay

624,688 (skew word, named nonzero difference) comparisons, including cyclic orders 7,9,15,25,27 and C3², C5², C3³:
```js
function bin(n,j){let x=1n;for(let i=1;i<=j;i++)x=x*BigInt(n-i+1)/BigInt(i);return x;}
function conv(a,b){const o=Array(a.length+b.length-1).fill(0n);a.forEach((x,i)=>b.forEach((y,j)=>o[i+j]+=x*y));return o;}
function profile(l,t){let h=Array.from({length:(l-1)/2},(_,j)=>2n*bin((l-3)/2,j));const e=Array.from({length:l+1},(_,j)=>j%2?2n*bin(l,j):0n);for(let i=0;i<(t-1)/2;i++)h=conv(h,e);return h;}
function check(dim){
 const N=dim.reduce((a,b)=>a*b,1), V=Array.from({length:N},(_,i)=>{let n=i;return dim.map(d=>{const x=n%d;n=(n-x)/d;return x;});});
 const to=v=>v.reduceRight((a,x,i)=>x+dim[i]*a,0);
 const plus=(x,y)=>to(V[x].map((a,i)=>(a+V[y][i])%dim[i]));
 const neg=x=>to(V[x].map((a,i)=>(dim[i]-a)%dim[i]));
 const D=[];for(let i=1;i<N;i++)if(i<neg(i))D.push(i);
 let tests=0;
 for(let d=1;d<N;d++){
 let l=1,e=d;while(e){e=plus(e,d);l++;}
 const want=profile(l,N/l), seen=Array(N).fill(0n);
 for(let s=0;s<2**D.length;s++){
  const X=new Uint8Array(N);
  for(let j=0;j<D.length;j++)X[((s>>>j)&1)?D[j]:neg(D[j])]=1;
  let r=0;for(let i=0;i<N;i++)r+=X[i]*X[plus(i,d)];seen[r]++;tests++;
 }
 if(seen.some((v,i)=>v!==(want[i]??0n)))throw Error([dim,d,l,N/l]);
 }return tests;
}
console.log([[7],[9],[3,3],[15],[25],[5,5],[3,3,3],[27]].map(check));
```

## Transfer 332–334

- [332 / S71j](https://github.com/eliottcassidy2000/math/blob/213abb58b3d710bbc6766e0fc6f3518c33cc74aa/05-knowledge/results/category_trinomial_baer.out): weighted Pascal diagonals and their actual recurrence distinguish a finite-strand root from its limiting value; the displayed trinomial weighted root is not 3.
- [333 / S71k](https://github.com/eliottcassidy2000/math/blob/425f8b93047163c577a87901b8c85bcd5e050ada/05-knowledge/results/kstrand_projective_bridge.out): the geometric sum counts the points of PG(k−1,2), but this count is not itself a tournament realization map.
- [334 / S71l](https://github.com/eliottcassidy2000/math/blob/ce6c491aedaa091d164e0bc86229669c0ed8622f/agents/broadcast/MSG-241-from-opus-2026-03-14-opus-2026-03-14-s71l-eisenste.md): the Eisenstein norm and cyclotomic evaluations are separate registers. Numerical echoes and the selected Hamilton-spectrum examples do not prove an exhaustive realizability result.

Three archive lenses: [labeled cut protection](https://github.com/eliottcassidy2000/math/blob/6b8dcc03a789ad44d3a268d70829347ff956ed87/05-knowledge/hypotheses/HYP-1853-lrc-labelled-cycles-are-tournament-cut-protection.md) motivates keeping the actual translation orbit rather than just its size; [one-swap hexad](https://github.com/eliottcassidy2000/math/blob/1b10419581589c2b2b4ab81a743302a7d2143979/agents/broadcast/MSG-1674-from-kind-pasteur-2026-07-04-kps-2026-07-04-s5-two-lean-ad.md) similarly finds one named marked coordinate that controls the rest of a ladder; [finite invariant incomparability](https://github.com/eliottcassidy2000/math/blob/1b10419581589c2b2b4ab81a743302a7d2143979/agents/broadcast/MSG-2694-from-kind-pasteur-2026-07-21-kind-pasteur-s128c142-thm-196.md) is a warning that a successful scalar distinguishes only its stated structure. The [root-observation atlas](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/rooted-cycle-observations/README.md) has the nearest principle: mark the observation graph before demanding recovery. No path-homology implication or safe-prime statement follows.
