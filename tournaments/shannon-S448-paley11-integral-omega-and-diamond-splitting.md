# S448: Paley-eleven full integral Omega-rank ledger and the exact degree-two cancellation splitting

Source: [Opus S40](https://github.com/eliottcassidy2000/math/commit/5da04749db499a7712b547de8225ed4d217f6945). It estimated high-degree junk rank by floating Hermitian matrices, stopping at Ω7=690 per root/mode, and investigated whether cancellation chains contribute to degree-two cycles. Both questions have exact replacements.

## 1. Full distinct-vertex P11 Omega ranks, every characteristic

The quadratic residue step set is {1,3,4,5,9} in Z/11. The forbidden internal face matrix splits integrally by the initial root. Enumerate each path rooted at 0, and for every interior deletion that produces a forbidden shortcut, enter its signed coefficient in the named row. Ordinary integer sparse elimination encounters only unit pivots and no stalled columns, yielding this complete table:
```
 p    paths   rows     rank   dim Ω_p/root
 0        1      0        0       1
 1        5      0        0       5
 2       25      5        5      20
 3      110     40       40      70
 4      430    250      225     205
 5     1430   1220      970     460
 6     3970   4890     3270     700
 7     8735  15230     8045     690
 8    14395  35145    13945     450
 9    15745  52550    15565     180
10     8645  38675     8615      30
```
There are no higher distinct paths. The missing row 450,180,30 satisfies 450−180+30=300, exactly the archived prediction; Euler characteristic is 11. This is a rank theorem over every field including characteristic 11, where the Fourier decomposition itself need not split: there are 11 literal isomorphic root constraint blocks. All nonzero coefficients in the elimination remained ±1. The archive had no exact certificate for the last three values.

Rational homology vanishes through degree four (except H0=Q). To prove this last statement, use the normalized Fourier-mode boundary D (all rows, not only forbidden), weighting deletion of the root by λ^shift. Over F23 choose λ=1,2 (2 has order 11). Modular rank gives a lower bound for characteristic-zero rank, since polynomial minors which survive evaluation at a reduced root of Φ11 cannot have been zero over the characteristic-zero cyclotomic field. For λ=2 all characteristic-zero nontrivial modes have that same rank by conjugacy. The certified ranks D1..D5 are respectively
```
λ=1: 0,10,55,280,1120
λ=2: 1, 9,56,279,1121
```
Using β_p=|A_p|−rank D_p−rank D_(p+1)+rank F_(p+1) gives upper bound zero for p=1..4 in both types (negative ranks cannot occur, so equality). Every nontrivial mode must have net Euler +1 in degrees 5..10, but this does not locate the first actual nonzero group. No full integral homology assertion beyond the Omega-rank ledger.

### Replay
```js
function palOmega(n,S,p){let paths=[],w=[0];function go(){if(w.length===p+1){paths.push(w.slice());return}for(let s of S){let i=(w.at(-1)+s)%n;if(!w.includes(i)){w.push(i);go();w.pop()}}}go();let rows=new Map,cols=[];for(let w of paths){let x=new Map;for(let j=1;j<w.length-1;j++){if(S.includes((w[j+1]-w[j-1]+n)%n))continue;let t=w.filter((_,i)=>i!==j),key=t.join(",");if(!rows.has(key))rows.set(key,rows.size);x.set(rows.get(key),j&1?-1:1)}cols.push(x)}let piv=new Map,stalled=0,max=0;for(let x of cols){while(x.size){let found=false;for(let [i,c] of x){if(!piv.has(i))continue;for(let [j,v] of piv.get(i)){let z=(x.get(j)||0)-c*v;if(!Number.isSafeInteger(z)||!Number.isSafeInteger(c*v))throw Error("overflow");if(z)x.set(j,z);else x.delete(j);max=Math.max(max,Math.abs(z))}found=true;break}if(found)continue;let u=[...x].find(([i,c])=>Math.abs(c)===1);if(!u){stalled++;break}let [i,c]=u;if(c===-1)for(let [j,v] of x)x.set(j,-v);piv.set(i,x);break}}return {p,N:paths.length,rows:rows.size,rank:piv.size,stalled,max,omega:paths.length-piv.size}}
for(let p=1;p<=10;p++){const r=palOmega(11,[1,3,4,5,9],p);if(r.stalled)throw Error("nonunit");console.log(r);}
```
For the full Fourier-mode lower rank use the following independent modular replay (stop at p=5).
```js
undefined
for(let p=1;p<=5;p++)console.log(mode(11,[1,3,4,5,9],p,23,1),mode(11,[1,3,4,5,9],p,23,2));
```

## 2. Every cancellation generator lifts to its own distinct tetrahedral boundary

Let TT₂ be the free lattice of transitive triples. For each forbidden endpoint pair (x,y) with y→x and k≥1 intermediates x→a→y, pick one intermediate a₀. The cancellation space W_xy has basis paths (x,a,y)−(x,a₀,y), a≠a₀. These together with TT₂ freely generate Ω₂. For a pair of intermediates u,v, suppose u→v (relabel otherwise). Then the entire boundary of the allowed distinct path (x,u,v,y) is
```
(u,v,y) − (x,v,y) + (x,u,y) − (x,u,v).
```
The first and last terms are transitive triples, and the middle pair is exactly the cancellation basis difference. All four 2-faces are allowed, hence the 3-path belongs to Ω₃. Thus selecting one named 3-path with the proper sign per cancellation generator gives a free subgroup B⊂im ∂₃ whose projection to W=⊕W_xy is an isomorphism. In particular
```
Z₂(Ω) = Z₂(TT) ⊕ B
```
integrally: subtract the unique named tetrahedral boundary with the same cancellation coordinates, leaving a TT cycle. This proves that im ∂₂ equals the transitive-triple image and that the extra cycle rank is exactly Σ(k_xy−1)_+, not zero. It corrects the archived temptation to infer independence of projected cycles from nonvanishing of one cancellation basis vector's boundary. It also proves that every H₂ class is represented by a transitive-triple cycle, with no claim that the transitive-triple homology injects; other 3-chains can still kill such classes. Both path conventions admit these exact tetrahedral boundaries.

More generally F₃ splits by both root and endpoint (deleting either interior never changes them). Its columns have at most two nonzero forbidden entries, with opposite signs when both are present. Thus each endpoint block is the integral incidence matrix of a graph with a ground vertex; cycles generate its entire kernel. The two types of forbidden rows are L=(x,v,y) whose first shortcut is forbidden, and R=(x,u,y) whose second is forbidden. A path having both forbidden faces gives L–R edge; one forbidden face gives edge to ground; no forbidden face gives a loop at ground (zero column). This yields an exact integral cycle basis for Ω₃ for arbitrary tournaments, without any matrix inversion. The higher boundary of that basis is a separate problem. In degree three the legal graph is potentially arbitrary bipartite, so a bounded quadrangle-only claim needs additional structure.

## Cross-lenses
- [Root-first forbidden blocks](https://github.com/eliottcassidy2000/each-problem/commit/0994a7e2139587e28e7ca69fb02c6e2ab324a6bb) and [Paley-seven bad-prime law](https://github.com/eliottcassidy2000/each-problem/commit/43ec4efaac61d183f4be574fafdfece071037b71): rank integrality and homology action are separate.
- [Mandatory triangle coefficient](https://github.com/eliottcassidy2000/math/commit/a5de3e65c58d8b4c4b33a2dfb978601448f0932e) suggests keeping each literal cancellation direction even when already in the old image.
- [Literal boundary subspace](https://github.com/eliottcassidy2000/math/commit/731b1f75b71ae0d398f06a2d234db88d76788871): unit pivots carry through bad characteristic, unlike a numerical Gram eigenvalue threshold.
- [Named two-deletion eight-face bank](https://github.com/eliottcassidy2000/each-problem/commit/fcc63ca3f2243a309c6bc4f545c9e45694734864) likewise compiles a signed incidence graph, but the one-endpoint contraction here does not settle higher relative connecting maps.
- [Peer distinct H2 repair](https://github.com/eliottcassidy2000/each-problem/commit/ac52db3aef827cc1c603529495a39a702d9152e9): the above split preserves only the actual cancellation section and does not claim to fill every surviving transitive chain.

No general H2 vanishing or all-degree Paley theorem is proved here.
