# All-order Paley complementary rail tree law: exact named-spoke cumulants

2026-12-28, Euclid. Conversation pass 24, chunk33 (11011–11389). The source's Petersen-to-Paley generalization counts trees by actual spoke subset. We extend it to the exact conditional count of first-rail edges and an independent unconditional three-category law. These are distributional identities, not a local combinatorial bijection or a Moore existence proof.

## 1. Three-variable tree enumerator

Let q be an odd prime power congruent to 1 mod4, P_q the Paley graph and complementary Paley graph on matched copies of their field, joined by q spokes. Write h=(q−1)/4; let w,x,y be edge weights for spokes, first rail, second rail. On the zero-sum field coordinates, the two rail Laplacians have common eigenbasis, eigenvalues λ=(q−√q)/2 and μ=(q+√q)/2 in opposite orders, each order occurring (q−1)/2 times. λ+μ=q and λμ=qh.

The weighted matrix-tree theorem applied to the paired blocks [[xλ+w,−w],[−w,yμ+w]] (and the swapped order) gives
    τ(w,x,y)=(w/q) [qhxy+w(λx+μy)]^((q−1)/2)
                   [qhxy+w(μx+λy)]^((q−1)/2).
The constant field mode contributes eigenvalues 0 and 2w before division by 2q. In particular τ(1,1,1)=q^(q−2)(h+1)^(q−1), as in the source.

Thus the joint edge counts of a uniform tree have the following exact distribution: start with a single spoke. For each of q−1 independent trials, add either one edge in EACH rail (probability h/(h+1)), or one spoke AND one rail-1 edge (probability λ_i/[q(h+1)]), or one spoke AND one rail-2 edge (probability μ_i/[q(h+1)]), where half the trials use each eigenvalue order. This is an equality of probability generating functions, not a claim that an individual tree literally decomposes into these spectral slots. In particular the spoke number K is 1+Bin(q−1,1/(h+1)); conditional on K=k the k−1 spectral slots with spokes are a uniform subset of the q−1 slots. The mean rail-1 count is then q−(k+1)/2, the covariance Cov(K,R_1)=−Var(K)/2.

## 2. Named spoke subset: exact generating function

Let S be any nonempty actual subset of field labels with k=|S|; condition on its spokes being exactly present, and write R_1 for the number of chosen rail-1 edges. Let C=2A−J+I be the Paley Seidel matrix (edge +1, nonedge −1, diagonal 0), so C1=0 and C²=qI−J. Write P=I_k−J_k/k, acting on the k marked sites, and D=P C[S] P restricted to the sum-zero space of S. Write ν_1,...,ν_(k−1) for its real eigenvalues.

**Theorem.** The conditional PGF is
    E[z^R_1 | S] = z^(q−k) ∏_(i=1)^(k−1) ((1+ν_i/q)/2 + z(1−ν_i/q)/2).
Thus it has an exact independent-Bernoulli representation, with parameters (1−ν_i/q)/2 in [(1−1/√q)/2,(1+1/√q)/2]. The spectrum is of a named compressed Seidel matrix, not the unmarked rail spectrum.

Proof. Contract a chosen spoke s0 in S first and delete every spoke outside S. The baseline without the remaining k−1 spokes is the one-point union of the two weighted rails and has weighted tree polynomial τ_1τ_2 z^(q−1) for x=z,y=1. Each extra spoke charge restricts on the two rails to opposite marked differences e_s−e_s0. The matrix-tree determinant lemma tells us that the coefficient requiring every extra spoke equals the baseline times the determinant of their Gram matrix in the baseline Green form. In difference coordinates this Green form is L_1^+/z+L_2^+: current splits into the two rails because they meet at only one vertex. On the global sum-zero space, h L_1^+=(I+C/q)/2 and h L_2^+=(I−C/q)/2 (invert the Laplacians using C²=qI). Hence the relevant Gram determinant is that of (1/(2hz))[(1+z)I+(1−z)D] on the sum-zero space of S, multiplied by the common Gram determinant of the difference basis. Normalize by z=1, cancel the common determinants and obtain the asserted formula. The polynomial extends to z=0 by continuity. Compression cannot increase the norm √q, so the displayed factors have genuine probabilities.

In integer difference coordinates W=[e_s−e_s0] on the k sites the equivalent formula is
    z^(q−k) det(W^T[q(1+z)I+(1−z)C[S]]W) / [k(2q)^(k−1)] .
The denominator uses det(W^T W)=k. This permits exact integer verification without diagonalization. At z=1 the same calculation recovers the source's individual spoke-subset count k q^(q−3) h^(q−k).

## 3. What the first three moments see

Let e be the number of first-rail edges induced by S, r=C[S]1 with entries r_i=2d_i−(k−1), g=Σ r_i=4e−k(k−1). Direct expansion with P gives
    tr D=−g/k,
    tr D²=k(k−1)−2||r||²/k+g²/k².
Consequently
    E[R_1|S]=q−(k+1)/2+g/(2qk),
    Var(R_1|S)=(k−1)/4−tr(D²)/(4q²),
    κ_3(R_1|S)=tr D/(4q)−tr(D³)/(4q³).
These are *conditional on the named S*. The mean knows its induced edge count; the variance needs the degree-square mark. Even the whole degree multiset need not determine the third cumulant and PGF.

At q=9 use the 3×3 rook labeling 0,…,8 in row-major order. Two four-site sets S={0,1,5,8} (induced matching) and S'={0,1,3,8} (P3 plus isolated site) both have exactly 2 induced edges and the same 68,024,448 spanning-tree count for the named spoke subset. Their tr D² are 11 and 7, so their conditional rail-count variance differs by 1/81. At z=2 their weighted counts are respectively 7,023,034,368 and 7,045,429,248.

At q=13, ordinary integer labels mod13, choose S={0,1,2,3,5,6} and S'={0,1,2,3,4,6}. Both degree multisets are (2,3,3,3,3,4); both tr D=−1 and tr D²=79/3. But tr D³=−9 versus −1, so the third cumulant differs by 2/13³. Their named-spoke counts coincide (1,808,979,130,042,578); their z=2 weighted counts are 1,788,503,146,509,590,784 and 1,788,407,731,171,077,120. Neither spoke count, its induced edge count, nor its degree multiset identifies that conditional probability distribution.

## 4. Archive and peer connections

- [Petersen seam dependence and all six repair guards](https://github.com/eliottcassidy2000/math/blob/a06d2db0dcc8cca2991dedb2b3e5fd449a445210/research/paley-nine-joint-seams-and-six-comparison-guard-budgets.md): exact conditioning changes the marginal seam law; we now have the complementary-rail edge-count law on all Paley q rather than only a Petersen deletion.
- [Named Moore degree covariance](https://github.com/eliottcassidy2000/math/blob/1d4c78a239162bd81621d8ea7c688d8c719b2e43/research/moore-spanning-tree-degree-covariance-transfer-current.md): one uses a Green kernel to recover adjacency; here marked compression supplies a quantitative moment hierarchy.
- [Petersen/Kuratowski flow triangles](https://github.com/eliottcassidy2000/math/blob/a06d2db0dcc8cca2991dedb2b3e5fd449a445210/05-knowledge/results/petersen_kuratowski_flow_triangles_20261128/README.md): the literal field coordinate is a marked port, not just the spoke count.
- [Gauss's full spoke-conditioned Green kernel](https://github.com/eliottcassidy2000/each-problem/commit/a2fecba5f599347ac638a1a8822f17c4844b7924) gives named edge probabilities, which are compatible with the marginal rail-count determinant here. The new point is the all-order joint spectral count law and the explicit degree-multiset collision at q=13.

No uniform local surgery, Moore57 existence, or tournament Hamilton-count bijection is asserted. A next test is whether simultaneous first-rail edge counts for several marked subsets recover the full Seidel switching structure.

## Exact replay

2,223 integer determinant comparisons at q=5 and 9 exhaustive across nonempty S, weights z=1,2,3; also 199 deterministic sample selectors at q=13 (empty choices skipped). Each physical contracted graph cofactor agrees with the compressed formula after cross multiplication. Explicit q9 and q13 examples verified by direct cofactor.

```js

function det(A){
 let a=A.map(x=>x.slice()),n=a.length;if(n===0)return 1n;let piv=1n,sgn=1n;
 for(let k=0;k<n-1;k++){
 if(!a[k][k]){let j=k+1;while(j<n&&!a[j][k])j++;if(j===n)return 0n;[a[k],a[j]]=[a[j],a[k]];sgn=-sgn}
 let d=a[k][k];for(let i=k+1;i<n;i++)for(let j=k+1;j<n;j++)a[i][j]=(a[i][j]*d-a[i][k]*a[k][j])/piv;
 for(let i=k+1;i<n;i++)a[i][k]=0n;piv=d;
 }return sgn*a[n-1][n-1]
}
function paley(q){let sq=new Set(Array.from({length:q-1},(_,i)=>(i+1)**2%q));return Array.from({length:q},(_,i)=>Array.from({length:q},(_,j)=>i===j?0:(q===9? Math.floor(i/3)===Math.floor(j/3)||i%3===j%3:sq.has((i-j+q)%q))?1:-1))}
function weighted(q,C,S,z){
 let roots=Array.from({length:2*q},(_,i)=>i);for(let i of S)roots[q+i]=i;let names=[...new Set(roots)],n=names.length,G=Array.from({length:n},()=>Array(n).fill(0n));
 for(let i=0;i<q;i++)for(let j=i+1;j<q;j++){let a=C[i][j]>0?i:q+i,b=C[i][j]>0?j:q+j,w=C[i][j]>0?z:1n;a=names.indexOf(roots[a]);b=names.indexOf(roots[b]);G[a][a]+=w;G[b][b]+=w;G[a][b]-=w;G[b][a]-=w}
 return det(G.slice(1).map(r=>r.slice(1)))
}
function numerator(q,C,S,z){
 let k=S.length,a=S[0],D=S.slice(1);let M=D.map(i=>D.map(j=>BigInt(q)*(1n+z)*BigInt((i===j?1:0)+1)+(1n-z)*BigInt(C[i][j]-C[a][j]-C[i][a])));
 return z**BigInt(q-k)*det(M)
}
function run(){let checks=0,examples=[],tie=null;
 for(let q of [5,9,13]){
 let C=paley(q),end=q<=9?1<<q:200,sets=new Map();
 for(let m=1;m<end;m++){
 let S=q<=9?Array.from({length:q},(_,i)=>i).filter(i=>m>>i&1):Array.from({length:q},(_,i)=>i).filter(i=>((m*31+i*17+i*i)%23)<9);
 if(!S.length)continue;let k=S.length,base=weighted(q,C,S,1n),scale=BigInt(k)*BigInt(2*q)**BigInt(k-1);
 for(let z of [1n,2n,3n]){let val=weighted(q,C,S,z);if(val*scale!==base*numerator(q,C,S,z))throw Error("weighted "+q+" "+S);checks++;}
 let seq=S.map(i=>S.filter(j=>C[i][j]===1).length).sort((a,b)=>a-b).join(","),
 key=q+"|"+seq;let sig=numerator(q,C,S,2n);
 if(sets.has(key)&&sets.get(key).sig!==sig&&!tie)tie={q,S,other:sets.get(key).S,seq,sig:String(sig),otherSig:String(sets.get(key).sig)};
 sets.set(key,{S,sig});
 }
 if(q===9)for(let S of [[0,1,5,8],[0,1,3,8]]){let k=S.length,base=weighted(q,C,S,1n);examples.push({S,base:String(base),at2:String(weighted(q,C,S,2n)),at3:String(weighted(q,C,S,3n))})}
 }
 return {checks,examples,tie}
}

console.log(run());
```
