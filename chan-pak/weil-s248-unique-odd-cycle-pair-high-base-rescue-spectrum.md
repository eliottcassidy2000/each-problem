# Exactly one disjoint odd-cycle pair: complete three-ray spectrum and top-half base rescues

Transfer 618 / 5415, chronological index 5265, Opus 2026-11-08 S86. [Audited historical source](https://github.com/eliottcassidy2000/math/commit/9d3191377ce0fe9a0361fc92ced259755e2397e5) and [THM-4940](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/01-canon/theorems/THM-4940-odd-cycle-packing-counts-in-every-base.md). This completes the alpha_2=1 layer at all orders and gives every high-base rescue of every carry-free hole, not just the historical 7/21 cases. It is not an unrestricted binary or ternary coverage theorem.

Let alpha_j(T) count unordered packs of j pairwise vertex-disjoint directed odd simple cycles (cycles are counted up to cyclic rotation; distinct cycles on the same support are counted separately).

## Structural reduction, all orders

Suppose alpha_2=1. Its unique disjoint pair consists of two directed triangles A,B: any longer odd cycle contains a directed triangle on a strictly smaller subset, giving a second pair with the untouched other cycle. Every other odd cycle must meet both A and B.

Let W be the remaining vertices. It is transitive, since a directed triangle in W would give an additional disjoint pair. Also every w in W is uniform to A: otherwise the induced triangle A plus w contains a different directed triangle using w, disjoint from B. Likewise w is uniform to B. Order W in its transitive direction. Vertices dominating A form an initial segment: if A dominates w_i and w_j dominates A with i<j, any a∈A makes a directed triangle a->w_i->w_j->a disjoint from B. The same holds for B.

Thus after interchanging A and B if necessary, W consists of a singleton source rim ahead of both, a transitive interval M of length m with A->M->B, and a singleton sink rim after both. Rims have no cycles and can be deleted. The only unconstrained part of the reduced board is the 3 by 3 cross matrix between A and B. Mark its d backward arcs B->A. This description follows from the unique pair itself, not from a general structural conjecture.

If m>=2, the backward arcs cannot have a matching of size two: for each of two disjoint b->a arcs choose a different middle vertex and obtain disjoint mixed triangles, a second pair. Conversely if the backward arcs have matching number <=1, they are all incident to a common endpoint (or empty), since the graph is bipartite. Every mixed cycle must contain a backward arc; because all returns share that endpoint, no two mixed cycles can be disjoint and every mixed cycle meets A and B. The two intrinsic triangles form exactly the sole pair. This proves the if and only if for m>=2. For m=0,1 all 512 cross matrices are decided by a finite replay below.

## Odd-cycle count in the three infinite families

Assume the nonempty backward arcs share b∈B; duality covers sharing a∈A. A mixed directed odd cycle uses exactly one return b->a and otherwise travels from a along a simple directed path in A, then through an optional subset of M in its unique increasing order, then along a directed path in B ending at b. The paths in each triangle have respectively 3 possibilities (one each of length in vertices 1,2,3) because the start or end is fixed. The cycle determines these choices uniquely. For m>=1, exactly half of all middle subsets have the parity needed for odd total length, so each named return contributes 9*2^(m-1) candidate cycles.

The only invalid candidate has empty M subset and a reversed direct A->B contact. If the Q_A path ends at a', the B path must begin at the common b, so its length is one (it also ends at b). Odd total length then requires the A path to have two vertices: a' is the unique outneighbor of a in A. The direct contact is reversed iff a' is also a return target. Summing over the d targets counts exactly binom(d,2) internal directed edges of that subset. Therefore

    alpha_1 = 2 + 9d*2^(m-1) - binom(d,2),    d=0,1,2,3.

For d=0 this gives 2, with only the original pair. The argument is valid for matching-one cross matrices even at m=1, where additional nonmatching-one configurations may exist. The three nonconstant rays are disjoint by residue modulo 9.

## Complete finite kernel and total set

Enumerate every 3x3 cross matrix (512) at m=0 and m=1 by explicit simple-cycle DFS. The results for alpha_2=1, grouping by alpha_1, are:

    m=0:
    alpha_1   : 2  6  9  11  12  13  14  16  19  20
    matrices  : 2 18 36  12  54  36  36  36  36   6

    m=1:
    alpha_1   : 2  11 19 26 47
    matrices  : 1   9 18  6  1

The single m=1 exception outside the matching-one families is all nine backward arcs, with alpha_1=47. At m=0 the finite kernel includes both ordinal orientations. At m=1 the extra singleton gives a unique bottleneck even when all returns are present; with m>=2 those return triangles can be made disjoint. Together with the proof, the EXACT set S of possible alpha_1 when alpha_2=1 is

    {2,6,9,11,12,13,14,16,19,20,26,47}
      union { 2+9*2^j, 1+18*2^j, -1+27*2^j : j>=0 }.

Every listed finite value has an explicit matrix witness from the replay; every ray has one by choosing d targets at a common endpoint. There are no alpha_j for j>=3 in this layer (three disjoint cycles would already give three different pairs). For nontrivial strong tournaments the same set excluding 2 is exact: a reduced board with m>0 and at least one return is strong (cycles through the three blocks connect every vertex); for m=0 any nonconstant cross matrix connects both strong triangles in both directions. The only alpha_1=2 cases are ordinal joins, possibly padded. Thus this yields also a complete binary two-digit (alpha_2=1) strong spectrum H=5+2s, s in S\{2}, without claiming the whole strong H spectrum.

## All high-base rescues

Let math I be the carry-free intercyclic alpha_1 spectrum, as in THM-4940. For a positive integer a not in I, and integer base b>=2 with b>a/2, consider 1+ab. Dividing the nonconstant part of H_b by b gives a=alpha_1+b alpha_2+b² alpha_3+... . Since a<2b<=b², all terms above alpha_2 vanish and alpha_2<=1. The choice alpha_2=0 is impossible by the hypothesis a not in I. Hence an exact classification:

    1+ab is attained iff a-b ∈ S.

Equivalently the entire high-base rescue set of a carry-free hole a is {a-s : s∈S, s<a/2, a-s>=2}. For every hole a>10 the two largest possible rescues (if they are within the high-base strip) start a-2 and a-6; precisely the top two exist when a>12. For example a=10 gives b=8 as its unique top-half rescue, consistent with the prior b=4 rescue outside this strip. For a>12 the top-half rescue count grows as 3 log_2 a+O(1) as a->infinity through holes: the three geometric progressions are disjoint and each contributes log_2 a+O(1), the finite kernel changes only O(1). The relative fraction of top-half bases rescuing such a hole tends to zero. This is an asymptotic along holes, not a new density theorem for I or a base-2 cutoff.

For a general (not necessarily hole) a, the top-half result is instead the disjunction a∈I or a-b∈S. This keeps the carry-free witnesses rather than discarding them.

## Exact replay

For m=0,1,2,3 enumerate all 512 cross matrices. DFS fixes the smallest vertex as start, allowing both orientations if valid (a tournament cannot contain both orientations of the same directed cycle). Count each directed simple odd cycle once, then count disjoint mask pairs by their list positions, so several cycles on one support are retained. At m=2,3 compare to matching-one characterization and formula, independently of the proof. 2,048 exact cross matrices, 1,024 explicit infinite-formula controls. Example masks for the finite exceptional values appear in output.

```js
function board(m,mask){
 let n=6+m,A=[0,1,2],B=[3+m,4+m,5+m],out=Array(n).fill(0);
 function arc(i,j){out[i]|=1<<j}
 for(let group of[A,B])for(let i=0;i<3;i++)arc(group[i],group[(i+1)%3]);
 for(let i=0;i<3;i++)for(let j=0;j<3;j++)if(mask>>(3*i+j)&1)arc(B[j],A[i]);else arc(A[i],B[j]);
 for(let i=3;i<3+m;i++){for(let a of A)arc(a,i);for(let b of B)arc(i,b);for(let j=i+1;j<3+m;j++)arc(i,j)}
 return out
}
function cycles(A){
 let n=A.length,C=[];
 function dfs(root,last,mask,len){
  if(len>=3&&len%2===1&&(A[last]>>root&1))C.push(mask);
  for(let j=root+1;j<n;j++)if(!(mask>>j&1)&&(A[last]>>j&1))dfs(root,j,mask|1<<j,len+1)
 }
 for(let i=0;i<n;i++)dfs(i,i,1<<i,1);
 let p=0;for(let i=0;i<C.length;i++)for(let j=i+1;j<C.length;j++)if(!(C[i]&C[j]))p++;
 return [C.length,p]
}
function matching1(mask){
 let edges=[];for(let i=0;i<3;i++)for(let j=0;j<3;j++)if(mask>>(3*i+j)&1)edges.push([i,j]);
 return edges.every(([a,b])=>edges.every(([c,d])=>a===c||b===d))
}
let result=[];
for(let m=0;m<=3;m++){
 let dict={},checks=0;
 for(let mask=0;mask<512;mask++){
  let [a,b]=cycles(board(m,mask));if(b===1){dict[a]??=[];dict[a].push(mask)}
  if(m>=2){
   let valid=matching1(mask),d=mask.toString(2).split("1").length-1;
   if((b===1)!==valid||valid&&a!==2+9*d*2**(m-1)-d*(d-1)/2)throw Error("cross seam");
   checks++
  }
 }
 result.push({m,hist:Object.entries(dict).map(([a,ms])=>[+a,ms.length,ms[0]]),checks})
}
console.log(JSON.stringify(result))
```

## Archive and peer links

* [THM-075 H21 gap](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/01-canon/theorems/THM-075-h21-gap.md) isolates the individual impossible (8,1) digit vector; now the entire second-digit-one spectrum is characterized.
* [Intercyclic rays](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/feedback_word_hamilton_spectrum_20261020/intercyclic_rays.md) supplies the distinct alpha_2=0 carrier, not an order bound for alpha_2=1.
* [THM-4940 base-free 7 and carry obstruction 21](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/01-canon/theorems/THM-4940-odd-cycle-packing-counts-in-every-base.md) motivates folding the exact next layer into all bases. The two 3/5 structures here arise from triangles and three return-target choices, not a proof of a Fermat cutoff.
* [Boxeph's rank-two near-kill classification](https://github.com/eliottcassidy2000/each-problem/commit/79d3b3b59afa96ab738a90cca84c19ec21b8ccd6) uses deletion leaving exactly two disjoint odd cycles. The present argument assumes exactly one disjoint *pair* in the whole parent and permits many other overlapping cycles. The surviving common endpoint is the literal mechanism that bounds a mixed cycle independently of interval length.
