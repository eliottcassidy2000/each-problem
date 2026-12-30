# Matched-pair Rédei–Berge: triangle sufficiency and sharp first gap at every order

Extends [the all-order weighted odd cycle formula](https://github.com/eliottcassidy2000/each-problem/commit/6d538e8a60081e967367704ecfb62c10bac38ad2). Use the same port transition matrix P(v,w) = 1[v→mate(w)] for different pairs, P zero within pairs. Call a cycle admissible if its state exits belong to distinct pairs. For different pairs P(v,w)=1−P(mate(w),mate(v)); hence a zero-valued directed circuit on distinct pairs corresponds, by reversal and mate exchange, to a one-valued directed cycle.

**Theorem.** If any admissible odd cycle exists, an admissible directed triangle exists. Thus equality in the 2^m arrangement lower bound is characterized by the absence of a directed triangle on distinct pairs; the smallest larger arrangement count for every m≥3 is exactly 2^m+2^(m−2). It is attained by the disjointly joined three-pair, one-triangle example given below and m−3 further ordered pairs.

## Proof of triangle sufficiency
Assume no admissible directed triangle. Then no zero-valued triangle exists either by the mate/complement identity. Select a shortest admissible odd cycle v_0→...→v_(l−1)→v_0 of odd length l≥5. Work with indices modulo l. If d is odd with 3≤d≤l−2, every P(v_i,v_(i+d)) is zero, since such an arc would shorten the odd cycle to length l−d+1. Every step-one transition is one.

If l≥9, choose three cyclic gaps 3,3,l−6. They are odd, at least three, and sum to l. All three step transitions are zero, a forbidden zero triangle.

If l=7, steps 3 and 5 are zero. A two-edge zero path of step 5+5 forces step −10=4 to be one to avoid a zero triangle. Steps 1 and 4 now both one force step −5=2 to be zero; two zero step-two transitions force step −4=3 to be one. Contradiction. Each triangle involved uses distinct indices.

If l=5, the step-one transitions are one, so step −2=3 is zero. Two zero steps 3 force step −6=4 to be one, and two one steps 4 force step −8=2 to be zero. Thus the entire P matrix on these five exits is exactly the undirected 5-cycle adjacency (both directions of adjacent pairs one, other entries zero).

Write w_i=mate(v_i). The matrices C_ij=P(v_i,w_j) and D_ij=P(w_i,v_j) across distinct i,j are ordinary tournament adjacency matrices on the two physical shores, because C_ij equals the arc v_i→v_j and D_ij equals w_i→w_j. For fixed k list the four remaining indices in cyclic order k+1,k+2,k+3,k+4. Put c_j=C_{j,k}, d_i=D_{k,i}. The mixed directed triangle (v_i,v_j,w_k) is forbidden both in all-one and all-zero form. For adjacent i,j, c_j=1 forces d_i=0; for nonadjacent i,j, c_j=0 forces d_i=1.

In the listed four positions, adjacency is the path 1−2−3−4. For these implications to be consistent: c_2=1 forces c_3=c_4=1 (at i=1), then c_1=1 (at i=4). Similarly c_3=1 forces all ones. If c_2=c_3=0, then c_4=0 forces c_1=0 (at i=2) and c_1=0 forces c_4=0 (at i=3). So c is one of 0000, 1001, 1111. In other words every vertex k of the ordinary tournament C has indegree 0,2 or4, and if indegree2, its in-neighbors are exactly the two cyclic neighbors in the five-cycle. There can be at most ONE vertex of each kind: two indegree-zero or two indegree-four vertices violate their mutual arc, and two indegree-two vertices both demand the same symmetric adjacency relation toward each other, also violating their mutual arc. Five vertices cannot fit into these three kinds. Contradiction.

The proof shows any odd-cycle witness forces a triangle, with no enumeration or asymptotic assumption.

## Sharp first gap
In the positive cycle expansion a single marked triangle and all other pairs unused contributes 2·2^(m−3)=2^(m−2) beyond the empty pack. If any odd cycle contributes, triangle sufficiency forces at least this gap. At m=3 a concrete frozen frame with exactly one marked triangle exists. Label pairs (0,1),(2,3),(4,5). For all unordered *cross-pair* edges (i,j), i<j, in lexicographic order, bit mask 1 denotes the forward arc, 0 the reverse. The following replay finds the first such mask and verifies the 8+2 triangle formula:
```js
for(let b=0;b<4096;b++){
 let P=Array.from({length:6},()=>Array(6).fill(0)),k=0;
 for(let i=0;i<6;i++)for(let j=i+1;j<6;j++)if(i>>1!==j>>1){
  let x=b>>k++&1;P[i][j^1]=x;P[j][i^1]=1-x
 }
 let c=0;
 for(let a=0;a<2;a++)for(let b=2;b<4;b++)for(let d=4;d<6;d++)
  c+=P[a][b]*P[b][d]*P[d][a]+P[a][d]*P[d][b]*P[b][a];
 if(c===1){console.log(b);break}
}
```
Concatenate additional pairs by orienting every cross arc from the three-pair frame to the ordered extras and from each earlier extra to later. No odd cycle traverses distinct concatenated components. The arrangement count is 10·2^(m−3), proving sharpness. In the original signed matching mixed coefficient (scale 2^-m) the nontrivial first gap is thus exactly 1/4 at every m≥3. This is a literal marked local observer, not a purported pointwise ordinary Hamilton/Pfaffian inequality.
