# S145: the attachment carrier is exactly a projected exterior-power bank

**PROVED all-order rank reduction and saturated-block formula; finite-exact lower ranks.** Archive [S145 pooled parity carrier](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session145_endpoint_fence_ramsey_20261103/carrier/POOLED_PARITY_CARRIER.md) and its matching-loop companion. The earlier pairwise separation theorem is retained. This note resolves the first *genuine linear dependence*, which is different. Fixed source-oblivious attachment means only.

## The block theorem

For a fixed degree profile of an old linear forest, let 2r be the number of degree-one endpoints, t the number of degree-two internal labels, and s=n-2r-t the isolated labels. The old signature is a matching M on the endpoints with internal parity epsilon_i, satisfying |epsilon|<=t and |epsilon|≡t mod2. Write e_i=1-epsilon_i for edge parity. Divide each old forest coefficient by the archive's canonical traversal sign.

Define a literal finite integer matrix C(r,t). Its columns are these decorated matchings. Its rows are indexed by:
1. a balanced ordered bipartition A,B of the 2r endpoint labels, taking one representative of A/B complement (choose A containing the least label);
2. equally sized subsets I⊂A and J⊂B.

If M does not cross A/B, the entry is zero. Otherwise let pi:A→B be the matching bijection, with both label lists increasing. The entry is

  det P_pi[I,J] times (-1)^(sum e_i over matching pairs oriented from larger to smaller label when directed A→B).

The determinant of an empty matrix is one. All entries are 0,+1,-1.

**The rational response rank at order n is exactly**

  1 + sum_(r>=1, t>=0, 2r+t<=n)
      n!/(s! (2r)! t!) * rank_Q C(r,t).

The rank is now a sum of small named-endpoint blocks rather than a full tournament-cube or an unbounded attachment search. For saturated parity t>=r-1,

  rank C(r,t) = (1/2) binom(2r,r) binom(2r-2,r-1).

In particular at r=4 saturated rank =700 out of 840 pairwise distinct columns. Thus the old pairwise signatures cannot be an all-order minimum linear carrier.

## Proof of the local rank reduction

A coefficient context is an exterior edge set G. For any fixed old degree profile, if it touches old degree-two vertices, or overfills any other old vertex, the whole row is zero. Otherwise contract each maximal exterior chain connecting two old endpoints into a connector, and each chain connecting an old endpoint to a free end into a leaf. A bare endpoint is represented by a zero-length leaf. Old isolated vertices can lie inside an exterior chain or in separate exterior paths. Branching or a cycle entirely outside the old matching gives a zero row. Components completely outside the matching contribute a fixed factor or a zero factor if odd. Consequently the only matching-dependent graph is M united with an exterior partial matching Q and a single external leaf on each unmatched endpoint. A cycle kills the Hamilton coefficient. On each acyclic component the sum of edge parities must be zero and the sign of a reversed block is minus exactly when its edge parity is odd. The remaining magnitude 2^r' c! / 2^(c-1) from S145 is constant across acyclic columns of this profile and physical context: c is determined by vertex and edge counts, and r' by c and the number of isolated vertices. Thus the row, up to a fixed nonzero factor and exterior sign gauge, is the signed parity test on this partial matching.

Conversely every such Q with every choice of external parities is physical. Use fresh length-two or length-three paths for connectors and fresh length-one or length-two paths for leaves, ordered internally to fix the canonical sign. Fill every named old isolate with its own disjoint two-leaf path. All old endpoints are saturated to degree two. Changing a connector or leaf length by one changes vertex and edge counts equally and therefore leaves the coefficient magnitude unchanged. External canonical sign changes are explicitly divided out. This realizes the full parity cube on Q. An original bare endpoint is represented by fixing a dummy leaf parity to zero and adjusting its canonical outward sign; the matching-dependent value is identical. Thus augmenting to saturated contexts does not lose any row patterns on the fixed profile.

Apply Walsh transform to the external parity variables. On one final path the old and exterior block parity sum must be zero. The normalized Walsh sum over exterior variables is zero unless their Walsh labels coincide with the reverse-traversal indicators along that path or with their simultaneous complement. In the two nonzero cases the sign remaining on the old blocks is exactly their reverse-traversal sign for the corresponding orientation of that path. To see this directly, expand the even-parity indicator as (1+(-1)^(total parity))/2 and sum each exterior bit separately; there are exactly the two complementary possibilities. The factors 2^(number of exterior blocks minus number of paths) normalize the row, and depend only on Q. Accordingly the transformed row selects one direction for each exterior chain. Every old endpoint must have one incoming and one outgoing block. Hence exactly one balanced shore A→B is selected for the old matching, and each connector must go B→A. On admissible M the value is its old parity sign times the indicator that the directed partial permutation has no cycles. Full connector matchings, which necessarily close cycles, give zero.

Let R_Q be the partial reverse permutation matrix of Q. The cycle-free indicator on pi is precisely det(I-R_Q P_pi), with compatible row/column conventions: a partial permutation is a disjoint union of paths and cycles, a path block is nilpotent, and a cycle contributes a zero determinant to I minus the block. Expanding the determinant in principal subsets gives signed minors of P_pi, with the row/column label sets selected by the included connectors. Conversely, for any fixed partial Q, additive inclusion-exclusion over its subsets extracts its top minor with coefficient ±1; all smaller partial-match terms cancel. This also works when Q is full (its cycle-free row is zero), yielding the full determinant by subtracting the other terms. Consequently the exterior response span is exactly the displayed minor bank. Complementing shores reverses every old edge, multiplying the parity sign by (-1)^(sum e_i), which is constant on the fixed profile. It transposes the permutation minors. One representative per complementary pair is enough.

For the global rank, the full bank restricted to each profile is bounded by its local rank, giving the sum upper bound. Choose independent local rows realized with saturated exterior legs, connectors and isolate fillers. Such a row at profile d vanishes on every profile d' having d'_i>d_i for some named vertex. Order profiles by total degree, and within equal total degree arbitrarily. Different profiles of the same total degree cannot be coordinatewise comparable. Thus the selected rows form a triangular block system, with independent diagonal blocks; they give the matching lower bound. The r=0 all-isolated profile has its constant coordinate. This proves the exact sum.

## Saturated block formula without a representation-theory black box

When t>=r-1, every parity of the appropriate total parity occurs. Applying Walsh transform to the old e-vector identifies the parity-restricted vector space with all oriented matchings modulo simultaneous reversal (the sign of reversal is fixed). The independent components are the binom(2r,r)/2 shore choices, each having r! oriented permutations. No coupling remains between distinct chosen shores because the exterior Walsh transformation selected a single shore.

The span of all minor functions of a permutation matrix is its matrix-coefficient span on all exterior powers of the natural r-dimensional permutation representation. Split that representation into its trivial line and (r-1)-dimensional sum-zero space V. The exterior powers of V have dimensions binom(r-1,j) and are pairwise inequivalent irreducibles over C. Here is an elementary character check: the normalized cycle-index average of det(I+x P)det(I+y P), with r varying and formal variable z, is

  exp(sum_(l>=1) z^l (1-(-x)^l)(1-(-y)^l)/l)
  = (1+xz)(1+yz)/((1-z)(1-xy z)).

This follows from grouping permutations by cycle counts, since a cycle of length l contributes determinant 1-(-x)^l. For r>=1 the coefficient of z^r is (1+x)(1+y) sum_(j=0)^(r-1)(xy)^j. Divide by (1+x)(1+y): the character inner products of the exterior powers of V are exactly delta_ij. Standard finite group character orthogonality proves the irreducibility and inequivalence. Their matrix coefficient dimensions therefore add without overlap to sum binom(r-1,j)^2 = binom(2r-2,r-1). The matrix entries are rational, so complex and rational ranks coincide. Multiply by the shore count, as claimed.

This is the exact missing mechanism: the four-pair sector loses the two-dimensional non-exterior representation of S4 (four matrix-coefficient directions per oriented shore), even though individual matching columns can be pairwise distinguished.

## First deficient block and exact small orders

For r<=3 every saturated sector has full rank because binom(2r-2,r-1)=r!. All fewer-decoration blocks are restrictions of independent columns and hence full. The r=4 exact ranks, t=0,1,2,3,4, are

  columns 105,420,735,840,840
  ranks   105,420,679,700,700.

The 679 upper bound needs more than the saturated rank. In the full even epsilon sector t=4 the kernel has dimension 140=35*4. Restrict to t=2 by deleting the 105 all-one epsilon columns (all e_i=0). The projection of the full kernel onto these 105 deleted coordinates has all named-edge marginals zero: the inverse Walsh value at e=0 sums over all orientations of M, and every sector kernel annihilates the single-entry minors. The incidence rank of edges versus perfect matchings on 8 labels is 21. Proof: edge weights summing to zero on every matching obey c_ab+c_cd=c_ac+c_bd=c_ad+c_bc for every distinct quadruple (complete the other four labels arbitrarily). These four-point relations force c_ij=u_i+u_j: fix two labels, subtract exchange equations, then use any further distinct labels to obtain a common additive potential. Conversely such weights have constant matching sum sum u_i, so the zero-sum relations have dimension 7. There are 28 edges, hence rank 21. The image on deleted coordinates has dimension at most 105-21=84. The surviving kernel therefore has dimension at least 140-84=56, giving rank<=735-56=679. The modular computation below attains it. For t=0,1 the column bound is sharp.

Thus the archive's exact response dimensions through six extend to orders seven, eight, nine: 2668, 13028, 65908. At order ten a genuine deficiency occurs: the (r,t,s)=(4,2,0) profile occurs C(10,8)=45 times, losing 56 each. The only remaining block at order ten is (r,t)=(5,0), with 945 columns. Minors of sizes 0,1,2 alone give modular rank 819 (15,876 rows); using the full 31,752-row bank, even just its first 2,500 rows after the specified seeded shuffle attains rank 945 modulo 101. Consequently the exact all-attachment rank at order ten is **345106**, or 345105 varying coordinates under normalization. No earlier order has any deficit. The unnormalized source law dimension is used here (subtract one varying coordinate for normalized laws).

## Exact finite rank replay

The following standalone JavaScript builds the minor bank and eliminates modulo 101. A nonzero modular minor certifies a rational lower bound. The upper bounds above are theoretical; in particular the 679 claim is not inferred from a modular rank deficiency. The same r=4,t=2 rank was also reproduced independently by enumerating actual partial matching contexts with parity bits (the direct approach is prohibitively slower than the minor bank).

```js

function matchings(xs){if(!xs.length)return [[]];let [a,...rest]=xs,out=[];for(let i=0;i<rest.length;i++)for(let m of matchings(rest.filter((_,j)=>j!==i)))out.push([[a,rest[i]],...m]);return out}
function pc(x){let c=0;while(x){x&=x-1;c++}return c}
function calc(r,t,p,limit,maxMinor=r,maxRows=Infinity){
let all=(1<<(2*r))-1,M=matchings(Array.from({length:2*r},(_,i)=>i)),E=Array.from({length:1<<r},(_,i)=>i).filter(x=>pc(x)<=t&&(pc(x)-t)%2===0),n=M.length*E.length,rows=[];
for(let A=1;A<=all;A+=2){if(pc(A)!==r)continue;let AA=[],BB=[];for(let j=0;j<2*r;j++)((A>>j&1)?AA:BB).push(j);let B=all^A;
let mm=M.map(m=>{let dir=0,perm=Array(r);for(let j=0;j<r;j++){let [u,v]=m[j];if((A>>u&1)===(A>>v&1))return null;if(!(A>>u&1)){[u,v]=[v,u];dir|=1<<j;}perm[AA.indexOf(u)]=BB.indexOf(v);}return {dir,perm}})
for(let I=0;I<1<<r;I++)for(let J=0;J<1<<r;J++)if(pc(I)===pc(J)&&pc(I)<=maxMinor){
let row=new Uint8Array(n);
for(let k=0;k<M.length;k++){let v=mm[k];if(!v)continue;let dest=0,seq=[],inv=0;for(let i=0;i<r;i++)if(I>>i&1){let x=v.perm[i];dest|=1<<x;for(let y of seq)if(y>x)inv^=1;seq.push(x)}if(dest!==J)continue;


for(let j=0;j<E.length;j++)row[k*E.length+j]=(inv^(pc((((1<<r)-1)^E[j])&v.dir)&1))?p-1:1;
}
rows.push(row)
}}
let seed=123456789;for(let i=rows.length-1;i>0;i--){seed=(Math.imul(seed,1664525)+1013904223)>>>0;let j=seed%(i+1);[rows[i],rows[j]]=[rows[j],rows[i]]}
let piv=[],nr=0,inv=[0];for(let i=1;i<p;i++){let j=1;while(i*j%p!==1)j++;inv[i]=j;}
for(const a of rows.slice(0,maxRows)){for(let j=0;j<n;j++){if(!a[j])continue;if(piv[j]){let c=a[j],b=piv[j];for(let k=j;k<n;k++)a[k]=(a[k]+p*p-c*b[k])%p;}else{let c=inv[a[j]];for(let k=j;k<n;k++)a[k]=a[k]*c%p;piv[j]=a;nr++;break;}}if(nr===limit)break;}
return {r,t,cols:n,rows:rows.length,rank:nr}
}
for (let t=0;t<=4;t++) console.log(calc(4,t,101,Math.min(700,[105,420,735,840,840][t])));
console.log(calc(5,0,101,945,2));
console.log(calc(5,0,101,945,5,2500));
```

## Cross-links
S145's loop component matching is the literal physical contraction. S132's prime-slot recursive carrier, S130's reflection and sign split, and S144's saturated period banks supply three independent examples where the exact quotient needs a rank argument. Cauchy's S257 named-edge seam Gram and Weil's fixed-margin multiset receiver similarly distinguish pairwise observability from full linear rank. Here the additional exterior-power projection is both necessary and sufficient for all fixed attachment means; it does not resolve Chan–Pak's exact Hamiltonian count realizability, shared-source higher moments, or adaptive observations.
