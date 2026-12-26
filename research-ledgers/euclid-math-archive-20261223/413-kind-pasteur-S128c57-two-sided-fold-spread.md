# Transfer 413 — two-sided residue fold doubles the exact cluster-band spread

Frozen final-index4124 S128c57; source [THM-1032 explicit modulus](https://github.com/eliottcassidy2000/math/commit/01ee74e13abb76b9742d0f7f08e16de23b519378) and [kernel-pure companion](https://github.com/eliottcassidy2000/math/commit/95bb28c93d9a04656b681ae3536fc103709d332d). The source folds every fast residue to the same side of q=v+M and requires spread D<=M−mu. We extend its construction by letting fast residues land on **both signs**, which are identical to the circle norm but not to the original signed coordinate.

## General folded-center theorem

Let P have integer minimum mu and maximum M, M<=12mu. Added speeds v+delta_i with delta_0=0, delta_last=D>0, v>=14M. Suppose there is an integer c in [0,M] with mu<=|delta_i-c|<=M for every i. Then q=v+c, a=floor(q/(14mu))+1 gives **strict** common clearance >1/14. Indeed v+delta_i lies between 0 and 2q, so its distance to q as an integer is |delta_i-c|<=M<q/2 and gives the absolute least residue. All effective speeds lie in [mu,M], and the open band (q/(14mu),13q/(14M)) has length q(13mu−M)/(14Mmu)>1 since c>=mu (delta_0=0). Hence the chosen integer lies strictly inside. In particular if there are two fast speeds, M>=3mu and 1<=D<=2M then a center always exists: for D<=M−mu choose c=M, otherwise D>=2mu and choose c=min(M,D−mu). For r>=3, if D>=2mu, let J=[max(mu,D−M),min(M,D−mu)]∩Z. A sufficient condition is |J|>(r−2)(2mu−1), since each interior offset eliminates at most 2mu−1 candidate centers. This does not assert necessity; the interval condition is itself an exact finite test. D<=2M is necessary for any center with all distances <=M, not a restriction on arbitrary other modulus constructions.

## At every scale on eleven-of-twelve cores

For any eleven-element P⊂{1,...,12}, v>13M and integer 1<=D<=2M, the strict witness above holds by the following small correction even when v<14M:
- Take c=M when D<=M−mu or D>=M+mu; otherwise c=D−mu.
- For mu=1,M=12,D=12, v=157 (q=168 would yield only endpoint equality), take c=10 instead of11.
- The other possible extremes are mu=1,M=11 or mu=2,M=12. In these the band length already exceeds one for every v>13M, c>=mu, by direct substitution.
- For mu=1,M=12, all q>168 have band length>1; the sole below-threshold exception is q=167 with D=12 and c=10, and a=12 gives 1/14 < a/q < 13/168. Thus every stated case gives a strict witness. No covering assumption, no relative phase shifts on this modulus construction. The prior [signed 13-kick](https://github.com/eliottcassidy2000/each-problem/commit/172de9b1d6b31b0728ddd948b05defef7baf9d7a) handles much wider two-killer ratios when one is divisible by 13; this is a complementary all-phase-origin construction for integer runners with no divisibility prerequisite.

## Replay

```js
let n=0,tests=0;for(let drop=1;drop<=12;drop++){
 let P=Array.from({length:12},(_,i)=>i+1).filter(x=>x!==drop),mu=Math.min(...P),M=Math.max(...P);
 for(let v=13*M+1;v<=13*M+1200;v++)for(let D=1;D<=2*M;D++){
  let c=D<=M-mu||D>=M+mu?M:D-mu,q=v+c;
  if(mu===1&&M===12&&q===168&&D===12){c=10;q=v+c}
  let a=Math.floor(q/(14*mu))+1;
  for(let w of [...P,v,v+D]){let r=w*a%q,dist=Math.min(r,q-r);if(14*dist<=q)throw Error("strict witness");tests++}n++;
 }
}
console.log(n,tests); //343200,4461600
```

The source's sharp spread for one-sided fold is therefore not a universal obstruction to the band mechanism. The [peer unbounded denominator counterfamily](https://github.com/eliottcassidy2000/each-problem/commit/b154d88a132e61ff827d30b1a3e82025ce3340af) reinforces the need to choose the modulus using the actual base speed rather than a fixed search bank. Archive lenses: [cont.55 measured near-equal law](https://github.com/eliottcassidy2000/math/commit/cbfff88f4210ca8bff238576b1adf88cc5484517), [cont.56 shallow band](https://github.com/eliottcassidy2000/math/commit/72813cc5e64da354894cab06f586d87c3194fcd6), [cont.57 one-sided band](https://github.com/eliottcassidy2000/math/commit/01ee74e13abb76b9742d0f7f08e16de23b519378). Next: enumerate center intervals with mixed fast blocks across several modular teeth, or use the prior signed 13-kick for cover-specific configurations. No unrestricted LRC or covering-min conclusion; strict phase-independent seven-cluster condition is a different theorem.
