# S648: all-order continuous one-point replacement obstruction for Moser slabs

Actual sources: [S648 fixed quantum](https://github.com/eliottcassidy2000/math/commit/66ce8272bc8930f123b172f8eedf2651f62367cb), [symbolic layer words](https://github.com/eliottcassidy2000/math/blob/66ce8272bc8930f123b172f8eedf2651f62367cb/04-computation/unit_distance_spine_ladder_s628.py), [Moser unit shell](https://github.com/eliottcassidy2000/math/blob/66ce8272bc8930f123b172f8eedf2651f62367cb/04-computation/unit_distance_impairment_lab_s622.py).

**Theorem.** For every m>=1, neither P_m^+ nor P_m^- can gain a unit-distance edge by removing any single point and replacing it by ANY point in the Euclidean plane. The new point need not belong to the rank-four Moser module. In particular the 22-point, 60-edge board cannot attain 61 by replacing just one vertex, even allowing all continuous positions.

## Exact geometric test

Embed tuples (a,b,c,d) as a+b omega+c eta+d eta omega with omega=exp(i*pi/3) and eta=(5+i sqrt(11))/6. Six times the squared distance is the following element of Q(sqrt(33)) for a difference tuple:

    N(a,b,c,d)=6a²+6ab+10ac+5ad+6b²+5bc+10bd+6c²+6cd+6d² + (bc-ad)sqrt(33).

This is exactly the archived shell equation. All calculations below use pairs of integers in this quadratic field.

Any possible improving replacement must have at least four neighbors, since every original vertex has degree>=3. Three distinct points on a unit circle cannot be collinear, and determine its center, even outside the Moser module. For an ordered triple p,q,r put A=N(q-p), B=N(r-p), C=N(r-q), D=A+B-C, G=4AB-D². Its circumcenter exists and has radius one iff G!=0 and ABC=6G. Write the center displacement relative to p as alpha(q-p)+beta(r-p); the Gram equations give alpha=(2AB-DB)/G and beta=(2AB-DA)/G. For another point s let E=N(s-p), U=A+E-N(s-q), V=B+E-N(s-r). It is a unit neighbor iff

    (2AB-DB)U+(2AB-DA)V=G E.

The center coincides with s iff the left side equals G(E+6). Thus all exterior centers with >=3 neighbors are exactly enumerated by these marked triple tests. No numerical rounding or radical approximation is used.

## Locality and the finite bank

In either layer family the remaining coordinates b,c,d each vary over two consecutive integers. If p and q both neighbor an exterior center, |p-q|<=2; their a-layer indices therefore differ by at most 2+1+1+1=5, by the triangle inequality. Similarly if the center equals any named vertex, that vertex lies within four layer indices of p. Hence all neighbors, and the test whether a center is exterior, depend only on layers [a_p-5,a_p+5].

For m>=11 any such window is translated into P_11 of the same sign: if a_p<=5 keep the cap and no upper boundary can affect the window; if m-a_p<=5 translate the top layer to 11, preserving the cap status within the window (when both conditions fail, neither cap nor top is relevant); otherwise translate a_p to 6. For m=11 the first two conditions are disjoint. In every case the local layer membership is identical. Degree at a named vertex is preserved by the same window rule.

The exact finite bank m=1..11, both signs, gives:
- unique degree-three vertex (0,0,0,0), all others degree>=4;
- every exterior center for P_m^- has at most three neighbors;
- every exterior center for P_m^+ has at most four neighbors, and EVERY four-neighbor center includes (0,0,0,0).

These properties transfer through the identical windows to every m>=11. In the plus case an exterior four-neighbor center cannot evade the cap: if the source window omits the cap, its translated window omits the cap too and would contradict the P_11 bank. If it includes the cap, the cap and its neighbor incidence are preserved. Thus deleting a degree>=4 point cannot increase the edge count, and deleting the unique degree-three point leaves at most three contacts at every exterior candidate. A replacement coinciding with an already retained vertex is not a distinct point; replacing the deleted point by itself merely restores the graph. This proves the theorem.

## Exact replay

There are 544502 screened triple cases across the 22 finite boards, excluding triples whose first-coordinate span exceeds five (they cannot share a unit neighbor). The number of distinct exterior >=3-neighbor sets is 4m-2 for each tested sign. At m=2 the plus degree-three point has six equal-gain replacements (including restoring itself), and the minus has four; these were also checked by direct per-deletion triple census (29260 and 23940 triples).

```javascript
const add=(a,b)=>[a[0]+b[0],a[1]+b[1]],
sub=(a,b)=>[a[0]-b[0],a[1]-b[1]],
mul=(a,b)=>[a[0]*b[0]+33n*a[1]*b[1],a[0]*b[1]+a[1]*b[0]],
scale=(a,k)=>[a[0]*BigInt(k),a[1]*BigInt(k)],
eq=(a,b)=>a[0]===b[0]&&a[1]===b[1];
function N(p,q){
  let [a,b,c,d]=q.map((x,i)=>BigInt(x-p[i]));
  return [6n*a*a+6n*a*b+10n*a*c+5n*a*d+6n*b*b+5n*b*c+
    10n*b*d+6n*c*c+6n*c*d+6n*d*d,b*c-a*d];
}
function path(m,plus){
  let pts=[];
  for(let a=m;a>=0;a--){
    let seq=plus?[[1,1,-1],[1,0,-1],[1,0,0],[1,1,0],[0,1,0],[0,0,0],[0,0,-1],[0,1,-1]]:
    [[1,0,-1],[1,-1,-1],[1,-1,0],[1,0,0],[0,0,0],[0,-1,0],[0,-1,-1],[0,0,-1]];
    if(a===0)seq=seq.slice(0,plus?6:5);
    pts.push(...seq.map(x=>[a,...x]));
  }
  return pts;
}
let cases=0;
for(let m=1;m<=11;m++)for(let plus of [true,false]){
  const P=path(m,plus), M=P.map(p=>P.map(q=>N(p,q))), cap=P.length-1;
  for(let i=0;i<P.length;i++){
    let deg=M[i].filter(v=>eq(v,[6n,0n])).length;
    if(i===cap?deg!==3:deg<4)throw Error("degree");
  }
  const sets=new Set();
  for(let p=0;p<P.length;p++)for(let q=p+1;q<P.length;q++)for(let r=q+1;r<P.length;r++){
    if(P[p][0]-P[r][0]>5)continue;
    cases++;
    let A=M[p][q],B=M[p][r],C=M[q][r],D=sub(add(A,B),C),
        G=sub(scale(mul(A,B),4),mul(D,D));
    if(eq(G,[0n,0n])||!eq(mul(mul(A,B),C),scale(G,6)))continue;
    let ca=sub(scale(mul(A,B),2),mul(D,B)),cb=sub(scale(mul(A,B),2),mul(D,A));
    let neigh=[],occupied=false;
    for(let l=0;l<P.length;l++){
      let E=M[p][l],U=sub(add(A,E),M[q][l]),V=sub(add(B,E),M[r][l]),
        lhs=add(mul(ca,U),mul(cb,V));
      if(eq(lhs,mul(G,E)))neigh.push(l);
      if(eq(lhs,mul(G,add(E,[6n,0n]))))occupied=true;
    }
    if(!occupied){
      if(neigh.length>(plus?4:3)||neigh.length===4&&!neigh.includes(cap))
        throw Error("exterior");
      sets.add(neigh.join(","));
    }
  }
  if(sets.size!==4*m-2)throw Error("sets");
}
if(cases!==544502)throw Error(cases);
```

This is a genuine continuous single-point obstruction, not global optimality, not a multi-point replacement bound, and not a proof of the 22-point extremal problem. Compare [S641 endpoint-fault deck](https://github.com/eliottcassidy2000/each-problem/commit/262c208fc62ff0633f144962abf293facf783b7c), [shared-endpoint pieces](https://github.com/eliottcassidy2000/math/commit/15fcf38e15836b9bcb7b661e0f108e28ec0ae943), [radius versus all pair distances](https://github.com/eliottcassidy2000/math/commit/63f7b9f03cc32885d49cfff0aed862e87d9ce611), and [named Bézout](https://github.com/eliottcassidy2000/math/commit/e2843226f04312b0951c21a49c44147fffb79e9a): the owner, actual triple center and retained physical layer window matter more than the scalar 27 edge quantum.
