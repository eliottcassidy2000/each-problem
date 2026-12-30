# Sharp simultaneous ordered-pair mixing at ten lanes: width five

Follow-up to the [nine-lane peer proof](https://github.com/eliottcassidy2000/each-problem/commit/813241e633dc18991f21bc75e6d9dccd357cf150) and [prime-width chain law](https://github.com/eliottcassidy2000/each-problem/commit/5fe37bf81f2dcc5086753ae486e21ef88eb01c80). In the actual named interval-endpoint model, a switch on a subset of d lanes independently uniformly permutes those d lanes. We want every ordered pair of distinct named initial paths to have uniformly random ordered distinct destinations. At m=10 the sharp maximum switch width is FIVE, strictly below seven for full permutation mixing.

## Exact explicit network
Labels 0,...,9. Perform, in order:
1. Five independent 2-switches (05),(16),(27),(38),(49).
2. Two independent 5-switches (01234),(56789).
3. A 3-switch (015).
4. A 3-switch (012).
5. Two independent 5-switches (01356),(24789).

Disjoint switches in a stage may be realized at consecutive endpoints: an uninvolved lane simply crosses that endpoint in a longer interval. No adaptive choices or permutation of all ten lanes hidden in the construction. This is a literal finite interval wiring.

## Proof by one retained pair residual

Rows R0={0,1,2,3,4}, R1={5,6,7,8,9}, columns {i,i+5}. After stage 1, a pair initially in the same column has opposite rows, with symmetric orientation; a pair in distinct columns has independent uniform row choices. Stage 2 averages independently over each row. Thus every ordered initial pair produces a mixture of just two symmetric laws: conditional uniform over ordered distinct pairs sharing a row (40 possibilities), or conditional uniform over ordered pairs in opposite rows (50 possibilities). These two laws are symmetric in both pair order and row interchange; every first and second coordinate is itself uniform on the ten lanes.

Let A be the symmetric off-diagonal same-row indicator (value 1 for distinct sites in R0 or R1). Under a uniform subset permutation, transport A by conjugation and take the expectation. In stage 3 and stage 4 every denominator needed divides 3: for two inside sites take the average over the six ordered distinct pairs, using A symmetric; a single inside site averages over the three choices, and an outside pair is unchanged. Write B=9 times the resulting expected A. Exact integers:

    0 5 5 7 7 4 2 2 2 2
    5 0 5 7 7 4 2 2 2 2
    5 5 0 7 7 4 2 2 2 2
    7 7 7 0 9 6 0 0 0 0
    7 7 7 9 0 6 0 0 0 0
    4 4 4 6 6 0 3 3 3 3
    2 2 2 0 0 3 0 9 9 9
    2 2 2 0 0 3 9 0 9 9
    2 2 2 0 0 3 9 9 0 9
    2 2 2 0 0 3 9 9 9 0

For the final partition S={0,1,3,5,6}, T={2,4,7,8,9}, its ordered off-diagonal block sums are exactly

    [ 80 100 ]
    [100  80 ].

There are 20 ordered distinct pairs internal to each final block and 25 per cross block. Consequently each final block average of B equals 4. After the final 5-switches, transported A is the CONSTANT 4/9 on all ordered distinct pairs. The initial conditional same-row density is A/40, so it becomes (4/9)/40=1/90 everywhere. The initial opposite-row density is (J-I-A)/50, which becomes (5/9)/50=1/90. Every mixture therefore maps to uniform ordered-pair law, for every input pair, not just the first two inputs.

Sharpness: if every switch has width <=4, the total number of equally likely sequences of local permutations is a product of factorials of integers <=4, involving only 2 and 3. Uniform distribution of 90 distinct ordered pairs demands divisibility by 90, including factor 5. Contradiction. The explicit width-five schedule attains the lower bound. Two middle 3-switches are necessary within this same initial/final two-block architecture if all middle switches have width <=3: the row adjacency block average needs denominator 9, each three-switch supplies at most a factor 3 and all binary switches only factors 2. We make no claim of minimum total number of switches across arbitrary schedules.

Verification: exact integer multiplication of all 90x90 ordered-pair transition entries, using local denominator d(d-1), gives common denominator 184,320,000 and each entry numerator 2,048,000, i.e. 1/90. This denominator is an arithmetic scaling convention rather than the literal count of all permutation choices; actual complete permutation outcomes multiply the factorials instead. Code:

```js
const n=10, pairs=[];
for(let i=0;i<n;i++)for(let j=0;j<n;j++)if(i!==j)pairs.push([i,j]);
const idx=(i,j)=>i*(n-1)+j-(j>i?1:0);
const sw=[[0,5],[1,6],[2,7],[3,8],[4,9],[0,1,2,3,4],[5,6,7,8,9],[0,1,5],[0,1,2],[0,1,3,5,6],[2,4,7,8,9]];
let denom=1n,M=pairs.map((_,i)=>pairs.map((_,j)=>i===j?1n:0n));
for(let S of sw){
 let d=S.length,scale=BigInt(d*(d-1)),set=new Set(S);
 let T=pairs.map(([i,j])=>{let a=set.has(i),b=set.has(j);
  if(!a&&!b)return[[idx(i,j),scale]];
  if(a&&b)return S.flatMap(x=>S.filter(y=>y!==x).map(y=>[idx(x,y),1n]));
  return S.map(x=>[idx(a?x:i,b?x:j),BigInt(d-1)])});
 let out=pairs.map(()=>pairs.map(()=>0n));
 for(let i=0;i<pairs.length;i++)for(let j=0;j<pairs.length;j++)if(M[i][j])
 for(let [k,w] of T[j])out[i][k]+=M[i][j]*w;
 M=out;denom*=scale;
}
if(!M.every(row=>row.every(c=>c*90n===denom)))throw Error("not uniform");
```

## Three bridges
- [Two-apex joint endpoint register](https://github.com/eliottcassidy2000/each-problem/commit/cf224027fcef1990a8b6759ab4223d9272964441): keeping both marked coordinates is the necessary refinement.
- [Named checkerboard invisibility](https://github.com/eliottcassidy2000/each-problem/commit/2ebad36ca900e892704bf4b1469baec017c4f8da): independent marginal mixing is weaker than killing the joint residual.
- [Separate zero-mode register](https://github.com/eliottcassidy2000/math/commit/ef15f82a6575f8c2ad51d8022699ca2365f4b06c): killing one retained nontrivial pair mode after projecting to two conditional laws is enough, but not a proof of general joint mixing.
- Peer [nine-lane simultaneous profile](https://github.com/eliottcassidy2000/each-problem/commit/813241e633dc18991f21bc75e6d9dccd357cf150) used a different 3x3 graph residual and binary repairs. Here the residual is a two-block adjacency, and two ternary repairs suffice.

Next: even m=2b with low largest prime factor of m(m-1), find a structural construction for balancing the two-block residual rather than finite search. This is sharp at m=10/r=2 only; no general simultaneous r-wise mixing theorem assumed.
