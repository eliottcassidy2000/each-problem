# Typed K4 core at the third support deficit: exact arm polynomials and two-terminal reduction

Extend the [three typed theta formulas](https://github.com/eliottcassidy2000/each-problem/commit/607511b86fe604bca2a65c7dcd8ea91f470dc81b) and [unicyclic incidence seam](https://github.com/eliottcassidy2000/math/commit/235ae273aadcd7837f231128cff5c9d708a389f0). A cycle-occurrence node O represents one color; a physical-site joint S imposes all different colors on its actual incident occurrences. In the incidence core, each degree-two site contributes one ordinary edge in the overlap graph. Allow chains of such binary joints along a fixed kernel; let L_e be the count of these joints along arm e (same as theta source's actual binary-step count). When L_e=0 the two incident occurrence ports coincide and must be contracted before interpreting strict inequality edges.

## Arbitrary branch core with positive arm lengths

Expand each physical-site branch node of degree d into d occurrence ports joined by an ordinary K_d; each occurrence branch remains one vertex. Contract coinciding ports first, removing repeated ordinary constraint edges (if a loop imposes inequality on the same color, there is no coloring). Let K be this expanded finite kernel. Its edges are either arm edges with variable positive integer length L_e or fixed clique edges (length 1). The overlap graph is obtained by replacing each arm with a path of L_e edges.

For a path of length L with specified endpoint colors, its equal and distinct kernels are
E_L(q)=((q−1)^L+(q−1)(−1)^L)/q,
D_L(q)=((q−1)^L−(−1)^L)/q.
Thus at q=0 the common factor (−1)^(L−1) leaves L−1 for equal and L for distinct, or L−1[equal]. Expand the product on all kernel edges, before summing over colors. For a selected edge set F whose endpoints are forced equal, the number of unrestricted colorings is q^{c(F)}. To read the linear coefficient only connected spanning F survive, and the common signs from subdivisions cancel the normalization of the absolute chromatic coefficient. Consequently
```
weight(subdivided K)=Σ_(F spanning connected) (−1)^(|F|−|V(K)|+1) ∏_(e notin F) L_e .
```
Use L_e=1 on fixed clique edges. This formula also follows by taking the q derivative of the exact polynomial path transfer; no q=0 coloring argument is being assumed. It is a finite multilinear polynomial for arbitrary arm lengths, with all coefficients calculated from the small typed kernel rather than the expanded packet. If multiple paths impose duplicate inequalities of length1, retaining repeated edges is harmless: color-product constraints are idempotent and the inclusion–exclusion gives the same result.

For pure occurrence-end theta, the formula reduces to ab+bc+ca−a−b−c+1, agreeing with the prior result. Expanding site ends into triangular cliques before the same calculation explains why site and occurrence endpoints are inequivalent despite the same incidence rank.

## Third incidence surplus: K4 core

The K4 kernel on four trivalent branch nodes has six arms and incidence cycle rank3, so occurs at exactly the next support deficit. Positive arms ensure no shared-port degeneracy. For four occurrence ends and arbitrary six L_e,
weight=e₃(L)−Σ_v ∏_(e incident v)L_e−e₂(L)+e₁(L)−1,
where e_j are elementary symmetric polys. Indeed there are sixteen spanning trees, the complement triple cannot be a star (four choices excluded), and every four-edge subset and five-edge subset of K4 is connected. With all lengths1 weight=6.

For common positive arm length L, let k denote the number of the four trivalent ends that are physical sites. The symmetry of K4 makes only k relevant. Exact kernel polynomials are:
| site ends k | absolute linear chromatic coefficient |
|--:|:--|
| 0 | 16L³−15L²+6L−1 |
| 1 | 32L³−6L² |
| 2 | 64L³+36L²+2L |
| 3 | 128L³+168L²+60L+6 |
| 4 | 256L³+528L²+336L+64 |

These are genuinely different typed cases, even with the same three support deficits and equal arm lengths. The all-site case is the truncated-tetrahedron kernel when L=1, retaining four distinct clique joints.

The top coefficient has a general tree explanation. In any connected incidence kernel with trivalent or higher-valence site ends, cycle surplus r (of the unexpanded kernel), a term of arm-degree r omits r arms, leaving an underlying spanning tree. For connectedness every expanded site clique then has to be connected internally: the underlying tree offers no alternative route connecting two disjoint components of one site gadget. Conversely any such internal connected choices suffice. Summing their signed contributions gives (d_s−1)! per site of valence d_s, by the linear coefficient of χ(K_(d_s)). Thus highest homogeneous term is precisely
[Π_sites (d_s−1)!] Σ_(trees T of underlying core) ∏_(arms e notin T)L_e.
This establishes the common multiplier 2^k ×16 above by a structural proof, not interpolation. Lower-degree terms retain which branch types occupy which locations. Attached incidence trees retain the factorial factors already proved in the theta note.

## Which kernels need only two boundary colors?

Every subnetwork with a separator consisting of exactly two named occurrence ports has an equal-vs-unequal kernel, regardless of its internal complexity, by simultaneous permutation of the color labels. A physical-site separator is not automatically such a port separator: a degree-three site has three distinct boundary colors, and with other sites across the seam the entire boundary equality partition may be needed. Even a simple three-terminal occurrence star has q−r choices for its central color, where r is the number of distinct boundary colors; the first two boundary colors' equality alone cannot specify r. One may compose two-port kernels in series or parallel, but replacing a triple port by an unmarked scalar would erase its clique constraint. The arm expansion handles all these typed boundaries without treating them as identical.

## Replays

64 unequal-arm choices L_e∈{1,2} for pure K4 verify the formula by independent exhaustive edge subsets of the *subdivided graph*. For each of five branch-type counts, an expanded-kernel connected-edge census verifies every polynomial coefficient for common L (at most 12 vertices and 18 edges).

```js
const E=[[0,1],[0,2],[0,3],[1,2],[1,3],[2,3]];
function conn(v,edges,bits){let p=Array.from({length:v},(_,i)=>i);const f=x=>p[x]===x?x:p[x]=f(p[x]);let c=v,n=0;for(let i=0;i<edges.length;i++)if(bits>>i&1){let [a,b]=edges[i];a=f(a);b=f(b);if(a!==b){p[a]=b;c--}n++;}return [c===1,n]}
function direct(v,edges){let t=0;for(let b=0;b<(1<<edges.length);b++){let [ok,n]=conn(v,edges,b);if(ok)t+=(-1)**(n-v+1);}return t}
function formula(v,edges,L){let s=0;for(let b=0;b<1<<edges.length;b++){let [ok,n]=conn(v,edges,b);if(ok){let x=(-1)**(n-v+1);for(let i=0;i<L.length;i++)if(!(b>>i&1))x*=L[i];s+=x}}return s}
function subdiv(v,edges,L){let out=[];for(let i=0;i<edges.length;i++){let [a,b]=edges[i];for(let j=1;j<L[i];j++){out.push([a,v]);a=v++;}out.push([a,b]);}return[v,out]}
let checks=0;for(let mask=0;mask<64;mask++){const L=E.map((_,i)=>1+(mask>>i&1));let [v,G]=subdiv(4,E,L),a=direct(v,G),b=formula(4,E,L);let e1=L.reduce((s,x)=>s+x,0),e2=0,e3=0;for(let i=0;i<6;i++)for(let j=i+1;j<6;j++){e2+=L[i]*L[j];for(let k=j+1;k<6;k++)e3+=L[i]*L[j]*L[k]}let stars=0;for(let v=0;v<4;v++)stars+=E.reduce((p,e,i)=>e.includes(v)?p*L[i]:p,1);if(a!==b||b!==e3-stars-e2+e1-1)throw Error("K4");checks++}return checks
```
```js
const E=[[0,1],[0,2],[0,3],[1,2],[1,3],[2,3]];
function core(k){let id=0,ports=Array.from({length:4},(_,v)=>Array.from({length:4},(_,w)=>-1));let edges=[];for(let v=0;v<4;v++){let n=Array.from({length:4},(_,i)=>i).filter(i=>i!==v);if(v<k){for(let w of n)ports[v][w]=id++;for(let a=0;a<3;a++)for(let b=a+1;b<3;b++)edges.push([ports[v][n[a]],ports[v][n[b]],false]);}else{let j=id++;for(let w of n)ports[v][w]=j;}}for(let [v,w]of E)edges.push([ports[v][w],ports[w][v],true]);return[id,edges]}
function poly(v,edges){const out=Array(7).fill(0);for(let b=0;b<1<<edges.length;b++){let p=Array.from({length:v},(_,i)=>i);const f=x=>p[x]===x?x:p[x]=f(p[x]);let c=v,n=0,a=0;for(let i=0;i<edges.length;i++){if(b>>i&1){let [x,y]=edges[i];x=f(x);y=f(y);if(x!==y){p[x]=y;c--}n++;}else if(edges[i][2])a++;}if(c===1)out[a]+=(-1)**(n-v+1)}return out}
return Array.from({length:5},(_,k)=>{let [v,e]=core(k);return{k,v,edges:e.length,coeff:poly(v,e)}});
```

The formulas count named overlap packets with the multiplicity factorial handled separately as in the [all-length log determinant transfer](https://github.com/eliottcassidy2000/each-problem/commit/99aefeacdf8f8e37b710a8f61f468ffa04f0e568). They do not assert every incidence core type occurs on every tournament.

Three underlying historical connections: [two-state Toda transfer](https://github.com/eliottcassidy2000/math/commit/b828c0dfed84ee0c215daf221ffff75d62a9f52a) motivates preserving equality on a two-port interface; [the no-revisit distinction](https://github.com/eliottcassidy2000/math/commit/3564d8cbed535ffb1a7a803687bbd3256e3e17d9) prevents a product of modes from standing in for a named joint; [Fredholm log](https://github.com/eliottcassidy2000/math/commit/58ef3967b451589ea4ab9e1d5140b5dbc6099114) explains why the linear coefficient rather than a raw moment is relevant. New result: arbitrary small typed kernel reduction and exact third-surplus K4 polynomials.
