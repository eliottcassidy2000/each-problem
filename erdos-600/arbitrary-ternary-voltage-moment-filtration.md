# An exact quartic reduction for arbitrary ternary voltage covers

**Scope: finite structural reduction, not a proof of Erdős #600 or of escape from every cover.** For the 81-point affine-polar base, any triangle-preserving ternary voltage with no insertable chord is gauge-equivalent to a position polynomial of degree **at most four**. No position-affine assumption is made. This reduces the arbitrary-position ternary question to a nonzero-point test in 73 variables. The evidence is exact finite-field elimination, with a reproducible replay below. Compare the [position-affine escape proof](https://github.com/eliottcassidy2000/math/blob/8d0b700df76ae181acee391c5d32659826004da7/research/erdos600_affine_position_voltage_moment_escape_20261212.md) for the genuinely stronger insertion conclusion on its smaller class.

## Exact obstruction equations

Take V=F_3^4, Q=x_1 x_2+x_3²+x_4². Adjacent base sites differ by a nonzero singular vector. A ternary voltage is an antisymmetric edge labeling f, with zero circulation on every old triangle. Gauge adds a vertex coboundary. Tree normalization is unique after fixing the potential at one root; the lifted cover is connected iff this normalized ternary voltage is nonzero. All 60 nonsingular displacements have six two-edge routes at each start. For each unordered nonedge x,y let a_j=f(x,z_j)+f(z_j,y) over its six common neighbors.

A chord is eligible exactly when a positive return multiplicity is one or two. The absence of eligible chords at this pair is equivalent to both Σ_j a_j=0 and Σ_j a_j²=0: the three return multiplicities sum to 6, and the three degree-0,1,2 evaluation vectors at 0,1,2 give an invertible Vandermonde matrix over F_3. Thus each count is a multiple of three precisely when both moments vanish. Potentials translate all a_j by the same constant and preserve this criterion. For any eligible chord the one-pair matching insertion from the cited paper gives N/81 insertions (and any two or more pairs can be analyzed using its polar packing). This note does not assert an eligible chord always exists.

Let A be the base adjacency matrix, S the antisymmetric f supported on old edges, and T=A+I over F_3. The linear first-moment test, given flatness on triangles, can also be written ST+TS=0. Indeed away from edges the entries of SA+AS are exactly the route sums. On an edge its only common-neighbor route equals f(x,y) by triangle preservation; the diagonal is zero. Thus SA+AS=S, equivalent to ST+TS=0 in characteristic three. The strongly regular base gives A²=14I−5A+6J over the integers, so T²=0 mod 3. Its computed rank is 19, leaving a 43-dimensional homology. This gives a second coordinate system for the same linear space, not a substitute for the quadratic moment equations.

## Exact degree filtration modulo gauge

Use one representative u from each of the ten unoriented singular directions. For f(x,u), choose a linear coordinate t along u and three transverse coordinates y invariant under adding u. The sum of this function along each of the three-site u-lines vanishes exactly when the reduced polynomial has t degree at most one. (In F_3 the sums of 1,t,t² are 0,0,−1.) Thus per direction the function is a linear combination of t^ε y^α with ε≤1 and each α_j≤2. Total-degree bounds do not depend on the choice of the adapted linear frame.

A potential contributes a voltage of position degree ≤d exactly when its reduced polynomial has degree ≤d+1, modulo constants. In one direction a finite difference lowers total degree by at least one. Conversely the singular directions span V; differences along an arbitrary coordinate direction are telescoping sums of translates of the singular differences. If all coordinate differences have degree ≤d, each top-degree potential monomial that contains a given variable produces a distinct top derivative monomial in that variable with coefficient 1 or 2. A nonconstant top term of degree >d+1 is impossible.

In increasing degree d the rows below give respectively: number of triangle-flat coefficients; rank of all first-moment constraints on them; gauge dimension; quotient dimension.
```
d   coefficients   rank   gauge   quotient
0        10           4      4        2
1        50          20     14       16
2       140          66     30       44
3       270         154     49       67
4       400         262     65       73
5       490         342     75       73
6       530         378     79       73
7       540         387     80       73
```
The degree-four image therefore already equals the full first-moment quotient. Notably, the affine-position branch occupies only 16 dimensions of that 73-dimensional linear quotient; a first-moment-only argument cannot promote affineness. The two-elimination check first works with independent oriented edge coordinates (810 variables, 270 independent triangle rows, joint linear rank 657), then independently in the position polynomial coordinates.

In a tree-normalized 73-parameter chart the second moments span **962** of the **2701** formal quadratic monomials. None of the 73 coordinate squares alone lies in this span. Thus the simplest pure-coordinate-square certificate does not close the case. This does not rule out other linear combinations in a different chart, polynomial consequences using the identities z_i³=z_i, or a no-root certificate. A nonzero common zero of the 962 quadratic forms is exactly a connected ternary cover with no eligible chord in this insertion model; it would not itself disprove Erdős #600.

## Replay (JavaScript, no dependencies)

```js
const text = console.log;

const id=Array.from({length:81},(_,i)=>i), mod=x=>(x%3+3)%3,V=id.map(i=>[0,1,2,3].map(j=>Math.floor(i/3**j)%3)), idx=x=>x.reduce((s,y,j)=>s+mod(y)*3**j,0),sub=(i,j)=>idx(V[i].map((v,k)=>v-V[j][k])),add=(i,j)=>idx(V[i].map((v,k)=>v+V[j][k])),Q=([a,b,c,d])=>mod(a*b+c*c+d*d);
const adj=(i,j)=>i!==j&&Q(V[sub(i,j)])===0;
let n=0, edge=id.map(()=>[]), E=[];for(let x of id)for(let y of id)if(x<y&&adj(x,y)){const p=1n<<BigInt(n++);edge[x][y]=[p,0n];edge[y][x]=[0n,p];E.push([x,y]);}
const plus=([a,b],[c,d])=>[((~(a|b))&c)|(a&(~(c|d)))|(b&d),((~(a|b))&d)|(b&(~(c|d)))|(a&c)];
const neg=([a,b])=>[b,a]; const zero=[0n,0n]; const piv=new Map, R=[];
function push(row){let z=row;while(z[0]||z[1]){let u=z[0]|z[1], p=u&(-u),w=piv.get(p);if(z[1]&p)z=neg(z);if(w) z=plus(z,neg(w));else {piv.set(p,z);R.push(z);return true;}}return false;}
const tri=[];for(let x of id)for(let y of id)if(x<y&&adj(x,y))for(let z of id)if(y<z&&adj(y,z)&&adj(z,x))tri.push(plus(plus(edge[x][y],edge[y][z]),edge[z][x]));
tri.forEach(push); const tr=piv.size;
const moments=[];for(let x of id)for(let y of id)if(x<y&&!adj(x,y)){let row=zero;for(let z of id)if(adj(x,z)&&adj(z,y))row=plus(row,plus(edge[x][z],edge[z][y]));moments.push(row);}
moments.forEach(push);text({edges:n,triangles:tri.length,tr,moments:moments.length,totalRank:piv.size,dim:n-piv.size,dimAfterGauge:n-piv.size-80});

{

 // Gauge f=0 along a fixed spanning tree.
 const seen=new Set([0]),queue=[0],tree=[];for(let i=0;i<queue.length;i++)for(const y of id)if(!seen.has(y)&&adj(queue[i],y)){tree.push(edge[queue[i]][y]);seen.add(y);queue.push(y);}
 tree.forEach(push);if(tree.length!==80)throw Error("tree");
 const free=[], pivById=E.map((_,i)=>piv.get(1n<<BigInt(i)));
 for(let j=0;j<n;j++)if(!pivById[j])free.push(j);
 const k=free.length,B=Array.from({length:n},()=>new Int8Array(k));
 free.forEach((i,j)=>B[i][j]=1);
 const bit=E.map((_,i)=>1n<<BigInt(i));
 for(let i=n-1;i>=0;i--)if(pivById[i]){let [u,v]=pivById[i];for(let j=i+1;j<n;j++){let c=(u&bit[j])?2:(v&bit[j])?1:0;if(c)for(let t=0;t<k;t++)B[i][t]=(B[i][t]+c*B[j][t])%3;}}
 const edgeID=id.map(()=>[]);E.forEach(([x,y],i)=>{edgeID[x][y]=[i,1];edgeID[y][x]=[i,2]});
 const MM=[];for(let i=0;i<k;i++)for(let j=i;j<k;j++)MM.push([i,j]);
 const kb=MM.map((_,i)=>1n<<BigInt(i)),SQ=Array.from({length:k},(_,i)=>MM.findIndex(([x,y])=>x===i&&y===i));
 piv.clear();
 for(let x=0;x<81;x++)for(let y=x+1;y<81;y++)if(!adj(x,y)){
   const m=new Uint8Array(MM.length);
   for(let z=0;z<81;z++)if(adj(x,z)&&adj(y,z)){
     const [i,a]=edgeID[x][z],[j,b]=edgeID[z][y];
     const L=Uint8Array.from(B[i],(x,h)=>(a*x+b*B[j][h])%3);
     for(let p=0;p<MM.length;p++){const [u,v]=MM[p];if(L[u]&&L[v])m[p]=(m[p]+(u===v?1:2)*L[u]*L[v])%3;}
   }
   let p=0n,q=0n;for(let i=0;i<m.length;i++){if(m[i]===1)p|=kb[i];if(m[i]===2)q|=kb[i];}
   push([p,q]);
 }
 const red=(z)=>{while(z[0]||z[1]){let u=z[0]|z[1],p=u&(-u),w=piv.get(p);if(!w)return z;if(z[1]&p)z=neg(z);z=plus(z,neg(w));}return z;};
 let eliminated=0;for(const i of SQ){let [u,v]=red([kb[i],0n]);if(!u&&!v)eliminated++;}
 text({k,monomials:MM.length,rank:piv.size,eliminated});

}
{

const U=id.filter(x=>x!==0&&Q(V[x])===0&&x<sub(0,x));
const dirs=U.map((u,i)=>({u,i,leading:V[u].findIndex(t=>t),v:V[u]}));
const exps=[];for(let a=0;a<3;a++)for(let b=0;b<3;b++)for(let c=0;c<3;c++)for(let d=0;d<3;d++)exps.push([a,b,c,d]);const order=exps.map(e=>e.reduce((a,b)=>a+b,0));
const vars=dirs.flatMap(d=>exps.filter(e=>e[d.leading]<=1).map(e=>({id:d.i,e,degree:e.reduce((a,b)=>a+b,0)}))).sort((a,b)=>a.degree-b.degree);
const bv=vars.map((_,i)=>1n<<BigInt(i));
const vv=dirs.map(d=>vars.map((x,i)=>x.id===d.i?i:-1).filter(i=>i>=0));
const lookup=new Map;for(const d of dirs){lookup.set(d.u,[d,1]);lookup.set(sub(0,d.u),[d,2]);}
const er=id.map(()=>[]);for(const x of id)for(const y of id)if(adj(x,y)){const [d,s]=lookup.get(sub(y,x));const z=s===1?V[x]:V[y],t=mod(z[d.leading]*d.v[d.leading]);const vals=z.map((j,i)=>i===d.leading?t:mod(j-t*d.v[i]));let a=0n,b=0n;for(const j of vv[d.i]){const q=mod(s*vals.reduce((res,v,i)=>res*v**vars[j].e[i],1));if(q===1)a|=bv[j];if(q===2)b|=bv[j];}er[x][y]=[a,b];}
piv.clear();for(const x of id)for(const y of id)if(x<y&&!adj(x,y)){let row=zero;for(const z of id)if(adj(x,z)&&adj(y,z))row=plus(row,plus(er[x][z],er[z][y]));push(row);}
const filt=Array.from({length:8},(_,d)=>{const v=vars.filter(x=>x.degree<=d).length,r=bv.slice(0,v).filter(b=>piv.has(b)).length,g=order.filter(x=>x<=d+1).length-1;return [d,v,r,g,v-r-g];});text(filt);

}
{
const zbit=id.map(i=>1n<<BigInt(i));piv.clear();
for(const x of id){let p=0n;for(const y of id)if(x===y||adj(x,y))p|=zbit[y];push([p,0n]);}
text({rankT:piv.size,homologyDim:81-2*piv.size});
}
```
