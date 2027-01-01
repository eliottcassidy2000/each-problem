# S68: complete third cumulant tensor of skew difference counts

Weil chronological transfer 984/5415, source index 216 opus:2026-03-12:S68 [receipt](https://github.com/eliottcassidy2000/math/commit/0cbd63cc42568f602239e53931dad4f7b87d43be). The archived four p=11 simple-path homology types and difference-cover criterion are distinct questions. Previous [S68 transfer](https://github.com/eliottcassidy2000/each-problem/commit/6f65e16f94eb287ce2c50e7334703f304e556a7b) already proves that a missing difference characterizes intervals in arbitrary odd abelian groups, with a composite-order counterexample to an H1 implication. Previous joint d,2d transfer [histogram](https://github.com/eliottcassidy2000/each-problem/commit/100877b191ceae56d0d94d2780eb4102b9d9cbf6) retains pairs. This pass gives the entire third cumulant, not a higher path-homology classification.

## Exact theorem

G finite abelian of odd order n>=3, S uniform skew subset (choose one from each antipodal pair), r_d=|S∩(S+d)|, indexed by nonzero unsigned differences [d]={d,-d}. Set X_d=r_d-(n-3)/4. Then
    E[X_d]=0
    E[X_d²]=(n-3)/8
    E[X_d X_e]=-1/4 for distinct unsigned classes.

The complete third joint cumulant (centered moment) has exactly three cases:
1. For three distinct unsigned classes d,e,f:
    E[X_d X_e X_f] = (n-7)/8 if ±d±e±f=0 is solvable, and -1/2 otherwise.
2. For d,e distinct unsigned:
    E[X_d² X_e] = (n-5)/8 if e=±2d, and -1/4 otherwise.
3. E[X_d³] = (n-3)/8 if 3d=0, and 0 otherwise.

Thus the pair covariance matrix deliberately loses all named additive triangle and doubling relations, while third cumulants recover every one. This is the exact next marked register, not a proof that additive triangle hypergraphs determine higher path homology.

## Proof using a projected translation trace

Let F(x)=1 if x∈S, -1 if -x∈S, and F(0)=0. Expansion of 1_S=(1_{x≠0}+F)/2 gives r_d=(n-2+Σ_x F(x)F(x+d))/4 (linear terms cancel). The odd subspace of R^G has orthonormal basis u_a=(e_a-e_-a)/sqrt(2), choosing one a from each antipodal pair. Write q_a=F(a), independent Rademacher variables. Let L_d be the shift, A_d=L_d+L_-d restricted to this odd subspace. Then Σ F(x)F(x+d)=q^T A_d q. Off-diagonal entries are 0 or ±1, because distinct antipodal pairs give at most one matching shift of each sign for a fixed unsigned d; the only nonzero diagonal entry is -1 at [d/2]. Thus B_d=A_d+E_d, where E_d is the rank-one coordinate projection at that pair, has zero diagonal. In particular
    X_d=q^T B_d q/4= (1/2) Σ_(a<b)(B_d)_(ab) q_a q_b.

Each such product is centered. For two edges expectation is nonzero only when equal; comparing A_d² and A_d A_e traces gives the stated variance/covariance, or note each d has (n-3)/2 nonzero unsigned edges and d≠±e have one common edge, endpoints [(d+e)/2],[(d-e)/2], opposite coefficients. In triple products the only nonzero configurations of three undirected edges are triangles (three repeated copies of one edge have odd degrees). Each named triangle contributes exactly once in trace(B_d B_e B_f), respecting the assigned order, including repeated labels as separate occurrences. Hence E[X_d X_e X_f]=trace(B_d B_e B_f)/8.

On the full group vector space, trace L_a=n if a=0, else0, while trace (R L_a)=1 for every a, since reflection R has a unique translated fixed point (2 invertible). For a sum of shifts commuting with R, its odd trace is half the difference. Therefore with Z equal to the number of signed sums ±d±e±f vanishing,
    tr(A_d A_e A_f)=(n Z-8)/2.
For diagonal marks,
    <u_x,L_a u_x>=1[a=0]-(1[a=2x]+1[a=-2x])/2.
If d,e,f pairwise distinct unsigned, each of the three single-E corrections tr(E_d A_e A_f)=-Z/2: no e±f=0, and the number of two-sign sums landing at ±d is exactly Z. Multiple-E terms vanish by distinct marked projectors and trace cyclicity. Thus tr(B_d B_e B_f)=((n-3)Z-8)/2. Z is 0 or 2: any two distinct sign relations not global negatives, after subtraction and invertibility of 2, would force d=0 or two equal unsigned classes. This yields case 1.

For labels d,d,e, d≠±e, let I=1[e=±2d]. Here Z=2I. The two single marks of type E_d each contribute -I; E_e contributes 2-I; all multiple-mark terms vanish (E_d² A_e has zero trace). Thus tr(B_d² B_e)=(n-3)I-2. For d,d,d put J=1[3d=0]; Z=2J, each single mark contributes 2-J, each double mark -1, triple mark 1. Hence tr(B_d³)=(n-3)J. Division by 8 proves cases 2 and 3. These formulas use only odd-order group structure, not cyclicity or primality.

## Replay
Enumerate all 1022 skew masks for odd cyclic orders n=3..19, all 495 unordered triples with allowed repetitions. The following uses integer 4X and literal shifted intersections:
```js
let checks=0,tot=0;for(let n=3;n<=19;n+=2){let m=(n-1)/2,M=1<<m,bank=[];for(let d=1;d<=m;d++)for(let e=d;e<=m;e++)for(let f=e;f<=m;f++)bank.push([d,e,f,0]);for(let mask=0;mask<M;mask++){let a=[0,...Array.from({length:m},(_,i)=>mask>>i&1)];for(let i=m+1;i<n;i++)a[i]=1-a[n-i];let R=Array(m+1).fill(0);for(let d=1;d<=m;d++){let v=0;for(let x=0;x<n;x++)v+=a[x]*a[(x+d)%n];R[d]=4*v-(n-3)}for(let row of bank)row[3]+=R[row[0]]*R[row[1]]*R[row[2]];tot++}for(let[d,e,f,val]of bank){let expect;if(d===f){expect=8*(n-3)*Number((3*d)%n===0)*M;}else if(d===e||e===f){let a=d===e?d:e,b=d===e?f:d;expect=8*((n-3)*Number((2*a-b)%n===0||(2*a+b)%n===0)-2)*M;}else{let Z=0;for(let a of [-1,1])for(let b of [-1,1])for(let c of [-1,1])if((a*d+b*e+c*f)%n===0)Z++;expect=4*((n-3)*Z-8)*M;}if(val!==expect)throw JSON.stringify({n,d,e,f,val,expect});checks++;}}text({checks,tot})
```

Three archive mechanisms: [S68 missing difference criterion](https://github.com/eliottcassidy2000/each-problem/commit/6f65e16f94eb287ce2c50e7334703f304e556a7b) preserves labels; [odd-inverse clock parity](https://github.com/eliottcassidy2000/math/commit/99e248d4d6170348b7a75073f947f61f5ac64352) motivates keeping step doubling separate; [three-cycle chromatic overlap](https://github.com/eliottcassidy2000/each-problem/commit/61e49d7b61ee41164093f687265656efde3d9117) isolates actual connected motifs rather than pair totals. This is a third joint moment theorem and leaves the archived deep-anomaly criterion unresolved. Next ask whether named cumulants up to order 3 recover unsigned group structure under arbitrary relabelings, or need a fourth-order cycle register.
