# Transfer 533–535: composite Cayley–Farey observers create genuine two-orbits

The [prime marked-quotient theorem](https://github.com/eliottcassidy2000/math/commit/b37f79fdeaf0ce82f1c511b2f1ebb62572d916bb) finds extra fixed tiles but no two-orbits at one odd prime. The analogous quotient at any odd modulus M≥3 retains four distinct neighbors everywhere, but genuine two-orbits appear exactly when M has at least two distinct prime factors. The reason is that conjugating the half-turn allows independent CRT signs, whereas fixing the quarter-turn requires one common sign.

Write M=∏ p_i^(a_i), r=number of factors, χ_i=Legendre symbol at p_i, and put

    T_i=p_i^(a_i−1)(p_i−χ_i(−1)),     B=∏ T_i,
    S_i=p_i^(3a_i−2)(p_i²−1)/2.
    Number of tiles V=(∏ S_i)/2.
    Fix(Q)=B/2^r,     Fix(Q²)=B/2,
    number of 2-orbits = (B/2−B/2^r)/2,
    number of 4-orbits = (V−B/2)/4.

For M=15 this is 360 tiles, 4 fixed, 2 two-orbits, and 88 four-orbits. The same CRT sign distinction is visible at every depth: increasing one exponent by b multiplies the tile count by p_i^(3b), and both fixed counts by p_i^b. In fact each tile in either fixed locus has p_i^b lifts in that locus.

## Image and marked stabilizer

Use the quadrangulation, group Θ, Q, exchange homomorphism ε, and order-four stabilizer H from the [diagonal exchange](https://github.com/eliottcassidy2000/each-problem/commit/de4e428db7110bb9eed8de726cef87078934ae10) and the prime theorem. Put R_i=Z/p_i^(a_i). Projective matrices over R_i mean invertible matrices modulo unit scalars. Do *not* erase the common bit ε. The even upper/lower elementary matrices in Θ yield arbitrary parameters modulo M by powering, since 2 is a unit; hence the reduction of Θ is the product of the local PSL₂ images. For the elementary generation statement, over a local ring a unimodular first column has a unit entry, which can be pivoted by the row swap; row elimination and the elementary expression for diag(u,u^−1) finish. CRT puts elementary factors from each local ring into the product independently.

Thus the augmented image contains all pairs ((g_i), ε) with det squareclass of g_i equal to the class of 2^ε for each i, and no other pairs. For ε=1 multiply the entire even product by the reduced Q. The local even order is S_i: SL₂(F_p) has p(p²−1) elements and each lift raises the order by p³ (the determinant condition is one nonzero linear equation in the four increments); its scalar determinant-one kernel is ±I. The lifted H_M has order four because Q² is represented by the nonscalar matrix J=[0,1;−1,0] at every odd prime. Divide the augmented group order 2∏S_i by four.

## Local normalizers and the synchronizing sign

Let J=[0,1;−1,0], q_i be represented by I+J, and q_i^−1 by I−J. If g_i conjugates q_i projectively to q_i or q_i^−1, comparison of traces of the two representatives forces the projective scalar 1, since both traces are 2. Thus g_i conjugates J to J or −J respectively. Conversely either sign gives the specified conjugation of the quarter-turn. If g_i centralizes q_i² projectively, it conjugates J to uJ and determinants give u²=1. Over this odd local ring only u=±1 solve this equation, so these are the only two signs.

The plus sign is the torus R_i[J]^×/R_i^×: a direct matrix calculation gives the commutant aI+bJ. It has size T_i, by reduction to the split or nonsplit quadratic algebra modulo p_i and the unit lift count p_i^(a_i−1) after scalars. The minus sign is one coset (use diag(1,−1)). Each of the two signs has exactly T_i/2 elements in each determinant squareclass. For the plus sign, the residue norm is onto (split: multiply two coordinates; nonsplit: the finite-field norm), and the squareclass is determined by reduction, since every principal unit is a square. The minus coset just translates the determinant class.

A tile fixed by Q² permits any local sign vector σ∈{±1}^r: the half-turn is unchanged projectively by either sign, and ε cancels in conjugation. For each named sign vector there are two choices of the *one* global ε, and ∏(T_i/2) choices of matrix tuple per ε. Dividing by the four frames gives B/2^(r+1) tiles per vector. The vector is intrinsic to the tile, since changing the frame on the right by a power of Q commutes with J. A tile is fixed by Q precisely for the two constant vectors, since the one global stabilizer only has Q and Q^−1 as elements of order four. Mixed signs give period two, not a deleted local port. This proves all formulas. The prime-power lift statements follow by lifting a torus unit (or its fixed anti-torus coset): each local signed projective fiber contributes p_i^b and all sign and determinant classes are preserved.

## Neighbors remain distinct

Use L=[1,0;2,1] as in the prime theorem. On every odd local ring LJ equals neither JL nor −JL, by comparing entries. Thus L H_M is not a Q²-fixed tile, and its four Q-translates are distinct. It is not the base tile, which is fixed. Transitivity then gives four distinct neighbors everywhere. The obstruction is global identification, not a failure of local port geometry. Merely labelling the mixed signs classifies the bad two-orbits; it does not remove them.

## Historical transfer

Manifest rows 533–535, next 536. The [Farey–Fano atlas obstruction](https://github.com/eliottcassidy2000/abstract-structures/commit/58bb7352c5d114a7c15c62bb6fc41d3b68ecc328) separates projective symmetry from literal flips; here a common global stabilizer is the missing condition.

- [S90bj: prime-axis Möbius sign](https://github.com/eliottcassidy2000/math/commit/b23356da6ab60b50e3e2e0591187e224725483d1). Squarefree divisor-lattice Möbius values are parity signs on a Boolean cube (equivalently reduced Euler characteristics of the appropriate open intervals, not the Euler characteristic of a full nonempty simplex). Here the vector is more informative than its product: an even number of minus signs need not be a constant vector.
- [S90bk: orbit-count generating weights](https://github.com/eliottcassidy2000/math/commit/f423e3489f5b7151fe0c28b4036b2caa006edd74). The naive Dirichlet series of unlabelled tournament counts diverges everywhere since counts are at least 2^(n choose 2)/n!; writing n²/2 in place of n(n−1)/2 does not preserve the asymptotic equivalent. In the finite chart here the marks are weighted exactly by 1, 2, or 4 rather than by a single generic orbit size.
- [S90bl: primorial faces](https://github.com/eliottcassidy2000/math/commit/7af8655ee65be0035c774bc2f5e8e58261342f05). Independent triangle signatures do not construct one metric tetrahedron. Exact corrections: the (2,3,5) spherical triangle has positive excess π/30, and the (2,5,7) hyperbolic triangle has area 11π/70 by angle defect. The parallel here is literal: locally valid stabilizers need not share one signed global witness.

## Exact replay

Each output is [M, tiles, fixed, two-orbits, four-orbits]. The replay uses only local finite projective arithmetic and the single common exchange bit.

```js
function test(factors) {
 let data=factors.map(([p,a])=>{
  let m=p**a, R=[...Array(m).keys()], mod=x=>(x%m+m)%m, unit=x=>x%p!==0;
  let inv=new Map(R.filter(unit).map(x=>[x,R.find(y=>mod(x*y)===1)]));
  let sq=new Set(R.filter(unit).map(x=>mod(x*x)));
  let norm=x=>{let b=inv.get(x.find(unit));return x.map(y=>mod(b*y));};
  let mul=(x,y)=>norm([mod(x[0]*y[0]+x[1]*y[2]),mod(x[0]*y[1]+x[1]*y[3]),mod(x[2]*y[0]+x[3]*y[2]),mod(x[2]*y[1]+x[3]*y[3])]);
  let groups=[[],[]];for(let x of R)for(let y of R)for(let z of R)for(let w of R){let P=[x,y,z,w],d=mod(x*w-y*z);if(unit(d)&&P.find(unit)===1)groups[+( !sq.has(d))].push(P);}
  return {m,mul,groups,q:norm([1,1,m-1,1]),L:norm([1,0,2,1]),I:[1,0,0,1],delta:+!sq.has(2)};
 });
 let I={e:0,g:data.map(d=>d.I)},q={e:1,g:data.map(d=>d.q)},L={e:0,g:data.map(d=>d.L)};
 let mul=(x,y)=>({e:x.e^y.e,g:data.map((d,i)=>d.mul(x.g[i],y.g[i]))});
 let key=x=>x.e+":"+x.g.map(t=>t.join(",")).join(";");
 let rep=x=>{let w=x,k=key(x);for(let j=1;j<4;j++){w=mul(w,q);const z=key(w);if(z<k)k=z;}return k;};
 let seen=new Set,F=0,F2=0,tiles=0,size=0;
 function visit(e,g){if(g.length<data.length){let d=data[g.length];for(let h of d.groups[e*d.delta])visit(e,[...g,h]);return;}
  size++;let x={e,g},k=rep(x);if(seen.has(k))return;seen.add(k);tiles++;
  let y=mul(q,x);if(rep(y)===k)F++;if(rep(mul(q,y))===k)F2++;
 }
 visit(0,[]);visit(1,[]);
 let nbr=new Set(),w=L;for(let j=0;j<4;j++){nbr.add(rep(w));w=mul(q,w);}
 let B=factors.reduce((s,[p,a])=>s*p**(a-1)*(p-(p%4===1?1:-1)),1),r=factors.length;
 if(tiles!==size/4||F!==B/2**r||F2!==B/2||nbr.size!==4||nbr.has(rep(I)))throw Error("CRT");
 return [factors.reduce((s,[p,a])=>s*p**a,1),tiles,F,(F2-F)/2,(tiles-F2)/4];
}
for(let b of [[[3,1]],[[5,1]],[[3,2]],[[3,1],[5,1]],[[3,1],[7,1]],[[5,2]],[[5,1],[7,1]],[[3,2],[5,1]],[[3,1],[5,1],[7,1]]])console.log(test(b));
```
