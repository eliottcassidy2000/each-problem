# S185 transfer: exact pointed-arc cycle index and persistent rigid collision

Read actual [edge_count_formula_s185.py](https://github.com/eliottcassidy2000/math/blob/bdb1566fa8436f4d06c814df65fd219b96a05b0c/04-computation/edge_count_formula_s185.py), archived output, and source S185. Its distinction between automorphism orbits and neighbor classes is correct, but its final assertion that rigidity eliminates cross-orbit collisions is false.

## Pointed total, not simple degree

The exact total T_n of marked directed-arc orbits can be calculated without enumerating tournaments. Fix the marked oriented arc as 1→2. Its remaining symmetry group is S_(n−2), acting on the other vertices. For a cycle partition λ of n−2, any even cycle forbids a fixed tournament (antipodal pair reverses). With all parts odd, let E(λ)=Σ_i(l_i−1)/2+Σ_{i<j}gcd(l_i,l_j), the number of internal pair orbits, and c(λ) the number of parts. The edges to the two fixed endpoints contribute exactly two further binary choices per cycle. Hence

    T_n = Σ_{λ ⊢ n−2, all parts odd} 2^{E(λ)+2c(λ)}/z_λ.

The marked arc's own orientation is fixed, so there is no extra factor of two. This is exactly the archive's Burnside count, now an explicit partition formula. It gives T_3=4,T_4=16,T_5=88,T_6=704,T_7=8912. The positive count consists of self and cross orbits and does not yet identify distinct quotient edges.

## A rigid strong counterexample

Label five vertices 0,...,4. Take the decreasing transitive tournament (j→i for j>i), except replace 4→0 by 0→4. The board is strongly connected (contains the directed Hamilton cycle 0→4→3→2→1→0) and rigid: its score groups are {0,1}, {2}, {3,4}; each two-site group has a directed edge, so its elements cannot be swapped by an automorphism preserving that group. Flip either edge {0,3} or {1,4}. These yield distinct labeled boards isomorphic by the permutation (mapping old labels) (4,0,1,2,3), which maps the first flipped board to the second. Both target boards are strongly connected and have different score multiset from the source. Since the source automorphism group is trivial, its two arcs lie in different singleton orbits, yet give exactly one simple neighbor. In particular degree(C) < m−self-loop-count for a rigid class.

This phenomenon persists in all larger orders and in strong rigid boards of every n≥7. Put the five-site seed A, a singleton x, and a transitive t-block L (t≥1) in the cyclic orientation A→x→L→A. This is strongly connected. Every proper module is wholly within a block: a module meeting two blocks must contain the third entirely (otherwise an exterior point of that block distinguishes the two), then must contain all three entirely. The unique maximal proper strongly connected module of size >1 is A; L is transitive. An automorphism must preserve A and then x and L by their orientations to A, so is trivial. Each of the two internal flips has the same isomorphism after extension, with fixed outside labels. (The two target classes are not the source because the maximal proper strong module has different degree multiset.) Thus merely counting singleton marked arcs cannot give the simple degree even asymptotically as an exact identity.

## Small exact census

Through n=3,4,5,6 the numbers of rigid classes with at least one pair of distinct single-arc flips to the same different class are 0,0,4,32, out of 1,2,7,41 rigid classes respectively. The replay below explicitly uses relabeling maps and the canonical quotient; no approximation. The same formula gives a separate source-weighted versus class-weighted distinction.

```js
function scan(n){let pairs=[];for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)pairs.push([i,j]);let m=pairs.length,perm=[];function p(a,rem){if(!rem.length){perm.push(a);return}for(let i=0;i<rem.length;i++)p([...a,rem[i]],rem.filter((_,j)=>i!==j))}p([],Array.from({length:n},(_,i)=>i));let idx=Array.from({length:n},()=>Array(n));pairs.forEach(([i,j],k)=>idx[i][j]=idx[j][i]=k);let maps=perm.map(p=>pairs.map(([i,j])=>[idx[p[i]][p[j]],p[i]>p[j]]));function trans(t,M){let v=0;for(let k=0;k<m;k++){let [j,r]=M[k];v|=(((t>>k)&1)^r)<<j}return v}
 let c=new Int32Array(1<<m).fill(-1),autos=new Map;for(let t=0;t<c.length;t++)if(c[t]<0){let a=0;for(let M of maps){let s=trans(t,M);c[s]=t;if(s===t)a++}autos.set(t,a)}
 function strong(t){for(let i=0;i<n;i++){let seen=1<<i;for(let iter=0;iter<n;iter++)for(let [j,k] of pairs)if(t>>idx[j][k]&1){if(seen>>j&1)seen|=1<<k}else if(seen>>k&1)seen|=1<<j;if(seen!==(1<<n)-1)return false}return true}
 let found=[];for(let [t,a] of autos)if(a===1){let seen=new Map;for(let k=0;k<m;k++){let s=c[t^1<<k];if(s===t)continue;if(seen.has(s)){found.push({t,k0:seen.get(s),k1:k,target:s,sourceStrong:strong(t),targetStrong:strong(s),perms:perm.filter((p,i)=>trans(t^1<<seen.get(s),maps[i])===(t^1<<k))});break}seen.set(s,k)}}
 return {n,classes:autos.size,rigid:[...autos.values()].filter(a=>a===1).length,pairs,found}}
for(let n=3;n<=6;n++){let r=scan(n);console.log({n,classes:r.classes,rigid:r.rigid,total:r.found.length,example:r.found.find(x=>x.sourceStrong)||r.found[0],pairs:r.pairs})}
```

No complete formula for the simple metagraph edge count is inferred. Next chronological source S186.
