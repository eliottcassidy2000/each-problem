# The Singer splice has an exact rank-one degree barrier

Source: [square15 Ferrers/Singer syndrome](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/square15_ferrers_singer_syndrome_20261209/README.md). Adjacent sources: [fixed-spine tournament cube and Zeckendorf packing](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/tournament_cube_zeckendorf_ferrers_packing_20261209.md), [343-clock endpoint split](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/square15_endpoints_and_343_split_clock_20261209.md), [64–39–20 high bit](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/square_prime_bit_39_wedge_20261209/README.md).

Let V=F2^d, d>=2, L(x)=alpha*x for a primitive field element. L is even as a permutation: its cycles are a fixed point and a cycle of odd length 2^d-1. Any full 2^d-cycle is odd. The source merges these by swapping two outputs, with degree two in dimension three. Here is the all-order obstruction even if arbitrarily many sites may change.

## One-direction theorem

Fix any nonzero v and permit F(x)=L(x)+v f(x) with an arbitrary Boolean function f, not necessarily a local predicate. Put u=L^(-1)v. Then L^(-1)F preserves the pairs {x,x+u}. It is a permutation iff f is constant on each pair, i.e. f descends to g on V/<u>. Its sign is (-1)^(sum g), each nonzero g value swapping one pair. Thus if F is a full cycle, the parity of the truth table of g is odd, which is exactly its top algebraic-normal-form coefficient. Necessarily deg(g)=d-1. Linear changes of coordinates preserve algebraic degree, hence deg(f)=d-1. For d>=3 the same is the degree of F, with no cancellation against L. This is independent of the count of edited sites. The bound is sharp for every v by taking g to be the indicator of the zero quotient class; the one transposition joins zero to the nonzero Singer cycle. Exactly two sites change. Conversely every two-site permutation repair of L that makes one cycle is such a transposition involving the zero output, so there are 2^d-1 such repairs.

In particular no quadratic rank-one correction to a Singer clock can make the full binary clock when d>=4, even allowing any predicate support. The rank-one support and algebraic degree are different budgets; the former is just one direction and two modified sites, the latter grows without bound.

## Two-direction barrier

More generally take F-L valued in an at most two-dimensional linear subspace. Enlarge it to a two-plane if necessary. Normalize by L^(-1) and choose coordinates (y,z) with y in F2^2 and z in F2^(d-2), so the repaired permutation fixes z pointwise. Every permutation of the four y values is affine (AGL2(F2) has order 24). Write its local linear part as M(z)=[[a,b],[c,e]]; each entry is a discrete derivative in a y coordinate, of degree <=t-1 if F has degree t. The translations are even on four sites. For the six invertible binary matrices, the odd-sign bit is
```
s(z)=b+c+bc+a+e.
```
This follows directly by checking identity, the three involutions and the two order-three elements. Therefore deg(s)<=2(t-1). For a full cycle the sum over all z of s(z) must be odd, since the Singer map is even. Hence d-2<=2(t-1), or t>=ceil(d/2). This bound does not claim sharpness for rank two. In particular even a two-direction quadratic repair cannot work at d>=5.

The first proof also gives the usual single-output feedback obstruction without choosing the Singer basis. The cyclic coordinate rotation on F2^d is even for d>=3 (each adjacent coordinate swap exchanges 2^(d-2) pairs); adding feedback on the last bit forces an odd truth table on the other d-1 bits for a full cycle. Thus its degree is exactly d-1.

## Finite replay

All feedback predicates on d-1 bits for d=2,3,4,5 were scanned (4+16+256+65536=65812), with full cycle counts 1,2,16,2048 and respective predicate degrees 0,2,3,4. The d=2 coordinate rotation is odd, explaining the special constant case, not contradicting the Singer splice theorem.
```js
for(let d=2;d<=5;d++){
 let N=2**d,M=N/2,count=0,h={};
 for(let f=0;f<2**M;f++){
  let x=0,k=0;do{x=(x>>1)|(((x&1)^((f>>(x>>1))&1))<<(d-1));k++}while(x!==0&&k<N);
  if(k!==N)continue;count++;
  let a=Array.from({length:M},(_,i)=>(f>>i)&1);
  for(let b=1;b<M;b*=2)for(let i=0;i<M;i++)if(i&b)a[i]^=a[i^b];
  let r=0;for(let i=0;i<M;i++)if(a[i])r=Math.max(r,i.toString(2).replace(/0/g,"").length);
  h[r]=(h[r]||0)+1;
 }console.log(d,count,h);
}
```

The tournament cube has a literal three-bit feedback register, and the one physical chord in the square-15 path selects the unique direction correction. Higher-order projective charts retain the one-switch splice, but not its quadratic simplicity. This gives a recursive 3-to-5 obstruction based on a conserved parity rather than the coincidence of two small numbers. It is compatible with Opus's [overlap-cocycle deletion result](https://github.com/eliottcassidy2000/each-problem/commit/2653689fb4025522cb7ab12d45c3eca827a1c6f8): a local mark can reconstruct global information only when the overlap law supplies the missing invariant. Neither statement gives arbitrary low-degree permutation classification, a physical square-sum graph at all dimensions, or general Chan–Pak.
