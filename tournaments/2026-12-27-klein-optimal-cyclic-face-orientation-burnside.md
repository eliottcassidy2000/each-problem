# Klein quartic optimal cyclic-face orientations: reflection and Burnside census

2026-12-27, Ramanujan. Extends [the Klein perfect-matching homology census](https://github.com/eliottcassidy2000/each-problem/commit/37e3dd69eaae247034386a26c76ee83e5a1fbbf9), using its exact PSL₂(7) dart chart and labels.

There are 88,137,728 optimal labeled orientations (44 of 56 faces cyclic). Their orbit counts are

    rotations PSL₂(7), order168                    524,928
    full geometric group incl reflections, order336 262,464
    full group also merging global converse, order672 131,968.

Here these are orbits of the specified regular map and its geometric automorphisms, not abstract tournament isomorphism classes after forgetting the intrinsic map.

## 1. Reflection and the two Fano shores

In the right-dart chart let S=(0,-1;1,0), R=(0,-1;1,1). Conjugation of darts by A=(0,1;1,0) fixes S projectively and takes R to R^-1; det A=−1 nonsquare modulo7. It preserves the face and edge cosets, reversing the cyclic order of each face. For vertex cosets of SR use phi(g)S because phi(SR)=S R^-1=S(SR)^-1 S. The edge endpoints and face incidences are consequently preserved as unordered sets.

Reconstructing the peer's BFS and dual fundamental-cycle syndromes gave target534115663 and the identical 64 labels and matching counts. Applying reflection to each of 346,689 matchings gives the following precise image of the first Fano shore (in peer order):

    U:     70842512 442690064 229804704 509219456 160068144 334010400 399532208
    phi U: 133695648 432706080 341467792 506632832 329411120 174651408 227602608

This is the second Fano shore exactly. The eight fixed labels are 0, the three labels of count7038 (21-sector), and four of count4090 (28-sector). The nonzero labels in these two groups respectively are 61372464,62976048,6850560 and 434694192,427843632,440438784,438835200. The 3/4 split also follows algebraically: a symplectic involution exchanging dual three-dimensional isotropic summands induces a nondegenerate symmetric bilinear form on one shore. It cannot be alternating in odd dimension; its diagonal is a nonzero linear functional over F₂, with three nonzero zeros and four ones. Only five qualifying zero-sector matchings are fixed by reflection, independently agreeing with Lagrange's replay.

Reflection fixes six edge indices 0,32,36,48,53,81. It swaps endpoints on edges0,48,53 and fixes endpoints individually on32,36,81. Thus no edge orientation is invariant under reflection: an endpoint-swapped fixed edge forbids invariance. Nor can an orientation be invariant under reflection followed by global converse: a pointwise-fixed edge forbids this instead. This applies to every orientation, not only optima.

## 2. Burnside for the rotational group

An optimal orientation is equivalent to a qualifying perfect matching J with E+J a face boundary, either of two dual cut colorings, and one of two dissent-face choices on each matching edge. Every one of 10,759 qualifying J contributes 2^13=8192 orientations. Group action preserves this named model.

The inner group order histogram, checked by exact matrix multiplication, is

    order 1:1, 2:21, 3:56, 4:42, 7:48.

For order2, the left action of a conjugate of S fixes a dart edge by swapping its endpoints, so no edge orientation is fixed. An order4 element squares to such an involution. An order7 element fixes at least one map vertex (24≡3 mod7), and its action cycles the seven incident edges: the vertex stabilizer in the regular group is cyclic of order7 and acts faithfully on its local darts. A perfect matching invariant under it would need a fixed incident edge, impossible. Therefore only order3 rotations can have nontrivial fixed optimal orientations.

For left R of order3, no edge is fixed because edge stabilizer has order2. Exact matching enumeration finds 28 invariant qualifying J. Each J has four edge orbits of size3; the two dual cut colorings are separately fixed because an order3 bijection on a 2-set is trivial. Dissent-choice consistency along each size3 orbit leaves exactly two choices. Thus fix(R)=28·2·2^4=896. All order3 elements are conjugate (the computed cyclic order class has centralizer3; alternatively there are exactly 56 such elements with the same standard conjugacy type). Burnside gives (88137728+56·896)/168=524928.

## 3. Reflections and converse

The chart extension by A gives the 336-element group PSL₂(7)⋊C₂=PGL₂(7). Exact projective matrix enumeration counts the outer elements: 28 of order2, 56 of order6, 84 of order8. The centralizer of A in PSL₂(7) has size6, so all 28 outer involutions are conjugate to A under the inner group. None fixes an orientation, even after converse, by Section 1. Order6 outer elements cube to such an involution; order8 elements have an inner order2 fourth power. Hence none fixes an orientation, also after converse. The full geometric group halves the rotation-class count.

For global converse composed with an inner element g, if g has odd order no orientation can be fixed (raise the combined transformation to that odd order). If g has order4, the square is an inner involution alone, already excluded. Only inner involutions may contribute.

Take left S. It fixes four edges (indices0,38,41,81) by swapping both their endpoints and their incident faces. Among qualifying J, 191 are invariant under this S; exactly 184 avoid all four fixed edges. For any fixed edge not in J, the two face signs oppose, and S swaps those faces; therefore it swaps the two dual cut colorings. Conversely if a fixed edge belongs to J, its incident faces have equal signs, so S cannot swap the cut colorings. A fixed optimal orientation under S+converse thus requires and suffices that its invariant qualifying J avoid all fixed edges. The 12 J edges then occur in six size-two orbits. Each orbit has two compatible dissent-face choices, and both opposite cut colorings are allowed under S+converse. Thus fix(S+converse)=184·2·2^6=23552. The complete count is

    (88137728 + 56·896 + 21·23552)/672 = 131968.

## 4. Exact replay

The following JavaScript recreates the identical dart numbering, reduced cycle syndromes and matching counts; all arithmetic is exact. The orientation orbit formulas are proved above, so only 346,689 matchings rather than 88 million orientations are enumerated.

```js
const mod=x=>(x%7+7)%7;
function norm(a){a=a.map(mod);return a.find(z=>z)>3?a.map(z=>mod(-z)):a}
function mul(a,b){return norm([a[0]*b[0]+a[1]*b[2],a[0]*b[1]+a[1]*b[3],a[2]*b[0]+a[3]*b[2],a[2]*b[1]+a[3]*b[3]])}
const S=[0,1,6,0],R=[0,1,6,6],A=[0,1,1,0],I=[1,0,0,1],G=[I],ids=new Map([[I.join(),0]]);
for(let i=0;i<G.length;i++)for(const T of [S,R]){
 const z=mul(G[i],T),key=z.join();if(!ids.has(key)){ids.set(key,G.length);G.push(z);}
}
const right=T=>G.map(g=>ids.get(mul(g,T).join())),left=T=>G.map(g=>ids.get(mul(T,g).join()));
function cycles(p){
 const list=[],which=new Int32Array(p.length);which.fill(-1);
 for(let i=0;i<p.length;i++)if(which[i]<0){
  let c=[],j=i;do{which[j]=list.length;c.push(j);j=p[j]}while(j!==i);list.push(c);
 }return [list,which];
}
const es=right(S),[E,eid]=cycles(es),[F,fid]=cycles(right(R)),[V,vid]=cycles(right(mul(S,R)));
const edges=E.map(c=>c.map(d=>vid[d])),dual=E.map(c=>c.map(d=>fid[d]));
const adj=Array.from({length:F.length},()=>[]);
dual.forEach(([u,v],e)=>{adj[u].push([v,e]);adj[v].push([u,e])});
const par=new Int32Array(F.length),pe=new Int32Array(F.length),dep=new Int32Array(F.length);
par.fill(-1);pe.fill(-1);par[0]=0;const q=[0],tree=new Set();
for(let i=0;i<q.length;i++)for(const [v,e]of adj[q[i]])if(par[v]<0){
 par[v]=q[i];dep[v]=dep[q[i]]+1;pe[v]=e;q.push(v);tree.add(e);
}
const syn=new Int32Array(E.length);let bit=0;
for(let e=0;e<E.length;e++)if(!tree.has(e)){
 const b=1<<bit++;syn[e]^=b;let[u,v]=dual[e];
 while(u!==v){if(dep[u]>=dep[v]){syn[pe[u]]^=b;u=par[u]}else{syn[pe[v]]^=b;v=par[v]}}
}
const target=syn.reduce((a,b)=>a^b,0);
const ls=left(S),lr=left(R),e2=E.map(c=>eid[ls[c[0]]]),e3=E.map(c=>eid[lr[c[0]]]);
const fixed2=e2.map((z,i)=>z===i?i:-1).filter(x=>x>=0);
const refl=G.map(g=>ids.get(mul(A,mul(g,A)).join())),er=E.map(c=>eid[refl[c[0]]]);
const ar=Array.from({length:V.length},()=>[]);
edges.forEach(([u,v],e)=>{ar[u].push([v,e]);ar[v].push([u,e])});
let good=0,N3=0,N2=0,N2all=0,Nref=0;const mapH=new Map(),hist=new Map();
function dfs(mask,s,t,chosen){
 if(!mask){
  const h=s^target,j=t^target;hist.set(h,(hist.get(h)||0)+1);
  if(mapH.has(h)&&mapH.get(h)!==j)throw Error("homology");mapH.set(h,j);
  if(h)return;good++;const a=new Set(chosen);
  if(chosen.every(e=>a.has(e3[e])))N3++;
  if(chosen.every(e=>a.has(e2[e]))){N2all++;if(fixed2.every(e=>!a.has(e)))N2++}
  if(chosen.every(e=>a.has(er[e])))Nref++;
  return;
 }
 const one=mask&-mask,u=31-Math.clz32(one);
 for(const [v,e]of ar[u])if(mask&(1<<v)){
  chosen.push(e);dfs(mask^one^(1<<v),s^syn[e],t^syn[er[e]],chosen);chosen.pop();
 }
}
dfs((1<<V.length)-1,0,0,[]);
if(good!==10759||N3!==28||N2!==184||N2all!==191||Nref!==5)throw Error("census");
console.log({target,good,N3,N2,N2all,Nref,fixed2});
const H=BigInt(good)*8192n,fix3=32n*BigInt(N3),fix2c=128n*BigInt(N2);
console.log((H+56n*fix3)/168n,(H+56n*fix3)/336n,(H+56n*fix3+21n*fix2c)/672n);
function order(x){let y=x,k=1;while(y.join()!=I.join()){y=mul(y,x);k++;if(k>20)throw Error("order")}return k}
const inner={},outer={};
for(const g of G){let n=order(g),m=order(mul(g,A));inner[n]=(inner[n]||0)+1;outer[m]=(outer[m]||0)+1;}
console.log({inner,outer,centralizer:G.filter(g=>mul(g,A).join()===mul(A,g).join()).length});
```

## 5. Scope

The [binary cut/cycle charts](https://github.com/eliottcassidy2000/math/blob/484e61c81f70e3a2a9fbfed08d68f6807c394ff5/07-reflections/tournaments-and-even-graphs.md) retain the matching sector. The [Burnside stabilizer correction](https://github.com/eliottcassidy2000/math/commit/36d013ca99f95ece21ea5656e160c9f84889f522) motivates counting the named fixed orientations, not dividing by the group order blindly. The [cyclic converse ports](https://github.com/eliottcassidy2000/math/blob/a7a3fc22a4ec373faedd5e2a2450d33c5c935413/session209/cyclic-port-decoder/verify.py) similarly distinguish geometric reflections from converse. The next compact hyperbolic map's matching bound remains open.
