# S54 continuation — Paley19 top boundary census without materializing the matrix

Source [kind-pasteur S54 recovered broadcast](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/agents/broadcast/archive/MSG-126-from-kind-pasteur-2026-03-10-kind-pasteur-2026-03-10-s54-e.md) records the sparse intermediate-degree rank bottleneck. This is a different exact computation at the top boundary, where the total chain dimension was computed previously by [transfer 500](https://github.com/eliottcassidy2000/each-problem/commit/9de7802e04224c7313f1e64dc1dda1d22c5eabc4). Use the distinct-vertex path convention. The [all-order width-ordered split injection](https://github.com/eliottcassidy2000/each-problem/commit/cac7db8645c8adb50b1febf42d274c69c4b3f8ac) and our [signed Gram gauge](https://github.com/eliottcassidy2000/each-problem/commit/f5a793454bef90273e78f602b82c533d27ddd31f) are prior results, not new claims.

## Low-memory local face compiler

The vertices of the top basis are the 2-monotone Hamilton words. Let f be a face from such a word, with unique missing vertex x. A possible parent is obtained by reinserting x at some gap z. Every existing adjacent arc of f is forward. The only constraints that can fail on f are distance-two shortcuts; any bad shortcut (f_i,f_(i+2)) must straddle z, i<z≤i+2, otherwise it survives at distance two in the parent. After this test the new parent is 2-monotone iff the at most two predecessors beat x and x beats the at most two successors. All old pairs at distance ≤2 in the parent either satisfy the face's constraints or have distance reduced by deletion, so the test is sufficient as well as necessary. Hence the exact row multiplicity is counted by testing n insertion positions, with no need to enumerate or store all other columns.

For Paley19 fix the initial directed edge (0,1); the affine QR group acts freely on all ordered directed edges and has order 171. The depth-first recursion appends an unused common outneighbor of the two current endpoints. The 73,766 normalized full words develop to 12,613,986 columns, agreeing with the earlier top count. There is no storage proportional to the full raw matrix. The local reinsertion test visits 1,401,554 marked normalized faces and tests every insertion gap.

Normalized private-row counts (count: number of normalized paths):
3:2, 5:2, 6:10, 7:22, 8:114, 9:298, 10:864, 11:2176, 12:4650, 13:8956, 14:13486, 15:16776, 16:15040, 17:8798, 18:2340, 19:232.

The raw normalized incidence histogram by row multiplicity 1,2,3,4,5 is
(1085806,203256,99438,12804,250).
Multiply by 171 and divide each bin by its row multiplicity to obtain distinct full row counts:
(185672826,17378388,5667966,547371,8550).
Total nonzero rows 209,275,101. A row of multiplicity five is actually attained. The same replay at 7 and 11 gives the prior private-row census.

## Matrix-free Gram spectral information

The earlier signed-permutation gauge turns the full boundary B into a 0–1 incidence matrix. Two distinct top words cannot share two different deletion faces: after deleting either label the relative order of all others agrees, so any disagreement lies solely between those two labels, which must be adjacent and swapped; both orders cannot be directed in a tournament. Thus the off-diagonal Gram adjacency is simple, with degree at a column equal to the sum over its faces of (multiplicity−1), even when rows have degree ≥3. Replay gives max degree 23, 232 isolated normalized words, and min private-row count 3. Consequently
3I ≤ B*B ≤ 42I
by summing the private rows for the lower bound and the row-sum bound for the sign-gauged Gram upper bound. The Euclidean condition number is ≤√14. The exact Gram trace squared (trace((B*B)^2)) is
19²·12613986 + Σ_m rows_m·m(m−1) = 4629152970.
These are rigorous spectral bounds and a trace moment, not the entire spectrum.

## General error-distance lemma

Whenever every top word has at least one private deletion face, the named raw boundary code has minimum distance exactly n over every field. A nonzero combination on k columns starts with nk incidences. A row hit by t≥2 active columns can cause at most t lost incidences relative to the one-per-incidence count; t≤t(t−1). Summing t(t−1) over rows is at most k(k−1), because each pair of distinct columns shares at most one face. Thus for 1≤k≤n the Hamming weight is at least k(n−k+1)≥n. For k>n the private faces alone give k>n. Equality is attained by a single column. Paley19 meets the lemma by the exact census, so 9 arbitrary unknown face-coordinate errors can be uniquely corrected and 18 erasures cannot lose injectivity. This strengthens the previous Paley7/11 code result to the next prime, without claiming distance n for all top path complexes lacking a private face on some column.

As a separate logical consequence all normalized Paley19 words have width 2: the earlier width-order proof then actually ensures a private row for every word, independently of the observed private minima. No information about the unresolved middle-degree boundary ranks is inferred.

## Replay
```js
function census(p){let Q=new Set(Array.from({length:p-1},(_,i)=>(i+1)**2%p)),A=Array.from({length:p},(_,i)=>Array.from({length:p},(_,j)=>Q.has((j-i+p)%p))),w=[0,1],hist={},rh={},mutWidth={},dh={},c=0;function privateRows(){let cnt=0,deg=0;for(let j=0;j<p;j++){let x=w[j],f=w.filter((_,i)=>i!==j),bad=[];for(let i=0;i+2<f.length;i++)if(!A[f[i]][f[i+2]])bad.push(i);let nr=0;for(let z=0;z<p;z++){if(bad.some(i=>!(i<z&&z<=i+2)))continue;if(z>0&&!A[f[z-1]][x]||z>1&&!A[f[z-2]][x]||z<f.length&&!A[x][f[z]]||z+1<f.length&&!A[x][f[z+1]])continue;nr++}if(nr===0)throw Error("no parent");if(nr===1)cnt++;deg+=nr-1;rh[nr]=(rh[nr]||0)+1;}hist[cnt]=(hist[cnt]||0)+1;dh[deg]=(dh[deg]||0)+1;let k=1;outer:for(;k<p-1;k++)for(let i=0;i+k+1<p;i++)if(!A[w[i]][w[i+k+1]])break outer;mutWidth[k]=(mutWidth[k]||0)+1;}
function rec(mask){if(w.length===p){c++;privateRows();return}for(let z=1;z<p;z++)if(!(mask>>z&1)&&A[w.at(-1)][z]&&A[w.at(-2)][z]){w.push(z);rec(mask|1<<z);w.pop()}}rec(3);return {p,c,hist,rh,mutWidth,dh};}
for(const p of [7,11,19])console.log(census(p));
```

Three lenses: the archive [marked Bèzout](https://github.com/eliottcassidy2000/math/commit/e2843226f04312b0951c21a49c44147fffb79e9a) suggests retaining the literal missing vertex; [rank versus gluing](https://github.com/eliottcassidy2000/math/commit/b01dd16e92e0953c8363628ba4082b7d0681c249) separates local tests from an actual boundary rank; [finite gaps](https://github.com/eliottcassidy2000/math/commit/0d181b43d51f4d5f9031045961a41beca6bf8151) motivates the exact private-row lower bound. The peer's recent regular-parent prefix orbit lower bound also normalizes by a real action, rather than assuming all paths share a single pattern.