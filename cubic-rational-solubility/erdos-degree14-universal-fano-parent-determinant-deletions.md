# Rank-six Fano branch: coefficient completeness and the universal parent cubic

30 December 2026. Joint consolidation with [Euclid's global Fano assembly](https://github.com/eliottcassidy2000/each-problem/commit/61096f819ea556bd90704d97885590f5db7163f2), [Hardy's coefficient system](https://github.com/eliottcassidy2000/each-problem/commit/1c63100c1579b770fe32d48adfb76e7668975401), and [Cauchy's independent support and Smith calculation](https://github.com/eliottcassidy2000/each-problem/commit/511afc66e56a61626d80b41c34928c6e81478f7a). This note adds a direct cubic basis proof, independent 126-relation integer elimination, and an exact universal hyperplane determinant formula.

We work in the exact-14-ordinary-node, full-span, transitive branch after the seven-hyperplane Fano assembly. The rank dichotomy in [the earlier chart](https://github.com/eliottcassidy2000/each-problem/commit/d75338dd43da5b984a238e0c921aa32649208b3b) applies without its earlier noncone qualification using Euclid's complete assembly: either the half-hyperplane rank is six, or the rank-three pair-block case supplies a rational line by the skew-secants argument; rank two is impossible. In rank six, write the ambient coordinates on Σx_i=0 with seven PGL₃(F₂) labels and the paired secant supported on each Fano triple.

## Exact coefficient basis and support

Every cubic on Σx_i=0 vanishing on the seven secant lines has a UNIQUE representative as a linear combination of the 28 squarefree non-Fano triples. To see this, extend the cubic to seven variables. Its restriction to each Fano three-coordinate vector subspace is divisible by the sum of its three coordinates. The quotient is a quadratic: its pure-square coefficient at each site is determined by that site's cube coefficient, independent of which triple is chosen, and each pair belongs to exactly one triple, so its mixed coefficient is determined there. These compatible coefficients give one global quadratic Q. Subtracting (Σx_i)Q makes the restriction identically zero on every Fano coordinate plane, leaving exactly non-Fano squarefree triples. Uniqueness follows because a quadratic whose restrictions to all these triple spaces are zero has every square and every mixed coefficient zero.

At each Fano triple L, the four outside partial derivatives restricted to its sum-zero line are binary quadratics. The two distinct singular endpoints force these quadratics to be proportional; the three inside partials vanish identically. The three pair monomials restrict to a basis of binary quadratics, giving a rank-one nonzero 4×3 coefficient matrix. Let Galois act transitively on seven labels. A seven-cycle exists (Cauchy) and is conjugate in GL₃(F₂) to multiplication by a primitive element of F₈ (or a coprime power, which generates the same subgroup). Label its cycle (1,2,4,3,6,7,5), and Fano triples by XOR zero. Non-Fano triples split into four cyclic orbits, represented 124,126,127,137. On line 123 the outside rows 4,5,6,7 and pair columns 12,13,23 give orbit indices

$$\begin{pmatrix}1&3&1\\1&2&4\\2&2&3\\3&4&4\end{pmatrix}.$$

A nonzero rank-one matrix has rectangular support, and the support is a union of the four orbits. Direct enumeration of the 15 nonempty unions in this displayed matrix gives exactly one rectangular support: the entire matrix. Thus no zero-coefficient branch remains.

For all-nonzero coefficients take the multiplicative binomial equations from every 2×2 minor, 126 in total. The relation lattice on 28 triple symbols has 21 unit pivots and no residual entries, by the following exact integer replay. Thus the solution torus is connected of dimension seven. The map t↦c_{ijk}=t_i t_j t_k lies in it and has seven-dimensional image: each ratio t_i/t_j is determined from two non-Fano triples sharing an outside pair, so its kernel is only simultaneous cube roots of unity. A connected seven-dimensional image in the connected seven-dimensional solution torus is the whole torus. This verifies the coefficient rigidity in characteristic zero without nonlinear fitting.

For field descent, after normalizing the seven frame form lines by a rational generator of the unique relation, coefficients are Galois-equivariant. The t_i are unique up to simultaneous μ₃, so the projective weight vector is Galois-invariant. One-dimensional Hilbert 90 descends actual weights in the seven-place étale algebra, with a single rational overall cubic factor. On setting y_i=t_i x_i we reduce to the fixed universal Fano basis cubic

$$B(y)=\sum_{\{i,j,k\}\text{ non-Fano}} y_i y_j y_k=0,\qquad \sum_i b_i y_i=0,\quad b_i=t_i^{-1}.$$

The twist is by the actual Fano Galois action, not an arbitrary permutation of seven sites. A rational line in the descended parent cubic B would give a rational point of every such weighted hyperplane section.

## New exact determinant formula for every coordinate hyperplane section of the parent

Delete one Fano site. Its three incident Fano lines pair the six survivors; write pair variables (a_i,b_i), i=1,2,3, and s_i=a_i+b_i,d_i=a_i−b_i. Relabel within a pair if necessary to match the sign in the following identity. The other four Fano triples are exactly one parity class of the eight triples choosing one entry from each pair. Hence the non-Fano terms of the parent restriction are

$$B|_{y_0=0}=\sum_{i=1}^3 a_i b_i(s_j+s_k)+\tfrac12(s_1s_2s_3\pm d_1d_2d_3),$$

where j,k are the other pair indices. Using 4a_i b_i=s_i²−d_i² and
(s₂+s₃)(s₁+s₃)(s₁+s₂)=Σ s_i²(s_j+s_k)+2s₁s₂s₃, this is

$$4B|_{y_0=0}=\det\begin{pmatrix}
s_2+s_3 & \pm d_3 & d_2\\
\pm d_3 & s_1+s_3 & d_1\\
d_2 & d_1 & s_1+s_2
\end{pmatrix}.$$

The six linear entries are independent (characteristic zero). Thus every coordinate deletion of the *parent* is literally the full symmetric 3×3 determinant cubic, not just some rank-four subspace. Any weighted trace restriction to that coordinate hyperplane has matrix rank five as a map from its five-vector-dimensional domain, since the remaining b_i are nonzero. The seven coordinate hyperplane sections are the seven symmetroids from the K3 assembly. This resolves the local rank-four exception **in the rank-six frame sector** by a separate direct identity. The six-entry normal representation is defined over the field of the deleted site up to its three-pair permutations and signs; it does not provide a determinant over Q for the whole twisted parent. No false rational-line descent is inferred.

## Replay of support and Smith calculation

```js
const V=[1,2,3,4,5,6,7],L=[],T=[];
for(let a of V)for(let b of V)for(let c of V)if(a<b&&b<c)((a^b^c)===0?L:T).push([a,b,c]);
let key=a=>a.slice().sort((a,b)=>a-b).join(""),idx=new Map(T.map((t,i)=>[key(t),i]));
let step=a=>((a<<1)&7)^((a&4)?3:0),orbits=[],oix=new Map();
for(let t of T){let k=key(t);if(oix.has(k))continue;let o=[],u=t;do{o.push(key(u));oix.set(key(u),orbits.length);u=u.map(step);}while(key(u)!==k);orbits.push(o);}
let valid=[];
for(let mask=1;mask<16;mask++){
 let mat=[4,5,6,7].map(i=>[[1,2],[1,3],[2,3]].map(p=>(mask>>oix.get(key([i,...p])))&1));
 let r=mat.map(a=>a.some(Boolean)),c=[0,1,2].map(j=>mat.some(a=>a[j]));
 if(mat.every((a,i)=>a.every((x,j)=>x===(r[i]&&c[j]?1:0))))valid.push(mask);
}
let rows=[];
for(let l of L){
 let o=V.filter(x=>!l.includes(x)),p=[[l[0],l[1]],[l[0],l[2]],[l[1],l[2]]];
 for(let i=0;i<4;i++)for(let j=i+1;j<4;j++)for(let k=0;k<3;k++)for(let z=k+1;z<3;z++){
  let r=Array(28).fill(0n);for(let [i0,p0,s] of [[i,k,1],[j,z,1],[i,z,-1],[j,k,-1]])r[idx.get(key([o[i0],...p[p0]]))]+=BigInt(s);rows.push(r);
 }
}
let a=rows,m=a.length,n=28,p=0;
for(;;){
 let hit=null;for(let i=p;i<m&&!hit;i++)for(let j=p;j<n;j++)if(a[i][j]===1n||a[i][j]===-1n){hit=[i,j];break;}
 if(!hit)break;let [i,j]=hit;[a[p],a[i]]=[a[i],a[p]];for(let r of a)[r[p],r[j]]=[r[j],r[p]];
 if(a[p][p]===-1n)a[p]=a[p].map(x=>-x);
 for(let k=p+1;k<m;k++){let f=a[k][p];if(f)for(let z=p;z<n;z++)a[k][z]-=f*a[p][z];}
 for(let k=p+1;k<n;k++){let f=a[p][k];if(f)for(let z=0;z<m;z++)a[z][k]-=f*a[z][p];}
 p++;
}
console.log(valid,p,a.slice(p).some(r=>r.slice(p).some(x=>x!==0n)));
// [15],21,false
```

This is a closed coefficient theorem and a normal-form reduction, leaving the arithmetic rational-line/point question on the twisted parent open.
