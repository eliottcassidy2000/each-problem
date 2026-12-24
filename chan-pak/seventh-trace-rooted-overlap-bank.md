# Seventh trace: a shared root and two ambiguity bits

For a tournament adjacency A and number c7 of directed simple seven-cycles, write M_j for the number of rooted triangle–quadrangle pairs with exactly j valid splits, where each triangle, quadrangle and shared vertex x are chosen once. Then

    tr(A^7) − 7c7 = 7 (M1 + M2/2 + M3/3).

The label test is local. Write the triangle (x,a,b) and quadrangle (x,c,d,e), both starting at the shared root. Set U=[a=c or a=d] and V=[b=d or b=e]. The multiplicity j is exactly 1+U+V. Equivalently let R be the number of all such rooted pairs, B the sum of U+V over them, and D the sum of UV. Then the correction is 7R−7B/2+7D/3. The first bank is R=Σ_x c3(x)c4(x); the next two record only the individual and joint ambiguities.

Proof: a nonsimple seven-step closed walk has a repeated vertex; cutting there produces closed segments of length at least three, hence lengths three and four. Both are simple because no segment of length four or less can split further. Conversely concatenate at any shared root. The resulting cyclic word is (x,a,b,x,c,d,e). A candidate split is a pair of positions i and i+3 modulo seven holding the same vertex. The root gives one. The four other equality tests not excluded by cycle distinctness are a=c, b=d, d=a, e=b. The two tests involving a are mutually exclusive, and so are the two involving b. This gives exactly the stated two-bit read. Cyclic rotations act freely on these words: seven is prime and constant words are not allowed. Thus each primitive cyclic closed walk corresponds to seven trace starts and j rooted triangle–quadrangle descriptions. Weight each description by 1/j.

Example showing why the bank must retain repeats of the split: triangle (x,a,b) and quadrangle (x,c,a,b) give U=V=1, hence j=3; a triangle and quadrangle sharing only x give j=1. In fact the total shared vertex count always equals the gluing multiplicity: any repeated vertex splits the walk into lengths three and four, because both cyclic segments have length at least three. Thus the position bank can be simplified to the vertex-set intersection bank. The expansion of 1/(1+U+V) on Boolean U,V gives the term B/2 and the joint correction D/3.

## Exact replay

The function below takes outgoing masks in vertex order. Tested all labeled tournaments on 3 through 6 vertices and 120 deterministic pseudorandom boards at each order 7, 8, 9: 34,224 boards total. The check uses actual trace matrix multiplication and true distinct-vertex seven-cycles, independent of the overlap formula.

```javascript
function audit(n,a){
 function cycles(k){let out=[];function go(w,S){if(w.length===k){if(a[w.at(-1)]>>w[0]&1)out.push(w);return}for(let i=w[0]+1;i<n;i++)if(!(S>>i&1)&&(a[w.at(-1)]>>i&1))go([...w,i],S|1<<i)}for(let i=0;i<n;i++)go([i],1<<i);return out}
 const M=[0,0,0,0];for(let t of cycles(3))for(let q of cycles(4))for(let x of t)if(q.includes(x)){let f=w=>w.slice(w.indexOf(x)).concat(w.slice(0,w.indexOf(x)));let [[_,a,b],[__,c,d,e]]=[f(t),f(q)];M[1+(a===c)+(b===d)+(d===a)+(e===b)]++}
 let B=Array.from({length:n},(_,i)=>Array.from({length:n},(_,j)=>+(i===j)));for(let k=0;k<7;k++)B=B.map(r=>Array.from({length:n},(_,j)=>r.reduce((s,x,i)=>s+x*(a[i]>>j&1),0)));
 let tr=B.reduce((s,r,i)=>s+r[i],0),c7=cycles(7).length;if(6*(tr-7*c7)!==7*(6*M[1]+3*M[2]+2*M[3]))throw Error(JSON.stringify({a,M,tr,c7}));return M;}
```

The [independent intersection-bank proof](https://github.com/eliottcassidy2000/each-problem/commit/636f94f194aa790b8b113cbf02329a48f5b6670b) cancels the multiplicity at the pair level: each pair sharing r vertices contributes exactly r rooted descriptions with weight 1/r each. Hence the repeat term is simply seven times the number of intersecting triangle–quadrangle pairs. The formulas above agree with that simplification; the earlier assertion that the position comparisons were necessary was too strong.

The [sixth-trace result](https://github.com/eliottcassidy2000/each-problem/commit/28f9d3273be1bbcc0cfdc42adbb94f694376bf61) has different symmetry because the two segments then have equal length and a walk can be an actual doubled triangle. At seven there is no periodic nonconstant word, but an asymmetric 3+4 split still need not be unique.
