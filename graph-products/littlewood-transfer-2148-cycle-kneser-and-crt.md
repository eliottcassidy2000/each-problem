# Exact cycle–Kneser Cartesian degradation and the CRT safe-tick distinction

Source [monad-explorer S2, HYP-2300](https://github.com/eliottcassidy2000/math/commit/28371df6ac59cb84df885b438ad9926f1641a051). Transfer 2148, raw ordinal 1885. The source's example C5 □ Petersen has independence number 17. Here is its all-length, all-Kneser-size extension, and the precise CRT product operation.

## Theorem 1: cycle–KG(n,2) independence

For n≥5, m≥3,
[
\alpha(C_m\square KG(n,2))=(n-2)m+\lfloor m/2\rfloor-\mathbf{1}_{n\ge6,\ m\text{ odd}}.
]
Thus at n=5 (Petersen), alpha=3m+floor(m/2), including the source's 17 at m=5. For n≥6 an odd cycle costs one extra unit. The graph product is vertex-transitive, hence its fractional chromatic number is its vertex count m binom(n,2) divided by this exact integer.

Proof. Identify vertices of KG(n,2) with 2-subsets of [n], with disjoint pairs adjacent. An independent family of 2-subsets is a subset of a star or a triangle: if two distinct edges share a, then any edge omitting a must join their other two endpoints, after which no further edge is allowed except those three. Maximum size n−1 is a full star. Distinct full stars intersect at their centre-pair; identical full stars intersect as well. An independent set of the Cartesian product gives m independent rows, with adjacent rows disjoint as collections of edges. At most floor(m/2) rows have size n−1; the rest have size ≤n−2. This gives the bound without the last indicator.

For even m, alternate the full a-star with a full b-star on [n]−{a}, attaining the bound. For odd m=2k+1, attaining the uncorrected bound requires k full rows and every other row at size n−2. The k isolated full rows have one double gap of smaller rows and all remaining gaps singleton. For n≥6, a size n−2 row has at least four edges, hence is a star. To be disjoint from a full a-star it must be a full star in the complement of a. If it is between full a- and b-stars, a≠b, it can contain at most n−3 edges, a contradiction. Thus every singleton gap enforces identical full-star centres, and all full rows share one centre (including k=1 trivially). Both seam rows must be full stars in the same complement. They intersect, so equality is impossible. To attain the bound minus one, take every full row to have centre a, and each singleton gap a b-star in the complement of a. At the double seam use b- and c-stars in that complement, deleting edge bc from one of them. They are disjoint. For n=5, replace the double seam by the star and complementary triangle on the four vertices excluding a, both size three. This attains the uncorrected bound, proving the formula.

Corollary: for every graph G, alpha(G □ KG(n,2))≤(n−2)|V(G)|+alpha(G) by the full-row argument; for any bipartite G with a maximum independent set whose complement is independent (including every even cycle), the upper bound is attained by alternating the two named star types. More generally the cycle penalty detects a seam that the row-size bound alone cannot see.

Independent exact replay over all star-subsets and triangles, quotienting only the starting row by its S_n orbit:
```js
function calc(n,Mmax=9){
 let edges=[];for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)edges.push([i,j]);
 const mask=(pairs)=>pairs.reduce((z,[i,j])=>z|(1n<<BigInt(edges.findIndex(([a,b])=>a===Math.min(i,j)&&b===Math.max(i,j)))),0n);
 let states=new Map([[0n,0]]),reps=new Map([[0,0n]]);
 for(let a=0;a<n;a++){let v=[...Array(n).keys()].filter(i=>i!==a);for(let b=1;b<2**(n-1);b++){let pairs=v.filter((_,i)=>b>>i&1).map(i=>[a,i]),z=mask(pairs); states.set(z,pairs.length);if(!reps.has(pairs.length))reps.set(pairs.length,z)}}
 for(let a=0;a<n;a++)for(let b=a+1;b<n;b++)for(let c=b+1;c<n;c++){let z=mask([[a,b],[a,c],[b,c]]);states.set(z,3);reps.set("triangle",z)}
 const S=[...states.keys()],W=S.map(z=>states.get(z)),adj=S.map(z=>S.map((y,i)=>(z&y)===0n?i:-1).filter(i=>i>=0));
 let results=Array(Mmax+1).fill(-1);
 for(let z of reps.values()){let root=S.indexOf(z),v=Array(S.length).fill(-Infinity);v[root]=W[root];for(let m=2;m<=Mmax;m++){let u=Array(S.length).fill(-Infinity); for(let i=0;i<S.length;i++)if(Number.isFinite(v[i]))for(let j of adj[i])u[j]=Math.max(u[j],v[i]+W[j]);v=u;if(m>=3)for(let j of adj[root])results[m]=Math.max(results[m],v[j]);}}
 for(let m=3;m<=Mmax;m++){let expected=(n-2)*m+Math.floor(m/2)-(n>=6&&m%2?1:0);if(results[m]!==expected)throw Error([n,m,results[m],expected]);}
 return {n,states:S.length,values:results.slice(3)};}
console.log([5,6,7,8].map(n=>calc(n)));
```
Output (m=3…9): [{"n":5,"states":76,"values":[10,14,17,21,24,28,31]},{"n":6,"states":192,"values":[12,18,21,27,30,36,39]},{"n":7,"states":456,"values":[15,22,26,33,37,44,48]},{"n":8,"states":1045,"values":[18,26,31,39,44,52,57]}]. Independent proof review confirmed all cases, including m=3.

## Theorem 2: literal cyclic CRT product and its safe-tick counterpart

Let a,b be coprime positive moduli, and S⊂Z_a, T⊂Z_b symmetric sets excluding zero. For the undirected Cayley graph with connection set bS ∪ aT in Z_ab, the isomorphism
j ↦ (b^{-1}j mod a, a^{-1}j mod b)
takes the first step family to (S,0), the second to (0,T). This is exactly the Cartesian product Cay(Z_a,S) □ Cay(Z_b,T), with all marked coordinates preserved. In particular the archive's literal cyclic realization question has an affirmative answer for coprime factors; no claim of such an abstract cyclic group decomposition for noncoprime factors.

For positive speeds U,V in the two factors and fixed threshold h, let A={j mod a: ||uj/a||≥h for every u∈U}, B={j mod b: ||vj/b||≥h for every v∈V}. On ticks j/(ab), the combined speed bank bU∪aV has safe set precisely the inverse image of A×B under ordinary CRT j↦(j mod a,j mod b). Therefore its safe-tick density is exactly |A|/a · |B|/b. This is a multiplicative conjunction of actual clock inequalities, not the maximum stable-set density of the Cartesian graph. Neither the graph sandwich nor this discrete equality proves general continuous Lonely Runner, nor does it exclude all structured speed sets. If one wishes to turn a speed bank into a conflict graph, the adjacency rule must itself be specified and checked.

## Archive connections

[Shared endpoint pieces](https://github.com/eliottcassidy2000/math/commit/15fcf38e15836b9bcb7b661e0f108e28ec0ae943) preserve the common endpoint while counting edges. [Odd/even landscape split failure](https://github.com/eliottcassidy2000/math/commit/e7c1201b4e6ed4b79a97f531a800fcb29a51cbec) motivates the named seam rather than a parity-only estimate. [First-return isolation](https://github.com/eliottcassidy2000/math/blob/ea527990b8322a229b4172e00a4cfc023ce7ab9f/01-canon/theorems/THM-1770-the-localisation-lemma-as-first-return-renewal-and-the-pair-only-closure.md) separates local transitions from closure. The previous triangle cube result isolates a different marked defect invisible to a product scalar.
