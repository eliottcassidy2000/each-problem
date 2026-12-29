# An explicit nonabelian Fano Cayley graph and exact spectral gap

Source https://github.com/eliottcassidy2000/math/commit/0bf50a02704402486d638e277ce09a58cd2c9599 (S25). A group is not itself a graph; the archive quotes a Ramanujan bound without a specified generating set. Here is a literal Cayley construction, not an assertion that the LPS construction uses p=7 as both parameters or that an LTC follows.

Take G=GL3(F2), of order (8−1)(8−2)(8−4)=168, acting on seven nonzero binary vectors, the Fano points. Let S consist of all 21 transvections I+uv^T with nonzero u,v, v^Tu=0. There are 7×3 distinct choices (no scalar ambiguity over F2); each is a nonidentity involution. Conversely every nonidentity involution in dimension3 has rank(A−I)=1 since (A−I)^2=0, so the set is the complete involution class. The undirected right Cayley graph is 21-regular; elementary transvections generate GL3 by row reduction, so connected. It is nonbipartite since commuting transvections with same u and distinct v can have transvection product, giving triangles.

The exact spectrum is {21^1, (−7)^18, 7^36, (−3)^49, 0^64}, with multiplicities superscripted. A finite group-algebra computation suffices, no reliance on an external character table. Let A=Σ_(s∈S)s in Z[G]. Multiplication check gives
    (A−21)(A+7)(A−7)(A+3)A=0.
The identity coefficients of A^j at j=0,1,2,3,4,5 are 1,0,21,84,1953,26040. In the regular representation, traces equal 168 times these values. Solve the five Vandermonde equations using the five distinct possible eigenvalues; multiplicities above follow. Nontrivial eigenvalue magnitude 7<2√20, so this explicit 21-regular nonabelian graph is Ramanujan in the ordinary d-regular sense. Its normalized absolute spectral gap is 1−7/21=2/3. This is not a family with growing order, and its 7 has a different sense from the √7 Paley magnitude.

Replay in JavaScript, using 9-bit matrices by rows:
```js
let dot=(a,b)=>{let c=a&b,r=0;while(c){c&=c-1;r^=1}return r};
let G=[];for(let A=0;A<512;A++){let R=[A&7,A>>3&7,A>>6&7];if(new Set(Array.from({length:8},(_,v)=>dot(R[0],v)|dot(R[1],v)<<1|dot(R[2],v)<<2)).size===8)G.push(A)}
let I=273;
let mul=(a,b)=>{let c=0;for(let i=0;i<3;i++){let row=a>>3*i&7,r=0;for(let k=0;k<3;k++)if(row>>k&1)r^=b>>3*k&7;c|=r<<3*i}return c};
let S=G.filter(a=>a!==I&&mul(a,a)===I);
let v=new Map([[I,1n]]),mom=[];
function step(v,e=0){let w=new Map(G.map(a=>[a,-BigInt(e)*(v.get(a)??0n)]));for(let [a,f] of v)for(let s of S){let c=mul(a,s);w.set(c,w.get(c)+f)}return w}
for(let j=0;j<6;j++){mom.push(v.get(I)??0n);v=step(v)}
let w=new Map([[I,1n]]);for(let e of [21,-7,7,-3,0])w=step(w,e);
console.log(G.length,S.length,mom,[...w.values()].every(x=>x===0n));
```
Observed {"size":168,"gens":21,"mom":["1","0","21","84","1953","26040"],"zero":true,"I":273}. A left-right action can use labeled copies of S, yielding commuting left/right steps, but neither expansion alone nor this finite graph constructs the required tensor code or an LRC witness. This specifies the object the archival conjecture would have to connect to actual tournament data.
