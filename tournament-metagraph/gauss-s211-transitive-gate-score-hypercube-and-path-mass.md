# S211: the transitive-core gate score fiber is an exact hypercube

**Theorem.** Fix the labelled score vector of Gamma(Tr_n), where the core is transitive and n≥1 (total N=n+2). There are exactly 2^n realizations of this score vector. Every one is strong and has exactly ONE directed Hamiltonian cycle. For n≥2 exactly four are gated, constituting one isomorphism class, and the full fiber consists of 2^(n−2) ordinary isomorphism classes. The exact sum S_n of Hamiltonian-path counts over the entire labeled fiber satisfies

    S_0=1, S_1=6, S_n=3 S_(n−1)+2 S_(n−2).
    S_n=1,6,20,72,256,912,3248,11568,...

Here n=0 is the transitive two-vertex algebraic control; the strong/cycle conclusions apply for n≥1. The uniform score-fiber expected H is asymptotic to
((9+sqrt(17))/(2sqrt(17))) ((3+sqrt(17))/4)^n.
This is not the class of ALL uniquely Hamiltonian tournaments.

Sources: [S211 score permutohedron](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/session211/score-permutohedron/PROOF.md), [recursion bridge](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/session211/recursion-bridge/PROOF.md), [square-sum port bridge](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/session211/square-sum-port-bridge/PROOF.md). Inherit the gate, the score-preserving cycle flips and the OCF packing identity. This extension classifies one entire score fiber and computes its distributional mass by a literal interval transfer. Earlier [unique-HC run classification](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/uniquely_hamiltonian_noncritical_run_20261104.md) concerns a larger class, not the score profile fixed here.

## 1. All realizations are reversed chains in a transitive order

Number the padded total order 0,1,...,N−1 with gate vertices 0=b and N−1=a. Start with all forward arcs. Reversing the apex arc gives the gate score vector: the score of vertex 0 decreases by one from N−1 to N−2; the last increases from 0 to1; all interior scores remain the same. This is the target labelled score vector.

For any orientation having that score vector, mark all forward arcs of the transitive baseline that were reversed. Their original forward directions constitute an acyclic digraph. At each vertex net marked outflow minus inflow equals the score loss: +1 at 0, −1 at N−1, zero elsewhere. Such an integer unit flow is exactly one directed path from 0 to N−1. To see this directly, follow marked edges beginning at 0; conservation and acyclicity force eventual arrival at N−1. Subtract its unit path, leaving a balanced acyclic directed graph. If any edge remained, its earliest nonisolated vertex would have outflow and no inflow, contradiction.

Therefore each realization is uniquely described by choosing an arbitrary subset S of the n interior sites. Let

    0=s_0<s_1<...<s_m=N−1

be the increasing list of endpoints together with S. Reverse just the arcs on consecutive pairs s_i,s_(i+1). Conversely every such choice realizes the prescribed scores. This is a literal bijection with 2^n subsets, not an abstract score-count analogy.

For every cut of this baseline order between consecutive positions, there is exactly ONE backward arc crossing that cut, namely the reversed edge of the selected chain spanning it. Any directed Hamilton cycle must cross all cuts backward, so it must contain every reversed-chain arc. They form one descending contiguous segment from N−1 to 0. The remaining vertices are all unselected and hence their unique forward traversal completes the cycle, giving exactly one cycle. This proves strongness without importing a characterization of uniquely Hamiltonian tournaments.

## 2. Exact gate and isomorphism census

For n≥2 the only score-one vertices are N−2 and N−1; the only score-(N−2) vertices are 0 and1. Thus a degree-defined gate is one of four arcs from those tails to the two heads. Inspection of the reversed chain gives an exact criterion: such a gate exists precisely for S=empty, {1}, {N−2}, or {1,N−2}. For example the arc N−2→1 is present exactly when 1 and N−2 are consecutive selected sites, hence S={1,N−2}. The other three cases are analogous. For N=4 this covers the entire fiber; for N=3 both directed triangles are gated.

The labeled score-preserving permutation group is C2×C2 for N≥4, swapping the two equal top scores and the two equal bottom scores. A tournament automorphism has odd order as a group: an involution would interchange a pair of vertices and reverse its only directed edge. Hence the intersection of the automorphism group with this order-four group is trivial; every tournament in the fiber is asymmetric (all automorphisms preserve scores). Isomorphisms between two fiber members must preserve the fixed score vector, so every isomorphism orbit has size4. This proves the 2^(n−2) class count, uniform labeled sampling equals uniform class sampling on this fiber, and the four gated realizations comprise the unique gated class (also follows from core transitivity).

## 3. All odd cycles become weighted intervals

Every directed simple cycle in a chain-reversed tournament has minimum and maximum vertex among selected sites s_i,s_j, i<j: an unselected minimum has no incoming backward arc, and an unselected maximum has no outgoing backward arc. Each cut between these extrema must be crossed backward. Since each has just the corresponding reversed-chain edge, all selected sites between s_i and s_j occur in the cycle as the forced descending segment. The remaining increasing segment uses some subset of the g=s_j−s_i−(j−i) unselected interior sites, and every such subset giving an odd length supplies such a cycle. The odd condition is that its cardinality have parity j−i mod2. In particular when j=i+1 the odd condition requires at least one interior site, so the nonexistent forward closing arc is never used.

Thus the number of odd cycles with extrema s_i,s_j is

    c_ij = 2^(g−1) if g>0;
           1 if g=0 and j−i even;
           0 otherwise.

Two cycles are vertex-disjoint iff their selected intervals are disjoint: an overlap of selected intervals necessarily shares a selected chain vertex, while disjoint selected intervals have disjoint physical spans. For a fixed S the inherited OCF now gives a simple exact weighted interval-packing recursion. Let F_j count signed packings on selected sites s_0,...,s_(j−1), with F_0=1. Then

    F_(j+1) = F_j + sum_(i=0)^(j−1) 2 c_(i,j) F_i.
    H = F_(m+1).

The first term leaves s_j unused by any cycle; every other term picks the unique cycle ending there. The full size-graded independence polynomial follows from replacing 2 by an indeterminate. No path-support overlaps have been silently relaxed.

When every consecutive selected pair has at least one unselected site (all gaps g_i≥1), interval weights are multiplicative, 2 c_ij=product_(h=i)^(j−1) 2^g_h. Separating the final gap in the recurrence gives the exact product

    H = product_i (1+2^g_i).

Consequently the extreme strong path minima inherited from [S210's corrected Busch-floor atlas](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/session210/structure-atlas/STRUCTURE_ATLAS.md) are attained inside this SINGLE score fiber at every total order N≥3: use distance-three gaps, with a single distance-two gap if N=0 mod3 or a single distance-four gap if N=2 mod3. This yields respectively 3·5^(k−1) at N=3k, 5^k at N=3k+1, 9·5^(k−1) at N=3k+2. The global lower bound is inherited; the new point is attainment in this fixed score fiber. No statement about all its maximum-H realizers is needed.

## 4. Whole-fiber partition function, including the mark register

Let y mark every selected interior site and u mark each odd cycle in a packing. For each subset S form its odd-cycle independence polynomial I_S(u). We derive the exact bivariate aggregate sum_S y^|S| I_S(u), not just H.

Temporarily weight every selected site by y including the two boundary endpoints. A disjoint cycle packet spanning l≥3 consecutive *physical* sites occupies one interval tile. Its endpoints are selected; every interior site has three possibilities: selected+used (weight y), unselected+used (weight 1), or unselected+unused (weight 1). Odd cycle length means an odd count of used interior sites. Thus the tile weight is

    W_l(y,u) = (u y²/2) ((y+2)^(l−2) − (−y)^(l−2)).

This counts all ordered labels and all actual cycles once. Disjointness of cycle intervals means the whole baseline order has a unique tiling by these cycle tiles and uncovered singleton sites. An unrestricted singleton has weight 1+y. A boundary singleton must be selected, so its weight is y instead. Therefore with z marking total vertices, define

    W(z)= (u y² z²/2) [1/(1−(y+2)z) − 1/(1+yz)],
    R(z)=1/[1−(1+y)z−W(z)].

For N=n+2≥2 the marked aggregate is

    sum_S y^|S| I_S(u) = y^(−2) [z^N] (1−z)² R(z).

Indeed impose the two boundary singleton weights by inclusion–exclusion, subtracting R_(N−1) for each forced singleton and adding R_(N−2) for both. If a boundary belongs to a cycle tile it is already forced selected. Divide away the two mandatory boundary weights. The division is exact in the polynomial ring for N≥2.

Specialize y=1,u=2 for Hamilton paths: W(z)=4z³/[(1−3z)(1+z)] and

    (1−z)² R(z) = (1−z)(1−3z)(1+z)/(1−3z−2z²).
    sum_(n≥0) S_n z^n = (1+3z)/(1−3z−2z²).

The second identity extracts the shift N=n+2; its initial values and recurrence follow immediately. The dominant root (3+sqrt17)/2 yields the displayed mean after division by 2^n. This is a rigorous closed aggregate law; it does not assert concentration of H around its mean.

## 5. Independent literal controls

The replay compares interval counts to direct subset endpoint Hamilton DP and anchors the unique cycle at vertex 0. All 1,022 subsets through n=9 are tested, with the literal score and gate count. The n=1 gate count is 2; each subsequent n has exactly four. The sums obtained are 6,20,72,256,912,3248,11568,41200,146736.

~~~js
function graph(n,s){
 const N=n+2,A=Array(N).fill(0),K=[0];
 for(let i=0;i<N;i++)for(let j=i+1;j<N;j++)A[i]|=1<<j;
 for(let i=0;i<n;i++)if(s>>i&1)K.push(i+1);K.push(N-1);
 for(let i=1;i<K.length;i++){let a=K[i-1],b=K[i];A[a]^=1<<b;A[b]^=1<<a}
 return {A,K};
}
function hp(A,root=null){
 const n=A.length,N=1<<n,d=new Float64Array(n*N);
 for(let i=0;i<n;i++)if(root===null||i===root)d[(1<<i)*n+i]=1;
 for(let s=1;s<N;s++)for(let i=0;i<n;i++)if(d[s*n+i]){
  let a=A[i]&~s;while(a){let b=a&-a,j=31-Math.clz32(b);d[(s|b)*n+j]+=d[s*n+i];a-=b}
 }
 let h=0;for(let i=0;i<n;i++)if(root===null||A[i]>>root&1)h+=d[(N-1)*n+i];return h;
}
function count(K){
 let a=[1n];for(let j=0;j<K.length;j++){
  let v=a[j];for(let i=0;i<j;i++){let g=K[j]-K[i]-(j-i),w=g?1n<<BigInt(g):((j-i)%2===0?2n:0n);v+=w*a[i]}
  a.push(v)
 }
 return a.at(-1);
}
const pc=x=>{let z=0;while(x){x&=x-1;z++}return z};
let checks=0,prev=1n,cur=6n;
for(let n=1;n<=9;n++){
 let sum=0n,gates=0;
 for(let s=0;s<1<<n;s++){
  let {A,K}=graph(n,s),h=count(K);
  if(BigInt(hp(A))!==h||hp(A,0)!==1)throw Error([n,s,h]);
  if(A.some((x,i)=>pc(x)!==(i===0?n:i===n+1?1:n+1-i)))throw Error('score');
  if(A.some((x,i)=>pc(x)===1&&pc(A[31-Math.clz32(x)])===n))gates++;
  sum+=h;checks++;
 }
 if(sum!==cur||gates!==(n===1?2:4))throw Error([n,sum,gates]);
 console.log(n,sum.toString(),gates);
 [prev,cur]=[cur,3n*cur+2n*prev];
}
console.log(checks);
~~~

## Connection and scope

The transitive gate score face's inverse is a genuine bit cube, while the unique HC read is completely blind to those bits. The induced physical interval supports own their full cycle weights, like the recent typed-site cluster expansion (a49c3757e2432677ffc2c211a86c24dad61c1c2e). The ordered two-path square-sum port bridge retains endpoints for a different graph; here the reverse-chain cut forces those endpoints internally. Hardy's Fibonacci rooted grammar (6cdb33edb6fe710e2ab4be0405db9e7555c6ef9a) gives a complementary measure over rooted classes, not this labelled score fiber. The product subfamily is actual but does not cover every admissible integer, and Chan–Pak remains open.
