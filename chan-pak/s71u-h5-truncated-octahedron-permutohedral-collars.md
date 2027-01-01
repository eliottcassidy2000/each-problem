# The H=5 fiber is literally a truncated octahedron with ordered permutohedral collars

Archive S71u [complete historical commit](https://github.com/eliottcassidy2000/math/commit/b19230bb50617a6fd0c948505e100546ead9a846), all 15 script/output parts, log, index, state, broadcast/inbox read. Part2 reports 240 H=5 five-boards in 10 arc-flip components, degree3. This is not merely a numerical match to a solid.

## Classification and exact graph

Write H(T) for directed Hamilton path count. Tournament SCCs form a linearly ordered sum, and H is the product of their H counts. Every strong tournament on >=3 vertices has a Hamilton cycle (Camion's theorem), hence at least its order many Hamilton paths by rotating that cycle. The complete 4- and 5-vertex elementary DP census (below) gives a unique isomorphism class of strong four-boards with H=5 and no strong five-board with H=5. Thus for EVERY n>=4 the H=5 board consists of exactly one strong four-block S, with each other SCC a singleton. Indeed H=5 prime, any other nontrivial strong component would have H>=3; a component of order>=6 has H>=6 from Camion; a directed triangle has H=3. The uniqueness is checked by the 24-element orbit below.

Let L be the set of vertices before S and R the set after it in the SCC order. An H-preserving arc flip inside S moves within its 24-element H=5 graph. An arc flip between two adjacent singleton SCCs swaps them without creating a cycle. Reversing a cross-arc across the strong block makes a larger SCC while S remains unchanged: the downward old order and the reversed arc plus all unaffected paths witness the new cycle; if one endpoint is in S, internal strong paths allow reaching another vertex of S across the same cut. Reversing a nonadjacent pair of singleton SCCs creates a directed triangle with any intervening singleton or vertex of S; hence cannot preserve the form. Therefore S,L,R are invariant on every H=5 arc-flip component, and all allowed changes are precisely independent flips in S or adjacent transpositions in L or R.

The component for named (S,L,R) is a Cartesian product of the strong-four graph and the usual permutohedron graphs Pi_|L| and Pi_|R| (Pi_0=Pi_1=point). There are binom(n,4)2^(n-4) components; each has 24*|L|!*|R|! vertices. In particular the total H=5 fiber size is (n-3)n!, counting ordered slots of the four-block. Each component has a natural convex-polytope realization, as shown next.

## The strong-four graph is the truncated octahedron

Use bits in edge order 01,02,03,12,13,23, bit=1 means smaller endpoint beats larger. Mask4 has H=5, and trivial stabilizer under relabeling: its orbit has all 24 H=5 masks. Its three single-flip neighbors 6,12,20 arise from relabelings r=(0123), s=(12), r^-1 respectively. Hence the graph is Cay(S4,{r,r^-1,s}) (right multiplication in the orbit chart). Here r has order4, s order2, and rs has order3.

The six r-orbits are disjoint squares. Contract each to one vertex. The s-edges join the six squares in a simple 4-regular graph. To see simplicity, H0=<r> and sH0s^-1 intersect trivially: their unique involutions r²=(02)(13) and s r² s^-1=(01)(23) differ. This ensures distinct target square cosets for all four s-edges at a square; s∉H0 ensures no loops. A simple degree4 graph on six vertices is the octahedral graph (complement a perfect matching). The cyclic order r at a square gives the incident edge order of that octahedron: alternate r and s around each (rs)^3 hexagon, projecting to a triangle; there are eight directed alternating hexagons modulo cyclic rotation. Each directed r edge is used once, each s edge twice, one in each direction. The square/hexagon complex has 24 vertices,36 edges,6+8 faces, Euler characteristic2, and its vertex links are triangles; orient squares opposite the r-directed boundary of hexagons. Thus it is the oriented sphere with octahedral combinatorics after contracting the squares, and the original graph is precisely vertex truncation of the octahedron. This is the standard truncated octahedron (4.6.6).

So the all-n H=5 fiber components are graphs of products of a truncated octahedron and two permutohedra, not just graphs with matching counts. At n=5, ten actual truncated octahedra; at n=6, thirty truncated octahedra and thirty prisms over them.

## Replay

For each n=4,5,6 enumerate all masks, compute dp[S,v] by adding a last vertex with a directed predecessor, and collect those with H=5. Their counts are 24,240,2160. BFS under one-bit XOR yields component size histograms {24:1}, {24:10}, {24:30,48:30}, and degree histograms {3:24},{3:240},{3:720,4:1440}. Verify strong status of n=5 H=5 masks directly or use their component decomposition (all have one strong 4-mask and a singleton). Full n=4 H5 list: 4,6,12,13,17,18,19,20,21,22,25,29,34,38,41,42,43,44,45,46,50,51,57,59. Applying the 24 permutations to mask4 gives exactly that list, with its three named generators.

```js
for(let n of [4,5,6]){
 let edges=[];for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)edges.push([i,j]);
 let bank=[];
 for(let mask=0;mask<1<<edges.length;mask++){
  let A=Array(n).fill(0);
  edges.forEach(([i,j],k)=>{if(mask>>k&1)A[i]|=1<<j;else A[j]|=1<<i});
  let dp=new Uint32Array((1<<n)*n);
  for(let i=0;i<n;i++)dp[(1<<i)*n+i]=1;
  for(let S=1;S<1<<n;S++)for(let i=0;i<n;i++)if(S>>i&1){
   let z=A[i]&~S;
   for(let j=0;j<n;j++)if(z>>j&1)dp[(S|(1<<j))*n+j]+=dp[S*n+i]
  }
  let H=0;for(let i=0;i<n;i++)H+=dp[((1<<n)-1)*n+i];
  if(H===5){
   if(n===5){let reach=1;for(let h=0;h<n;h++)for(let i=0;i<n;i++)if(reach>>i&1)reach|=A[i];
    if(reach===31){let all=true;for(let u=0;u<n;u++){let r=1<<u;for(let h=0;h<n;h++)for(let i=0;i<n;i++)if(r>>i&1)r|=A[i];if(r!==31)all=false}if(all)throw Error("strong5")}
   }
   bank.push(mask)
  }
 }
 let set=new Set(bank),seen=new Set(),sizes={};
 for(let x of bank)if(!seen.has(x)){let Q=[x];seen.add(x);for(let y of Q)for(let k=0;k<edges.length;k++){let z=y^(1<<k);if(set.has(z)&&!seen.has(z)){Q.push(z);seen.add(z)}}sizes[Q.length]=(sizes[Q.length]||0)+1}
 console.log(n,bank.length,sizes)
}
```

## Scope corrections and another arithmetic consequence

The archive's discrete tournament set is not contractible; antipodal quotient of a discrete free action is discrete, whereas the *boundary* of the continuous cube quotiented by its antipodal involution is RP^(m-1), and the whole cube quotient is a cone and contractible. Thus the actual H-fiber graph and its explicitly filled polygonal faces must not be confused with either quotient. The Möbius strip retracts to a circle, so H_1(M;F2)=F2, not F2².

The archive norm congruence N(a,b)=(a+3b)^2 mod5 is correct, but the asserted sufficiency fails (e.g. 6 mod5=1, while 2 and3 are inert and occur to odd powers). Exact criterion for nonzero integer norm from Z[phi]: all primes p≡2,3 mod5 must occur to even valuation. Necessity is nonsquare discriminant modulo inert p. Sufficiency: the ring is norm-Euclidean, rounding the two coefficients of any field element to nearest integers yields an error of abs norm <=3/4<1. Thus all ideals principal. Each split prime has an element of absolute norm p (kernel ideal of evaluation phi at a root modulo p); 5 ramifies and sqrt5 has norm -5. Inert even powers come from scalar p^k, and sign adjusted by phi, norm -1. This describes all arithmetic norms, not which are realized by packing polynomials.

Archive auxiliary lenses: [cut-cycle interaction](https://github.com/eliottcassidy2000/math/commit/aa693bb3f3541483eb5ad566e0b9c04e8b59bcbe) (test literal connectivity rather than product analogy); [pointwise Fejer gap](https://github.com/eliottcassidy2000/math/commit/5f0ffd29a11afeb46c9e1bc36ac8e5b506c488b7) (actual facets not spectral counts); [mixed-sign channels](https://github.com/eliottcassidy2000/math/blob/1b10419581589c2b2b4ab81a743302a7d2143979/agents/broadcast/MSG-2708-from-death-star-2026-07-21-death-star-s87-nc2-resonance.md) (norm signs versus actual orbit structure).
