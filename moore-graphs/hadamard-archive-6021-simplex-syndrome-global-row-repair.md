# S6021 — simultaneous simplex syndrome repair on a marked OA

Source: [fourth-column parity seam and ternary metric gadget](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/moore_fourth_column_three_vertex_gadget_20261209/README.md), with adjacent [adaptive discrete charts](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/moore_pollock_fermat_adaptive_discrete_charts_20261209/README.md). The source charges at least 52 defective rows to one triple in the q=50 strength-two array. This sequel imposes one simultaneous binary character chart on all 15 directions, not separate charts.

## Theorem

Let q=2m with m odd, k=2^r-1, r>=4. In an existing OA(q^2,k,q,2), choose a balanced binary cut of each named symbol set. Write v(x) in F2^k for the resulting row. Let C be the binary simplex code { (a dot u)_(u in F2^r nonzero) : a in F2^r }, under any bijection of column names, and allow an arbitrary fixed translated code C+c. Then the number b of rows outside C+c satisfies

    b >= ceil((2-1/k) q).

The total number of individual bit edits needed to place all rows in C+c is at least q(2^(r-1)-2). At k=15, q=50 these independent budgets are **97 actual rows and 300 actual bit edits**. The bounds do not assert attainment, and do not assume an OA can be realized by a degree-57 Moore graph.

## Proof

Use the syndrome quotient Q=F2^k/C. For a column j and any of its q named fibers, all other columns visit every symbol once. The j coordinate is constant over an even number q of rows, while each other cut has m odd ones. Thus the sum of the translated row syndromes in that fiber is s_j=[1+e_j] in Q. This is independent of c.

The simplex code has only weights 0 and 2^(r-1). Therefore the s_j are nonzero and distinct: their representatives have weight k-1, and the difference between two weights is represented by e_i+e_j. Moreover no sum of two s-type syndromes equals any s_j. Indeed 1+e_a+e_b+e_j has weight k-3 if all three indices differ, k-1 otherwise; for r>=4 neither weight is 0 or 2^(r-1).

Call b_S bad rows with one of the k syndromes s_j and b_O=b-b_S all other bad rows. For each j, let t_j count fibers containing exactly one bad row. Such a row must have syndrome s_j, and no row can serve two different columns in this role. Hence sum t_j <= b_S. Every fiber has at least one bad row; b >= 2q-t_j yields t_j>=2q-b.

Let h_j count fibers containing at least one O-type bad row; h_j<=b_O. Such fibers need at least two bad rows. Other fibers are either one S row or at least three S rows, because two S rows cannot sum to s_j. Consequently

    b >= t_j + 2 h_j + 3(q-t_j-h_j)
      >= 3q-2t_j-b_O.

Sum over columns and substitute sum t_j<=b_S to obtain (k+2)b >= 3kq-(k-2)b_O. The first count implies b_O<=b-k(2q-b). Combining gives k^2 b >= k(2k-1)q.

For the bit bound, choose any replacement row in c+C. Within each j fiber the XOR of the error vectors represents s_j. Its minimum Hamming weight is 2^(r-1)-2, since the representative has weight k-1 and a nonzero simplex word has weight 2^(r-1), with at least one such word avoiding coordinate j. The number of edits in each fiber dominates that minimum by the triangle inequality for Hamming weight. Summing disjoint fibers of one column yields the stated budget.

## Exact transition at 7 versus 15

At r=2 the three s_j are zero in Q; at r=3 the seven s_j are nonzero and distinct, but some sums of two s-types equal a third. There are exactly 42 ordered triples with this property, precisely three distinct nonzero labels whose sum is zero (the complementary four positions form the support of a simplex word). The singleton-only argument still gives b>=ceil(2kq/(k+1)), but the three-row price above needs r>=4. At r=4 and 5 no such triples exist. This identifies a precise change at rank 4, not a purported proof of the 3->5 Platonic analogy.

## Reproducible finite controls

```js
for(let r=2;r<=5;r++){
  const k=(1<<r)-1, mask=(1n<<BigInt(k))-1n, C=new Set();
  for(let x=0;x<(1<<r);x++){
    let v=0n;
    for(let j=1;j<=k;j++){
      let z=x&j,p=0; while(z){p^=1;z&=z-1}
      if(p)v|=1n<<BigInt(j-1);
    }
    C.add(v)
  }
  const S=Array.from({length:k},(_,i)=>mask^(1n<<BigInt(i)));
  let aliases=0, triples=0;
  for(let a=0;a<k;a++)for(let b=0;b<k;b++){
    if(a<b&&C.has(S[a]^S[b]))aliases++;
    for(let d=0;d<k;d++)if(C.has(S[a]^S[b]^S[d]))triples++;
  }
  console.log(r,k,S.filter(x=>C.has(x)).length,aliases,triples)
}
for(let b=50;b<=100;b++){
  let f=[];
  for(let o=0;o<=b;o++){
    let t=Math.max(0,100-b,Math.ceil((150-b-o)/2));
    if(15*t<=b-o)f.push([b,o,t])
  }
  if(f.length){console.log(f);break}
}
```

Observed (r,k,zero,alias,triple): (2,3,3,3,27), (3,7,0,0,42), (4,15,0,0,0), (5,31,0,0,0). The integer relaxation first survives at b=97 with b_O in 47..52. No OA attainment is inferred from this relaxation.

## Research dictionary

- S6020's actual terrace cycle code charges errors on the named coordinate register. Here the syndrome is likewise checked on literal fibers, not abstract Hamming capacity.
- S6014's three nonzero vectors of the binary 2-space form the smallest exact character triangle, while the 15-direction analogue has an obstruction invisible to separate triple tests.
- S6015's duad carry kernel distinguishes a quotient action from a global simultaneous lift; this chart needs joint row corrections rather than local character corrections.
- Fermat S6161's majority permutation rounding has a physical link error budget; this argument gives a complementary lower bound on the rows any simultaneous character approximation must misread.
- The exact affine code is only one chart class. Arbitrary OA, non-affine local views, and Moore existence remain separate.
