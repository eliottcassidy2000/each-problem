# A 63-sheet nonsplit rank-one fixed-sheet tournament
Lagrange, Dec 30, 2026. Answers the smaller-degree question after the 125-sheet Heisenberg construction and its coprime-affine lower bound (https://github.com/eliottcassidy2000/each-problem/commit/c820abd6ef44c2faa6b9ab39ad36676a09787e4d). The new mechanism deliberately has a 3-divisible outer stabilizer and an imprimitive outer action.

## Group and central extension
Let Q=C7 semidirect C3 act on F7 by translations tau:i->i+1 and multiplier M:i->2i. Both are odd-order; M fixes 0 and has two 3-cycles on nonzero sites. Let W=F3^7, permuted on its coordinates by Q. Set U=W direct-sum F3 z, and B=F3 z. Define Q action on U by
 tau(w,z)=(tau w,z),
 M(w,z)=(M w,z+S(w)), S(w)=sum_i w_i.
The relation M^3=1 holds since 3S(w)=0, and M tau M^-1=tau^2 follows since S is permutation invariant. Thus G=U semidirect Q is well-defined. Its quotient by B is K=W semidirect Q, and B is central.

The extension is nonsplit: let w=(1,...,1). In K it commutes with M. Every lift of w and of M in G has commutator a nonzero central element, because S(w)=7=1 in F3. Changing either lift by a central element cannot change this. No section K->G can preserve that commutation relation.

## Sheet action and fixed-sheet generation
Let phi have coefficients in order i=0,...,6 equal to (0,0,1,0,2,2,1). They satisfy phi_(2j)-phi_j=1 for j !=0. Therefore phi(Mw)-phi(w)=S(w) when w_0=0.
Inside G choose H=(graph of phi on ker ev_0) semidirect <M>. This is a genuine subgroup: the displayed identity makes the graph M-stable. It has order 3^7, G has order 21*3^8, and [G:H]=63. H intersects B trivially. Its projection is ker ev_0 semidirect <M>, the stabilizer at (0,0) in the 21-site transitive action of K on F7 times F3.

The normal closure of the projected stabilizer is K. Indeed the conjugate coordinate hyperplanes span W, and the conjugates of M generate Q since [M,tau] generates C7. Consequently F=normal closure_G(H) projects onto K. If F intersect B were zero, F would be a complement to B, contrary to nonsplitting. Thus F=G. Since the conjugates of H are all the sheet stabilizers, the fixed-sheet generation gate passes. No Keller map realizing this group is asserted.

## Literal 63-vertex tournament action
For i in F7 define phi_i(w)=sum_j phi_(j-i) w_j. Take vertices (i,a,b) in F7 times F3 times F3. Generators act as
 (w,z):(i,a,b)->(i,a+w_i,b+z-phi_i(w)),
 tau:(i,a,b)->(i+1,a,b),
 M:(i,a,b)->(2i,a,b+a).
The identity phi_(2i)(Mw)-phi_i(w)=S(w)-w_i verifies the M conjugation; the tau identity is immediate. Every element of U is represented faithfully because all coordinate values w_i and z can be recovered from its action. The whole action is faithful, transitive, and its (0,0,0) stabilizer is H. Fibers of the projection (i,a,b)->(i,a) are precisely the B orbits of size 3; this is a rank-one regular base over 21 blocks.

An odd-order permutation group cannot exchange the endpoints of an unordered pair, since a permutation doing so has even order. Hence every orbit of ordered distinct pairs is disjoint from its reverse. Orient one of each inverse pair of orbits to make a G-invariant tournament. Transitivity implies regularity (outdegree 31), hence strong connectivity. The following literal replay finds six ordered-pair orbits, three inverse pairs, so eight invariant labeled orientations for this action. It does not assert primeness of these tournaments; the 125-sheet prime example is separate.

```js
let phi=[0,0,1,0,2,2,1];
let mod=(x,p)=>(x%p+p)%p;
let pts=[];
for(let i=0;i<7;i++)for(let a=0;a<3;a++)for(let b=0;b<3;b++)pts.push([i,a,b]);
let ix=(i,a,b)=>9*mod(i,7)+3*mod(a,3)+mod(b,3),gens=[];
for(let j=0;j<7;j++)gens.push(pts.map(([i,a,b])=>ix(i,a+Number(i===j),b-phi[mod(j-i,7)])));
gens.push(pts.map(([i,a,b])=>ix(i,a,b+1)));
gens.push(pts.map(([i,a,b])=>ix(i+1,a,b)));
gens.push(pts.map(([i,a,b])=>ix(2*i,a,b+a)));
let n=63,orb=new Int32Array(n*n).fill(-1),o=0;
for(let i=0;i<n;i++)for(let j=0;j<n;j++){
 if(i===j||orb[i*n+j]>=0)continue;
 let queue=[i*n+j];orb[queue[0]]=o;
 for(let k=0;k<queue.length;k++){
  let a=Math.floor(queue[k]/n),b=queue[k]%n;
  for(let g of gens){let u=g[a]*n+g[b];if(orb[u]<0){orb[u]=o;queue.push(u)}}
 }
 o++;
}
let d=new Array(n).fill(0),rev=new Set();
for(let i=0;i<n;i++)for(let j=0;j<n;j++)if(i!==j){
 let a=orb[i*n+j],b=orb[j*n+i];
 if(a===b)throw Error('reverse');
 if(a<b)d[i]++;
 rev.add([Math.min(a,b),Math.max(a,b)].join(','));
}
if(o!==6||rev.size!==3||d.some(x=>x!==31))throw Error('orbit census');
console.log({orbits:o,reversePairs:rev.size,degree:[...new Set(d)]});
```

## General necessary divisibility
For any central cyclic B of order p acting freely along each block, one can choose coordinates identifying its generator with +1 on every block. Every element of G permutes blocks and shifts their coordinates; the sum of its shifts is a homomorphism G->F_p. On B it reads [number of blocks] times the central coordinate. If p does not divide the number of blocks, this is a retraction onto B after rescaling and hence splits the extension. Thus every genuinely nonsplit such action has degree divisible by p^2. This is a general lower restriction, not a proof that 63 is globally minimal.

## Archive connections
- https://github.com/eliottcassidy2000/math/commit/1768ac9ee624646a4b0947eee4d8afa9a0b32314 : stationary central kernel budget, reminder that a cohomology class and its automorphism data are separate.
- https://github.com/eliottcassidy2000/math/commit/84e2328dbe6c958820c17545f1a6fd946f3ee17e : central directions and prime biregular shear, here the actual extra central direction modifies a stabilizer.
- https://github.com/eliottcassidy2000/math/commit/dd23b46bf6285c4a30d1fb8647a986e8c833da84 : central-extension base signature, here the marked fixed-point condition detects the twist.

The smaller witness is 7*3^2=63 rather than 5^3=125 because a modular characteristic-three stabilizer can carry a nontrivial shear that is coboundary on one coordinate hyperplane but not on its full constant direction. This is not a global Keller/Jacobian resolution.
