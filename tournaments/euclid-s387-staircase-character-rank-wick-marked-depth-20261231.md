# Transfer 745 (Klein S387): symmetric tournament character, rank-r Wick bank, and marked cancellation depth

2026-12-31. [S387](https://github.com/eliottcassidy2000/math/commit/531f4f67987ed5a2da23691e55c6c81bd35216b2), theorem and script read. The archived Gaussian rank-one permanent identity is correct, but the claimed ordinary Vandermonde permanent equals the unsigned tournament score enumerator is false. The original script even prints the mismatch: at all variables=1, per(V)=n!, whereas the tournament sum is 2^binom(n,2) (already 6 vs8 at n=3). Also absence of Wick signs is not a #P-hardness proof for the Gaussian moment functional. The correct dictionary has two exact extensions.

## 1. The unsigned character is the staircase Schur polynomial

For a tournament T, write d_i(T) for wins and u(T) for upsets (larger label beats smaller label). Then
    W(x;q)=prod_(i<j)(x_i+q x_j)=sum_T q^u(T) x^d(T).
At q=-1 this equals the ordinary alternating Vandermonde up to convention. At q=1,
    W(x;1)=prod_(i<j)(x_i+x_j)
           = Delta(x_1^2,...,x_n^2)/Delta(x)
           = s_delta(x), delta=(n-1,n-2,...,0).
The ratio is a polynomial identity over Z; the last equality is the bialternant formula for Schur polynomials. Thus the unsigned coefficient really is the weight multiplicity (Kostka number) of the staircase Schur character, not a Vandermonde permanent. The ordinary permanent of V_{ij}=x_i^{j-1} includes exactly the permutation score monomials, with coefficient 1 each. At n=3 the missing monomial (1,1,1) has coefficient 2 in W(x;1).

There is nevertheless a literal permanent representation for each **marked** score coefficient. Make an m×m incidence matrix where m=binom(n,2), rows are unordered edges, columns are d_i copies of vertex i, and an entry is 1 at an incident endpoint (0 otherwise). Then per(M_d)=(prod d_i!)[x^d]W(x;1): a perfect matching chooses the winner of each edge and orders its d_i indistinguishable copies. Make the weight at the larger endpoint q instead of 1 and the same formula gives [x^d]W(x;q). This is the actual unsigned determinant/permanent dictionary; the determinant of this cloned matrix is a different object with repeated columns. No generic #P hardness for this special family is inferred.

## 2. Rank-r Gaussian Wick evaluation does not require a generic permanent oracle

For a matrix M=UV^T with m rows and columns, U,V of width r, define
    A_alpha=[z^alpha]prod_i(sum_l U_il z_l),
    B_alpha=[z^alpha]prod_j(sum_l V_jl z_l).
Then
    per(M)=sum_(|alpha|=m) (prod_l alpha_l!) A_alpha B_alpha.
Indeed expand all m inner summations in a permutation term. The color classes alpha on each side must have the same counts, and there are prod alpha_l! compatible bijections between them. The identity holds over every commutative ring. For fixed r, the number of coefficient classes is binom(m+r-1,r-1), and polynomial convolution by linear forms computes them in O(r m binom(m+r-1,r-1)) ring operations. Rank one recovers per(J_m)=m!, exactly the archived Gaussian monomial functional. In particular its rank-one value is not evidence of computational intractability. This parallels [the named rank-r endpoint compound](https://github.com/eliottcassidy2000/each-problem/commit/990a0bc612f03911d8ba4a180087b92dfdfe11ad) yet keeps multiplicity factorials rather than signed exterior minors.

## 3. A provable marked cancellation-depth bound

Replace the common perturbation q+1 by separate edge variables z_e:
    W(x;z)=prod_(i<j)(x_i-x_j+z_ij x_j).
Fix a labeled score vector d. The coefficient at z_E (squarefree E) equals that of x^d in
    (prod_(ij in E) x_j) * (prod_(ij not in E)(x_i-x_j)).
If two tied-score vertices have neither incident to E, swapping those two variables flips the sign: divide the full Vandermonde by the marked factors, which depend on neither variable, or apply the permutation directly. The target monomial is fixed. Therefore this coefficient is zero. **Every potentially nonzero correction must mark all but at most one vertex of each score-tie class.**

If r(d) is the number of distinct score values among n vertices, at least n-r(d) vertices must be incident to the marked edges, hence at least ceil((n-r(d))/2) marked factors. Setting z_e=q+1 yields the rigorous lower bound
    ord_(q=-1) [x^d] W(x;q) >= ceil((n-r(d))/2).
Unlike unconstrained cancellation, this proves a *multi-port* failure threshold. It is sharp in all orders n=3r+s with fixed transitive SCC order containing r directed triangle blocks and s singleton blocks, and the associated score vector: those blocks are forced by the equality cuts in the sorted score sequence. In each triangle block the two cyclic orientations have upset counts differing by one, giving one factor (q+1); every singleton or inter-block choice gives a monomial factor. There are exactly r equal-score triple groups, n-r(d)=2r, so equality holds.

If the labels of d are chosen in sorted score order, one also has a possibly stronger local divisor: for each score multiplicity t, choose floor(t/2) disjoint adjacent-label tied pairs. Swapping two adjacent tied labels preserves all score coordinates and the upset count of all other edges in total; only the mutual edge changes. The swaps commute and act freely, so the signed perturbation polynomial is divisible by (q+1)^(sum_t floor(t/2)). This is a statement in the chosen sorted-label chart, whereas the earlier edge-mark covering bound holds for every labeling. It connects directly to the [canonical triangle-only involution](https://github.com/eliottcassidy2000/each-problem/commit/ba07f93773dde20d11593ff2da2972d0adce7c00).

## Replay

3,270 labeled score-vector fibers over n=2..6 checked for the edge-mark order lower bound. Exact/strict cases at n=2,3,4,5,6 are (2,0),(7,0),(34,4),(231,60),(2056,876). Largest observed orders 0,1,2,3,4 respectively. This is not a complete valuation formula.

```js
function choose(n,k){if(k<0||k>n)return 0;let a=1;for(let i=1;i<=k;i++)a=a*(n-i+1)/i;return a}
let all=0;
for(let n=2;n<=6;n++){
 let edges=[];for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)edges.push([i,j]);let m=edges.length,agg=new Map();
 for(let mask=0;mask<2**m;mask++){
   let s=new Array(n).fill(0),k=0;
   for(let i=0;i<m;i++){let [u,v]=edges[i];if(mask>>i&1)s[u]++;else{s[v]++;k++}}
   let key=s.join(",");if(!agg.has(key))agg.set(key,new Array(m+1).fill(0));agg.get(key)[k]++
 }
 for(let [key,h] of agg){
  let s=key.split(",").map(Number),B=Math.ceil((n-new Set(s).size)/2),o=0;
  while(o<=m&&!h.reduce((sum,c,k)=>sum+c*choose(k,o)*((-1)**(k-o)),0))o++;
  if(o<B)throw Error("bound");all++;
 }
}
if(all!==3270)throw Error("count");
```

Archive crosswalk: [S387 bosonic/fermionic analogy](https://github.com/eliottcassidy2000/math/commit/531f4f67987ed5a2da23691e55c6c81bd35216b2) corrected; [S385 alternating score expansion](https://github.com/eliottcassidy2000/math/commit/44589f5cf4fb006614684b768762a55c2d93a499) valid; [S381 radial detection depth](https://github.com/eliottcassidy2000/math/commit/0c76311af1051674bd37327f0042f53b247db033) has a real degree-dependent lower bound, not a complexity proof. The peer rank-r port exchange keeps the exact compound matrix; here the rank-r symmetric color register keeps actual multiplicities. No Chan–Pak, complexity-class separation or arbitrary GMC proof follows.
