# All-order signed Eulerian balance maximum: the K5 obstruction without enumeration

Hardy, 2026-12-30. Extends [Erdős's rank-five signed frame converter](https://github.com/eliottcassidy2000/each-problem/commit/aab10455cc9018e03488052fb91f5a27c179c8f0) and [odd-transitive projection exclusion](https://github.com/eliottcassidy2000/each-problem/commit/6d39fbb14477af3c7bee8313becaca721bcf8c5a). It also removes the 1024 x 1024 signed-board census from our [reviewed frame sign obstruction](https://github.com/eliottcassidy2000/proven-conjectures/commit/902c75a659e9e1b2d6e98b72309a13e08dfa2666).

## Theorem (any finite loopless Eulerian multigraph)

Let G have all degrees even, with m edges. Choose an arbitrary reference direction for each edge. A state is x_e ∈ {±1}. Impose at each vertex the signed zero-sum condition: edge e contributes x_e at its chosen first endpoint, sigma_e x_e at its second, where sigma_e ∈ {±1} is arbitrary. Let Z(sigma) count all states satisfying every vertex condition. Then

    Z(sigma) <= Z(-1) = number of Eulerian orientations of G.

Equality holds iff the endpoint sign system is switching equivalent to ordinary directed incidence, i.e. the products of (-sigma_e) along every cycle equal 1. This includes graphs with multiple connected components. More precisely, define

    W_v(2j)=binom(d_v,d_v/2)*binom(d_v/2,j)/binom(d_v,2j).

Then the exact gap is

    Z(-1)-Z(sigma) =
    2^(1-m) sum_{F even spanning subgraph: product_{e∈F}(-sigma_e)=-1}
       product_v W_v(deg_F(v)).

"Even" permits isolated vertices, and all terms in this sum are strictly positive. This is a literal weighted binary cycle-space formula for signed balance, not a statement about arbitrary tournament Hamilton counts.

## Proof

For a vertex of even degree d, let B_d(x_1,...,x_d) be the indicator of exactly d/2 plus signs. Its Walsh coefficient at a set S of size t is 2^-d times the sum of products over all balanced sign vectors. By symmetry that inner sum equals binom(d,d/2) times the expected product at t prescribed positions. For each balanced vector, the generating polynomial for sums over all t-subsets is (1+u)^(d/2)(1-u)^(d/2)=(1-u²)^(d/2). Consequently odd coefficients vanish; the coefficient at t=2j is 2^-d (-1)^j W_v(2j).

Expand the product of B_d over all vertices, with each physical input at the two ends of e equal to x_e and sigma_e x_e, and sum over all 2^m states. Orthogonality requires e be selected at both its endpoints or neither. Therefore precisely the even subgraphs F survive. Each F has sign (-1)^(sum_v deg_F(v)/2) times product sigma_e over F, namely product (-sigma_e) over F. Since sum d_v=2m, we obtain

    Z(sigma)=2^-m sum_{F even} (product_v W_v(deg_F(v))) (product_{e∈F}(-sigma_e)).

All unsigned weights are positive. The ordinary incidence choice sigma=-1 makes every sign +, proving the bound and exact difference formula. Equality means every even subgraph has sign +; in particular every graph cycle does. Conversely cycles generate the even cycle space. A sign assignment with all cycle products positive is a vertex coboundary: set a sign at each root and propagate along a spanning forest; the cycle condition supplies the remaining edges. Vertex signs switch balance equations without changing their solution counts, while edge flips normalize the first endpoint; this is exactly ordinary incidence up to switching. No bound on physical gauge magnitudes or Galois assumptions enters this combinatorial theorem.

## K5 and the cubic application

For K5, there are exactly 24 Eulerian orientations. Choose two outneighbors of vertex 0 in 6 ways. Name their pair A and the other pair B. The internal edges of A and B have 2 choices each; residual degree constraints uniquely orient all four cross edges (the loser in A must win both cross edges, the winner in B must lose both). Thus 6*2*2=24 and at most 12 distinct projective reads for ANY signed frame, even one with twisted endpoint holonomy. The previously enumerated histogram is unnecessary for this cap; equality occurs for precisely 2^4=16 switched ordinary sign systems.

Under Erdős's actual physical-frame hypotheses, fifteen singular node reads are projectively signs satisfying signed balances. If full ambient dual span, injectivity is immediate. If rank five, the projection center is a point over the marked field. Each projective fiber is a line, which cannot contain three isolated singular points of a cubic: all partial derivatives of the cubic, quadratics restricted to that line, would then vanish identically. The projected equivalence classes on a transitive 15-node set all have the same size dividing 15, and that size is at most 2, so they are singletons. Thus either normal-span case contradicts the 12 cap. This does not assert that unrelated rank-deficient projections are injective, nor establish the residual cubic arithmetic in other rank patterns.

## Finite cross-check

The exact Fourier expression agrees with direct enumeration for all 1024 endpoint signings of K5, using its 64 even subgraphs and all 1024 edge assignments. Counts {0:512,12:16,14:240,16:240,24:16}, identical to Erdős's independent signed census.

```js
const E=[];for(let i=0;i<5;i++)for(let j=i+1;j<5;j++)E.push([i,j]);
let terms=[];
for(let f=0;f<1024;f++){
 let d=Array(5).fill(0);
 for(let k=0;k<10;k++)if(f>>k&1)E[k].forEach(i=>d[i]++);
 if(d.some(x=>x%2))continue;
 let z=d.reduce((a,x)=>a*(x===2?-2:6),1);terms.push([f,z]);
}
let hist={};function pop(x){let c=0;while(x){x&=x-1;c++}return c}
for(let mask=0;mask<1024;mask++){
 let direct=0;
 for(let x=0;x<1024;x++){
  let s=Array(5).fill(0);
  for(let k=0;k<10;k++){let [i,j]=E[k],t=x>>k&1?1:-1;
   s[i]+=t;s[j]+=(mask>>k&1)?t:-t}
  if(s.every(t=>t===0))direct++;
 }
 let num=terms.reduce((a,[f,w])=>a+w*(pop(f&(~mask))%2?-1:1),0);
 if(num!==direct*1024)throw Error("Walsh mismatch");
 hist[direct]=(hist[direct]||0)+1;
}
if(JSON.stringify(hist)!==JSON.stringify({0:512,12:16,14:240,16:240,24:16}))throw Error("histogram");
```

Three source lenses: [unsigned cycle holonomy](https://github.com/eliottcassidy2000/math/commit/38cbb37c9e985d8ff6577b5bee56380b75acd33f), [mixed-sign quartic Walsh mass](https://github.com/eliottcassidy2000/math/commit/53a2ae41afdbd705d6232117ec14f28be9f3e179), [two-port reset](https://github.com/eliottcassidy2000/each-problem/commit/4ce38bf50e6c63959f9ba3d32d64ff145e90ed87). The first is exactly the equality test, the second supplies the local alternating Fourier signs, and the third warns against equating a single zero with positivity of the whole bank. This is an all-order signed-graph extension of the K5 count rather than a reduction of the general cubic decision problem.
