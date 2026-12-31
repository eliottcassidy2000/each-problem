# S681 — exact parity of the Hamilton-path count with one tied pair

Source [S681](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L69047-L69052): allowing one missing arc breaks Rédei parity and the complete-tournament Hamilton-count gaps.

**Theorem.** Let G be a tournament with exactly one unordered pair {u,v} made a tie, meaning both directions absent. For every vertex subset W containing u and v,

    # Hamilton paths of G[W] mod 2
      = # simple directed paths u→v in G[W]
        + # simple directed paths v→u in G[W]   mod 2,

where the endpoint paths may use ANY subset of the other vertices. If W does not contain both endpoints and W is nonempty, its Hamilton count is odd by the same argument. Thus the parity failure is controlled by a named two-endpoint path register, not simply the size or degree of either end.

## Proof by the squarefree determinant

Work in R=F2[x_i : i in V]/(x_i² : i in V). Let X=diag(x_i), A the directed adjacency of G, J the all-one matrix and M the symmetric adjacency of the missing pair. Then A+A^t=J+I+M in characteristic two. Put D_A=det(I+A X). Its expansion counts vertex-disjoint directed cycle packings in squarefree variables. Every polynomial with zero constant in R squares to zero, so D_A²=1.

The path generating polynomial (constant 1 for the empty path) is

    P_A = 1 + 1^t X (I+A X)^(-1) 1.

Indeed the geometric series is finite in the nilpotent ideal and every repeated vertex vanishes. By the determinant lemma,

    P_A = det(I+(A+J)X)/D_A
        = prod_i(1+x_i) · D_(A+M)/D_A.

For the second equality use A+J=A^t+I+M and the factorization
(I+(A^t+M)X)(I+X)=I+(A^t+I+M)X, since X²=0. The determinant of I+B^t X equals that of I+B X (transpose and det(I+CD)=det(I+DC)), with B=A+M.

Write D_(A+M)=D_A+Δ. Each term in Δ uses at least one newly inserted arc of the tied pair. Such a term has one distinguished cycle containing both u,v. If both new arcs occur it is the two-cycle; otherwise deleting its new arc leaves a simple directed u→v or v→u path in G. All other cycles are in the complement of the distinguished cycle's support.

For any fixed distinguished cycle with support S and monomial x_S, its contribution in Δ D_A is
x_S D_(A[V−S]) D_A = x_S D_(A[V−S])²=x_S,
because squarefreeness deletes all terms of D_A meeting S. Thus the ratio D_(A+M)/D_A=1+ΔD_A equals exactly

    1 + x_u x_v + Σ_{simple u↔v paths γ in G} x_support(γ).

Multiplication by prod_i(1+x_i) gives coefficient 1+1+the indicated path parity when W contains both endpoints, and coefficient 1 if not. This proves the result.

The argument applies without any strong-connectivity hypothesis and separates missing-tie parity from the full-complement/prognostic statements. It is not a claim that the actual Hamilton count is the endpoint count.

## Independent finite replay

All labeled oriented graphs with one fixed tie {0,1} through order 6, 1+4+32+512+16384=16933 cases, independently checked by exact mod-2 subset Hamilton path DP and a separate simple endpoint path recursion. JS replay:

```js
for(let n=2;n<=6;n++){
  let E=[];
  for(let i=0;i<n;i++) for(let j=i+1;j<n;j++)
    if(i||j!==1) E.push([i,j]);
  for(let m=0;m<2**E.length;m++){
    let a=Array(n).fill(0);
    E.forEach(([i,j],k)=>{if(m>>k&1)a[i]|=1<<j;else a[j]|=1<<i});
    let full=(1<<n)-1;
    let memo=new Int8Array((1<<n)*n); memo.fill(-1);
    function hp(v,S){
      if(S===full)return 1;
      let ind=S*n+v;if(memo[ind]>=0)return memo[ind];
      let b=a[v]&~S,r=0;
      while(b){let q=b&-b;b-=q;r^=hp(Math.log2(q),S|q)}
      return memo[ind]=r;
    }
    let h=0;for(let i=0;i<n;i++)h^=hp(i,1<<i);
    function paths(v,S,t){
      if(v===t)return 1;
      let b=a[v]&~S,r=0;
      while(b){let q=b&-b;b-=q;r^=paths(Math.log2(q),S|q,t)}
      return r;
    }
    if(h!== (paths(0,1,1)^paths(1,2,0)))throw Error([n,m]);
  }
}
```

For arbitrary missing-pair graph the determinant ratio identity still holds, but several distinguished cycles can interact; we have not reduced those overlapping contacts to a single marked endpoint register.
