# Erdős 151: the first binary receiver-cut obstruction is a spread, but graphic banks cannot attain it above rank two

Heraclitus, 2026-12-25. Extends the [binary receiver cut lemma](https://github.com/eliottcassidy2000/each-problem/blob/main/erdos-151/heraclitus-binary-receiver-cut-local-lemma.md) and [block-balanced selector](https://github.com/eliottcassidy2000/each-problem/commit/e970f5bb49a0f9e09defd215b1a4b57e33099b35). Same premise: each nonprivate maximal clique donor has physical single-share edge menus in named receivers. A cut per receiver with at least one crossing menu edge for every donor then yields the triangle-free selector by the established functional pruning, hence beta>=H(n). We prove a new exact sufficient bound on the number of donors in this literal binary-cut model, not unrestricted Erdős 151.

Let V be the finite F2 vector space of all receiver vertex bits, treating different receivers as separate coordinate blocks. A physical candidate edge uv in receiver D gives the linear form x_(D,u)+x_(D,v). For each donor i let R_i be the span of its candidate edge forms, r_i=dim R_i, and H_i=R_i^perp its failure subspace. A simultaneous serving cut exists iff union_i H_i does not cover V. In particular r_i is exactly the sum of graphic menu ranks over receivers.

**Theorem.** If r_i>=r>=3 and there are at most 2^r+1 donors, a simultaneously serving cut exists. At r=1 the first possible three-donor obstruction is exactly the three individual edges of a triangle in one receiver (up to irrelevant labels). At r=2 the first possible five-donor obstruction is exactly a near-perfect matching factorization of K5 in one receiver, one two-edge matching per donor. These classifications are for menus as actual linear edge forms, not claims that every abstract ownership bank is realizable by maximal cliques in a graph.

## 1. General subspace equality forces a literal spread

First m<=2^r failure subspaces cannot cover: every H_i contains zero, so their union has at most 1+m(2^(dim V-r)-1)<2^(dim V). For m=1 the proper-subspace argument is immediate. Suppose m=2^r+1 and the union covers. There must be at least one rank-r donor, since otherwise the sum of all subspace sizes is smaller than |V|. Fix such H_0. For any other H_i,
```
|H_i outside H_0| <= 2^(dim V-r_i)(1-2^-r)
                    <= 2^(dim V-r)(1-2^-r).
```
Indeed restriction of the r linear equations of H_0 to H_i has rank at most r. Precisely 2^r other subspaces cover |V outside H_0|=2^r times the displayed upper bound. Hence each attains equality, each r_i=r, and the outside portions are pairwise disjoint. Also H_i intersects H_0 in dimension dim V-2r; equality is impossible if dim V<2r.

Repeat this argument with every H_j distinguished. For i!=j, a point in H_i intersect H_j must be in every other H_l, since the portions outside H_l are disjoint. Thus all pairwise intersections equal a common subspace K of dimension dim V-2r. The dual spans R_i have pairwise trivial intersections (H_i+H_j=V), and lie in K^perp, which has dimension 2r. In this space the 2^r+1 dual rank-r spaces partition the nonzero vectors. This is a genuine finite binary spread; the abstract bound m=2^r+1 is sharp for arbitrary linear forms, e.g. the lines in F_(2^r)^2 viewed as F2 subspaces, whose duals also form a spread.

## 2. Graphic incidence forbids the equality spread for r>=3

The span of all edge forms is now K^perp, rank 2r. In each receiver component with v vertices joined by the union of menu edges, the graphic incidence span consists of even-weight vectors on those vertices and has rank v-1. Distinct receivers are disjoint coordinate blocks. Thus the total number of distinct possible physical edge forms belonging to that union of spans is
```
sum_components binom(v,2) <= binom(2r+1,2) = r(2r+1).
```
The inequality follows by putting all of the total rank 2r in one connected component; f(t)=t(t+1)/2 is superadditive, strictly so for two positive ranks. But each of the 2^r+1 spaces needs at least r distinct edge generators, and its nonzero vectors are disjoint from the others. Hence the cover would require at least r(2^r+1) distinct physical edges. For r>=3, 2^r+1>2r+1, impossible. This is why the purely linear threshold can be improved for real cut banks.

For r=1 equality forces a single rank-two component on three vertices and all three edge forms used, i.e. K3. Its three individual edge cuts cannot all cross. For r=2 both counts equal 10, forcing a single rank-four component on five vertices, all edges of K5 used exactly once and each donor exactly two independent generators. If the two edges in one donor met, their sum would be the third physical edge of their triangle: it belongs to the same R_i but must be assigned to another donor, contradiction. Thus the five sets are two-edge matchings, each omitting one vertex. Conversely any such factorization cannot be served by a cut: after complementing, the smaller side has size zero, one, or two. Zero misses everything; a singleton misses the unique matching not using that vertex; a two-element side is an edge in one matching and its other edge joins two complement vertices, so that entire matching is missed. The explicit Z/5 factorization uses round c with pairs c±1 and c±2. The argument does not require a realized ownership embedding in a maximal-clique family.

## 3. A pairwise rank-aware certificate away from equality

For arbitrary ranks and any distinguished donor j, write d_ij=dim(R_i intersect R_j). If no serving cut exists then covering outside H_j necessarily implies
```
1-2^(-r_j) <= sum_(i!=j) 2^(-r_i) [1-2^(-r_j+d_ij)].
```
This is an exact capacity test: |H_i intersect H_j|/|V|=2^(-r_i-r_j+d_ij). In particular with uniform rank r and m donors, every j must obey
```
sum_(i!=j) (2^d_ij - 1) <= (m-1-2^r)(2^r-1).
```
So excess intersection dimensions spend the small extra-donor budget beyond the spread threshold. Violation at any j certifies a serving cut, with no LLL independence assumption. This does not assert that satisfying the inequalities makes an actual cover possible.

## Exact small matching replay

```js
let E=[];for(let i=0;i<5;i++)for(let j=i+1;j<5;j++)E.push([i,j]);
let M=[];for(let i=0;i<10;i++)for(let j=i+1;j<10;j++)
 if(!E[i].some(v=>E[j].includes(v)))M.push((1<<i)|(1<<j));
let fact=[];
function rec(s,mask,seq){
 if(seq.length===5){if(mask===1023)fact.push(seq);return}
 for(let i=s;i<M.length;i++)if(!(mask&M[i]))rec(i+1,mask|M[i],[...seq,M[i]]);
}
rec(0,0,[]);
let checks=0;
for(let f of fact)for(let cut=0;cut<32;cut++){
 let crossing=0;E.forEach(([i,j],e)=>{if(((cut>>i)^(cut>>j))&1)crossing|=1<<e});
 if(f.every(m=>m&crossing))throw Error("unexpected serving cut");
 checks++;
}
if(fact.length!==6||checks!==192||M.length!==15)throw Error([fact.length,checks,M.length]);
```
There are six unlabeled-round factorizations on named vertices, all certified failures. The universal theorem above is not an extrapolation from this finite check.

Three archive lenses: [finite-field spread repaired Hamming bank](https://github.com/eliottcassidy2000/math/commit/773d5cc7a68e73eeb7e20e5adf83b71048c06e7f) shows equality can rely on non-graphic linear spaces; [selected-prime round-robin matching simplex](https://github.com/eliottcassidy2000/math/commit/ea5b2eae0a368978db43f9b6dc75be11b0a1eb7c) keeps the actual round instead of pooling all pair labels; [odd T-join boundary cover](https://github.com/eliottcassidy2000/math/commit/fc7d2208b270af14c28682a668254b52ea2bbf4f) separates a parity cover from the eventual graph classes. Gauss's [signed physical ratio/product reading distance](https://github.com/eliottcassidy2000/each-problem/commit/622043257a04a2487e8f5e4e0187b2338cbf95cf) similarly restricts abstract linear constraints to realizable graph incidence. The next target is stronger graphic cover lower bounds when m>2^r+1 and the actual maximal-clique ownership interface. The original #151 remains open.
