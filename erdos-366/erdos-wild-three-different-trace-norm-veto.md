# Wild cubic trace-zero norm sieve from the different

This is an independent completion of the wild-3 totally ramified different-exponent-three branch, complementing [the tame full-support veto](https://github.com/eliottcassidy2000/each-problem/commit/c21dc26c3ea61057957658d0ef366f4e1233690f). It is a supplied local field result, not a varying global height theorem.

## Sharp valuation support for any totally ramified cubic
Let L/K be a totally ramified cubic local field extension of K=Q_p, P its maximal ideal, and d the different exponent. For every integer j,
    Tr(P^j)=p^floor((j+d)/3) Z_p.
Indeed containment in p^k is equivalent to P^j being contained in the ideal dual to p^(-k) O_L under trace, namely p^k times the inverse different. Use that P^j is an O_L-ideal. Therefore an element of valuation j with trace zero exists iff Tr(P^j)=Tr(P^(j+1)): if equality holds, subtract a higher-valuation element with the same trace from any element of valuation j. If the ideals are unequal, the induced nonzero trace map on the one-dimensional residue quotient is injective. Equivalently
    valuation of a nonzero trace-zero field norm is NOT congruent to 2-d mod 3.
This is an exact valuation test without integrality constraints on the starting element. At tame d=2 it is the previous 0-mod-3 veto; at wild d=3,4,5 it excludes respectively 2,1,0.

## Complete unit classes at p=3,d=3
Choose trace-zero u,v with v_P(u)=0, v_P(v)=1 (existence by the valuation rule). They form an integral basis of the trace-zero lattice: their distinct valuations prevent cancellation after scaling by Q_3, and every integral combination in their rational span has integral coefficients. Let w=v/u, a uniformizer. The norm of x*u+y*v is
    Norm(u)[x^3+T*x^2*y+S*x*y^2+W*y^3],
where T=Tr(w), S is its second elementary symmetric function and W=Norm(w). All T,S,W are divisible by 3, and W/3 is a unit. Since a uniformizer generates the integers in a totally ramified extension, its Eisenstein polynomial has discriminant valuation d=3. In the cubic discriminant formula all terms other than -4S^3 have valuation at least 4 (T^2 S^2, -4 T^3 W, -27W^2, 18 T S W with signs depending on conventions). Hence S/3 is a unit.

For val 0, take x a unit and set t=y/x. Divide the norm by Norm(u)*x^3. Its residue modulo 9 is 1+3[A*t+B*t^2], A=(T+W)/3 mod3, B=S/3 mod3 nonzero. The quadratic on F_3 assumes exactly two values (complete square). Thus EXACTLY four of the six unit residues occur after allowing x^3=+/-1 mod9. Each realized unit residue modulo9 fills its full 3-adic coset by rational cube scaling. For val 1, y is a unit and x/y=3t. Now divide the norm by 3 Norm(u)*y^3; modulo9 the result is W/3+S*t, and S/3 a unit makes the three lifts of its mod3 class available. Signs give ALL six residues. Val 2 is impossible, and arbitrary multiples of 3 in the valuation are supplied by rational scaling. This gives a general explicit table: (4,6,0) possible unit residues by valuation modulo3, with the literal val0 residue pair read from T,S,W and Norm(u).

## Canonical #366 chart
Let b=2A,D=AP, f=T^3-3DT-b, 3 not dividing A, and assume N=AP^3, N-1 powerful. Choose t=+/-1 congruent -A mod3, C=f(t), B=1-D. In the totally ramified cases:
* If v3(C)=1, the shifted polynomial is Eisenstein, its discriminant exponent is 3 since powerfulness and the identity C=2t(N-1) mod9 WHEN B=0 mod3 exclude that branch. Basis theta, eta=theta^2-2D.
* If v3(C)=2, B=0 mod3 (if B is a unit a 3-adic root follows by Y=3z and Hensel after division by9). Then Y=theta-t has val_P 2, Y^2/3 val1; {1,Y,Y^2/3} is an integral basis by distinct valuations, the index is 3, and the order discriminant has valuation5 (unique lowest term -4(3t)^3 C). Field different exponent is 3. The trace-zero basis is theta, (eta-2t theta)/3.
* In the remaining cases, if B is a unit and C divisible9 the indicated linear root exists. If B divisible3 and C divisible27, Y=3z gives a monic cubic with nonzero quadratic coefficient mod3 (so no triple root; a simple root lifts or it is irreducible unramified). Not totally ramified.

Thus all actually totally ramified 3-not-dividing-A cases fall in the explicit (4,6,0) table under the necessary local powerfulness guard v3(N-1)!=1. The 3|A cases have separate d=5 behavior (peers derive their unit table); no new global conclusion claimed.

## Exact sampled replay
On A,P=1..80 with 3 not dividing A and v3(N-1)!=1, enumerated primitive coefficients mod9 in the two valid bases, reading norm mod81. 2,232 cases: branch I 1,908, branch II 324. Their val0 actual units always either {1,2,7,8} or {2,4,5,7}, while val1 ALL units and val2 NONE. The pattern of four residues is a sampled specialization; the general theorem gives exactly four and a formula, not an unproved assertion that only these two subsets appear. A separate collaborator independently exhausted the appropriate coefficient residues modulo 729 in the canonical index-three branch; our general different argument does not require that finite exhaustion.

```js
const mod=(x,m)=>(x%m+m)%m;
let map={};
const v3=x=>{if(x===0n)return 99;let i=0;while(x%3n===0n){x/=3n;i++}return i};
for(let A=1;A<=80;A++)if(A%3)for(let P=1;P<=80;P++){
 const a=BigInt(A),p=BigInt(P),D=a*p,b=2n*a,t=A%3===1?-1n:1n,C=t**3n-3n*D*t-b,N=a*p**3n;
 if(v3(N-1n)===1)continue;
 let kind=v3(C)===1?"I":v3(C)===2&&(1n-D)%3n===0n?"II":null;if(!kind)continue;
 let cf=[b,6n*D*D,3n*D*b,b*b-2n*D**3n];
 if(kind==="II"){
  let c=(4n*b-8n*t*D*D+D*b),e=(-8n*t*b+24n*D*D-6n*t*D*b+b*b-2n*D**3n);
  if(c%3n||e%27n)throw Error("coeff");
  cf=[b,2n*(D*D-t*b),c/3n,e/27n];
 }
 cf=cf.map(x=>Number(mod(x,81n)));let bank=[new Set(),new Set(),new Set()];
 for(let x=0;x<9;x++)for(let y=0;y<9;y++)if(x%3||y%3){
  let n=mod(cf[0]*x**3+cf[1]*x*x*y+cf[2]*x*y*y+cf[3]*y**3,81),v=0;
  while(n%3===0&&n){v++;n/=3}
  if(v>2||n===0)throw Error("valuation");
  bank[v].add(n%9);
 }
 if(bank[0].size!==4||bank[1].size!==6||bank[2].size!==0)throw Error("bank");
 let key=kind+"|"+bank.map(x=>[...x].sort().join("")).join(",");map[key]=(map[key]??0)+1;
}
console.log(map);
```

Archive lenses: [ramified Frobenius and determinant order](https://github.com/eliottcassidy2000/math/commit/58bd143224ce0b6775f90081dc01476b27f8619f), [fixed-frame lattice transport](https://github.com/eliottcassidy2000/math/commit/c32339b42f1c827212b5e5b6be84154a300d83fd), [different local and global precision](https://github.com/eliottcassidy2000/math/commit/0d181b43d51f4d5f9031045961a41beca6bf8151). This sieve requires the actual local field type and different, not a proof of any global principal or trace-zero generator, much less a proof of #366.
