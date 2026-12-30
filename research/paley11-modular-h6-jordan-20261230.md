# Paley11 modular H6 is regular plus four trivial lines
2026-12-30. Follow-up to the [complete integral Betti theorem](https://github.com/eliottcassidy2000/proven-conjectures/commit/3a5386ea7806338b1f1200fc48545c588bbd1f44).

Let R=F11[C11]=F11[u]/u^11, u=translation−1. The root-fixed forbidden basis makes all chain modules free over R. Reduce the chain complex mod u (coinvariants), not homology mod u. The exact boundary ranks over F11 of this reduced complex at degrees1..10 are
  0,4,15,54,150,305,390,300,150,30.
Using root ranks 1,5,20,70,205,460,700,690,450,180,30, the homology dimensions of the reduced complex are
  1,1,1,1,1,5,5,0,0,0,0.

## Minimal-complex argument
Over a local ring, a unit entry in a differential can be canceled by elementary row and column transformations, isolating an identity contractible pair; the chain equation kills neighboring blocks. Perform these operations until every residual differential entry lies in uR. Reducing mod u then makes all residual differentials zero, so residual free ranks are exactly the coinvariant homology dimensions above. Thus the minimal complex lies in degrees0..6 and has free ranks 1,1,1,1,1,5,5.

Known H0=F11 trivial forces d1 multiplication by u times a unit. Since H1=H2=H3=H4=0, the next scalar differentials are, up to units, u^10,u,u^10 respectively. Therefore im d5=ker d4=uR. A basis change in degree5 brings d5 to (u,0,0,0,0), so ker d5=u^10 R ⊕ R^4.

The known integral H5=Z^5 has trivial translation action: a rational representation of C11 of dimension5 cannot contain the dimension10 nontrivial irreducible, and an integral action equal to identity rationally is identity. Reduction yields H5=(R/u)^5 because all integral homology is torsion-free. Thus im d6 contains u ker d5=0⊕uR^4. The latter has F11 dimension40, and im d6 also has dimension40 because the degree6 module has dimension55, its kernel H6 has dimension15, and d7=0 in the minimal complex. Hence equality. Smith reduction of d6 over R gives diagonal u,u,u,u,0 (four maps to the last four degree5 coordinates, zero first). Consequently
   H6 ≅ R ⊕ (R/u)^4.
The mod11 Jordan block lengths are exactly 11,1,1,1,1. This is not deduced merely from the rational character or ordinary Betti ranks. Integral lattice classification is still a separate question.

## Reproduce coinvariant ranks
Use function audit from the full [exact replay](https://github.com/eliottcassidy2000/each-problem/commit/0ea0b499874f8ecde5df8eb1408b971a5af61eb2). Replace everything from "let D=[];" to the function's final return with "return [...basis.values()];", retaining its closing brace. For n=11 it works unchanged also in degrees9,10 (root basis sizes180,30). Then execute:

```js
function rankSparse(columns,p){
 let piv=new Map(),inv=Array(p);for(let i=1;i<p;i++)for(let j=1;j<p;j++)if(i*j%p===1){inv[i]=j;break}
 let rank=0;
 for(let col of columns){let a=new Map(col);while(a.size){
  let k=Infinity;for(let z of a.keys())if(z<k)k=z;
  let x=a.get(k);
  if(piv.has(k)){for(let[j,v]of piv.get(k)){let z=((a.get(j)||0)-x*v)%p;if(z<0)z+=p;if(z)a.set(j,z);else a.delete(j)}}
  else{let y=inv[x];for(let[j,v]of a)a.set(j,v*y%p);piv.set(k,a);rank++;break}
 }}return rank;
}
let n=11,ranks=[];
for(let d=1;d<=10;d++){
 let cols=[];
 for(let z of audit(d)){
  let c=new Map();
  for(let[p,s]of z)for(let j=0;j<p.length;j++){
   let w=p.filter((_,i)=>i!==j),t=w[0],k=w.reduce((s,x)=>s*n+(x-t+n)%n,0);
   let v=(((c.get(k)||0)+(j%2?-s:s))%11+11)%11;if(v)c.set(k,v);else c.delete(k)
  }cols.push(c)
 }
 ranks.push(rankSparse(cols,11))
}
if(String(ranks)!=="0,4,15,54,150,305,390,300,150,30")throw Error("rank");
```

The rooted raw face register remains an injective representation of the coinvariant chain module: for each root, the integral admissible basis embeds into the raw root path lattice by a minor with unit determinant (free parameter coordinates). Translation makes the ambient inclusion a split module injection, which remains injective mod u. Normalizing each face by subtracting its first vertex therefore computes the actual coinvariant differential rank. No group averaging or semisimplicity is used in characteristic11.
