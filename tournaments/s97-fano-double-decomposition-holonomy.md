# S97 transfer: the actual Fano-plane tournament seam

Source [S97 broadcast](https://github.com/eliottcassidy2000/math/commit/2e300257f7ac5e53b4386ed10262550989add45b) accurately notes |GL(3,2)|=168 but speculates that Fano conflict geometry cannot embed in tournament cycle configurations and associates lexicographic product with nonassociativity. The literal geometry is in fact realizable. The arithmetic equalities 168/24=7 and 168/8=21 do not prove any forbidden Hamilton value.

## Exact signed two-design test

For any Steiner triple system on n vertices, independently orient each of its lines as a directed cycle. Every unordered pair belongs to exactly one line, so this is a tournament, regular of degree (n−1)/2. There are 2^(n(n−1)/6) such labeled boards. In particular the seven Fano lines are all cyclic and pairwise intersect; their induced conflict graph is K7. Thus a Fano-plane incidence obstruction cannot by itself forbid a conflict clique or H=7.

For two Steiner triple systems S,T on the same named points, form a bipartite multigraph on their line occurrences. Each pair of physical points is an edge joining its unique containing S-line to its containing T-line. Orient each line initially along its increasing triple then back to its first vertex. A choice of whether to reverse each line is a bit. Every physical pair imposes an XOR equation between the two line bits, with right-hand side 1 exactly when their initial directions disagree. The resulting graph of XOR constraints is solvable iff every closed graph walk has even sign sum; if solvable there are exactly 2^c distinct tournaments cyclic on both designs, where c counts connected components. Shared lines are two-node components with three parallel edges.

## The complete seven-point pair law

Take points 0,...,6 (binary vectors 1,...,7) and base lines
012,034,056,135,146,236,245.
There are 30 labeled Fano designs: the orbit under S7 of size 5040/168. Relative to the base, its stabilizer has four orbits. Representatives and exact compatible orientation counts:

```
shared  orbit  compatible   representative
7       1      128          base
3       7      16           012 034 056 136 145 235 246
1       14     0            012 035 046 136 145 234 256
0       8      2            013 025 046 126 145 234 356
```

In particular the 14 one-line intersections are incompatible despite every physical pair having a consistent direction within either Fano design separately. In the three-line case four components remain (three shared lines and one other component); the zero-line case has one component. These finite checks can be made by the signed graph criterion or a literal 128-orientation bank.

The 128 boards split under the base's GL(3,2) into 4 orbits of sizes 56,56,8,8. Their marked stabilizers have sizes 3,3,21,21. The 56-orbits become one ordinary tournament class (H=171 Hamilton paths), while the 8-orbits become the Paley class (H=189). Every one of the 128 boards has precisely two cyclic Fano decompositions. In the H=171 class they share exactly the three lines through one vertex; in the H=189 class they are disjoint and partition the full 14 directed triangles. These numbers are direct finite results, not a characterization of all tournaments or a proof of forbidden values.

The orbit sizes also have a short group-theoretic check. A tournament has odd automorphism-group order (an involution exchanges some pair, reversing its directed arc). GL(3,2) has eight Sylow-7 groups, whose normalizers have order 21; each cyclic subgroup acts regularly on the seven lines and fixes exactly two cyclic orientations. The odd normalizer preserves each such orientation. A board's stabilizer cannot contain two Sylow-7 groups, since its odd order divides 21. Thus 16 distinct boards have stabilizer 21, forming two size-8 orbits. All remaining stabilizers have order 1 or 3; there are only 112 remaining orientations, so order 3, giving two size-56 orbits.

## Independent finite replay

```js
let n=7,edges=[],idx=Array.from({length:n},()=>Array(n));
for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){
 idx[i][j]=idx[j][i]=edges.length;edges.push([i,j]);
}
let L=[];for(let i=1;i<=7;i++)for(let j=i+1;j<=7;j++){let k=i^j;if(k>j)L.push([i-1,j-1,k-1]);}
let perms=[];function gen(p,left){if(!left.length){perms.push(p);return;}for(let i=0;i<left.length;i++)gen([...p,left[i]],left.filter((_,j)=>i!=j))}
gen([],Array.from({length:n},(_,i)=>i));
let key=(ls,p)=>ls.map(l=>l.map(i=>p[i]).sort().join("")).sort().join(",");
let id=perms[0],base=key(L,id),G=perms.filter(p=>key(L,p)===base);
let ds=new Set(perms.map(p=>key(L,p)));if(G.length!==168||ds.size!==30)throw Error("design count");
function arc(m,i,j){return ((m>>idx[i][j])&1)===(i<j?1:0)}
function transform(m,p){let v=0;for(let [i,j] of edges){let a=p[i],b=p[j];if(arc(m,i,j)===(a<b))v|=1<<idx[a][b]}return v}
function canon(m,P){let v=2**21;for(let p of P)v=Math.min(v,transform(m,p));return v}
function hp(m){let dp=Array.from({length:1<<n},()=>Array(n).fill(0));for(let i=0;i<n;i++)dp[1<<i][i]=1;for(let s=1;s<1<<n;s++)for(let i=0;i<n;i++)if(dp[s][i])for(let j=0;j<n;j++)if(!(s>>j&1)&&arc(m,i,j))dp[s|1<<j][j]+=dp[s][i];return dp.at(-1).reduce((a,b)=>a+b,0)}
let boards=[];for(let b=0;b<128;b++){let m=0;for(let j=0;j<7;j++){let [a,c,d]=L[j],s=b>>j&1;for(let [i,k,v] of [[a,c,s],[c,d,s],[a,d,s^1]])if(v)m|=1<<idx[i][k]}boards.push(m)}
function good(m,l){let [a,b,c]=[...l].map(Number);return arc(m,a,b)===arc(m,b,c)&&arc(m,a,b)===arc(m,c,a)}
let pairs={},orbits=new Map(),designs=[...ds].map(s=>s.split(","));
for(let D of designs){let c=D.filter(l=>base.split(",").includes(l)).length,g=boards.filter(m=>D.every(l=>good(m,l))).length;pairs[c]??={};pairs[c][g]=(pairs[c][g]||0)+1}
for(let m of boards){let v=canon(m,G),w=canon(m,perms),sel=designs.filter(D=>D.every(l=>good(m,l)));
 if(sel.length!==2)throw Error("decomposition count");
 let inter=sel[0].filter(l=>sel[1].includes(l)).length;
 if(!orbits.has(v))orbits.set(v,{size:0,iso:w,H:hp(m),inter,stab:G.filter(p=>transform(m,p)===m).length});
 orbits.get(v).size++;
}
console.log(pairs,[...orbits]);
if(JSON.stringify(pairs)!=='{"0":{"2":8},"1":{"0":14},"3":{"16":7},"7":{"128":1}}')throw Error("pair law");
let out=[...orbits.values()].map(o=>[o.size,o.H,o.inter,o.stab].join(",")).sort().join(";");
if(out!=="56,171,3,3;56,171,3,3;8,189,0,21;8,189,0,21")throw Error("orbits");
```

Finally lexicographic tournament product is associative up to the canonical bijection ((a,b),c)↔(a,(b,c)): in either bracketing the first differing coordinate directs the arc. Thus the octonionic nonassociativity analogy cannot be supplied by that product. The actual sign-consistency obstruction above is a precise replacement and works for arbitrary Steiner systems. No inference to the universal Hamilton forbidden-value conjecture is made.
