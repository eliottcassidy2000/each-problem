# S386 transfer: integral Smith theorem for endpoint protection; line vs circular winding

2026-12-31 Cauchy. Archived [S386](https://github.com/eliottcassidy2000/math/blob/6b8dcc03a789ad44d3a268d70829347ff956ed87/07-reflections/lrc-labelled-cycles-and-tournament-protection-s386.md) identifies the tournament cut-interval and circular LRC endpoint-protection analogy. Here is the exact integral matrix invariant of both. It also explains every sample rank in [S385's private-pivot probe](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/05-knowledge/hypotheses/HYP-1842-lrc-endpoint-private-pivot-matroid.md). No proof of unrestricted LRC.

## Theorem: circular interval matrix has at most one torsion invariant

Take m labeled points in cyclic order. Matrix A has m rows, and each column is the indicator of a contiguous cyclic run of points. Allow zero runs and the full-circle run. Define graph G on the m cut indices between points. For a proper nonempty run starting at row s, ending just before e, draw edge s->e, weight w=1 if its run wraps across the chosen cut and 0 otherwise. A zero/full column is a loop at any cut with weight 0/1. Let c count undirected components including isolated vertices. Let d be the gcd of signed winding numbers of all integer circulations in G (zero if none). For a spanning forest, set vertex potentials F such that F(e)-F(s)=w on its edges. Then d is exactly gcd of w+F(s)-F(e) over all edges; thus it is computable by one graph traversal.

The integer cokernel is

    Z^m / im A = Z^(c-1) direct sum Z/dZ

where d=0 denotes a free Z summand. In particular if d=0, rank=m-c and all nonzero Smith invariants are 1. If d>0, rank=m-c+1, with m-c unit Smith invariants and one d. Over F_p, rank=m-c+1[p does not divide d] (p divides zero). No multi-factor Smith torsion is possible.

Proof: cyclic first difference D on rows is an integral surjection from Z^m to the lattice of sum-zero vectors, with constant-vector kernel Z·1. DA is the oriented incidence matrix of the cut graph, taking each arc to + at its initial cut and - at its final cut. Its image is precisely the saturated lattice of vectors summing to zero on each graph component (use a spanning tree to transfer integer units). Hence the quotient of the sum-zero lattice by im DA is free of rank c-1. The kernel of the induced map Z^m/im A to this quotient is the constant lattice Z·1 modulo its intersection with im A: explicitly Z/(d), because the only columns combinations mapping to a constant correspond to integral graph circulations. The constant is the signed coverage at the last row, exactly the winding of the circulation. Integer fundamental cycles form a circuit basis giving the stated forest formula. An exact sequence with free quotient splits, proving the result. Orientation or choice of cut changes winding weights only by a coboundary.

Example three circular runs on three rows of length2 give J-I up to column permutation, c=1,d=2. Rank is 3 over Q and 2 over F2. This is genuine wrap-induced Smith torsion, not a second independent digit.

## LRC strict endpoint matrix and S385 rank audit

Use distinct exact endpoints as ordered rows and **strictly protected endpoints** as the 1's in each pulled-back interval column. Each column is a cyclic run (the interval's own endpoints are excluded), so the theorem applies directly to the marked protection matrix, not only to open cells.

If a row is unprotected, every integer combination of columns is zero there. A constant in the column span must therefore vanish, giving d=0 and field-independent rank. In fact cutting at a zero row also makes this a consecutive-ones matrix, hence totally unimodular. Thus any field-dependent rank or nonunit Smith invariant of a true integer speed bank would itself certify an all-protected endpoint bank (and hence cover); the converse is not asserted. This is why the many observed nullities are graph connectivity, not hidden Smith factors.

Exact audit N8 initial (m,c,rank)=(52,28,24); N8 sporadic=(88,45,43); N14 initial=(176,97,79); N14 seven-ladder=(1150,636,514); N14 14-ladder=(2298,1273,1025); N14 single-gate=(180,106,74); N15 initial=(202,115,87); N15 3x5=(600,371,229); N15 mixed=(634,410,224). All d=0 and exact GF2 elimination agrees. Thus every S385 rank becomes a graph-component count, with a linear traversal instead of row reduction.

## Tournament path cut matrix

For a Hamiltonian path on n vertices, a backward arc j->i, i<j, protects rows i<k<=j. Add a zero row to the n-1 linear cut rows; the boundary graph is exactly the undirected graph of backward arcs on the n ordered vertices (up to common choice of index). No wrap implies d=0. Hence rank=n-c_B, where c_B counts backward-edge components, although total protected cuts is n-c_SCC. Every backward edge and its intervening directed path lie in one strong component, so c_B>=c_SCC. Equality of the two ranks/counts occurs iff backward arcs connect each strong component internally. The gap c_B-c_SCC can be arbitrarily large: reverse only the extreme edge of a transitive n-vertex tournament with n>=3. The fixed forward Hamiltonian path then has n-1 protected cuts, but exactly one backward column and rank1. This is an exact separation between a protection support, a linear matroid and the SCC core.

### Archive bridges

[Named tournament deletion ranks](https://github.com/eliottcassidy2000/each-problem/commit/58d2f7ef7792206081e76c64d7fbb9369c43aece), [ternary midpoint Smith seam](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/research/euler-ternary-midpoint-tree-integral-seam.md), [central CRT seam](https://github.com/eliottcassidy2000/each-problem/commit/353f911be2f7ea934c842e31185e37bd00213928), and the [S384 primary component bank](https://github.com/eliottcassidy2000/each-problem/commit/85d1124aed27180bdb32c8826498a89d9457b4ae) all motivate separating component connectivity from a named residual. The wrap invariant is exactly that residual, rather than a scalar cycle count. Compare Euler/Hadamard's protected pentagon seam dual tree: contracting a forest retains precisely the missing cycles.

## Replay

1500 random circular-interval controls and nine physical endpoint matrices: exact GF2 elimination against graph formula, including the d=2 triangle. JS BigInt:

```js

function gcd(a,b){while(b)[a,b]=[b,a%b];return Math.abs(a)}
function lcm(a,b){return a/gcd(a,b)*b}
function mod(a,b){return (a%b+b)%b}
function rank(A,p){let B=new Map,n=0;if(p==2){for(let x of A){while(x){let k=x.toString(2).length-1;if(B.has(k))x^=B.get(k);else{B.set(k,x);n++;break}}}return n}throw Error("p")}
function graph(n,arc){let ad=Array.from({length:n},()=>[]);for(let [u,v,w] of arc){ad[u].push([v,w]);ad[v].push([u,-w])}
let F=Array(n).fill(null),c=0,d=0;for(let i=0;i<n;i++)if(F[i]===null){c++;F[i]=0;let q=[i];while(q.length){let u=q.pop();for(let [v,w] of ad[u])if(F[v]===null){F[v]=F[u]+w;q.push(v)}else d=gcd(d,F[u]+w-F[v])}}return {c,d,rank:n-c+Number(d>0),binary:n-c+Number(d%2!=0)}}
function physical(V){let N=V.length+1,L=N*V.reduce(lcm,1),S=new Set;let pairs=[];for(let v of V)for(let a=0;a<v;a++){let s=mod((N*a-1)*L/(N*v),L),e=mod((N*a+1)*L/(N*v),L);S.add(s);S.add(e);pairs.push([s,e])}
let E=[...S].sort((a,b)=>a-b),m=E.length,I=new Map(E.map((x,i)=>[x,i])),A=[],arcs=[];
for(let [s,e] of pairs){let u=(I.get(s)+1)%m,v=I.get(e),w=u>v?1:0;arcs.push([u,v,w]);let X=0n;for(let j=u;j!=v;j=(j+1)%m)X|=1n<<BigInt(j);A.push(X)}
let z=graph(m,arcs),p=rank(A,2);if(p!=z.binary)throw Error("physical mismatch");return {m,...z,columns:A.length};}
function abstract(n,E){let A=E.map(([u,v,w])=>{let X=0n;for(let j=u;j!=v;j=(j+1)%n)X|=1n<<BigInt(j);return X});let z=graph(n,E);if(rank(A,2)!=z.binary)throw Error("rank mismatch");return z}
const samples=[[1,2,3,4,5,6,7],[1,4,5,6,7,11,13],Array.from({length:13},(_,i)=>i+1),[1,7,14,21,28,35,49,56,63,70,77,84,91],[1,14,28,42,56,70,98,112,126,140,154,168,182],[...Array.from({length:12},(_,i)=>i+1),14],Array.from({length:14},(_,i)=>i+1),[3,5,6,9,10,12,15,20,25,30,35,40,45,50],[1,3,5,6,9,10,14,15,20,25,30,45,60,75]];
let seed=813,count=0;function rng(n){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return (seed>>>8)%n}for(let i=0;i<1500;i++){let n=3+rng(15),es=Array.from({length:1+rng(40)},()=>{let u=rng(n),v=rng(n);return [u,v,Number(u>v)]});abstract(n,es);count++}
console.log({count,samples:samples.map(physical),triangle:abstract(3,[[0,2,0],[1,0,1],[2,1,1]])});

```
