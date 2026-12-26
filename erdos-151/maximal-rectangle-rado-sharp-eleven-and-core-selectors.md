# Erdős #151 rectangular banks: actual maximality moves the first Hall deficit from nine to eleven

This addresses the [rank-nine rectangle repair](https://github.com/eliottcassidy2000/each-problem/commit/202393ebad4f1575bdb7117a2ed1b48b307a44ed) and its [short singleton proof](https://github.com/eliottcassidy2000/each-problem/commit/2303847d233b66164e86fcbcee15b8f458caa705). Both describe literal incidence within an abstract rectangle bank. Requiring the four-vertex donors to be **actual maximal cliques** eliminates the rank-nine obstruction, even in the presence of arbitrary exterior cliques. In the same two-receiver model the graphic Hall bound holds through ten. It first fails at eleven, with a repeatable finite characterization below.

## Maximality, not a private-cell repair

Fix disjoint cliques A,B in an arbitrary graph. Suppose k actual maximal four-cliques each consist of an offered pair in A and one in B, no repetitions on either shore. Work with the active supports of those pairs. If x has offered degree d on A, it sees at least the least s with binom(s,2)>=d vertices of the active opposite shore: its d distinct image pairs all lie there. For a nominated edge xy on A, the common opposite neighborhood must be exactly its offered pair, or the four-clique extends. No exterior edge can undo such an extension.

For k<=8, the usual half-size graphic rank on each side gives Rado for all subsets. If nine is a deficit, both sides have rank four, so both offered graphs are K5 minus an edge. Its three degree-four vertices each see at least four of the five active opposite vertices. Thus every nominated edge among those three has at least three common opposite neighbors. Its donor is not maximal. Moreover **every cross cell from any nominated rectangle has an exterior owner** in this nine-rectangle configuration: each endpoint sees at least three vertices of the opposite shore, and a clique consisting of one endpoint and those three cannot be contained in a donor of type 2+2. Hence a unit rectangle cell could never have been a private pair in any realization of this extremal graph with nine maximal donors.

For k=10 a deficit forces ranks (4,4) or (4,5), up to exchanging shores. On the rank-four side all ten edges form K5. If the other active support has size <=6, each of the five vertices sees at least four vertices there. On five opposite vertices its pair intersects in >=3, impossible. On six, maximality forces every neighborhood to have exactly four vertices and every two complements (two-element sets) to be disjoint, impossible for five complements. Otherwise rank five with ten edges can only split as a rank-four component plus a single edge, with nine edges in that component. On the K5 shore take the three vertices not in the preimage of the single isolated edge. Each sees at least four of the five vertices in the other component; an edge between two of those three again extends its donor. Thus the actual two-receiver Rado condition holds throughout k<=10. This is an assignment theorem for usable receiver pairs; exterior marks still need separate compatibility in a full selector.

More generally, a bank closed under all mixed maximal cliques and containing only donors of type 2+2 necessarily has cross graph a disjoint union of K2,2's and isolated vertices: each row has at most two opposite neighbors, otherwise a clique of type 1+3 forces an exterior maximal clique. A row occurring in two distinct donor rectangles would have at least three opposite neighbors. The analogous column statement completes the characterization. In particular the closed-bank hypothesis is much stronger than what the numerical Hall carrier alone suggests.

## The sharp first obstruction at eleven

At k=11 a deficit forces both ranks five. Any split rank-five offered graph must be K5 plus an isolated edge, since other rank splits cannot have eleven edges. Restricting its K5 ten edges then contradicts the result just proved. Thus both offered graphs are connected on six active vertices, each K6 minus four edges. There are nine isomorphism types. Use canonical missing-edge masks (lexicographic edge order, zero-based bits). Testing all 45 unordered type pairs, only these rows permit all eleven donors to remain maximal in their physical union:
```
missing types   labelled pairings   distinct union cross graphs
39,39                   16                      16
39,616                  24                      24
102,102                 32                      32
```
The search has 869,780 recursive nodes: at each step discard the entire branch if a rectangle is already extendable in the current union. It is safe because future edges cannot make an extendable clique maximal. The initial menu also checks the elementary necessary common-neighbor bound using offered degrees.

In every one of these 72 realizations no extra cross edge among the active twelve can be added without extending a named donor or receiver. Single-edge checks suffice by monotonicity. Each induced twelve-vertex core has a triangle-free selector hitting *all* its maximal cliques, including the forced mixed cliques outside the nominated bank. For the three type pairs the numbers of maximal cliques are 26,26,25. As a small literal witness, the (102,102) graph has adjacency masks
```
[1278,2301,1851,2871,3439,3743,3987,3939,3804,3564,3061,2042]
```
and a triangle-free hitting edge list
```
[[0,1],[0,4],[0,7],[1,5],[1,6],[2,3],[2,4],[2,9],[3,5],[3,8],[4,5],[4,6],[5,7],[6,7]]
```
in vertex order 0..11. The eleven usable donor pairs cannot be assigned to two forests on their nominated edges (rank 5+5), so the improved ten-donor Rado threshold is sharp. The positive selector for the twelve-vertex induced cores does not imply a selector extending to arbitrary external vertices. Neither the unrestricted conjecture nor a general optimal-clique-transversal theorem is claimed.

## Exact replay

```js

function select(rows){
 const n=rows.length,N=2*n,full=(1<<N)-1,L=(1<<n)-1;
 const A=Array.from({length:N},(_,i)=>(i<n?L:full^L)^(1<<i));
 for(let i=0;i<n;i++)for(let j=0;j<n;j++)if(rows[i]>>j&1)A[i]|=1<<(n+j),A[n+j]|=1<<i;
 const cl=[];for(let m=1;m<=full;m++){
  let common=full,good=true;
  for(let i=0;i<N;i++)if(m>>i&1){if(((m^(1<<i))&A[i])!==(m^(1<<i))){good=false;break;}common&=A[i];}
  if(good&&!common)cl.push(m);
 }
 const pairs=cl.map(m=>{let z=[];for(let i=0;i<N;i++)for(let j=i+1;j<N;j++)if((m>>i&1)&&(m>>j&1))z.push([i,j]);return z;});
 let B=Array(N).fill(0),d=0;
 function rec(){d++;let p=null;for(let z of pairs){if(z.some(([i,j])=>B[i]>>j&1))continue;let a=z.filter(([i,j])=>!(B[i]&B[j]));if(!a.length)return false;if(!p||a.length<p.length)p=a;}
 if(!p)return true;for(let [i,j] of p){B[i]|=1<<j;B[j]|=1<<i;if(rec())return true;B[i]^=1<<j;B[j]^=1<<i;}return false;}
 let yes=rec(),out=[];for(let i=0;i<N;i++)for(let j=i+1;j<N;j++)if(B[i]>>j&1)out.push([i,j]);
 return {yes,d,cl:cl.length,shores:cl.includes(L)&&cl.includes(full^L),out};
}
function cores(){

const n=6,E=[];for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)E.push([i,j]);
const P=a=>a.length?a.flatMap((x,i)=>P(a.filter((_,j)=>i!==j)).map(y=>[x,...y])):[[]],Ps=P([0,1,2,3,4,5]);
const tr=Ps.map(p=>E.map(([a,b])=>E.findIndex(([x,y])=>x===Math.min(p[a],p[b])&&y===Math.max(p[a],p[b]))));
const hi=new Map();
for(let x=0;x<1<<15;x++){
 if(x.toString(2).replace(/0/g,"").length!==4)continue;
 let masks=tr.map(t=>t.reduce((a,j,i)=>a|((x>>i&1)<<j),0));
 if(x===Math.min(...masks))hi.set(x,E.filter((_,i)=>!(x>>i&1)));
}
let all=0,max=0,best=null,table={},allHits={};
for(const [a,A] of hi)for(const [b,B] of hi){if(a>b)continue;
 let R=Array(n).fill(0),C=Array(n).fill(0),pair=[],N=0,hit=null;
 const deg=(V,i)=>V.filter(([x,y])=>x===i||y===i).length;
 const ta=x=>x<=1?2:x<=3?3:4;
 let L=A.map(([x,y],j)=>[j,...B.flatMap(([u,v],k)=>ta(deg(A,x))+ta(deg(A,y))<=n+2&&ta(deg(B,u))+ta(deg(B,v))<=n+2?[k]:[])])
     .sort((a,b)=>a.length-b.length||deg(A,A[b[0]][0])+deg(A,A[b[0]][1])-deg(A,A[a[0]][0])-deg(A,A[a[0]][1]));
 function search(k,mask){
  N++;
  if(k===11){hit=pair.map(x=>x.slice());let key=a+":"+b;allHits[key]??={n:0,rows:new Map()};allHits[key].n++;allHits[key].rows.set(R.join(","),hit);return false;}
  const [j,...menu]=L[k],[x,y]=A[j];
  for(const u of menu)if(!(mask>>u&1)){
   const [v,w]=B[u],xy=(1<<x)|(1<<y),vw=(1<<v)|(1<<w),old=[R[x],R[y],C[v],C[w]];
   R[x]|=vw;R[y]|=vw;C[v]|=xy;C[w]|=xy;pair.push([x,y,v,w]);
   let valid=true;
   for(const [p,q,s,t] of pair)if((R[p]&R[q])!==((1<<s)|(1<<t))||(C[s]&C[t])!==((1<<p)|(1<<q))){valid=false;break;}
   if(valid&&search(k+1,mask|1<<u))return true;
   pair.pop();[R[x],R[y],C[v],C[w]]=old;
  }
  return false;
 }
 search(0,0);all+=N;max=Math.max(max,N);table[a+":"+b]=N;
 if(hit){best={a,b,hit,domA:A,domB:B};}
}
return {shapes:[...hi.keys()],all,max,best,allHits:Object.fromEntries(Object.entries(allHits).map(([k,v])=>[k,{n:v.n,rows:[...v.rows.entries()]}]))};
}
const r=cores();
if(r.shapes.join()!=="15,39,45,60,102,106,120,616,657"||r.all!==869780)throw Error("census");
const expected={"39:39":[16,26],"39:616":[24,26],"102:102":[32,25]};
if(Object.keys(r.allHits).length!==3)throw Error("shapes");
function stillMax(R,hit){
 let C=Array(6).fill(0);for(let i=0;i<6;i++)for(let j=0;j<6;j++)if(R[i]>>j&1)C[j]|=1<<i;
 return !R.includes(63)&&!C.includes(63)&&hit.every(([a,b,c,d])=>(R[a]&R[b])===((1<<c)|(1<<d))&&(C[c]&C[d])===((1<<a)|(1<<b)));
}
for(const [k,[n,cl]] of Object.entries(expected)){
 let t=r.allHits[k];
 if(t.n!==n||t.rows.length!==n)throw Error("named orders");
 for(const [row,hit] of t.rows){
  let R=row.split(",").map(Number),z=select(R);
  if(!z.yes||!z.shores||z.cl!==cl||!stillMax(R,hit))throw Error("core");
  for(let i=0;i<6;i++)for(let j=0;j<6;j++)if(!(R[i]>>j&1)){
   let Q=R.slice();Q[i]|=1<<j;if(stillMax(Q,hit))throw Error("exterior edge");
  }
 }
}
```

The [maximality atlas](https://github.com/eliottcassidy2000/abstract-structures/commit/ed5f2dc416455dd5cbc6ad136f8431a2573be0f6) already uses an extending vertex to reject abstract forest demands; the new check carries it into degree-bounded receiver assignment and yields a sharp transition. Three archive lenses: [four common-neighbor exclusion in the poset chart](https://github.com/eliottcassidy2000/math/commit/c3d162dcc20ead5f3feca6278148d39ae0069b7d) motivates a physical small common-neighbor test; [unbounded books with bipartite co-occurrence](https://github.com/eliottcassidy2000/math/commit/bc767b14d93f414d1b49ca747e71f4145adb8df2) distinguishes number of occurrences from simultaneous feasibility; [Egyptian row mixing](https://github.com/eliottcassidy2000/math/commit/2f48a2073beb09c54e05f509e439451d89684822) keeps all rows on the same input, an analogue of asking every nominated rectangle to stay maximal in one graph.
