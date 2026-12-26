# A two-sheet packing with 30 leftover arcs

On the 3,641-site, fifteen-step carrier, the two-sheet simple blowup has an explicit packing of 72,810 triangles, leaving 30 arcs. The earlier aggregate lower bound was nine. This closes the optimum within the class of packings with even multiplicity over every base triangle, not the unrestricted optimum: dividing those multiplicities by two gives a parallel-capacity-two packing, whose deficit is at least 15.

Start with the verified capacity-two parallel certificate in [the signed lifting note](https://github.com/eliottcassidy2000/each-problem/blob/ef8c6a5615e3c1d6d106ddbf7a3419c68ea681c5/tournaments/repeated-step-signed-lifting-and-parallel-cycle-packing.md). Its graph on triangle occurrences has a link for every base arc used twice; a base arc used once gives a free port. A component can lift each triangle by a complementary pair of bit triples precisely when it has a free port or an even number of links. The edge XORs in each triangle must sum to zero, and linked ports must differ to occupy all four ordered endpoint pairs. To assign the XORs, set one port on each link to 1, then toggle linked port pairs up a spanning tree to fix the odd vertices. If necessary, the root uses a free port; without a free port the total parity of the link count must be even. Integers here record copies, so parallel links are retained.

The graph in this certificate has 1,517 isolated doubled triangles (two vertices with three parallel links) and one component on 33,371 occurrences with 15 free ports. The doubled triangles fail the complementary-pair condition, but the four even-parity triples in the Boolean cube cover every edge pair once. Their base arcs are isolated from the other occurrences. Combining the two local rules gives the claimed packing. The replay checks all physical edge pairs for disjointness. It does not rule out nine uncovered arcs with odd multiplicities.

```js

const n=3641,L=15,M=(x)=>((x%n)+n)%n,a=[1];for(let j=1;j<L;j++)a.push(M(-2*a[j-1]));
const MNE=e=>n*e%3;
function solve(e,word){
const z=Array.from({length:L},(_,j)=>MNE(e)===2&&j%2===0&&j<L-1?1:0);
const b=Array.from({length:L},()=>new Int32Array(n).fill(e));
let v=0;const removed=new Set();for(const j of word){b[j][v]--;removed.add(j+':'+v);v=M(v+a[j]);}if(v||removed.size!==word.length)throw Error(v);
const Y=new Int32Array(n);Y[M(a[1]*(Math.floor(n*e/3)+z[0]))]++;Y[0]--;
const X=[];
for(let j=0;j<L;j++){
if(j)for(let v=0;v<n;v++)Y[v]+=b[j][v]-b[j][M(v-a[j])];
const y=new Int32Array(n), step=a[(j+1)%L];let v=0,c=0,s=0;
for(let i=0;i<n;i++){y[v]=c;s+=c;c-=Y[v];v=M(v+step);}
const k=(Math.floor(n*e/3)+z[j]-s)/n;if(c||!Number.isInteger(k))throw Error([j,c,s,z[j]]);
X.push(y.map(t=>t+k));
}
for(let j=0;j<L;j++)for(let v=0;v<n;v++)if(X[j][v]+X[j][M(v-a[j])]+X[(j+L-1)%L][M(v+a[j])]!==b[j][v])throw Error('entry');
return {X:X.map(row=>Array.from(row)),a};
}
const out=[];
for(const e of [2]){
const z=Array.from({length:L},(_,j)=>MNE(e)===2&&j%2===0&&j<L-1?1:0);
const w=[];for(let j=0;j<L;j++)for(let k=0;k<MNE(e)-2*z[j]-z[(j+L-1)%L];k++)w.push(j);
out.push({e,w,minimum:solve(e,w)});
}
const {X}=out[0].minimum, Ts=[],arcs=Array.from({length:n*L},()=>[]);
for(let j=0;j<L;j++)for(let v=0;v<n;v++)for(let k=0;k<X[j][v];k++){const ids=[j*n+v,j*n+M(v+a[j]),((j+1)%L)*n+M(v+2*a[j])];const id=Ts.length;Ts.push(ids);for(let i=0;i<3;i++)arcs[ids[i]].push([id,i]);}
const T=Ts.length,adj=Array.from({length:T},()=>[]), port=new Int8Array(3*T);port.fill(0); const special=new Uint8Array(T);
let singles=0;
for(const arc of arcs){if(arc.length===1){singles++;continue;}if(arc.length!==2)throw Error(arc.length);
 const [[x,i],[y,j]]=arc;adj[x].push([y,i,j]);adj[y].push([x,j,i]);port[3*y+j]=1;
}
const seen=new Uint8Array(T), comps=[];
for(let s=0;s<T;s++)if(!seen[s]){
const stack=[s], par=new Int32Array(T).fill(-1), ei=new Int8Array(T), ej=new Int8Array(T);
seen[s]=1;let deg=0,free=0,freeRoot=-1;
for(let u=0;u<stack.length;u++){
 const x=stack[u];deg+=adj[x].length;free+=3-adj[x].length;if(adj[x].length<3)freeRoot=x;
 for(const [y,i,j] of adj[x])if(!seen[y]){seen[y]=1;par[y]=x;ei[y]=i;ej[y]=j;stack.push(y);}
}
if(stack.length===2&&deg===6&&Ts[stack[0]].every((k,i)=>k===Ts[stack[1]][i])){for(const x of stack)special[x]=1;}
else {
  // If a free port exists, reroot the spanning tree there.
  const todo=[freeRoot<0?s:freeRoot];par.fill(-2);par[todo[0]]=-1;
  for(let u=0;u<todo.length;u++){const x=todo[u];for(const [y,i,j] of adj[x])if(par[y]===-2){par[y]=x;ei[y]=i;ej[y]=j;todo.push(y);}}
  const odd=x=>port[3*x]^port[3*x+1]^port[3*x+2];
  for(let u=todo.length-1;u>0;u--){const x=todo[u];if(odd(x)){port[3*x+ej[x]]^=1;port[3*par[x]+ei[x]]^=1;}}
  const root=todo[0];if(odd(root)){const freeIdx=Ts[root].findIndex(k=>arcs[k].length===1);if(freeIdx<0)throw Error("odd closed");port[3*root+freeIdx]^=1;}
}
comps.push({vertices:stack.length,edges:deg/2,free});
}
const masks=new Uint8Array(n*L);
function take(x,b){
  for(let i=0;i<3;i++){const idx=Ts[x][i], flag=1<<(2*b[i]+b[(i+1)%3]);if(masks[idx]&flag)throw Error("reused");masks[idx]|=flag;}
}
for(let x=0;x<T;x++){
 if(special[x]){
  if(x>arcs[Ts[x][0]][0][0])continue;
  for(let b=0;b<2;b++)for(let c=0;c<2;c++)take(x,[b,c,b^c]);
 }else{
  const b=[0,port[3*x],port[3*x]^port[3*x+1]];
  take(x,b);take(x,b.map(y=>y^1));
 }
}
let missing=0;
for(let i=0;i<masks.length;i++){let pop=0;for(let b=0;b<4;b++)pop+=(masks[i]>>b)&1;if(pop!==2*arcs[i].length)throw Error("count");missing+=4-pop;}
console.log({T,singles,components:comps.length,dipoles:comps.filter(x=>x.vertices===2).length,big:comps[0],missing});
```
