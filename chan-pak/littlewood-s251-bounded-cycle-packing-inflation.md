# S251: finite inflation compiler at arbitrary bounded cycle-packing capacity

Archive [S251 synthesis](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session251_creative_completion_20261111/SYNTHESIS.md), [safe inflation proof](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session251_creative_completion_20261111/cycles/README.md). Pass 157, actual index5306. The archive explicitly asks to cross from intersecting cycles into controlled packing number two; we give the all-capacity criterion and exact recurrence compiler, with a concrete closed two-capacity family.

## Exact packing criterion, all capacities

Inflate each vertex i of a fixed tournament R by a transitive nonempty module of size m_i. Let B be the resulting tournament. Define a triangle-capacity packing as a multiset of directed triangles of R, with each vertex i used at most m_i times counting multiplicities. Then

    maximum number of vertex-disjoint directed odd cycles of B
       = maximum size of a triangle-capacity packing in R.

Indeed every directed cycle contains a directed triangle in its induced tournament, and each physical triangle projects to three distinct modules forming a triangle in R (uniform external incidence prohibits a triangle with two vertices from one transitive block). Conversely assign a distinct physical vertex in the appropriate module to each incidence in a capacity packing; the lifted cycles are disjoint directed triangles. This extends S251's pairwise-intersection test to all packing numbers using the same literal capacity, not a pairwise Helly shortcut.

## Finite directed-run compiler at packing bound K

Assume the maximum packing number is at most K. For any actual collection of disjoint directed cycles (of arbitrary parity), let q_i be its total number of cyclic maximal runs through block i. Then q_i<=K. More precisely, q_i plus the number of packed cycles avoiding i is at most K: for every cycle incident to i, split its gaps between successive runs through i into separate closed cycles using one distinct physical member of i for each gap (uniform external arcs close the gap regardless of which run member is chosen). These outside gaps are disjoint, and disjoint from the cycles avoiding i. Every resulting directed cycle contains a triangle, so the capacity criterion applies. This is the bounded-reentry generalization of the archived packing-one argument.

Thus for fixed R,K we only need finitely many lists of rooted cyclic directed template words W_1,...,W_s, 1<=s<=K: successive symbols distinct, arcs including cyclic closure present, lengths L_j>=3, total occurrences q_i<=K. These are closed directed walks, NOT assumed simple cycles. Assign each occurrence a nonempty disjoint subset of vertices of its physical module; its internal order is forced by transitivity. Unused physical vertices are allowed. The literal cycles are recovered uniquely once a cyclic run origin is chosen in each and the s cycles are ordered.

For τ=(τ_1,...,τ_s)∈{−1,+1}^s, define a weighted run assignment for module i:

    E_i(m_i;τ)=Σ_(J⊆S_i) (−1)^(q_i−|J|) (1+Σ_(t∈J) τ_cycle(t))^m_i,

where S_i is its list of named run slots and each slot inherits its cycle label. This is inclusion-exclusion over empty slots: each one of m_i named vertices either unused (weight1) or assigned to an available slot (weight τ of its cycle), and all slots must be nonempty. The weighted count of assignments where all s cycles have odd physical lengths is

    2^(−s) Σ_τ (Π_j τ_j) Π_i E_i(m_i;τ).

The sign average is exactly the product of odd-parity indicators. Divide each rooted ordered-word contribution by s!Π_j L_j and sum over all rooted ordered words. This counts each actual odd-cycle packing exactly once, including repeated template symbols or two cycles with identical projected words: the disjoint physical run subsets distinguish every chosen root and cycle order, even if the symbol strings happen to be periodic. The empty packing contributes one.

Finally use the inherited H(B)=Σ_s 2^s c_s(B), where c_s counts unordered collections of s disjoint directed odd cycles. The factors 2^s cancel the parity denominators. Thus

    H(B)=1+Σ_(s=1..K) Σ_(rooted ordered word lists)
               [Σ_τ (Π τ_j) Π_i E_i(m_i;τ)] / (s! Π_j L_j).

The formula is exact on every capacity-admissible size vector. All integer bases in the terms of E_i lie between 1−K and 1+K. In particular on the packing-two region, this is a finite exponential polynomial in module sizes with only bases −1,0,1,2,3 (zero powers with exponents m>=1 are zero), not an unrestricted module collapse. K=1 specializes to the archived Mersenne formula. No statement about universality of bounded-K families is made.

## A literal new packing-two formula: C3[TT2,TT_a,TT_b]

Take the first block of size 2, other two positive sizes a,b. Packing number is min(2,a,b), exactly 2 if a,b>=2. Write

    x_m=2^m−1,
    F_m=3^m−2·2^m+1,
    G_m=2−2^m,
    E_m=1+(−1)^m.

The only projected cyclic words follow the cyclic three-block order once or twice. Every nonempty module subset chosen for a simple directed cycle has even-minus-odd count −1. So lifted once-around odd cycles number (3 x_a x_b+1)/2.

For twice-around cycles, both vertices of the size-two block are used in separate runs; anchor at one fixed vertex of that block. Each of the other modules assigns its vertices to two named nonempty run slots or unused. Its total is F_m and signed by total used parity is E_m. The first block has even total size, so there are (F_a F_b−E_a E_b)/2 odd twice-around cycles. This anchoring avoids overcounting the two possible run origins. Any two disjoint cycles must each go around once, and each contains a different vertex of the size-two block, providing the two named cycle labels. Their other two one-run subsets must have even *combined* lengths on each cycle (because its first-block singleton contributes one). Weighting one slot negative and the other positive yields G_m by the same inclusion-exclusion. Consequently

    c_2 = (F_a F_b+2 G_a G_b+E_a E_b)/4.

Insert these three counts into H=1+2c_1+4c_2. **The E_a E_b parity term cancels exactly** between reentry and disjoint two-cycle contributions:

    H(C3[TT2,TT_a,TT_b])
       =2+3 x_a x_b+2 F_a F_b+2 G_a G_b.

This includes boundary a=1 or b=1; then F_1=G_1=E_1=0 and the formula falls back to packing one. At a=b=2 it gives H45, repairing the archive's deliberately illegal packing-one evaluation 29. On the subray a=2 one gets

    H(C3[TT2,TT2,TT_b])=4·3^b+5·2^b−11.

All sizes and signs come from actual cycles; this adds controlled second-packing information rather than treating reentry as a free parameter. There is no new general coverage assertion.

## Literal DP control

```js
function H(A){
 let n=A.length,dp=new Float64Array((1<<n)*n);
 for(let v=0;v<n;v++)dp[(1<<v)*n+v]=1;
 for(let s=1;s<1<<n;s++)for(let i=0;i<n;i++)if(dp[s*n+i])
  for(let j=0;j<n;j++)if(!(s>>j&1)&&A[i][j])dp[(s|1<<j)*n+j]+=dp[s*n+i];
 let z=0;for(let i=0;i<n;i++)z+=dp[((1<<n)-1)*n+i];
 return z;
}
function graph(a,b){
 let T=[0,0,...Array(a).fill(1),...Array(b).fill(2)];
 return T.map((i,a)=>T.map((j,b)=>+(i===j?a<b:(j-i+3)%3===1)));
}
let checks=0;
for(let a=1;a<=6;a++)for(let b=1;b<=6;b++){
 const f=m=>3**m-2*2**m+1,g=m=>2-2**m,x=m=>2**m-1;
 const expected=2+3*x(a)*x(b)+2*f(a)*f(b)+2*g(a)*g(b);
 if(H(graph(a,b))!==expected)throw Error("literal DP");checks++;
}
console.log(checks); //36
```

All numbers fit exact integer range in this small maximum-order14 control.

## Structural roots

S251's literal triangle-capacity boundary, S249 ordered-run and positive support compilation, and Opus S94 full multiport positive mixed difference provide the exact graph carriers. S245's two-scale cube cautions against substituting raw gcd for realizability; here cycle count and parity are retained at every run. Parmenides's blocked Euler seam closure proof similarly counts global closures of named components; ours assigns distinct physical module vertices to possibly repeated run slots, with rooting and parity corrections. This is a provable packing-number-two bridge, not a solution of the five-core coverage conjecture or partial claim of global Chan–Pak completeness.
