# Every extremal three-bad H1 deletion triple has the same marked five-vertex founder

Dec 29 2026. Extension of Euler's [at most three bad cards](https://github.com/eliottcassidy2000/each-problem/commit/f5342786efca6a5b7f74a4545c59707046ad31c5), using Shannon's [rooted contact test](https://github.com/eliottcassidy2000/each-problem/commit/3f8bb88d01d63b0b327df5785389f7ca2ce23f01). Both path conventions agree in degree one.

**Theorem.** Suppose H1(T;Z)=0 and all three deletions at a,b,c have H1=Z. Order the bad triple a→b→c, a→c by Euler's theorem. For every outside root r, the three bits (r→a,r→b,r→c) belong to {100,110,101,010}. There are vertices x of type 010 and y of type 101 with x→y. Thus the three bad vertices lie in an induced copy of the same marked five-site founder having precisely those three bad cards. The missing transitive-triple relation has primitive defect +1, not just a nonzero rational defect.

**Proof.** Use the canonical positive primitive dual on each of the three positive deletion cards. Their overlapping restrictions agree in cohomology, by Euler's positive-parent isomorphism (or are both zero). With any outside root r, normalize the duals to vanish on edges at r, and glue as in Euler's argument. Write f_r for this cochain. Its coboundary on every transitive triple except abc vanishes, while D=f_r(ab)+f_r(bc)−f_r(ac) is nonzero. This D is independent of r: the difference of two glued cochains is a gradient on each of the three cards. Its ordinary triangle coboundary thus vanishes on every triple except abc, cyclic or transitive; the four-site tetrahedron identity with any outside vertex gives zero on abc as well.

By the rooted contact test each f_r on a directed arc is 1 exactly when it is a live cyclic contact through r on the relevant card, and 0 otherwise. The entries on ab and bc cannot both be 1, since b would have to be on both shores. Hence D=±1. Nonzero D requires at least one cyclic root triple, excluding 000,001,011,111.

If D=−1 then f_r(ac)=1 and f_r(ab)=f_r(bc)=0 for all r. All outside vertices would have type 100 or 110. In T−c, root a has sole outneighbor b; all contacts are b→r for type 100. Because H1(T−c)=Z, the contact star is nonempty and live. Every such triangle (a,b,r) has canonical primitive evaluation +1, contradicting f_r(ab)=0. Thus D=+1. The long arc ac has f_r(ac)=0 at every outside root; exactly one short arc is a live contact. On type 100 or 101 it is ab, and on type 110 or 010 it is bc.

Now take root a on the positive card T−b. Its outshore consists of c and vertices of type 010; its inshore is types 100,110,101. The contacts c→r for types 100,110 all have primitive evaluation zero (by f_r(ac)=0), so none lies in the live component. Every vertex of type 100 or 110 is in that same killed contact component if either type exists. A live contact must consequently have out-endpoint x of type 010 and in-endpoint y of type 101. This is the claimed oriented witness.

The five-site board on a,b,c,x,y has arcs ab,ac,bc,ax,xb,cx,ya,by,yc,xy. Its cyclic triangle supports are aby,axy,bcx,cxy. The four-sets omitting a,b,c each contain two cyclic triples (identified by the tetrahedron relation); the four-sets omitting x,y each contain a single cyclic triple (killed by its tetrahedron relation). In the parent the two killed triples connect by equalities to the remaining two, hence H1=0. This also directly verifies precisely the named three bad deletions of the founder.

This is a necessary local witness on the marked triple, not a sufficient test for those three global deletion groups, and not a proof of H2 vanishing. It identifies a missing relation with a unit signed defect, not a higher homology class.

## Exact replay
```js
function h(n,e,vs,r=vs[0]){
 let A=vs.filter(i=>i!==r&&e(r,i)),B=vs.filter(i=>i!==r&&e(i,r));
 let p=Array.from({length:n},(_,i)=>i),es=[];
 const root=i=>p[i]===i?i:(p[i]=root(p[i]));
 for(let a of A)for(let b of B)if(e(a,b)){p[root(a)]=root(b);es.push([a,b])}
 let live=new Set(es.map(([a,b])=>root(a)));
 for(let [a,b] of es)for(let c of vs)
  if(c!==r&&c!==a&&c!==b&&e(c,r)===e(c,a)&&e(c,a)===e(c,b))live.delete(root(a));
 return live.size;
}
for(let n=4;n<=6;n++){
 let full=Array.from({length:n},(_,i)=>i),count=0,parents=0,wit=0;
 for(let mask=0;mask<(1<<(n*(n-1)/2));mask++){
  let e=(i,j)=>i<j?!!(mask>>(i*(2*n-i-1)/2+j-i-1)&1):i!==j&&!e(j,i);
  if(h(n,e,full))continue;parents++;
  let bad=full.filter(v=>h(n,e,full.filter(w=>w!==v)));
  if(bad.length!==3)continue;count++;
  bad.sort((i,j)=>e(i,j)?-1:1);
  let [a,b,c]=bad,others=full.filter(v=>!bad.includes(v));
  let X=others.filter(x=>e(a,x)&&e(x,b)&&e(c,x));
  let Y=others.filter(y=>e(y,a)&&e(b,y)&&e(y,c));
  let found=0;
  for(let x of X)for(let y of Y)if(e(x,y)){
   found++;let vs=[a,b,c,x,y];
   if(h(n,e,vs)||vs.filter(v=>h(n,e,vs.filter(w=>w!==v))).sort().join()!=bad.slice().sort().join())throw Error("founder");
  }
  if(!found)throw Error("no witness "+mask);wit+=found;
 }
 console.log(n,parents,count,wit);
}
```
n=4: 40,0,0; n=5: 720,120,120; n=6: 27968,4320,5760. 28728 H1-zero parents, 4440 extremal parents, 5880 marked witness checks.

Three historical lenses: [literal boundary subspace](https://github.com/eliottcassidy2000/math/commit/731b1f75b71ae0d398f06a2d234db88d76788871), [hidden-cycle lift](https://github.com/eliottcassidy2000/math/commit/bb20cadff37ffcf466508ee2c082514169c63b05), [relative good-vertex architecture](https://github.com/eliottcassidy2000/math/commit/f22f76c31092bfbf790d177a1c96917ef4ba75c6). The first retains the unit defect instead of a rank alone, the second distinguishes a live class from a visible contact, the third asks whether the same witness architecture controls relative degree two. Next: determine necessary and sufficient conditions on the four external types and their arcs for all three cards to stay positive.
