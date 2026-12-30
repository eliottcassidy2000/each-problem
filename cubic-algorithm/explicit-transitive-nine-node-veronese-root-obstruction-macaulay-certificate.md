# An explicit transitive exactly-nine-node countermodel to the Gale selected-root test

2026-12-30. This strengthens the [existential transitive CRT countermodel](https://github.com/eliottcassidy2000/each-problem/commit/c752ddd50be02749cd18fbba3ff4fcf35c3829b7) of Shannon and Hadamard's independently certified earlier nontransitive example. The coefficients here are small and the actual reduced singular scheme is certified exactly, not just a first-derivative test.

Use the ternary cubics

    g = x³ + 2 y³ + 4 z³,
    h = 3 x³ + 14 y³ - 44 z³ = 3g + 8(y³ - 7z³).

Their reduced intersection lies entirely on z!=0 and is x³=-18, y³=7 after z=1. These two rational cube classes are independent over Q(zeta_3): their valuations at a prime over 2 and a prime over 7 give two independent mod-three coordinates (both unramified over Q). Thus adjoining their cube roots over Q(zeta_3) has degree nine. The nine sites form one orbit over Q as well, since over the quadratic cyclotomic extension it is already transitive. Each g and h is Q_2-insoluble: the three coefficients have pairwise distinct 2-adic valuations modulo three (0,1,2); for any nonzero projective tuple the finite valuations of its nonzero terms are distinct, so their sum cannot vanish.

For symmetric matrix M with coordinates (a,b,c,d,e,f)=(M00,M01,M02,M11,M12,M22), let T be the cross-polarization (3B-A)/2 of g,h from the prior four-dimensional theorem. For diagonal ternary cubics, write their coefficient lists alpha=(1,2,4), beta=(3,14,-44). In the contractions this gives
    2T = sum_i 2 alpha_i beta_i M_ii³
       + sum_(i<j) (alpha_i beta_j+alpha_j beta_i)(3 M_ii M_jj M_ij - M_ij³).
Here T(I)=-145. Set F=T+145 det M, so F(I)=0. Explicitly 2F is

    6a³+56d³-352f³-20b³+32c³+32e³
      +60abd-96acf-96def+290adf+580bce
      -290(ae²+b²f+c²d).

Its restriction to the Veronese M=vv^t is 2g(v)h(v); the polarized first-derivative identity makes all nine Veronese marks singular ambient points. The marked points in the a!=0 chart are distinct, and their residue fields are unchanged by Veronese because it is a closed immersion with explicit affine inverse (coordinate ratios recover x/z and y/z). The pencil roots here are literally g,h; neither has even a local point, while I is a rational ambient point.

## Exact certification that there are no other singularities

Use all six partial derivatives of 2F, with integer coefficients. Over F_13 compute two small Macaulay matrices:

* At a=0 use all degree-three multipliers of the six homogeneous quadratic gradients, with columns the degree-five monomials in (b,c,d,e,f). Matrix 210 by 126, rank 126. Thus every degree-five monomial lies in the gradient ideal mod 13 and, by the same nonzero minor lifting to Q, there is no singular point at a=0.
* At a=1 use all multipliers of degree <=3 of the six possibly inhomogeneous quadratic gradients, with columns all monomials of degree <=5, descending total degree then descending lexicographic order. Matrix 336 by 252, rank 243. The sole nonpivot exponents are
    01100,01010,00020,10000,01000,00100,00010,00001,00000.
Every degree-five monomial is a pivot and reduces to a linear combination of lower-degree monomials of degree at most two from this list. More formally, the same pivot submatrix is nonsingular over Q, so there are rational row combinations expressing every pivot monomial in terms of the nine nonpivot columns. Higher-degree monomials reduce by multiplication and induction; the affine gradient quotient has dimension at most nine over Q. The nine already identified distinct geometric points attain that length. Hence the scheme is reduced and has exactly those points. In the affine chart the Jacobian of the gradient ideal has rank five there (a reduced zero-dimensional local ideal is the maximal ideal), so the quadratic part is nondegenerate: ordinary double points.

Finite singular locus implies geometric integrality for a nonzero cubic hypersurface in P^5: repeated factors or two nonconstant factors have a positive-dimensional singular intersection. Thus this is an actual geometrically integral ordinary-nine-node fourfold, not merely a lift with unknown extra singularities. The result proves that testing the two Veronese pencil roots cannot be a necessary solubility test even on the full transitive-node stratum. The off-Veronese determinant coordinate carries indispensable information.

Exact independent rank replay also gives the same pivot counts over primes 23,29,101. The code below specifies the entire matrices so no reliance on approximate rank or unknown minor is needed.

```javascript
const F=[
[6,[3,0,0,0,0,0]],[56,[0,0,0,3,0,0]],[-352,[0,0,0,0,0,3]],
[-20,[0,3,0,0,0,0]],[32,[0,0,3,0,0,0]],[32,[0,0,0,0,3,0]],
[60,[1,1,0,1,0,0]],[-96,[1,0,1,0,0,1]],[-96,[0,0,0,1,1,1]],
[290,[1,0,0,1,0,1]],[580,[0,1,1,0,1,0]],[-290,[1,0,0,0,2,0]],
[-290,[0,2,0,0,0,1]],[-290,[0,0,2,1,0,0]]];
function mons(n,d){if(n===1)return [[d]];let r=[];for(let i=d;i>=0;i--)
 for(let v of mons(n-1,d-i))r.push([i,...v]);return r}
function upto(n,d){let r=[];for(let k=d;k>=0;k--)r.push(...mons(n,k));return r}
function check(p,a){
 let cols=a?upto(5,5):mons(5,5),mul=a?upto(5,3):mons(5,3);
 let map=new Map(cols.map((x,i)=>[x.join(","),i]));
 let grads=Array.from({length:6},(_,j)=>F.filter(([c,x])=>x[j])
  .map(([c,x])=>{let e=x.slice(),k=e[j]--;return [c*k,e]})
  .filter(([c,e])=>a||e[0]===0).map(([c,e])=>[c,e.slice(1)]));
 let rows=[];for(let g of grads)for(let m of mul){let row=new Int32Array(cols.length);
  for(let [c,e] of g){let ix=map.get(e.map((x,i)=>x+m[i]).join(","));
   row[ix]=((row[ix]+c)%p+p)%p}rows.push(row)}
 let inv=x=>{for(let y=1;y<p;y++)if(x*y%p===1)return y;throw Error()};
 let rank=0,piv=[];for(let j=0;j<cols.length;j++){let i=rank;
  while(i<rows.length&&!rows[i][j])i++;if(i===rows.length)continue;
  [rows[i],rows[rank]]=[rows[rank],rows[i]];
  let r=rows[rank],v=inv(r[j]);for(let k=j;k<cols.length;k++)r[k]=r[k]*v%p;
  for(let l=rank+1;l<rows.length;l++){let s=rows[l],c=s[j];if(c)
   for(let k=j;k<cols.length;k++)s[k]=((s[k]-c*r[k])%p+p)%p}
  rank++;piv.push(j)
 }
 return [rank,cols.filter((_,i)=>!piv.includes(i)).map(x=>x.join(""))]
}
for(let p of [13,23,29,101]){
 let inf=check(p,0),aff=check(p,1);
 if(inf[0]!==126||aff[0]!==243||aff[1].join(",")!==
 "01100,01010,00020,10000,01000,00100,00010,00001,00000")throw Error("rank");
 console.log(p,inf,aff)
}
```

Three archive lenses: [Berggren tetrahedral monodromy](https://github.com/eliottcassidy2000/math/commit/f4ea8c70ff2e62d637aa3d130c6ef7267026e09e) separates the actual orbit size from geometric symmetry, here independent Kummer classes make all nine marks one orbit; [marked Hensel support](https://github.com/eliottcassidy2000/math/commit/9a8d21d4cff3a310451bf7569162a58587b08519) distinguishes the failed local roots from the ambient rational witness; [Paley exception census](https://github.com/eliottcassidy2000/math/commit/22f936885a4c1f7275d79326be363e3efbc558c9) is a model for exact exclusion of every additional site rather than trusting a generic chart.

This is a countermodel to the selected-root necessity claim only. It neither disproves a different global algorithm nor solves the remaining nonconic nine-node arithmetic.
