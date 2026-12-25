# Erdős #151 rank25: complete exclusion of the four-surplus (1,8,3) mixture by binary support Gram

2026-12-25. **Conditional carrier theorem.** A connected simple graph on 12 vertices with its 36 edges partitioned into twelve 3-edge forest menus, of shapes (A,B,C)=(1,8,3) in the previous notation (222,32,4), cannot have every balanced cut fail a whole menu. This closes the whole remaining four-surplus mixture from [the previous fivefold exclusion](https://github.com/eliottcassidy2000/each-problem/commit/84ff5c153ad34ad6cc2ea6fba888cecb78572afa). It does not settle all budget25 mixtures or unrestricted Erdős #151.

## 1. From named cuts to a tiny sparse exception graph

Previous exact results for this mixture: four surplus failures, the one-cut multiplicity 5 case is impossible, remaining nonsingleton failure profiles (4,2),(3,3),(3,2,2),(2,2,2,2). For each unordered pair of menus its number F of common balanced failure cuts is in {0,1,3,4} (never 2). If F=0 its six-edge union is a tree on 7 vertices; if F=1 its nontrivial component sizes are (6) or (6,2), with support union sizes 6 or 8 respectively. Only (6) is unicyclic. The previous overflow certificate proves at least three menu pairs have that type; denote their number k≥3.

In (4,2) or (3,3) there are only two nonsingleton cuts; any repeated pair would have F=2, impossible. In (3,2,2) the only possible repeat not of multiplicity two is F=3, requiring that the same pair occurs in all three cuts; only the other two pairs of the triple cut remain, so at most two F=1 unicyclic pairs, contrary to k≥3. In (2,2,2,2), any repeated pair must similarly occur three or four times and leave at most one other F=1 pair, impossible. Thus every exception pair in all four profiles has F=1 and **distinct** occurrence. In particular all other pairs have F=0.

Define a simple exception graph on the twelve menus, with edges from the complete graph on the failing menus of each nonsingleton cut. Edge signs +1 for union size six and −1 for union size eight. There must be ≥3 positive edges. It follows that the possible underlying exception graphs (ignoring isolated menu-vertices) are:
* (2,2,2,2): every simple graph with four edges, no isolated vertices.
* (3,2,2): a triangle plus two additional distinct new edges.
* (3,3): two triangles disjoint or sharing exactly one vertex.
* (4,2): K4 plus an edge disjoint or sharing one vertex.

The complete lists used in the replay are below. For four edges, classify by connected-component edge counts: 4 (three five-vertex trees, C4, triangle with pendant edge), 3+1 (two four-vertex trees or triangle, and K2), 2+2, 2+1+1, 1+1+1+1. Thus 11 uncolored patterns. For triangle-plus-two edges there are seven: both extra edges touch the triangle with either their same or different endpoint(s), yielding three patterns; exactly one touches the triangle, with the other either extending a new path or independent, yielding two; neither touches triangle, giving adjacent or disjoint extra edges. Both extra edges inside the triangle are impossible (all its edges already present). The other two lists have two types each. The lists do not impose any stronger condition than the actual necessary exception graph structure.

## 2. Exact Gram invariant and square determinant screen

The binary 12×12 incidence matrix M has columns for menu supports and rows for physical vertices. In type order s=(6,5,5,5,5,5,5,5,5,4,4,4), its Gram G=MᵀM has diagonal G_ii=s_i, and offdiagonal
    G_ij=s_i+s_j−7 + ε_ij,
where ε_ij is +1 or −1 if there is the corresponding signed exception edge, zero otherwise. It follows that det G=(det M)² is a nonnegative integer square. This is a literal integral constraint not a relaxation of the original graph. Still further, G must admit an actual **binary** Gram factorization on 12 rows; parity and a determinant square alone are insufficient.

For each uncolored exception graph assign the touched vertices one of the three menu colors, with multiplicities at most 1,8,3. Relabel touched vertices consecutively within each color, untouched vertices arbitrarily. This covers every possible labeled colored graph up to permutations within the three shape classes, which preserve G0 (the base Gram). Assign every edge sign pattern with ≥3 positive signs. Deduplicate the resulting indexed signed edge lists (this may keep some additional isomorphic duplicates, harmless). Every possible obstruction has one of the resulting matrices. Reject nonsquare determinants by exact Bareiss elimination.

## 3. Complete binary factorization test (no external solver)

Process the twelve columns in a fixed order, largest support sizes first and then exception degree as a tie-break. Initially all twelve row names are indistinguishable. After k columns partition the rows into groups of identical binary prefix; keep each prefix bitmask and multiplicity. To append a column choose how many 1s lie in each group, any integer from zero to its multiplicity. The required total ones and its overlaps with every previous column are linear equations in these choices. Enumerate every admissible integer allocation, splitting each group into zero and one extensions. Up to permuting physical row names this enumerates all possible binary incidence matrices, exactly; choosing only counts is lossless because rows with identical previous prefixes are interchangeable for all the constraints processed so far. Future constraints depend only on these new prefixes and counts. Memoizing this state cannot prune a valid completion; the code below checks a deterministic finite search with upper/lower interval pruning only. A completed factorization at k=12 would satisfy the entire Gram. We even allow all-zero rows, so no obstruction is rejected by assuming extra connectivity or edge data. None completes.

Executed exact checks:

|failure profile|indexed signed Gram candidates|nonnegative square determinant|binary prefix states visited|binary factorizations|
|---|---:|---:|---:|---:|
|(2,2,2,2)|4050|63|3035|0|
|(3,2,2)|6480|149|5442|0|
|(3,3)|2604|87|2878|0|
|(4,2)|6138|146|7474|0|
|Total|19272|445|18829|0|

Thus the whole mixture is excluded. This proof uses ONLY necessary binary support data and the previously proved k≥3; it never needs to guess tree edge shapes in a surviving support matrix.

## 4. Reproducible dependency-free JavaScript

```js
const es=n=>Array.from({length:n},(_,i)=>Array.from({length:n-i-1},(_,k)=>[i,k+i+1])).flat();
const groups=[
 ["2,2,2,2",[
 [[0,1],[1,2],[2,3],[3,4]],[[0,1],[0,2],[0,3],[0,4]],
 [[0,1],[0,2],[0,3],[3,4]],[[0,1],[1,2],[2,3],[3,0]],
 [[0,1],[1,2],[2,0],[0,3]],[[0,1],[1,2],[2,3],[4,5]],
 [[0,1],[0,2],[0,3],[4,5]],[[0,1],[1,2],[2,0],[3,4]],
 [[0,1],[1,2],[3,4],[4,5]],[[0,1],[1,2],[3,4],[5,6]],
 [[0,1],[2,3],[4,5],[6,7]]]],
 ["3,2,2",[
 [[0,1],[0,2],[1,2],[0,3],[0,4]],[[0,1],[0,2],[1,2],[0,3],[1,3]],
 [[0,1],[0,2],[1,2],[0,3],[1,4]],[[0,1],[0,2],[1,2],[0,3],[3,4]],
 [[0,1],[0,2],[1,2],[0,3],[4,5]],[[0,1],[0,2],[1,2],[3,4],[3,5]],
 [[0,1],[0,2],[1,2],[3,4],[5,6]]]],
 ["3,3",[[[0,1],[0,2],[1,2],[3,4],[3,5],[4,5]],
         [[0,1],[0,2],[1,2],[0,3],[0,4],[3,4]]]],
 ["4,2",[[...es(4),[0,4]],[...es(4),[4,5]]]]
];
const sizes=[6,...Array(8).fill(5),...Array(3).fill(4)];
const base=sizes.map((s,i)=>sizes.map((t,j)=>i===j?s:s+t-7));
function det(A){
 let n=A.length,M=A.map(r=>r.map(BigInt)),sign=1n,p=1n;
 for(let k=0;k<n-1;k++){
  let j=k;while(j<n&&!M[j][k])j++;
  if(j===n)return 0n;
  if(j!==k){[M[j],M[k]]=[M[k],M[j]];sign=-sign}
  let a=M[k][k];
  for(let i=k+1;i<n;i++)for(let l=k+1;l<n;l++)
    M[i][l]=(M[i][l]*a-M[i][k]*M[k][l])/p;
  for(let i=k+1;i<n;i++)M[i][k]=0n;p=a;
 }
 return sign*M[n-1][n-1];
}
function square(d) {
 if(d<0n)return false;
 // Any actual Gram has det ≤ product of column sizes by Hadamard.
 // No genuine square candidate can be lost beyond this cap.
 if(d>sizes.reduce((v,s)=>v*BigInt(s),1n))return false;
 let z=BigInt(Math.floor(Math.sqrt(Number(d))));
 return z*z===d || (z+1n)*(z+1n)===d;
}
function binary(G,edges) {
 let order=[...Array(12).keys()].sort((i,j)=>sizes[j]-sizes[i]||
    edges.filter(e=>e[0]===j||e[1]===j).length-edges.filter(e=>e[0]===i||e[1]===i).length);
 let calls=0, seen=new Set();
 function solve(k,groups){
   calls++; if(k===12)return true;
   let key=k+":"+groups.map(g=>g.mask+":"+g.c).join(",");
   if(seen.has(key))return false;seen.add(key);
   let col=order[k], need=[sizes[col],...order.slice(0,k).map(o=>G[o][col])];
   let alloc=Array(groups.length).fill(0);
   let suffix=Array.from({length:groups.length+1},()=>Array(k+1).fill(0));
   for(let i=groups.length-1;i>=0;i--)
     suffix[i]=suffix[i+1].map((x,q)=>x+(q===0||(groups[i].mask>>(q-1)&1)?groups[i].c:0));
   function rec(i){
     if(need.some((x,q)=>x<0||x>suffix[i][q]))return false;
     if(i===groups.length){
       if(!need.every(x=>x===0))return false;
       let ng=[];
       for(let j=0;j<groups.length;j++){
         let g=groups[j],x=alloc[j];
         if(g.c>x)ng.push({mask:g.mask,c:g.c-x});
         if(x)ng.push({mask:g.mask|(1<<k),c:x});
       }
       ng.sort((a,b)=>a.mask-b.mask);
       return solve(k+1,ng);
     }
     let g=groups[i],qs=[0];
     for(let j=0;j<k;j++)if(g.mask>>j&1)qs.push(j+1);
     let lo=0,hi=g.c;
     for(let q of qs){lo=Math.max(lo,need[q]-suffix[i+1][q]);hi=Math.min(hi,need[q])}
     for(let x=lo;x<=hi;x++){
       alloc[i]=x;for(let q of qs)need[q]-=x;
       if(rec(i+1))return true;
       for(let q of qs)need[q]+=x;
     }
     return false;
   } return rec(0);
 }
 let ok=solve(0,[{mask:0,c:12}]);return {ok,calls};
}
function pc(x){let k=0;while(x){x&=x-1;k++}return k}
let results=[];
for(let [name,patterns] of groups){
 let seen=new Set(),count=0,pass=0,visits=0,success=0;
 for(let E of patterns){
  let s=Math.max(...E.flat())+1;
  for(let mask=0;mask<3**s;mask++){
   let c=[0,0,0],z=mask,map=[];
   for(let i=0;i<s;i++){let k=z%3;z=Math.floor(z/3);map.push([0,1,9][k]+c[k]);c[k]++}
   if(c[0]>1||c[1]>8||c[2]>3)continue;
   for(let signs=0;signs<1<<E.length;signs++){
    if(pc(signs)<3)continue;
    let ed=E.map(([u,v],j)=>[Math.min(map[u],map[v]),Math.max(map[u],map[v]),signs>>j&1?1:-1]).sort((a,b)=>a[0]-b[0]||a[1]-b[1]);
    let key=ed.map(x=>x.join(":")).join(";");
    if(seen.has(key))continue;seen.add(key);count++;
    let G=base.map(x=>x.slice());
    for(let [u,v,x] of ed){G[u][v]+=x;G[v][u]+=x}
    if(!square(det(G)))continue;pass++;
    let b=binary(G,ed);visits+=b.calls;success+=b.ok;
   }
  }
 }
 results.push([name,count,pass,visits,success]);
}
if(JSON.stringify(results)!==JSON.stringify([
 ["2,2,2,2",4050,63,3035,0],["3,2,2",6480,149,5442,0],
 ["3,3",2604,87,2878,0],["4,2",6138,146,7474,0]
]))throw Error(JSON.stringify(results));
```

Three archive connections: [varying restriction kernel](https://github.com/eliottcassidy2000/math/commit/dfdb9be32c9f40a69a22b16ca304561a69c0d261) distinguishes a feasible rational image from a literal incidence lift; [full Johnson orbit saturation](https://github.com/eliottcassidy2000/math/blob/46e4d8540202294491ee096be6c4497412b480c6/research/kaczynski-erdos151-ferrers-tariff-full-johnson-orbit-saturation.md) motivates retaining all support-pair names; [arithmetic tensor endpoint model](https://github.com/eliottcassidy2000/math/commit/6d2b0572e7ab6e10e4a5eba05fca3fb3cba2a572) motivates determinant then exact binary witness rather than a scalar overlap mean. This is the full four-surplus mixture exclusion, not a claim that all possible rank25 carrier cases are exhausted.
