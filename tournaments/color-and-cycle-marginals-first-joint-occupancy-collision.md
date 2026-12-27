# The first joint occupancy collision of color and cycle registers

Let N_(c,d) count packs of vertex-disjoint directed odd cycles with c cycles and 2d+c occupied vertices. Equivalently d sums (length−1)/2 over the cycles. Put J(x,y)=Σ N_(c,d)x^c y^d, including the empty pack. The full cycle packing polynomial is I(x)=J(x,1), and the full color/path-cover polynomial is F_q=q^n J(2,q^(−2)). The latter is the [Rédei–Berge color specialization](https://arxiv.org/abs/2307.05569), or follows by summing the odd-cycle pack formula for H over ordered color assignments: a packed cycle forces its vertices to use a common color. This refines the [negative-cycle evaluation](https://github.com/eliottcassidy2000/each-problem/commit/d79dba49c949f08c36fd56dbcacff842cb8462ba) question. The two full polynomials I and F do **not** determine the joint register J, already on eight vertices, even though F and I(−2) determine I at that order.

## Integer kernel of the two marginals

The possible nonempty cells satisfy 1≤c≤d and 2d+c≤n. The I observer reads row sums, and F reads column sums weighted by 2^c. For each c≥2 and each possible d>c, take the rectangle on rows 1,c and columns c,d. Its four entries are +1 at (c,d), −1 at (c,c), −2^(c−1) at (1,d), and +2^(c−1) at (1,c). These rectangles form an integer basis of the marginal kernel: eliminate every nonpivot cell (c,d) with c≥2,d>c; row sums then force the remaining entries of rows c≥2 to vanish, and weighted column sums force row 1. This is the formal kernel of the two reads, not an assertion that each lattice element is a difference of tournaments.

For n≤7 no such rectangle exists, since already c=2,d=3 consumes 8 sites. For n=8 there is a single possible rectangle, and it is realized.

| Outgoing masks | triangles | pentagons | heptagons | two triangles | triangle and pentagon |
|---|---:|---:|---:|---:|---:|
| [76,209,18,214,33,15,180,53] |17|57|70|27|19|
| [226,172,209,69,203,92,130,40] |17|55|72|28|18|

Both are strong. The common polynomials are
`I(x)=1+144x+46x²,qquad F_q=q⁸+34q⁶+222q⁴+216q².`
But the first J minus the second is (2x−x²)y²(1−y), exactly the negative of one of the primitive rectangles up to choice of orientation. This is stronger than a collision of just H,F₂,I(−2): both full polynomials agree. It does not contradict the distinct nine-site first failure of F,I(−2) to determine I; that question asks for a coarser target.

## Exact cycle replay

```js
function count(A){
  const n=A.length,N=1<<n,C=new Int32Array(N),size=new Int8Array(N);
  for(let m=1;m<N;m++)size[m]=size[m&(m-1)]+1;
  for(let root=0;root<n;root++){
    const b=1<<root;
    function visit(u,M){
      if(size[M]>=3 && size[M]%2 && (A[u]&b)) C[M]++;
      if(size[M]>=7)return;
      for(let w=A[u]&~(M|(b-1));w;w&=w-1){
        const v=w&-w;visit(31-Math.clz32(v),M|v);
      }
    }
    visit(root,b);
  }
  let out=[0,0,0,0,0];
  for(let u=1;u<N;u++) if(C[u]){
    out[(size[u]-3)/2]+=C[u];
    if(size[u]===3)for(let v=1;v<N;v++)if(C[v]&&!(u&v)){
      if(size[v]===3&&u<v)out[3]+=C[u]*C[v];
      if(size[v]===5)out[4]+=C[u]*C[v];
    }
  }
  return out;
}
if(count([76,209,18,214,33,15,180,53]).join()!=="17,57,70,27,19")throw Error("first");
if(count([226,172,209,69,203,92,130,40]).join()!=="17,55,72,28,18")throw Error("second");
```

Ordinal padding leaves J unchanged and adds only a common factor q per singleton to F, so the ambiguity extends to larger tournament orders. The witnesses address these two polynomial observers, not the classification of their fibers in general.
