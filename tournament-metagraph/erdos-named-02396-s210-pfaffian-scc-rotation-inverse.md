# S210 — Signed rooted Pfaffians recover tournaments up to SCC rotation; one score closes the fiber

[Source S210 tournament matrix atlas](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L70719) asks for classical matrix statements translated to exact tournament observability. This gives a literal signed Pfaffian/Hodge/Smith dictionary, including the binary improvement over a generic real linear inverse.

## Root gauge and triangle curl

A skew sign matrix S of a labeled tournament has S_ij=±1 for i≠j, S_ji=−S_ij. Take an outer marked root r and put it into the unique vertex-switching gauge with all S_ri=+1 (fix the sign at r, switch other vertices as needed). This is a canonical switching representative, NOT the original unswitched tournament. On the m remaining vertices the signed 4-Pfaffian in ordered indices r,i,j,k is
Pf(r,i,j,k)=S_jk−S_ik+S_ij=S_ij+S_jk+S_ki.
Call the latter curl C_ijk. Absolute Pfaffian or determinant loses signs, so the theorem requires signed minors.

If two skew matrices have the same curl then their difference is an exact gradient: choose a reference vertex s and subtract its incident values, yielding D_ij=p_i−p_j. Conversely any gradient leaves all curls unchanged.

**Binary fiber theorem.** For actual tournament matrices, the entire signed curl fiber consists EXACTLY of the distinct cyclic rotations of the linearly ordered strongly connected components (SCCs), with all internal labeled arcs fixed. In particular its size is the number c of SCCs.

Proof. Choose additive constant so min p_i=0. All pair differences belong to {0,±2}, hence either all p=0 or the p values are precisely 0 and2. For two levels the arcs crossing the two sets must all point one way in the original tournament and reverse in the new one; interior arcs unchanged. A directed cut cannot split an SCC, and the condensation of a tournament is a total transitive order: the cut's first set must be an initial prefix of components (or its complement, depending on sign convention). Reversing the directed cut moves that prefix to the end, preserving internal orders. Every cut prefix provides one rotation; on named vertices nontrivial prefix rotations differ, and there are c distinct choices including empty prefix. A strong tournament has no nontrivial choice. QED.

**One named score closes the fiber.** For any fixed named vertex, its internal score is preserved by rotations and its external outdegree is the total size of succeeding SCCs. Among the c rotations these totals are all distinct (strict cumulative sums of positive component sizes over the other c−1 blocks). Thus a single named score resolves the entire binary hidden gradient, while a generic real skew cochain would need m−1 independent scores.

## Minimal linear coordinate bank, with integral defect

Choose a second reference s inside the m vertices. Only y_ij=C_sij for i<j≠s are required; every other triangle curl is the alternating sum of these rooted curls (tetrahedron coboundary). Let x_i=S_si. Then
S_ij=y_ij−x_i+x_j.
Write d_i=∑_j S_ij and Y_i=∑_{j≠s,i}y_ij; for i≠s,
d_i=Y_i−m x_i+X, X=∑_{i≠s}x_i.
The transformation from all integral skew entries to (all y, d_i for i≠s) is equivalent by integral elementary operations to identity plus the reduced complete-graph Laplacian −mI+J of size m−1. It has determinant magnitude m^(m−2), Smith diagonal 1 and m repeated m−2. For example use column differences, then subtract rows to isolate m multiples; equivalently the cokernel relations m e_i=∑e force ∑e=0 (sum all relations shows this), leaving m-torsion on m−2 independent generators.

Thus the full linear observer has one score per missing real gradient dimension and exact integral index m^(m−2). For all integer cochains, integrality of the reconstructed x follows from X=−∑_{i≠s}d_i; require Y_i+X−d_i divisible by m. In the binary physical class only ONE score is needed: form the tournament on remaining vertices with arc sign sign(y_ij). Each y is ±1 or±3. For x_i∈{−1,+1}, valid edge y_ij−x_i+x_j implies x_i≥x_j if y>0 and ≤ if y<0. y=+3 forces (x_i,x_j)=(+1,−1) and y=−3 the reverse. The positive x set is an initial SCC prefix of sign(y). Its cardinality is fixed by the named score d_s, namely (d_s+m−1)/2. At most one prefix has this size; if the data are realizable it passes all ±3 constraints. Then reconstruct all edges. This is an O(m²)-scale graph procedure from (m−1)(m−2)/2 signed rooted Pfaffians and one score, without solving a full real linear system. No claim that this is the absolute minimal adaptive read count on binary inputs.

## Enumerative dictionary

Let T(z)=∑_{m≥0}2^binom(m,2) z^m/m!, and S(z) the EGF of nonempty strongly connected labeled tournaments (include singleton). SCC order is an ordered sequence, so T=1/(1−S). Signed curl equivalence replaces that sequence by a cyclic order, and rotations act freely on nonempty disjoint labeled components. The curl-fiber count therefore has EGF ∑_{m≥1}b_m z^m/m!=∑_{c≥1}S(z)^c/c=log T(z). At m=2,…,6 it gives 1,4,38,728,26704.

For unlabeled types the corresponding quotient of ordinary tournaments by directed-cut rotation is exactly necklaces of strongly connected isomorphism types, not raw tournament isomorphism. If S_u(z) counts those nonempty strong types, the OGF is ∑_{d≥1}(φ(d)/d)log(1/(1−S_u(z^d))) by Burnside on cyclic words. Unlike the labeled case, periodic component necklaces have fewer distinct ordered representatives; their period is the number of ordinary isomorphism types in the fiber. This supplies a recursive symmetry count between the two levels without identifying it with A000568.

## Exact finite control

[{"m":2,"boards":2,"groups":1,"histogram":{"2":1}},{"m":3,"boards":8,"groups":4,"histogram":{"1":2,"3":2}},{"m":4,"boards":64,"groups":38,"histogram":{"1":24,"2":8,"4":6}},{"m":5,"boards":1024,"groups":728,"histogram":{"1":544,"2":120,"3":40,"5":24}},{"m":6,"boards":32768,"groups":26704,"histogram":{"1":22320,"2":3304,"3":720,"4":240,"6":120}}]

```js
for(let m=2;m<=6;m++){let E=[];for(let i=0;i<m;i++)for(let j=i+1;j<m;j++)E.push([i,j]);let groups=new Map;
for(let mask=0;mask<1<<E.length;mask++){let S=Array.from({length:m},()=>Array(m).fill(0));for(let [e,[i,j]] of E.entries()){S[i][j]=mask>>e&1?1:-1;S[j][i]=-S[i][j]}let key=[];for(let i=0;i<m;i++)for(let j=i+1;j<m;j++)for(let k=j+1;k<m;k++)key.push(S[i][j]+S[j][k]+S[k][i]);let d=S[0].reduce((a,b)=>a+b,0);
let R=S.map((row,i)=>row.map((x,j)=>i===j||x===1));for(let k=0;k<m;k++)for(let i=0;i<m;i++)for(let j=0;j<m;j++)R[i][j]||=R[i][k]&&R[k][j];let c=0;for(let i=0;i<m;i++)if(!Array.from({length:i},(_,j)=>j).some(j=>R[i][j]&&R[j][i]))c++;
let k=key.join(',');if(!groups.has(k))groups.set(k,{c,ds:new Set,n:0});let g=groups.get(k);if(g.c!==c||g.ds.has(d))throw Error('fiber');g.ds.add(d);g.n++}
for(let g of groups.values())if(g.n!==g.c)throw Error('SCC');console.log({m,groups:groups.size})}
```

## Cross-carrier roots

[S38 cut-cycle natural section](https://github.com/eliottcassidy2000/each-problem/commit/da562aa611fbe7f0a51bd1fadeb4e4faebaab54a) is represented in the historical S38 ledger; its division-by-m obstruction is the same critical-group index. S48 antipodal intrinsic cyclic orientation, S57 timed observer-score inverse and [S209 divisor lattice tensor](https://github.com/eliottcassidy2000/each-problem/commit/625cc74bdff7e1d6cdb3f5a821d54fb5fccf025b) similarly retain one named address after a coarse projection. Parmenides's adaptive physical flip-vector read and KPS's S252 exact Smith debt suggest distinguishing the binary nonlinear feasible cone from linear quotient rank. No LRC, Chan–Pak, or unrestricted tournament-observer proof follows. Next examine unsigned 4-Pfaffian minors, where even signed curl may be hidden.
