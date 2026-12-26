# Degree-57 Moore adjacency differences: rank eighteen rigidity

2026-12-26 Heraclitus. **Conditional theorem:** If A,B are two degree-57, girth-five diameter-two Moore adjacency matrices on the same 3250 named vertices and rank_Q(B-A)<=18, then B is a relabeling of A moving at most rank_Q(B-A) sites. Thus a genuinely nonisomorphic pair must differ by rank at least 20. Extends the [rank-fourteen proof](https://github.com/eliottcassidy2000/each-problem/commit/fab2130bd47b6c7ea749d29c1602b95729409e41). Neither graph existence nor nonexistence follows.

## 1. New literal shortcut-root graph

At a repeated-class peeling stage use the notation of the rank-fourteen proof. D=B-A, C the charged centers (c=|C|), H the residual principal matrix, T its nonzero rows, t=|T|, q=rank H. Every changed edge outside C is within T; q+c<=18. Assume nonzero residual rows are distinct. For any two named rows of H, at most one coordinate has +1 in both and at most one has -1 in both, by the C4 exclusions of B and A respectively. The symmetric H has zero diagonal.

Choose q pivot columns that ALSO form a nonsingular principal submatrix H[P,P]. Such a principal block exists: symmetric elimination takes either a nonzero diagonal pivot or an invertible 2x2 off-diagonal pivot and uses the symmetric Schur complement; continue until the remaining rank is zero. Restriction to these columns is injective on the row space. H[P,P] has no zero row, so at least ceil(q/2) unordered pairs of pivots have nonzero D entry. For each such pair, the graph whose edge is changed (A for a negative entry, B for a positive entry) has no common neighbor at those two adjacent pivots. Consequently the total budget for equal-sign pivot-pair incidences is
L=q(q-1)-ceil(q/2).
This is a bound across all rows together, not for each row.

Rows with one nonzero pivot entry or one plus and one minus pivot entry correspond to oriented roots e_i-e_j on q+1 labels 0,...,q, with e_0=0. Let G be the digraph whose arcs are exactly those physically present root rows. Bidirectional arcs allowed. Let r be the dimension of the span of ALL residual rows with at most four nonzero entries, not just roots.

**Shortcut lemma:** if three root arcs i->j, j->k, i->k are present for distinct labels, their corresponding full residual rows satisfy U+V=W, because the pivot restrictions do and the pivot read is injective. The entries of U,V,W are in {-1,0,1}. Wherever U and V are both nonzero they must have opposite signs, and W is zero. Thus W is supported on coordinates where exactly one of U,V is nonzero. W agrees there with that row in sign. Each of W,U and W,V can have at most one common + and one common -, hence W has at most four nonzero entries. Every directed shortcut i->k of a transitive triangle is therefore a root in the r-dimensional low-support span.

The unordered edges corresponding to all such shortcut roots form an ordinary graph. Their rank is number of vertices minus number of connected components, since each component's spanning-tree differences are independent and span all its differences, also with e_0=0. Since rank<=r, at most binom(r+1,2) unordered shortcut edges occur (complete component maximizes edges for its rank, and convexity combines ranks). Delete both possible arcs on each such unordered pair, at cost <=r(r+1). The remaining digraph has no transitive triangle.

**Directed Mantel bound:** a digraph on m vertices with no transitive triangle, allowing double arcs, has at most floor(m²/2) arcs. Induct on m. If no double arc, at most binom(m,2). If u<->v is a double arc, no third vertex can have arcs to both u and v in any orientation, because one direction of u<->v would complete a transitive triangle. Thus the two endpoints meet at most 2(m-2)+2 arcs in total; apply induction on m-2. The bound is attained by the bidirected balanced bipartite graph.

It follows that present roots are at most floor((q+1)²/2)+r(r+1). All other distinct row patterns include an equal-sign pivot pair, and there are at most L of them. Also choose r independent low-support rows; the r corresponding columns are independent by symmetry, and at most 4r physical rows are nonzero in those columns. On remaining rows all those r pivot values vanish; extend these independent columns to a column basis, leaving q-r values, so the original elementary signed-pattern bound 2(q-r)² applies. Therefore
t<= min(2q²-ceil(q/2), 4r+2(q-r)², L+floor((q+1)²/2)+r(r+1)) = T(q,r).
The first term also uses L rather than the old q(q-1). At q=16, T<=390 (before principal pivot deduction), considerably below 512. 

Two further useful refinements:
* For the rows supported on the first j of an ordered pivot list, apply the same root digraph argument on those j+1 labels, with low-support span dimension at most r. Their number is bounded by F(j)=min(t,2j²,j(j-1)+floor((j+1)²/2)+r(r+1)).
* If a root row has both endpoints nonzero in the label set (not 0), the graph of those arcs on q labels has at most floor(q²/2)+r(r+1) arcs. Thus at least s=max(0,t-L-floor(q²/2)-r(r+1)) singleton pivot rows occur.

## 2. Refined mean-degree envelope

For pivot p let a_p be max(number of +, number of -) among residual rows. Since omitted entries of the globally balanced D column lie only at centers, the counts differ by at most c. Thus each a_p<=min((t+c)/2,q(q+1)/2), by the established one-sign count (q-1 same-sign partners, binom(q-1,2) opposite-sign pairs, q single-opposite cases). For a row with u plus and v minus entries on pivots,
u+v<=2+binom(u,2)+binom(v,2),
and subtract 1 on singleton rows. Summing gives
2 sum a_p <= S=min(2t+L-s+qc,q(t+c)).
Order pivots a_1>=...>=a_q. For each nonzero row v choose the used pivot of maximal index b(v), thus smallest budget. The finite layer cake and F(j) give
sum_v a_{b(v)} <= R sum_p a_p,
R=max_{1<=j<=q} F(j)/j.
So the average minimal opposite budget <= U=min((t+c)/2,q(q+1)/2,S R/(2t)).

Here is the physical charge from the earlier rank-fourteen proof, retained without alteration. Any A-neighbor x of a residual site v outside T∪C that is globally changed must share some changed center w∈C with v in A or B, since xv is unchanged. If x is globally unchanged, (AD)_xp=0 from the Moore polynomial identity AD+DA+D²+D=0 forces an A-neighbor w of x with opposite nonzero sign at chosen p. Such w belongs to T or C. At most a_p sites in T can supply this, with at most one common A-neighbor of v each. For w∈C the total possible charge combined with v's inside-C neighbors is <=A_vw+(1-A_vw)+(1-B_vw)<=2. Thus deg_{A[T]}(v)>=57−2c−a_{b(v)}.

**Sharper girth-five constraint:** unlike the loose C4-free estimate, adjacent vertices here have NO common neighbor. Count ordered two-edge walks with distinct endpoints: sum_v d_v(d_v−1)<=t(t−1)−sum_v d_v. Hence sum_v d_v²<=t(t−1), and mean degree <=sqrt(t−1). Thus it suffices that d0=57−2c−U>0 and d0²>t−1.

All possibilities 5<=q<=18, 0<=c<=18-q, 0<=r<=q, q<=t<=T(q,r) (96,183 quadruples) satisfy this strictly. Smallest displayed difference d0-sqrt(t−1) is >0.46216 at (18,0,2,483). No restriction on which quadruples are actually realizable is used. Integer replay:
```js
let checks=0;
for(let q=5;q<=18;q++)for(let c=0;c<=18-q;c++)for(let r=0;r<=q;r++){
 let L=q*(q-1)-Math.ceil(q/2);
 let T=Math.min(2*q*q-Math.ceil(q/2),4*r+2*(q-r)**2,L+Math.floor((q+1)**2/2)+r*(r+1));
 for(let t=q;t<=T;t++){
  let s=Math.max(0,t-L-Math.floor(q*q/2)-r*(r+1));
  let S=Math.min(2*t+L-s+q*c,q*(t+c));
  let rn=0,rd=1;
  for(let j=1;j<=q;j++){
   let k=Math.min(t,2*j*j,j*(j-1)+Math.floor((j+1)**2/2)+r*(r+1));
   if(k*rd>rn*j){rn=k;rd=j}
  }
  let un=S*rn,ud=2*rd*t;
  for(let [a,b] of [[t+c,2],[q*(q+1),2]])if(a*ud<un*b){un=a;ud=b}
  let dn=(57-2*c)*ud-un,dd=ud;
  if(dn<=0||BigInt(dn)*BigInt(dn)<=BigInt(t-1)*BigInt(dd)*BigInt(dd))throw Error([q,c,r,t,dn,dd]);
  checks++;
 }
}
if(checks!==96183)throw Error(checks);
console.log(checks);
```
All pre-BigInt operations are exact small integers. The stronger principal-pivot and singleton charges, as well as the prefix bound and triangle-free mean square, matter to this extension.

## 3. Complete the rigidity argument

Since a nonzero residual of rank >=5 cannot have distinct rows, peel repeated classes as in [rank-eight](https://github.com/eliottcassidy2000/each-problem/commit/c2ca663c1e2ae40fea740a9e7fc63ba8ebc039cf). A repeated row has at most one plus and one minus; distinct repeated classes have no nonzero entry between them, by the same-sign rectangles. Let all repeated-row sites be R, their support C' disjoint from R, and let a be rank H[R,C']. Then |C'|<=2a by a row basis. A principal block [[0,M],[M^T,K]] with M invertible has inverse lower-right block zero; all columns of outside sites have top block zero, so the Schur complement on outside sites equals the original outside block. Hence dropping R∪C' lowers rank by at least 2a and every removed changed edge meets C'. The ledger q+c<=18 persists. Repeat until q<=4.

All remaining changes admit a cover of size <=2q+2q² (support coordinates of repeated rows and singleton nonzero-row sites). Therefore total cover <=c+2q+2q²<=18+q+2q²<=54, within the existing small-cover threshold 56. To recall its proof: for every center v, at least 57-(size of cover)+1>=2 outside neighbors are private to v, since adjacent centers have no common neighbor and others at most one. Outside adjacency and regular degrees are unchanged, and every outside pair's number of common neighbors in the cover is unchanged. Thus same private bank must map to one center, distinct banks to distinct centers; comparison with a distinct private witness determines every cross edge. After the resulting permutation, center-center adjacency is recovered by comparing a center to a private outside neighbor of the other center and subtracting the already-fixed outside common-neighbor count. This gives relabeling of A to B. Each private bank supplies a row e_sigma(v)-e_v of the original cross difference block, of rank at least c-#cycles(sigma); the symmetric block lower bound gives rank D>=2(c-#cycles), at least the number of moved sites.

Finally A,B on 1-perp have eigenvalues 7,-8, so (A+8I)/15 and (B+8I)/15 are orthogonal projections of equal rank (trace). Difference rank is even. The next possible nonisomorphic rank is therefore at least 20.

## Connections and next question
The root graph makes transitive triangles of a new tournament-adjacent observer into literal low-support witnesses, rather than treating row-pattern counts independently. Archive links: [signed triangle incidence](https://github.com/eliottcassidy2000/math/commit/0f303984f52774ef832f5b8386c1ee889966e92b), [Euler trail triangle repair rank](https://github.com/eliottcassidy2000/math/commit/48c5c216bdf883c5e4d351c0684e0adeb4ed0792), [odd-prime Moore kernel signed slot excess](https://github.com/eliottcassidy2000/math/commit/ac5b19ea0da6fc6f6c85122d917279b68651bb8a). The recent equitable-refinement study also marks actual transitive arcs rather than relying on coarse score rank. The next threshold rank20 is not closed by these envelopes. Ordinary Moore-57 existence remains open.
