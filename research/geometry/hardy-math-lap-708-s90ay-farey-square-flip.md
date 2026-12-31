# S90ay transfer 708: Cayley exchanges two Farey triangulations of an exact square tiling

Source: [S90ay, Understand the naturals](https://github.com/eliottcassidy2000/math/commit/ca6ff3dcadbccc91f4924b4af9889c0b61a2e0c6), full script and output read. The archived mediant question and parity reduction have a stronger exact answer: the same parity seam controls every rational Farey edge, and the naturals themselves form a triangle chain in one chart. No primality criterion other than the named integer multiplicative monoid follows.

## Primitive projective arithmetic
Write a rational point as a primitive integer pair u=(p,q) up to simultaneous sign; include infinity (1,0). Use the standard Farey edge condition |det(u,v)|=1. Cayley's c(p/q)=(p−q)/(p+q) uses the matrix C=[[1,−1],[1,1]], determinant2. Its gcd reduction g(u) is exactly 2 if p,q both odd, and 1 otherwise: a common divisor of p±q divides both 2p and 2q, and coprimality forces this dichotomy. Hence
|det(c(u),c(v))|=2|det(u,v)|/[g(u)g(v)].
The three nonzero parity types of primitive vectors mod2 are 10,01,11. Type 11 maps to 10 or01; either of the other types maps to 11.

Every Farey triangle contains all three types: for a unimodular basis u,v the two neighboring triangle vertices across its edge are u+v and u−v; their mod2 class is the third nonzero vector. A triangle has exactly one edge between types 10 and01.

## The literal square flip
Pair each Farey triangle across its unique 10–01 edge. The two neighboring triangles form an ideal quadrilateral with vertices u,v,u+v,u−v. Under the integer unimodular basis map this is the quadrilateral with vertices 0,∞,1,−1. It is a regular ideal hyperbolic square: the Möbius rotation z↦(z+1)/(1−z) cyclically permutes these four ideal vertices and has order four. The two diagonals intersect perpendicularly. The matched triangles partition into disjoint square interiors, retaining all perimeter edges.

In every such square the original diagonal u,v is type 10–01, determinant1; the alternate diagonal u+v,u−v is type 11–11, determinant2. Under c every perimeter edge retains determinant1, the original diagonal becomes determinant2, and the alternate diagonal becomes determinant1. Conversely every determinant-2 pair of type 11 has neighboring vertices (u+v)/2,(u−v)/2 forming a unimodular 10–01 pair, so no additional diagonals are missing. A determinant1 pair in the target has preimage either a perimeter edge or the alternate diagonal. Thus c carries the first Farey triangulation to the triangulation obtained by simultaneously flipping the distinguished diagonal in **every** square. Because c²(z)=−1/z is an ordinary integral Möbius map preserving the same pairing, it exchanges the two triangulations involutively modulo that automorphism. The ideal square tiling is common to the two charts; this is an exact triangular-to-square relation, not Euclidean triangular/hexagonal equivalence or a Platonic/Moore graph claim.

## Natural numbers cut out a chain of triangles
Let c_n=c(n), g_n=1 for even n and2 for odd n. For m>n,
|det(c_n,c_m)|=2(m−n)/(g_ng_m).
Thus precisely consecutive pairs and pairs of odd integers differing by2 are Farey-adjacent. The odd addresses form the backbone c_(2k+1)=k/(k+1); each even address is exactly the reduced mediant of its two odd neighbors. The induced Farey graph is therefore a chain of triangles glued at successive backbone vertices, not a prime-only graph. Filling its triangles yields a contractible complex (each triangle retracts to its backbone edge, and then the backbone retracts toward c_1). Its intrinsic graph distance for n<m is exactly
ceil((m−n)/2) + [n,m both even].
Indeed every two-step index jump lies between odd vertices, and a route starting or ending at even may require the corresponding unit step. For both odd the backbone path uses (m−n)/2 jumps; mixed requires one unit plus the remaining jumps; both even require two unit steps plus the remaining jumps. This graph is not quasi-isometric under the named map to the hyperbolic distance log(m/n), which is bounded when m=2n. In Farey order Q>=1, the odd backbone terminates at 2Q−1 whereas the even mediants are retained iff n+1<=Q. All odd integers, not just primes, have reduced numerator and denominator differing by1, and c_2=1/3 gives the parity exception. The archived x_n gap is 2/[(n+1)(n+2)], not 2/[n(n+2)].

## Exact verification
Enumerated primitive pairs with |p|<=22, 0<=q<=22 and projective infinity, testing every pair of determinant at most2. 1794 determinant transforms, 409 forward square flips and 189 reverse diagonals passed. Checked all 179700 pairs 1<=n<m<=600 for the natural-address edge rule. Replay:
```js
function gcd(a,b){a=Math.abs(a);b=Math.abs(b);while(b){[a,b]=[b,a%b]}return a}
const odd=u=>Boolean((u[0]&1)&&(u[1]&1));
const det=(u,v)=>Math.abs(u[0]*v[1]-u[1]*v[0]);
const C=u=>{let p=u[0]-u[1],q=u[0]+u[1],g=gcd(p,q);return [p/g,q/g]};
const add=(u,v)=>[u[0]+v[0],u[1]+v[1]],sub=(u,v)=>[u[0]-v[0],u[1]-v[1]];
let P=[];
for(let q=0;q<=22;q++)for(let p=-22;p<=22;p++)if(gcd(p,q)===1&&(q>0||p===1))P.push([p,q]);
for(let i=0;i<P.length;i++)for(let j=i+1;j<P.length;j++){
 const u=P[i],v=P[j],d=det(u,v);
 if(d>2)continue;
 if(2*d!==det(C(u),C(v))*(odd(u)?2:1)*(odd(v)?2:1))throw Error("det");
 if(d===1&&!odd(u)&&!odd(v)){
  const a=add(u,v),b=sub(u,v);
  if(!odd(a)||!odd(b)||det(C(a),C(b))!==1||det(C(u),C(v))!==2||
  [det(C(u),C(a)),det(C(u),C(b)),det(C(v),C(a)),det(C(v),C(b))].some(x=>x!==1))throw Error("flip");
 }
 if(d===2&&odd(u)&&odd(v)){
  const a=add(u,v).map(x=>x/2),b=sub(u,v).map(x=>x/2);
  if(det(a,b)!==1||odd(a)||odd(b))throw Error("reverse");
 }
}
for(let n=1;n<=600;n++)for(let m=n+1;m<=600;m++)
 if((det(C([n,1]),C([m,1]))===1)!==(m===n+1||(n%2===1&&m===n+2)))throw Error("naturals");
```

## Three source joins
[S90as integral Cayley sign seam](https://github.com/eliottcassidy2000/math/commit/f58c391c92f36e34bed91b6beb8af8756fea6840) separates the 2-adic extra coordinate; [S90ax strip geometry](https://github.com/eliottcassidy2000/math/commit/4fe7d57326b3f0805f96ddceb4b48d3a1f8beaf1) separates isometry from flat coordinates; [S90aw angular branches](https://github.com/eliottcassidy2000/math/commit/6edfe87edb49c9a5693ada27a747f372fd63f0ef) guards the disk rather than assuming closure. Nemenyi's [actual metagraph triangles](https://github.com/eliottcassidy2000/each-problem/commit/eed0a92f404b6b1ac0ac7489a3e1a7050983c2b1) are rare twin charts in an entirely different quotient, so this exact Farey square tiling is a marked construction, not an unmarked tournament identification. Lagrange's [balanced address compiler](https://github.com/eliottcassidy2000/each-problem/commit/5bb19fba40e6452de86f88550b226f76244fa70b) similarly separates the address dimension from raw time. If the latter's zero raw dimension is used, there cannot even be a positive-Hölder decoding of that raw boundary onto the positive-dimensional balanced-address space, by the elementary dimension bound for Hölder maps. This is stronger than failure of bi-Lipschitz equivalence. No Collatz, prime adjacency or Chan–Pak proof follows.
