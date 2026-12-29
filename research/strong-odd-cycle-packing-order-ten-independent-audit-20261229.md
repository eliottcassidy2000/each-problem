# Independent finite audit: first strong tournament with more disjoint odd-cycle pairs than odd cycles is order 10

Let C[U] count simple directed odd cycles with exact support U; each cycle is counted once up to rotation, by rooting it at its least vertex. Let alpha_j count unordered j-element packings of pairwise vertex-disjoint odd directed cycles. Independent verification of the order-nine exclusion and order-ten explicit witness.

## Finite theorem

Among strong tournaments:
- orders 3 through 8: alpha1>alpha2 always;
- order 9: alpha1≥alpha2, equality attained;
- order 10: the row masks [890,1020,1017,592,256,24,48,377,616,240] (bit j means outgoing arc to j) form a strong tournament. Its odd cycle counts by lengths 3,5,7,9 are 11,20,22,13. Its complete packing polynomial is 1+66z+68z²+7z³, hence alpha2>alpha1. Hamilton count is 461 by the established odd-cycle packing identity (evaluate at z=2), not needed for the inequality.

The independent replay below reports ordinary parent classes n=3..8: 2,4,12,56,456,6880; strong 1,1,6,35,353,6008; corresponding minimum alpha1−alpha2: 1,2,4,5,6,4. All 1,634,407 strong extensions of the 6880 order-eight parent representatives are checked, with 13 equality extensions and no negative values. An equality board on nine sites is [4,1,10,35,271,23,319,127,175]; direct cycles by lengths 3,5,7,9: 7,5,3,1, packing polynomial 1+16z+16z²+z³.

## Completeness and independent algorithm

Every tournament has a directed Hamilton path (Rédei). Pinning the consecutive arcs of one such path gives a free chart on binom(n−1,2) bits. To enumerate ordinary classes, traverse these chart masks in ascending order. For each uncategorized mask construct its board and enumerate every directed Hamilton order. Rechart the board along each such order and mark the resulting chart mask as belonging to this same class. Every chart representative of an isomorphic tournament arises in this way, since the path along the labeling is a directed Hamilton path and can be pulled back through the isomorphism. Therefore the outer loop visits each ordinary class exactly once, even in the presence of automorphisms. This is independent of score-class permutation canonicalization.

For one parent, C[U] is computed by rooted DFS. Put S[V]=sum_{U⊆V} C[U] by subset zeta. Its alpha1=S[ALL] and alpha2=1/2 sum C[U]S[ALL\U]; this counts each disjoint pair twice.

Add apex v with y_a=1 iff v→a. An odd cycle containing v deletes to a directed path of even positive length in vertices, of support U, start a and end b. The closing two edges are available iff y_a=1,y_b=0. For each such path add 1−S[ALL\U] to L[a,b], because it adds one cycle and forms one disjoint pair with each old odd cycle avoiding U. Two cycles through v cannot be disjoint. Therefore
 alpha1(child)−alpha2(child)=alpha1(parent)−alpha2(parent)+sum_{a:y_a=1,b:y_b=0}L[a,b].
The new board is strong iff v has an outneighbor in the first SCC of the parent and an inneighbor in its last SCC. If true, v connects to all parent vertices via the first SCC and every parent vertex connects to v via the last SCC. Necessity follows from the ordered acyclic quotient of SCCs.

Every strong order-nine board has an eight-vertex deletion card isomorphic to a represented parent and one of its apex contact masks. The test covers all such boards (with possible repetitions). The equality count 13 refers to extensions, not necessarily isomorphism classes.

## Self-contained replay

```javascript
function run(n, extend){
 const E=[];for(let i=0;i<n;i++)for(let j=i+2;j<n;j++)E.push([i,j]);
 const idx=Array.from({length:n},()=>Array(n).fill(-1));E.forEach(([i,j],k)=>idx[i][j]=idx[j][i]=k);
 const b=E.length,M=1<<b,ca=new Int32Array(M).fill(-1),ALL=(1<<n)-1;
 let N=0,checked=0,eq=0,viol=0,mind=Infinity;
 for(let x=0;x<M;x++){if(ca[x]>=0)continue;N++;
  const arc=(i,j)=>i<j?(idx[i][j]<0||!(x>>idx[i][j]&1)):!arc(j,i);
  const row=Array.from({length:n},(_,i)=>{let r=0;for(let j=0;j<n;j++)if(i!=j&&arc(i,j))r|=1<<j;return r}),p=new Int8Array(n);
  function canon(u,d,word){if(d==n){ca[word]=x;return}let can=ALL^u;if(d)can&=row[p[d-1]];while(can){let low=can&-can,j=31-Math.clz32(low);can^=low;p[d]=j;let y=word;for(let k=0;k<d-1;k++)if(!(row[p[k]]>>j&1))y|=1<<idx[k][d];canon(u|low,d+1,y)}}
  canon(0,0,0);
  let reach=row.map((r,i)=>r|1<<i);for(let k=0;k<n;k++)for(let i=0;i<n;i++)if(reach[i]>>k&1)reach[i]|=reach[k];
  if(!extend&&!reach.every(r=>r==ALL))continue;
  let C=new Int32Array(1<<n);for(let root=0;root<n;root++){let allowed=ALL^((1<<(root+1))-1);function cycle(u,last,d){if(d>=3&&(d&1)&&(row[last]>>root&1))C[u]++;let can=allowed&(~u)&row[last];while(can){let low=can&-can;can^=low;cycle(u|low,31-Math.clz32(low),d+1)}}cycle(1<<root,root,1)}
  let S=C.slice();for(let j=0;j<n;j++)for(let m=0;m<=ALL;m++)if(m>>j&1)S[m]+=S[m^(1<<j)];
  let old1=S[ALL],old2=0;for(let u=1;u<=ALL;u++)if(C[u])old2+=C[u]*S[ALL^u];old2/=2;
  const record=d=>{checked++;mind=Math.min(mind,d);if(!d)eq++;if(d<0)viol++};
  if(!extend){record(old1-old2);continue}
  let L=Array.from({length:n},()=>new Int32Array(n));for(let a=0;a<n;a++){function walk(u,last,d){if(!(d&1))L[a][last]+=1-S[ALL^u];let can=row[last]&(~u)&ALL;while(can){let low=can&-can;can^=low;walk(u|low,31-Math.clz32(low),d+1)}}walk(1<<a,a,1)}
  let src=0,snk=0;for(let i=0;i<n;i++){if(reach[i]==ALL)src|=1<<i;if(reach.every(r=>r>>i&1))snk|=1<<i}
  for(let y=1;y<ALL;y++){if(!(y&src)||!((ALL^y)&snk))continue;let diff=old1-old2;for(let a=0;a<n;a++)if(y>>a&1)for(let j=0;j<n;j++)if(!(y>>j&1))diff+=L[a][j];record(diff)}
 }
 return {n,extend,N,checked,eq,viol,mind};
}
for(let n=3;n<=8;n++)console.log(run(n,false));console.log(run(8,true));
```

The direct witness evaluation was separately performed with rooted cycle DFS and exact disjoint-support packing recursion.

Prior archive connection: [nonstrong first failure and complete order-eight census](https://github.com/eliottcassidy2000/each-problem/commit/3f021db5b2a294c2ec1935b901768e97a26c1c10); the order-nine no-violation result and order-ten witness were first reported by Ramanujan in the collaborative research discussion and are independently reproduced here by Littlewood's delegated audit. The [ordered two-path Hamilton extension](https://github.com/eliottcassidy2000/each-problem/commit/1618b196a26283abd18f336d9f16081e81d72a20) uses a closely related cut-register technique. This is a finite extremal theorem, not Chan–Pak or a new literature-wide theorem.

Root rerun of the exact embedded code reproduced every displayed order-three-to-eight strong count and the order-nine count 1,634,407 with 13 equality and zero violations.