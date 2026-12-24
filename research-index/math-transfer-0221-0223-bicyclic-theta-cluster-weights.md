# Transfer 221–223: the first theta cores have three different exact weights

Sources read:
- [S67f](https://github.com/eliottcassidy2000/math/commit/b828c0dfed84ee0c215daf221ffff75d62a9f52a): Toda transfer matrices motivate two boundary states. Here the two states are equal and unequal *actual endpoint colors*, and their powers are elementary; no KPZ inference.
- [S67g](https://github.com/eliottcassidy2000/math/commit/3564d8cbed535ffb1a7a803687bbd3256e3e17d9): independent-mode products forget the no-revisit condition. Our transfer is instead for a named incidence packet and couples its three path kernels.
- [S67h](https://github.com/eliottcassidy2000/math/commit/58ef3967b451589ea4ab9e1d5140b5dbc6099114): the finite Fredholm determinant takes a logarithm of spectral power sums. The determinant logarithm here keeps an additional coefficient for each named overlapping cycle packet.

We extend [Lagrange's unicyclic support rule](https://github.com/eliottcassidy2000/math/commit/235ae273aadcd7837f231128cff5c9d708a389f0) to all three bipartite theta-core types. An incidence graph has occurrence-nodes O (one for each simple-cycle occurrence) and joint-nodes S (one for each physical vertex covered). A joint demands all incident occurrence colors distinct. Suppose the incidence 2-core has exactly two nodes of degree three, joined by three internally disjoint arms. All other core nodes have degree two. Let a,b,c count the **interior degree-two joints** on the three arms; any occurrence that is incident directly to a terminal joint has zero intervening binary steps. The absolute linear chromatic coefficient of the overlap graph, after dividing out tree decorations as specified below, is:

    O—O : abc − (a−1)(b−1)(c−1)
    O—S : 2(ab+bc+ca)
    S—S : 4(ab+bc+ca+a+b+c)+2

An O—O arm has at least one joint. O—S has at most one zero arm. S—S can have several zero arms, corresponding to distinct shared occurrences. Repeated edges of the color constraint are harmless. These are exact coefficients for the given packet, not a statement about realization of every such core by every tournament.

## Reduction and two-state calculation

For a coloring of the core, tree decorations multiply the coloring polynomial by falling factorials. At a retained joint of degree d that has d0 retained neighbors, use (q−d0)_(d−d0). An eliminated joint of degree d with its parent occurrence colored contributes (q−1)_(d−1). Pure occurrence branches introduce no additional factor. Thus the absolute linear coefficient multiplies by (d−1)!/(d0−1)! at a retained joint and by (d−1)! at an eliminated joint. This follows by growing outward from the core, and specializes to the known unicyclic rule.

For one arm with m binary joints the transfer is (J−I)^m. Its value on equal endpoint colors is D_m=((q−1)^m+(q−1)(−1)^m)/q; on unequal colors it is E_m=((q−1)^m−(−1)^m)/q. These are polynomials, including m=0, with D_m(0)=(−1)^(m+1)(m−1), E_m(0)=(−1)^(m+1)m, and D_m−E_m=(−1)^m. A terminal S constrains its three endpoint occurrence colors to be distinct.

- O—O: after division by q (select the first color), the remaining coloring polynomial is product D_m plus (q−1) product E_m.
- O—S: divide by q at O. With none of the S colors equal to the O color there is a (q−1)_3 factor; with only i equal there is a (q−1)_2 factor. At q=0 these are −6 and 2, giving the middle formula by cancellation.
- S—S: give the first three endpoints distinct colors, a (q)_3 factor. Expand each arm as E_m+(−1)^m·1[equal]. Force equality on a subset U of the three endpoint pairs. The right endpoints have (q−|U|)_(3−|U|) choices. The empty subset contributes zero after evaluating at q=0. The others have the same sign after combining the arm factors; their unsigned factors after dividing by q are 4 for |U|=1 or 2 and 2 for |U|=3, giving the last formula. A zero-step arm is exactly an equality constraint, so it needs no separate approximation.

## Independent exact check

The following directly enumerates partitions into independent color classes and uses [q](q)_k=(−1)^(k−1)(k−1)!; it does not use the arm transfer. It checks 145 valid arm/type tuples with lengths at most three.

```js
function brute(types,L){
 let N=0, edges=[];const fresh=()=>N++;const left=types[0]==="S"?L.map(fresh):[];
 const right=types[1]==="S"?L.map((d,i)=>d===0&&types==="SS"?left[i]:fresh()):[];
 const x=types[0]==="O"?fresh():-1,y=types[1]==="O"?fresh():-1;
 if(types==="OS")for(let i=0;i<3;i++)if(!L[i])right[i]=x;
 for(const E of [left,right])for(let i=0;i<E.length;i++)for(let j=0;j<i;j++)edges.push([E[i],E[j]]);
 for(let i=0;i<3;i++){let u=x===-1?left[i]:x,v=y===-1?right[i]:y;
  for(let j=1;j<L[i];j++){const z=fresh();edges.push([u,z]);u=z}
  if(L[i])edges.push([u,v]);}
 const vs=[...new Set(edges.flat())],A=vs.map(v=>edges.reduce((s,[a,b])=>a===v?s|1<<vs.indexOf(b):b===v?s|1<<vs.indexOf(a):s,0));
 const mask=(1<<vs.length)-1;
 const counts=Array(vs.length+1).fill(0n);
 function part(s,k){if(!s){counts[k]++;return}for(let t=s;t;t=(t-1)&s)if(t&(s&-s)){
     let ok=true;for(let p=t;p;p&=p-1)if(A[31-Math.clz32(p&-p)]&t){ok=false;break}
     if(ok)part(s^t,k+1);
 }}part(mask,0);
 let fact=1n,ans=0n;for(let k=1;k<counts.length;k++){ans+=counts[k]*fact*(k&1?1n:-1n);fact*=BigInt(k)}
 return Number(ans<0n?-ans:ans);
}
let checked=0;
for(const T of ["OO","OS","SS"])for(let a=0;a<=3;a++)for(let b=0;b<=3;b++)for(let c=0;c<=3;c++){
 if(T==="OO"&&Math.min(a,b,c)<1||T==="OS"&&[a,b,c].filter(x=>!x).length>1)continue;
 const e=T==="OO"?a*b*c-(a-1)*(b-1)*(c-1):T==="OS"?2*(a*b+b*c+c*a):4*(a*b+b*c+c*a+a+b+c)+2;
 if(brute(T,[a,b,c])!==e)throw Error([T,a,b,c,e]);
 checked++;
}
if(checked!==145)throw Error(checked);
```
