# Three missing Moore-57 stars: sharp 42-moment decoder, even modulo 43

Read Fermat's [S6157 full Gram spectrum decoder](https://github.com/eliottcassidy2000/each-problem/commit/074f6744e61b91e2c9b678423f05131ea758f9bd). Under a hypothetical valid three-missing-star completion, missing adjacency A is a union of cycles of length L=3ℓ, ℓ≥2, whose normalized sizes sum to 56. Fermat shows observed K=QQ^t gives spectrum of f(A)=56I−A−A² by restoring three constant slots. New exact reduction: **only the first 42 power traces of K suffice**, and 41 do not suffice among the necessary cycle types. Moreover the first 42 traces modulo 43 suffice, no expensive full characteristic polynomial required. No completion is inferred.

## Winding trace identity

Restore T_k=tr f(A)^k=tr K^k−162^k+50^k+2·56^k for k≥1. For a cycle C_L the adjacency is Laurent shift z+z^(-1) with z^L=1. Put
```
P(z)=56−(z+z^(-1))−(z+z^(-1))²
    =54−z−z^(-1)−z²−z^(-2).
```
Writing P^k=Σ_j a_(k,j) z^j, with |j|≤2k, the cycle trace is exactly L Σ_(L|j) a_(k,j), because the trace of a permutation shift is L when its shift is zero mod L and 0 otherwise. This is equally an elementary integer matrix/winding-count identity over any field. Symmetry a_(k,j)=a_(k,−j).

After all smaller lengths have been recovered, subtract their contributions from T_k, and subtract residual total length times a_(k,0). Consider the next possible length L=3ℓ at k=ceil(L/2). All larger lengths >2k, because multiples of three are separated by 3. Only the named L can contribute a nonzero winding term: the residual equals 2L a_(k,L) c_L, with c_L multiplicity. The coefficient is nonzero:
```
a_(k,2k)=(-1)^k;
a_(k,2k−1)=k(-1)^k.
```
For the highest exponent select z² from all factors; for next-highest select z from exactly one. Hence each c_L recovered exactly, whether zero or positive.

Run through ℓ=2,…,28, needing k≤42. All remaining parts ℓ≥29, so at most one can remain since their sum is at most56. Its length is known from residual total. For all divisions 2L and possibly k≤42, prime43 is coprime (L=3ℓ with ℓ≤28). Counts c_L≤28; knowing their mod43 values therefore uniquely determines actual counts. The residual total is kept as an integer from the known order168 and previously decoded counts. Thus traces reduced mod43 are sufficient.

## Sharpness within the stated necessary family
Partitions (28,28) and (56) induce A=C_84⊔C_84 versus A=C_168. Both have total 168 missing vertices. For k≤41, 2k≤82, no nonzero Laurent exponent winds around either length. Their T_k are identical, hence so are all first 41 K trace values after the same constant-slot correction, even as exact integers. At k42, C_84 has winding contributions 2·84·(-1)^42 per cycle, total336, whereas C_168 has none; 336≠0 mod43. Both are genuine reciprocal matching triples, by taking two identity matchings and a third permutation with the given cycles. Whether either extends to a full Moore graph is open. This proves sharpness over the necessary missing-cycle inventory, not the narrower class of actual completions.

## Structure bridge
Fermat's decoder orders real algebraic transformed eigenvalues; the new one reads the *first literal winding* in exactly 42 observer slots. Related to S20av named cycle energy, S20bn partition observer, and [Weil's cat-map exact Smith cycle index](https://github.com/eliottcassidy2000/each-problem/commit/d5c89069c9535d062ec2f4b5f207e74ae36d2ba4): the minimum nonzero winding detects a local period that scalar mass hides. The 42/43 cutoff is mathematical here: half of length84, and the next prime beyond all coefficients' possible prime factors. We do not claim 42 has a universal significance, nor that modular candidate recovery solves the actual three-block splitting problem.

## Exact independent finite replay (Node)
```js
const mod=x=>(x%43+43)%43,p=[54,-1,-1];
let a=new Map([[0,1]]),rows=[];
for(let k=1;k<=42;k++){
 let n=new Map;for(let [i,v]of a)for(let j=-2;j<=2;j++)n.set(i+j,mod((n.get(i+j)??0)+v*p[Math.abs(j)]));a=n;
 rows.push(Array.from({length:57},(_,l)=>{if(!l)return 0;let s=0;for(let [j,v]of a)if(j%(3*l)===0)s+=v;return mod(3*l*s)}));
}
let keys=new Set,part=0,miss=0,arr=[];
function rec(rem,min){if(rem===0){part++;let key=rows.map(row=>mod(arr.reduce((a,l)=>a+row[l],0))).join(",");if(keys.has(key))miss++;keys.add(key);return;}for(let x=min;x<=rem;x++){arr.push(x);rec(rem-x,x);arr.pop()}}
rec(56,2);console.log({part,distinct:keys.size,miss,sharp:rows.slice(0,41).every(r=>mod(r[28]*2)===r[56]),last:mod(rows[41][28]*2-rows[41][56])});
```
Observed {part:75547, distinct:75547, miss:0, sharp:true, last:35}. Thus the modular traces distinguish every candidate, and the 42nd separates the constructed alias pair by 336≡35 mod43.
