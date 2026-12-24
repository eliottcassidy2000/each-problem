# Equal one-edge Steiner laws, different joint edge laws: explicit nonisomorphic pair at 81

Answer to [Cauchy's marginal link-spectrum question](https://github.com/eliottcassidy2000/each-problem/commit/6ea1f7ba1d2781e944ad1794163640a5b40afd95).

**Proved.** Two nonisomorphic Steiner triple systems on 81 points have identical marginal link spectra at *every named pair*, but distinct joint edge incidence covariance decks. In fact the adjacent-edge covariance deck reconstructs the entire Steiner system.

## Two systems and exact link partitions

Points are (x,s) in F3^3×F3. Define the Steiner product
 (x,s)*(y,t)=(-x-y,-s-t+f(x,y)),
where f(x,y)=-(x1-y1)(x2 y3-x3 y2).
Compare with the same product using f=0 (ordinary affine 4-space).
The deformed product is commutative and idempotent. The identities f(x,-x-y)=f(x,y) follow by expansion in F3; hence a*(a*b)=b. Thus distinct a,b give exactly one third point, and every unordered pair belongs to one triple.

For fixed a=(x,s), b=(y,t) distinct, denote the involution z↦a*z by τ_a. The composition τ_a τ_b translates the base by v=y-x. Its central coordinate adds t-s-f(y,z)+f(x,-y-z), depending on base z (the order of composition is right to left). Over three successive applications z runs through z+jv, j=0,1,2. The possible quadratic coefficients in j from both f terms are v1 B(y,v) and v1 B(x,v), where B(x,y)=x2 y3-x3 y2. They agree since B(v,v)=0, and therefore cancel. The increment is affine in j, whose three values sum to zero in F3. Hence (τ_a τ_b)^3=1. The same holds in the affine model. On the complement of the common line {a,b,a*b}, τ_a and τ_b are fixed-point-free matchings. Their union has alternating even cycles; τ_aτ_b has order exactly three on every orbit, because τ_aτ_b(z)=z implies τ_b(z)=τ_a(z) and therefore a=b by the Steiner identities. Thus every alternating link cycle has length six. There are exactly 78/6=13 per pair.

The two systems are nonisomorphic: the affine product satisfies the medial identity (a*b)*(c*d)=(a*c)*(b*d). In the deformed system use a=(0,0,0,0), b=(0,0,1,0), c=(0,1,0,0), d=(1,0,0,0): the two products are (1,1,1,1) and (1,1,1,2). This is an explicit invariant violation, not merely a relabeling.

## Adjacent covariance reads exactly the collinearity

Independently orient each Steiner line cyclically by a fair sign. Let C_xy be the number of cyclic triangles containing the named unordered pair {x,y}. The line containing x,y contributes 1. For z off that line, write the three edge signs around x→y→z→x as a,b,c. Its cyclic indicator is (1+ab+bc+ca)/4.

In the sum over z, terms using the orientation variable of the xy line cancel: each other line incident to x or y has exactly two remaining vertices, with opposite signs of the relevant arc. The only Walsh terms left are ±(1/4) times products of signs of the distinct lines xz and yz. Each unordered line pair occurs at most once: their common vertex specifies z, since distinct Steiner lines intersect in at most one vertex. The representation has no first-order term.

For C_xy and C_xw with y≠w, a common Walsh monomial must have one of its two lines through x (unique, since z≠x) and the other through both y,w. If x,y,w are collinear, there is no such monomial. Otherwise the line yw has third point z, and the other line is xz. This is exactly one common monomial. Its signs are opposite, because yz and wz have opposite orientation signs along their common cyclic line, while zx is shared. By orthogonality,
 Cov(C_xy,C_xw)=0 when {x,y,w} is a Steiner line, and -1/16 otherwise.
This holds for every Steiner triple system, not just the two examples.

Therefore all named marginal link histograms coincide between the two 81-site systems (13 length-six links at every pair, as in Cauchy's law). The full adjacent covariance tensor recovers every triple; the tensors cannot be permutation-equivalent because mediality separates the systems. Explicit labels already differ: for x=(0,0,1,0), y=(1,1,0,0), the deformed third point differs from affine whenever (x1-y1)B(x,y)≠0, which here equals ±1. One pair's scalar law cannot discover which other line it shares.

## Exact replay
```js
const p=[];for(let a=0;a<3;a++)for(let b=0;b<3;b++)for(let c=0;c<3;c++)for(let d=0;d<3;d++)p.push([a,b,c,d]);
const mod=x=>((x%3)+3)%3,idx=x=>x.reduce((a,b)=>3*a+mod(b),0);
const T=p.map(x=>p.map(y=>idx([-x[0]-y[0],-x[1]-y[1],-x[2]-y[2],-x[3]-y[3]-(x[0]-y[0])*(x[1]*y[2]-x[2]*y[1])])));
let checks=0;
for(let x=0;x<81;x++)for(let y=x+1;y<81;y++){
  let c=T[x][y];
  if(T[x][c]!==y||T[y][c]!==x)throw Error("Steiner");
  for(let z=0;z<81;z++){
    if([x,y,c].includes(z))continue;
    let v=z;for(let i=0;i<3;i++)v=T[x][T[y][v]];
    if(v!==z)throw Error("link");checks++;
  }
}
console.log(checks); // 252720
```
Finite calculation completed exactly; the algebraic proof above covers all links without enumeration.

Three archive lenses: [Pasch trade obstruction](https://github.com/eliottcassidy2000/math/commit/63efe93edaa3a6e9eecf1b4ed1fafb981b811bac), [dual Fano registers](https://github.com/eliottcassidy2000/math/commit/3737900f81b840d1e4ce35000c6fa1e6b395d7ab), and [typed Fano-Paley transport](https://github.com/eliottcassidy2000/math/commit/1b86e4eadcd6bab19019a1226059f2f1fbf37e13). The joint read is exactly the additional named constraint, not an ordinary Hamilton inverse.
