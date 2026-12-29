# Multi-root deletion divisibility: exact endpoint budget and ternary symmetry tariff

Transfer 622 / 5415, chronological index 5269, S228 (2026-11-08). [Source universal one-root SCC divisibility](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session228_recursive_constructions_20261108/mobile_triangle/GENERAL_DIVISIBILITY.md). This extends that theorem from one root to arbitrary deleted root sets and improves it by actual automorphism stabilizers. It is a necessary constraint for arbitrary tournaments, and sharp on the ordered-triangle class, not an all-height existence theorem.

## 1. Unrestricted local path-cover gcd

Let T be a tournament and R a distinguished set of r vertices. Suppose T-R is the ordinal sum of nonempty tournament blocks B_1,...,B_m. The canonical choice is its SCC decomposition. Let Q_i(j) count ordered spanning j-path covers of B_i, allowing empty bins. Write

    g_i(r) = gcd { Q_i(1),...,Q_i(r+1) }.

Then

    product_i g_i(r) / lcm { product_(i in S) g_i(r) : |S|<=2r }
       divides H(T).                                             (1)

Equivalently for each prime p keep the sum of all valuations v_p(g_i(r)) except the largest 2r. This is r=1's earlier obstruction, with Q(1)=H and Q(2) the two-path split count.

Proof: fix the relative order of all r roots along a Hamilton path, then split the path into r+1 old-vertex segments before/between/after them. Specify which segments are empty (adjacent root-root arcs must be legal). Each nonempty segment in the ordinal old board visits blocks in increasing order, so its first and last block indices restrict where it can appear. Mark the old block index of every endpoint immediately adjacent to a root. There are at most 2r marks, with repeated indices counted only once. For the first segment its global starting endpoint need not be specified, and for the last its global ending endpoint need not be specified; either can begin/end freely on its allowed side. A nonboundary block can use precisely the set of segments whose allowed block intervals contain it; all its vertices must lie in those bins, but within this block there are no extra endpoint constraints. Thus it contributes Q_i(j) for some 1<=j<=r+1, or no configuration is possible if j=0. Every local path piece concatenates uniquely by block order. Boundary blocks may have arbitrary local endpoint restrictions. Each nonzero case count therefore contains the product of g_i over all unmarked blocks. The common divisor in (1) divides every case count, and summing over the disjoint choices of root order, emptiness and endpoint block indices proves it. Empty R reduces to the usual ordinal product; an empty T-R gives the vacuous bound one. No assumption that the roots are a module is used.

For prime H, at most 2r SCCs can have g_i divisible by a different prime and at most 2r+1 can have g_i divisible by the target prime (the smallest retained valuation then equals one). This is an actual necessary root-set deletion test, independent of any particular graft grammar.

## 2. Sharp triangle family for every root budget

For a cyclic triangle Q(j)=j³+2j: either all three vertices lie in one bin (3j choices of paths) or two in one bin (3j(j-1)), or distinct bins (j(j-1)(j-2)). This simplifies to j³+2j. It is divisible by 3 for every integer j, and Q(1)=3. Thus g_i(r)=3 for all r. If T-R consists of t cyclic triangles and singleton spectators,

    3^max(t-2r,0) divides H(T).

This exponent is SHARP for every r>=1 and every t>=0. The inherited seven-vertex H=41 witness has two deletion triangles; root beats the first vertex of each and loses to the other four. Its count is 41. A mixed root on one directed triangle has H=5. For t>=2r, take the ordinal join of r copies of the H41 witness, plus t-2r standalone triangles; mark the r original roots. This yields H=41^r*3^(t-2r), realizing exactly the claimed valuation. For t<2r, use floor(t/2) copies of H41, one H5 if t odd, and enough marked singleton blocks to make r roots; the count is prime to 3. These witnesses need not be strongly connected. The lower bound itself applies without any connectivity assumption.

## 3. Stronger divisor from physical endpoint stabilizers

The unrestricted gcd in (1) can discard the entire block factor at one marked endpoint. A finer divisor follows by remembering actual marked vertices. Define

    d_i(0) = g_i(r),
    d_i(s) = gcd { |Aut(B_i)_{(S)}| : |S|=min(s,|B_i|) }, s>=1,

where Aut(B_i)_{(S)} fixes every named vertex of S pointwise. Define

    K = gcd_{s_1+...+s_m<=2r} product_i d_i(s_i),  s_i>=0.

Then K divides H(T). To prove this, refine the partition in section 1 by specifying the actual vertices of the marked endpoints, not just their blocks. A marked block with s endpoint occurrences has at most s distinct named endpoints. Its local admissible ordered path covers are permuted freely by its automorphism subgroup fixing those endpoints; free because fixing an ordered path cover fixes every vertex in its exact position in its named bin. This subgroup's size is divisible by d_i(s) (extend its fixed subset if fewer than s distinct endpoints; stabilizer orders only decrease by divisibility). For the unmarked blocks retain the unrestricted gcd. All counts in the refined partition are divisible by K, proving the assertion. In particular Q_i(j) is always divisible by |Aut(B_i)| by exactly the same free action without any marked vertex. Thus d_i(0) is a multiple of |Aut(B_i)|, all d_i(s) divide the preceding term, and this is a refinement of (1).

In valuation form at prime p, for each block define losses l_i(s)=v_p(d_i(0))-v_p(d_i(s)). The forced exponent equals the baseline sum of v_p(d_i(0)) minus the maximum total loss with at most 2r marks. This is not merely a score-degree budget: it uses the subgroup fixing actual endpoint names.

## 4. Ternary strong substitutes: explicit decreasing marginal costs

Take each deletion block B_i to be an iterated lexicographic C3 tournament of depth h_i>=1 (so size 3^h_i). Its automorphism group is the ternary iterated wreath product of cyclic rotations, of order 3^((3^h_i-1)/2). The proof is intrinsic: for C3 substituted by equal-size child tournaments, any module meeting two fibers must meet the third (otherwise the third sees the other two in opposite directions). If it meets all three but is proper, an outside vertex in a partial fiber sees the other two oppositely, impossible. Thus the three maximal proper modules are the child fibers, and the only quotient automorphisms are cyclic rotations. Inductively the leaf words form the ternary tree and there is one independent C3 rotation at each internal node.

Fixing a marked leaf forces zero rotation at each of its ancestor nodes, and imposes no restriction on rotations of other nodes. For s distinct marked leaves, the number of forced nodes at depth l is at most min(s,3^l), and all these upper bounds are attained simultaneously: choose leaf addresses whose first l digits are as evenly spread as possible at every l (e.g. reverse the h-digit base-3 strings of 0,...,s-1). Therefore

    v_3(d_i(s)) = (3^h_i-1)/2 - sum_(l=0)^(h_i-1) min(s,3^l),
       for s>=1 (cap s at 3^h_i),
    v_3(d_i(0)) >= (3^h_i-1)/2.

Using just the automorphism part of the unmarked budget, the first mark costs h_i, the second h_i-1, and the t-th costs #{l<h_i : 3^l>=t}. These marginal costs are nonincreasing. Across blocks one can allocate the 2r marks optimally by taking the 2r largest marginal costs from this union of lists (breaking ties so earlier marks precede later ones). Thus the baseline sum of internal-node counts, minus the sum of those largest costs, gives an explicit forced 3-adic exponent without computing any Hamilton path counts. If g_i has additional 3-content then section 3 can improve the result.

For one depth-three block (27 deletion vertices), one root (two endpoint occurrences) loses at most 3+2=5 out of 13, so 3^8 divides the Hamilton count of ANY 28-site extension by one marked root. The previous whole-block deletion tariff with only one block was trivial. This is a strong refinement even on a single strongly connected deletion block, and is a genuine three-fold symmetry restriction on prime Hamilton realization. No claim of sharpness on these larger wreath blocks.

## 5. Exact independent controls

For 640 deterministic pseudorandom rooted boards, t=1,...,4 triangle blocks and r=1,...,3 with 3t+r<=13, evaluate H by literal subset/end DP and verify the triangle congruence. Separately the two base witnesses give exactly H41 and H5. All counts in this test fit signed 64-bit integers (13! < 2^63), and the proof handles arbitrary orders. Use this replay:

```js
function H(A){
 let n=A.length,F=(1<<n)-1,dp=Array.from({length:1<<n},()=>new BigInt64Array(n));
 for(let v=0;v<n;v++)dp[1<<v][v]=1n;
 for(let s=1;s<=F;s++)for(let i=0;i<n;i++)if(dp[s][i])
  for(let t=A[i]&~s;t;t&=t-1){let j=31-Math.clz32(t&-t);dp[s|1<<j][j]+=dp[s][i]}
 return dp[F].reduce((a,b)=>a+b,0n)
}
function triBoard(t,r,contacts,rr=0){
 let n=3*t+r,A=Array(n).fill(0);
 for(let k=0;k<t;k++)for(let i=0;i<3;i++){let v=3*k+i;A[v]|=1<<(3*k+(i+1)%3);for(let j=3*(k+1);j<3*t;j++)A[v]|=1<<j}
 for(let i=0;i<r;i++){let v=3*t+i;for(let j=0;j<3*t;j++){if(contacts[i]>>j&1)A[v]|=1<<j;else A[j]|=1<<v}}
 let idx=0;for(let i=0;i<r;i++)for(let j=i+1;j<r;j++,idx++){if(rr>>idx&1)A[3*t+j]|=1<<(3*t+i);else A[3*t+i]|=1<<(3*t+j)}return A
}
if(H(triBoard(2,1,[9]))!==41n||H(triBoard(1,1,[1]))!==5n)throw Error("sharp witness");
let seed=1234567;function rng(){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed}
let count=0;
for(let t=1;t<=4;t++)for(let r=1;r<=3;r++)if(3*t+r<=13)
 for(let j=0;j<64;j++){let A=triBoard(t,r,Array.from({length:r},()=>rng()&((1<<(3*t))-1)),rng());if(H(A)%3n**BigInt(Math.max(t-2*r,0)))throw Error("divisor");count++}
console.log({count})
```

## Niche archive and peer links

* [One-root sharp triangle obstruction](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session228_recursive_constructions_20261108/mobile_triangle/DIVISIBILITY.md): H41 supplies two exempted blocks, now repeated per physical root.
* [S227 multi-root calculus](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session227_chan_pak_constructions_20261108/multiroot/PROOF.md): the path-cover interface dimension grows with roots; here its endpoint marks price the exact necessary arithmetic condition.
* [S228 unsaturated modules](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session228_recursive_constructions_20261108/unsaturated_module/PROOF.md) provides gcd-one block families, evading the new tariff only when their actual per-block automorphism and path-cover data permit it.
* [Euler's ternary converse-collision exact width](https://github.com/eliottcassidy2000/each-problem/commit/bd8f35dc78366ea87c3a308db0efb2a43cbf1a12) likewise retains intrinsic maximal ternary modules; the present marked-root stabilizer reads how many local rotations are actually disabled. The common lesson is that full class symmetry must be distinguished from the actual named endpoint observer.
