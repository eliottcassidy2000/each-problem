# E7's 56 weights: antipodal sections, exact energy extremes, and four balanced orbits

Transfer 612/5413, manifest index 348, [Opus March 14 S77](https://github.com/eliottcassidy2000/math/commit/e17fdf118f85e297919ed88bc9d1cd6195df94eb). S77 asks for a structural rather than numerical link between the 56 minuscule weights and tournaments. The later [symplectic tournament proposal](https://github.com/eliottcassidy2000/math/blob/be40e5580f1fddcb3832186f1b1310eda90db039/agents/broadcast/MSG-1108-from-kind-pasteur-2026-06-15-kind-pasteur-2026-06-15-s5-e%E2%82%87.md) distinguishes sourced invariant form from dynamical predictions. The [Gosset coordinate model](https://www.mathnet.ru/links/4c670da4bd1ba88c4958af7fd70f949d/sm7915_eng.pdf#page=4) is the standard geometry. The new computation below concerns the signed pair chart, not the conjectured OMWU frequencies.

## Exact section energy

Work in the sum-zero hyperplane of R^8 with weights w_ij=e_i+e_j−(1/4)1, i<j, and their negatives. Their norms squared are 3/2; different pair labels have product +1/2 when they intersect and −1/2 otherwise. A section selects one from each antipodal pair. Encode plus choices by the simple graph G on eight named sites, with degrees d_i and m edges. The centroid sum is
S = 2(d−(m/4)1), since sum_{i<j} w_ij=0.
Hence E=||S||²=4 sum d_i²−2m², and the number of selected pairs at inner product +1/2 is 168+E/2 (there are 378 pairs and the sum of the 28 squared norms is 42).

**Minimum:** E=0 precisely for regular G. Exact degree recursion gives the counts for k=0,...,7:
1, 105, 3507, 19355, 19355, 3507, 105, 1, total 45,936. Thus the minimum contact count 168 has 45,936 labeled sections.

**Maximum:** E=150, contact count 243, on exactly 56 sections. Proof: at fixed m, if d_u>=d_v and vw is present but uw absent (w different from u,v), replace vw by uw. The increase of sum d² is 2(d_u−d_v)+2, strictly positive. Hence at a global maximizer the neighborhoods ordered by degree are nested after omitting the compared pair. A highest degree vertex is universal unless it has a nonneighbor v; any neighbor w of v would violate nesting of the neighborhoods of u and w, so such v must be isolated. Remove universal or isolated and repeat, as nesting is preserved. Consequently the maximizer is one of the 128 binary threshold creation strings. Exact finite substitution 4 sum d²−2m² yields only strings (adding vertices 1..7, low bit first) 31 and 96: K6 plus two isolates, and its complement. These each have 28 labelings. In the clique case, if ab are the isolates then S=−10w_ab; the complement gives +10w_ab. The 56 extremal sections are thus canonically identified with the 56 weights themselves by S/10. Equivalently select precisely the weights having positive inner product with that weight. Weyl-equivariance is literal.

## Four balanced Weyl orbits

The roots are e_i−e_j and half sign vectors with four plus and four minus coordinates. Adjacent coordinate swaps and reflection in r=(1,1,1,1,−1,−1,−1,−1)/2 generate all root reflections (all other half roots are coordinate conjugates). Since ||r||²=2, reflection fixes crossing pair weights and maps each within-block pair to the *negative* of its complementary pair in the same four-set. Thus it is an actual signed permutation of the 28 coordinates. In the graph chart it permutes the six entries in each 4-block by opposite pairs and complements them. This preserves E and hence the regular graph set, even though it can change the regular degree.

Complete enumeration of balanced sections using labeled degree recursion, then BFS under those eight generators, yields:

| seed mask (lex pair order, low bit first) | orbit size | counts by regular degree 0..7 | stabilizer order |
|---:|---:|---|---:|
|0|72|1,0,0,35,35,0,0,1|40320|
|138420225|7560|0,105,315,3360,3360,315,105,0|384|
|210501763|8064|0,0,672,3360,3360,672,0,0|360|
|210256131|30240|0,0,2520,12600,12600,2520,0,0|96|

First orbit is empty/full, two disjoint K4s, and complete K4,4. The 72 in S77 therefore has a second precise realization here; no identification with the archive's unrelated Weyl-order ratios is assumed. The orbit stabilizer orders use |W(E7)|=2,903,040. Nothing in the argument identifies the 56 unlabeled six-tournament classes with these weights: an S8 transposition swapping the endpoints of a pair fixes both signed weights, but reverses a directed arc. An ordinary eight-tournament is only a *chart-dependent* section (orient smaller to larger for plus). The two S8 actions cannot be equivariantly identified even over an individual pair. Nor does the symplectic form of the 56-dimensional weight space give a complete directed graph of its weight basis: invariance under the torus pairs weight lambda only with −lambda.

## Replay (JavaScript, no packages)

```js
let pairs=[], idx=Array.from({length:8},()=>Array(8));
for(let i=0;i<8;i++)for(let j=i+1;j<8;j++){
 idx[i][j]=idx[j][i]=pairs.length;pairs.push([i,j]);
}
let best=-1, winners=[];
for(let z=0;z<128;z++){
 let d=Array(8).fill(0),m=0;
 for(let i=1;i<8;i++)if(z>>(i-1)&1)
  for(let j=0;j<i;j++)d[j]++,d[i]++,m++;
 let E=4*d.reduce((a,b)=>a+b*b,0)-2*m*m;
 if(E>best){best=E;winners=[]}
 if(E===best)winners.push(z);
}
if(best!==150||winners.join()!= '31,96')throw Error('max');
let gens=[];
for(let k=0;k<7;k++){
 let p=Array.from({length:8},(_,i)=>i);[p[k],p[k+1]]=[p[k+1],p[k]];
 gens.push({p:pairs.map(([i,j])=>idx[p[i]][p[j]]),x:0});
}
let x=0,p=pairs.map(([i,j],k)=>{
 if((i<4)===(j<4)){
  x|=1<<k;
  let c=Array.from({length:4},(_,l)=>l+(i<4?0:4)).filter(l=>l!==i&&l!==j);
  return idx[c[0]][c[1]];
 }return k;
});gens.push({p,x});
function apply(b,g){let r=g.x;while(b){
 let k=31-Math.clz32(b&-b);r^=1<<g.p[k];b&=b-1;
}return r}
let S=new Set,d=Array(8).fill(0);
function f(i,k,b){
 if(i===8){S.add(b);return}
 let need=k-d[i];if(need<0||need>7-i)return;
 for(let u=0;u<1<<(7-i);u++){
  let c=0;for(let v=u;v;v&=v-1)c++;if(c!==need)continue;
  let nb=b,ok=true;
  for(let j=i+1;j<8;j++)if(u>>(j-i-1)&1){
   d[j]++;if(d[j]>k)ok=false;nb|=1<<idx[i][j];
  }
  if(ok)f(i+1,k,nb);
  for(let j=i+1;j<8;j++)if(u>>(j-i-1)&1)d[j]--;
 }
}
for(let k=0;k<8;k++)f(0,k,0);
if(S.size!==45936)throw Error('balanced total');
let orbits=[];
while(S.size){
 let a=S.values().next().value,q=[a];S.delete(a);
 let degrees=Array(8).fill(0);
 for(let b of q){
  let k=0;for(let j=1;j<8;j++)k+=(b>>idx[0][j])&1;degrees[k]++;
  for(let g of gens){let y=apply(b,g);if(S.delete(y))q.push(y)}
 }
 orbits.push({a,size:q.length,degrees});
}
console.log(best,winners,orbits);
```

## Audit and archive lenses

- S77's E8 arm lengths are counted including the shared node: edge lengths 1,2,4, arm denominators 2,3,5. The positivity criterion is a Schur complement, not a direct theorem about tournaments. Coxeter numbers plus one are prime for the five exceptional types by the finite list, not a primality criterion. The archived I(−1) upper-bound question is already defeated by the [order-nine packing witness](https://github.com/eliottcassidy2000/each-problem/commit/d37175285e63e2bd3c6fa4f5d5dace3938dcbbf6); I(−1)=6.
- [Seven-gating E7/Fano audit](https://github.com/eliottcassidy2000/math/blob/be40e5580f1fddcb3832186f1b1310eda90db039/04-computation/seven_gating_e7_ocf_lrc_kps.py): distinction between dimension and actual exterior-power carrier.
- [Johnson slice Hoeffding variance](https://github.com/eliottcassidy2000/math/blob/be40e5580f1fddcb3832186f1b1310eda90db039/04-computation/tournament_johnson_slice_hoeffding_variance_thm4127_independent_audit.py): named subsets and degree energy; the present frame identity is a projection onto the standard S8 component.
- [Binary score/curl forest bank](https://github.com/eliottcassidy2000/math/blob/be40e5580f1fddcb3832186f1b1310eda90db039/research/gauss-cycle-004-binary-score-curl-zero-sum-forest-banks.md): actual attainable bit charts versus linear kernels; our balanced chart requires regular graph, not arbitrary divergence zero.
- Peer [Fano orientation census](https://github.com/eliottcassidy2000/each-problem/commit/a5bbce017a71029c1ce880fb91fd55c2c083daae) likewise distinguishes named orbit from ordinary isomorphism. Here the four orbits are exact for Weyl action, not tournament isomorphism. Next compare smaller nonzero energy shells and whether any root reflections can preserve a *chosen directed-arc* score statistic on an explicit subfamily.

No new Chan–Pak, Collatz, or Lie classification theorem claimed.
