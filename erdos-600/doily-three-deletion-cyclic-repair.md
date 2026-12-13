# The 15-vertex doily needs three deletions for a cap-one to cap-two gain

**Scope:** a local repair obstruction and a matching computer-assisted certificate for one host, not a solution of [Erdős #600](https://www.erdosproblems.com/600). Here a cap means a maximum *allowed* number of triangles per edge; it is one less than the corresponding forced-book index.

Let G be KG(6,2): the vertices are pairs from {1,…,6}, and two pairs are adjacent if disjoint. Every edge has one page (the complement of its four labels), and every nonedge has three common neighbors (the pairs in the complement of its three labels). G has 45 edges.

**Minimum repair.** Any positive net gain with every surviving edge having one or two pages requires deleting at least three original edges. Three suffice: delete 12–34, 12–56, 34–56 and add 12–13, 12–14, 13–34, 15–56. The resulting 46 edges have page histogram 26 at one page and 20 at two. The same tournament can orient every base triangle and every resulting triangle cyclically, on their respective marked edge sets. This tests the distinction in [the XOR obstruction for repairs](https://github.com/eliottcassidy2000/each-problem/commit/cd7c25170d24061558362a90dc4d683ea45a6978): extra pages need not be orientable on every host, but this optimum is.

**Proof of the search reduction.** With no deletions every candidate added edge starts with three common neighbors, so none can be added. For one or two deletions, symmetry under permutations of the six labels fixes one deleted edge to 12–34. Enumerate all choices of the second deleted edge. Once the deletions are made, no missing edge with more than two common neighbors can be inserted: further insertions only increase common-neighbor counts. In the remaining subset search, prune whenever any present edge exceeds the cap, for the same monotonicity reason. Test the *lower* bound of one page at every node, but never prune a zero-page edge. Thus this excludes any number of additions, not merely two or three. In fact no valid final graph exists with exactly one or two original edges deleted. Visited nodes: 21 and 7,820.

**Orientation check.** Give a triangle i<j<k the reference cycle i→j→k→i. Each two-page edge forces an XOR equality or inequality on the reversal bits of its two triangles, according to whether their reference cycles agree or disagree on its direction. The witness below has a consistent assignment. Every surviving base triangle is a triangle of the new graph. The only removed base triangle is the one whose three edges were deleted, so its directions can be set independently. Orient all unused tournament edges arbitrarily. The marks matter: this does not assert the completed tournament itself has only these cyclic triangles.

## Exact replay (JS)

```js
const V=[], n=15, M=Array(n).fill(0), pop=new Uint8Array(1<<n);
for(let a=1;a<=6;a++)for(let b=a+1;b<=6;b++)V.push(`${a}${b}`);
for(let i=1;i<pop.length;i++)pop[i]=pop[i>>1]+(i&1);
const old=[], missing=[];
const flip=([i,j])=>{M[i]^=1<<j; M[j]^=1<<i;};
for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)
  if(![...V[i]].some(a=>V[j].includes(a))){old.push([i,j]);flip([i,j]);}
  else missing.push([i,j]);
function pass(min) {
  for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)if(M[i]>>j&1){
    const b=pop[M[i]&M[j]]; if(b<min||b>2)return false;
  }
  return true;
}
for(const k of [1,2]){
  flip(old[0]);let nodes=0;
  for(let d=1;d<=(k===1?1:old.length-1);d++){
    if(k===2)flip(old[d]);
    const pool=missing.filter(([i,j])=>pop[M[i]&M[j]]<=2);
    function dfs(i){
      nodes++;if(pass(1))throw Error('unexpected valid graph');
      for(;i<pool.length;i++){
        flip(pool[i]); if(pass(0))dfs(i+1); flip(pool[i]);
      }
    }
    dfs(0); if(k===2)flip(old[d]);
  }
  flip(old[0]);if(nodes!==(k===1?21:7820))throw Error('node count');
}
for(const [a,b] of [['12','34'],['12','56'],['34','56'],
  ['12','13'],['12','14'],['13','34'],['15','56']])flip([V.indexOf(a),V.indexOf(b)]);
if(!pass(1))throw Error('invalid witness');
const hist=[0,0,0], T=[];
for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)if(M[i]>>j&1){
  hist[pop[M[i]&M[j]]]++;
  for(let k=j+1;k<n;k++)if((M[i]&M[j])>>k&1)T.push([i,j,k]);
}
if(hist[1]!==26||hist[2]!==20)throw Error('page counts');
const signs=[0,0,1,1,0,0,0,1,1,1,1,0,0,0,0,0,0,0,1,0,0,1], dir=new Map();
T.forEach(([i,j,k],s)=>{
  for(const [a,b,bit] of [[i,j,0],[j,k,0],[i,k,1]]){
    const key=a*n+b,val=bit^signs[s];
    if(dir.has(key)&&dir.get(key)!==val)throw Error('orientation conflict');
    dir.set(key,val);
  }
});
```

**What remains.** The doily is not asserted to be extremal in the fixed-cap problem. A possible route is to distinguish extremizers admitting bounded deletion-and-insertion gains from those where every such repair is blocked. Merely finding many low-codegree nonedges cannot characterize that boundary.