# S235: exact parity-deck ambiguity, three- and four-site linear recovery

Status: proved all orders, finite replay. Source [S235 and PB4](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session235_arc_pair_models_20261109/theory/PROOFS.md) proves Berge complement parity on every induced set. It gives one mandatory ambiguity (tau swaps all 00/11 pairs). We identify the exact remaining ambiguity after small induced parity reads when the single-arrow data are retained. This is not a new proof of Redei or of raw H completeness.

Fix an arbitrary loopless binary digraph A, with named set E of single-arrow pairs and their orientations. M is its complementary graph of ambiguous pairs (00 or11); for e in M let z_e be its reciprocal indicator. Let p(S)=H(A[S]) mod2. The two-site parity identifies E (not its single-arrow orientation), which we assume given separately.

## Exact triples: a forcing graph

On ambiguous pairs define the graph F: edges between {i,j},{i,k} if {j,k} in E. This is the graph of induced length-two paths of M, with pair-vertices. Compare two assignments z,z' with the same E and oriented singles, and write delta=z XOR z'. For distinct i,j,k,
 p'(ijk)-p(ijk) = sum_{e={a,b} in M within {i,j,k}} delta_e ([{a,c} in E]+[{b,c} in E]) mod2,
where c is the third site.

Proof: on a triple, path terms group by the unordered pair of arcs used. Flipping both directions of an ambiguous pair contributes delta times the single-direction parity of the other arc incident to each of its endpoints. Quadratic terms when two ambiguous pairs toggle cancel (both traversals). The only informative triples have exactly one pair in E, giving delta_ij+delta_ik for its two ambiguous pairs, precisely an F edge. QED.

Thus assignments have identical triple parity deck iff delta is constant on each F component. If M has m edges and F has c components, the triple-deck map has exact rank m-c and every realized deck has exactly 2^c compatible assignments (constant 1 when M empty). Reading a spanning forest of F suffices, and m-c binary reads are necessary for the entire triple-deck class because there are 2^(m-c) classes. When M is connected and triangle-free with at least one edge, F is its connected line graph: the only ambiguity is the global tau. More generally connected F is sufficient for that conclusion.

## Four-site boundary: linear equations after triples

Now restrict to the c remaining component-toggle variables from the triple deck. Every four-site parity read is an affine-linear function of those variables, even though the raw polynomial may be quadratic.

Proof: pair every path with its reverse. A path using only ambiguous pairs contributes zero modulo2; when at least one single-arrow pair is used, at most one traversal is valid. Each surviving term is a product of at most two ambiguous indicators. If the induced four-set has zero single arrows, all terms cancel. If a path uses two or three single arrows, its contribution is affine. Potential quadratic terms from paths with exactly one single arrow e=ab are grouped by that e, regardless of how many other singles there are. Temporarily denote the two remaining sites c,d. Such terms exist only for Hamilton path shapes using e and two ambiguous pairs. If the whole quartet has just one E edge, the contribution is
 z_ac z_bd + z_ad z_bc + z_cd(z_ac+z_bc+z_ad+z_bd).
The triple constraints give t_c=z_ac+z_bc, t_d=z_ad+z_bd; substitution reduces the formula to z_ac t_d+z_ad t_c+z_cd(t_c+t_d), affine in the remaining toggles.

For the remaining E patterns, the exhaustive 4-vertex coefficient check below proves the affine assertion on every literal raw quartet, including every single-arrow orientation. Global components can only merge local components, so the general all-order conclusion follows by restricting each local affine form to that diagonal subspace. No extrapolation of the local check to larger induced sets is used.

Algorithm: solve triple XOR constraints, then each quadruple gives one affine row obtained by evaluating the base assignment and one toggle per F component. Ordinary binary elimination recovers the full four-deck fiber, with size 2^(c-rank), where rank is measured over F2. The all-one toggle is in the kernel by Berge. The four-deck can strictly improve triples: take rows A=0110/0000/1000/0000 and B=0111/0001/1000/1100. Both have only one single arrow 0->1. Their four triple counts, omitting vertices 0,1,2,3 respectively, are A=(0,0,0,1), B=(0,2,4,1), hence identical modulo2. H(A)=0, H(B)=3. This is the first possible order for higher-deck distinction.

## Local complement invariance on genuine substitution modules

For a partition into nonempty blocks B_i, assume every cross-block ordered arc is uniformly present or absent according to a quotient digraph Q (not necessarily a tournament). For a vertex subset S restrict blocks and discard empty ones. Let f_r(B_i) count unordered directed spanning r-path covers as in PB4. Then
 H(A[S]) = sum_{r_i>=1} W_Q(r_i) prod_i r_i! f_(r_i)(B_i∩S),
where W_Q counts block words with those multiplicities, no equal adjacent letters, and each adjacent pair allowed by Q. Proof: a Hamilton path decomposes into maximal consecutive block runs. Their actual internal paths form a spanning cover; assign its r_i distinct paths to the named visits in r_i! ways. Conversely such choices concatenate uniquely. Thus modulo2 only r_i=1 terms remain; the parity factors into H(Q on nonempty blocks) times the internal induced H parities. Replacing any individual block by its tau complement preserves every induced parity by PB4. This is a real structural ambiguity, not merely a small-deck alias. The same formula gives a finite precision ladder mod 2^k: keep only visit vectors with sum_i v_2(r_i!)<k. No claim every full-deck ambiguity comes from modules.

## Exact local certificate (all quadruples)

The following finite program is the decisive four-site affine proof. It exhausts all 4^6 raw states and all component toggle subsets of the local F. For any larger graph the global components restricted to the quartet can only merge local components; restriction of an affine function to such a diagonal subspace is affine.

```js
function perm(a){if(!a.length)return [[]];return a.flatMap((v,i)=>perm(a.filter((_,j)=>j!==i)).map(p=>[v,...p]))}
let P=perm([0,1,2,3]),pairs=[];for(let i=0;i<4;i++)for(let j=i+1;j<4;j++)pairs.push([i,j]);
let H=A=>P.filter(p=>p.slice(1).every((v,i)=>A[p[i]][v])).length,checks=0;
for(let w=0;w<4096;w++){
 let A=Array.from({length:4},()=>Array(4).fill(0));
 pairs.forEach(([i,j],k)=>{let c=(w>>(2*k))&3;A[i][j]=c&1;A[j][i]=c>>1});
 let M=pairs.filter(([i,j])=>A[i][j]===A[j][i]),parent=M.map((_,i)=>i),
 find=i=>parent[i]===i?i:parent[i]=find(parent[i]);
 for(let a=0;a<M.length;a++)for(let b=0;b<a;b++){
 let c=M[a].find(v=>M[b].includes(v));if(c!==undefined){
 let u=M[a].find(v=>v!==c),v=M[b].find(v=>v!==c);
 if(A[u][v]^A[v][u])parent[find(a)]=find(b)}}
 let C=[...new Set(M.map((_,i)=>find(i)))],ix=M.map((_,i)=>C.indexOf(find(i)));
 let flip=z=>{let B=A.map(r=>r.slice());M.forEach(([i,j],k)=>{if((z>>ix[k])&1)B[i][j]^=1,B[j][i]^=1});return H(B)%2};
 let a=flip(0),d=C.map((_,i)=>flip(1<<i)^a);
 for(let z=0;z<2**C.length;z++){
 let v=a;for(let i=0;i<C.length;i++)if(z>>i&1)v^=d[i];
 if(v!==flip(z))throw Error(w+","+z);checks++}
}
if(checks!==17856)throw Error("coverage");
```

Additional direct triple replay: 186,624 comparisons over all four-site raw states and all ambiguous-pair switch masks. Both local theorems preserve exact marked single-arrow data. Larger parity decks, or unknown single-arrow orientations, remain separate inference problems.

Three archive lenses: [cut/cycle chart](https://github.com/eliottcassidy2000/math/blob/484e61c81f70e3a2a9fbfed08d68f6807c394ff5/07-reflections/tournaments-and-even-graphs.md), [full span of bad indicators](https://github.com/eliottcassidy2000/math/commit/fcbab37127c5d3e2469ebd12d5738eca618a7633), [variable Euler–Hamilton quotient](https://github.com/eliottcassidy2000/math/commit/b929bacd9a05f85a87390e8e0bcb197a8696b76b). The peer's [signed two-branch component gluing](https://github.com/eliottcassidy2000/each-problem/commit/4525a05c39c44c316376df18ac1ae37e3cdb626b) likewise replaces nominal independent choices by components of named equality constraints. This is an exact parity-deck tomography, not a proof of Chan–Pak.
