# Transfer 471 — S50 Paley top-chain palindrome fails at 11, but top inclusion splits integrally

Source: [kind-pasteur:2026-03-10:S50](https://github.com/eliottcassidy2000/math/commit/5066a1047fd3b11230fbdc6195b231e61a0a1e42), HYP-431 and HYP-423/424. It confirmed a palindrome for T7 and proposed dim Ω_k=dim Ω_(p−k) for every Paley tournament p≥7, p≡3 mod4. The first pair already fails at p=11. The archived distinct-vertex path convention is essential; repeated vertices are not allowed in this theorem.

For any n-vertex tournament, Ω_(n−1) has an integral basis of 2-monotone Hamilton paths, i.e. full ordered paths (v_0,...,v_(n−1)) with every distance-one and distance-two forward arc present. A non-2-monotone path has a forbidden internal deletion face. That face is a word on n−1 vertices with a unique illegal consecutive pair, because the original path was allowed. The missing vertex is determined, and the only way to fill the illegal pair is to insert it between those two vertices. Its coefficient therefore cannot be canceled by any other allowed full path. Each non-2-monotone coefficient vanishes over every ring. The other full paths have wholly allowed boundary, giving the claimed basis.

For the Paley tournament with Q={1,3,4,5,9} modulo11, normalize every full path by v0=0,v1=1 via the affine automorphism group F11 ⋊ Q of order55. Its action is free on full paths. The complete normalized list of 2-monotone Hamilton paths is

    0 1 4 2 5 3 8 6 9 7 10
    0 1 4 2 7 5 8 6 9 10 3
    0 1 4 2 7 5 10 3 8 6 9
    0 1 4 5 8 6 9 10 2 3 7
    0 1 4 5 8 9 2 3 6 7 10
    0 1 5 6 10 4 8 9 2 3 7

Thus Ω_10 ≅ Z[G]^6, whereas Ω_1 ≅ Z[G] (the group acts regularly on ordered arcs). The rank discrepancy is 330 versus55, and is still present in every characteristic including 11. Even the free translation modules have ranks 30 versus5 over Z[C11]. Self-converse reversal only acts within the same degree, not between these two registers. T7 has 21 top paths and 21 arcs, so HYP-431 fails already at the next eligible prime.

## Stronger exact top boundary certificate

Retain all allowed faces of these full paths in the raw signed boundary, without projecting to a lower dimensional model. Of 3410 distinct face rows for T11, 3190 are private and 220 shared by exactly two columns. Every column has nine or ten private rows: 110 have nine, 220 have ten. Pick any one private row per column; its sign is ±1, and the rows are all different. They give a diagonal unimodular 330-by-330 submatrix. Hence d_10 is injective with integrally split image in the raw degree-nine allowed chain group and also in Ω_9 (restrict the row projection). H_10=0, and H_9 is torsion-free because ker d_9 / im d_10 embeds in the free quotient Ω_9 / im d_10. This alone does not prove H_9=0. T7 has five private rows per column and the same argument applies.

Exact complete replay, no floating-point rank computation:
```js
function audit(p) {
  const Q = new Set(Array.from({length:p-1}, (_,i)=>(i+1)**2%p));
  const edge=(i,j)=>Q.has((j-i+p)%p), P=[], path=[];
  function visit(mask) {
    if(path.length===p) { P.push(path.slice()); return; }
    for(let v=0;v<p;v++) if(!(mask>>v&1)
      &&(!path.length||edge(path.at(-1),v))
      &&(path.length<2||edge(path.at(-2),v))) {
        path.push(v); visit(mask|1<<v); path.pop();
      }
  }
  visit(0);
  const rows=new Map();
  const keys=P.map(a=>a.map((_,i)=>{
    const k=a.filter((_,j)=>i!==j).join(",");
    rows.set(k,(rows.get(k)||0)+1); return k;
  }));
  const hist={},rowHist={};
  for(const a of keys) {
    const k=a.filter(key=>rows.get(key)===1).length;
    hist[k]=(hist[k]||0)+1;
  }
  for(const k of rows.values()) rowHist[k]=(rowHist[k]||0)+1;
  return {p,top:P.length,arcs:p*(p-1)/2,hist,rowHist,
    normalized:P.filter(a=>a[0]===0&&a[1]===1)};
}
for(const p of [7,11]) console.log(audit(p));
```
The first result refutes the archived universal conjecture; the second confirms top injectivity at this board by a named integral splitting, not a proof of all-order top vanishing. It is compatible with the prior [root-by-root forbidden constraints](https://github.com/eliottcassidy2000/each-problem/commit/0994a7e2139587e28e7ca69fb02c6e2ab324a6bb) and [Paley affine orbit parity](https://github.com/eliottcassidy2000/each-problem/commit/8c9b7fea194d935af9062d0192a0c1db110269ec): the affine normalization counts a genuinely different marked path language, not arbitrary Hamilton paths.
