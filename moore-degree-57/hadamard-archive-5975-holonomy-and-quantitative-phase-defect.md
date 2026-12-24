# S5975 — arbitrary cyclic holonomy read and quantitative rooted Moore phase failure

[Source: Collatz/Moore contact quotients](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/collatz_moore_phase_quotient_20261209/README.md). It computes the 21-vertex Paley7 three-shore fourth-cycle read and excludes exact proper common phase quotients in degrees 7 and 57. We establish the all-schedule parity law and prove quantitative compulsory damage to every attempted equal phase partition, not just a qualitative failure.

## 1. Exact first ordinary holonomy read for all schedules

Let q≡3 mod4 be an odd prime power. In each of r≥3 shores use the Paley tournament on F_q. Between cyclically successive shores put a forward perfect translation matching and backward all remaining edges; orient nonconsecutive pairs uniformly arbitrarily, fixed independently of shifts. Absorb the shifts into shore labels leaving total translation δ. Do not restrict r to odd (odd r remains the contact-Moore odd-cycle case). A nonzero additive translation has order p=char(F_q), so the contact graph has q/p directed rp-cycles; at zero it has q directed r-cycles. It is one Hamilton cycle only when q=p. This correct distinction matters at prime powers 3→27.

For any nontrivial additive character χ, the adjacency block on the r shore amplitudes is
A_χ=λ_χ I+U_χ−U_χ^(-1),
λ_χ=sum_{a∈Q} χ(a), Q the nonzero squares,
U_χ^r=χ(δ)I.
Nonconsecutive uniform blocks vanish in these components; the constant-character block does not depend on δ.

Powers of U have trace zero unless the power is divisible by r. Therefore all adjacency traces of orders <r are independent of δ. At order r only the two extreme exponents contribute holonomy:
```
r sum_{χ≠1} [χ(δ)+(-1)^r χ(-δ)].
```
If r even, the change from zero to any nonzero δ is -2rq. If r odd, the sum cancels; at r+1 the first sensitive expression is
```
r(r+1) sum_{χ≠1} λ_χ [χ(δ)−χ(-δ)]
 = r(r+1)q(1_{-δ in Q}−1_{δ in Q}).
```
The identity is additive character orthogonality; the trivial-character contribution cancels. Thus:
- even r: the first ordinary trace distinguishes **zero/nonzero** at order r.
- odd r: the first ordinary trace distinguishes **zero/square/nonsquare** at order r+1.

For even r the square/nonsquare distinction cannot be recovered from the **entire adjacency spectrum**, not just the first trace. Replacing δ by −δ in U replaces its eigenvalue multiset by inverse roots. Since r is even those roots are closed under negation, the multiset of u−u^(-1) is invariant under inversion. Therefore each character block has exactly the same spectrum for ±δ, and square multipliers already identify all nonzero δ of one sign. For odd r the r+1 trace distinguishes the three spectra exactly. Even-r underlying graphs may still differ by other observables; no assertion of spectral completeness for arbitrary tournaments.

## 2. The first trace also reads actual simple directed cycles

At these first detecting orders the trace difference divided by the length equals the simple-cycle count difference. More generally, counts of all shorter simple cycles are δ-independent. Here is the needed check beyond the source's length-four observation.

Fix an equality pattern of named vertices in a directed closed walk and their shore indices. Internal Paley arcs can be expanded as choices of a square difference; forward matched arcs impose an exact shift, and backward nonmatch arcs are the complement of that exact shift (inclusion-exclusion). Uniform arcs need no label constraint. Equalities/inequalities among same-shore vertices impose only zero-shore differences. Gauge transport on any connected constraint component shows δ can affect its count only when a constraint cycle winds nontrivially around the r shores. Such a cycle needs ≥r distinct vertices, visiting all shores.

At lengths ≤r+1 any nonsimple closed walk has at most r distinct vertices. If it is winding-sensitive it must have exactly r, one in each shore. Then no extra intra-shore distinction conditions are present, and the constraint graph must contain an r-cycle on all r vertices. But a nonsimple closed directed walk of length at most r+1 on r vertices cannot contain a spanning undirected r-cycle as a submultiset of its edges: with r edges it would be simple; with r+1 edges, the leftover single nonloop edge gives odd undirected degree at its two endpoints, contradicting the even-degree edge multiset of any closed walk. Hence every nonsimple contribution at those lengths is δ-independent. This proof keeps the actual physical edge constraints in inclusion-exclusion.

Consequently the first detecting simple-cycle changes from δ=0 are -2q for nonzero δ if r even, and ∓rq for square/nonsquare δ if r odd. Direct enumeration on 21 literal boards validates q=3,r=3,4,5,6 and q=7,r=3,4,5. Examples: q7,r5 length6 counts 1,330,140;1,330,105;1,330,175. q3,r6 length6 counts 9,441;9,435;9,435. Seven exact matrix-trace comparisons through three orders beyond detection likewise confirm the parity distinction. No statement about the complete Hamiltonian spectrum of these boards.

## 3. Rooted Moore approximate-quotient failure

Consider a diameter-two Moore graph of degree d∈{7,57}; its rooted leaf matching adjacency A on the sum-zero-within-each-branch space satisfies A²+A=(d−1)I as in the source. Attempt m equal phase classes of h=(d−1)/m leaves per branch, with m a genuine proper divisor of d−1. Unlike an exact quotient, allow matching edges to cross phase boundaries arbitrarily. Let W be the branch-sum-zero subspace constant on each phase, of dimension N=d(m−1), and write
```
A = [ C  D^T ; D  E ]
```
relative to W⊕W^⊥ within the branch-sum-zero space. Put β=(1+sqrt(4d−3))/2, α=β−1, q0=α+β (q0=5,15). Eigenvalues of C lie in [−β,α] by compression, and trace C=0 by the zero diagonal branch blocks. The Moore equation gives
D^T D=(α I−C)(C+β I).
Writing rem as the residue of βN mod q0, the minimum possible trace D^TD subject to these eigenvalue bounds and trace is rem(q0−rem): scale eigenvalues to [0,1], fix their sum βN/q0, and minimize the concave sum t(1−t) by moving all but one to endpoints. For each proper m under consideration rem is nonzero (source's integrality obstruction).

**Strictness:** the formal minimum would give rank(D)=1, as only one eigenvalue of C could lie strictly inside its allowed interval. But D has zero *diagonal branch blocks*, and a nonzero cross block D_ij iff D_ji is nonzero: both have the same Frobenius norm because the underlying matching is orthogonal and the two W dimensions agree. A rank-one D=u v^T with a nonzero D_ij and D_ji would have both u_i,v_i nonzero, contradicting its zero diagonal block. Therefore
```
||D||_F² > rem(q0−rem).
```
No exact phase quotient exists, and there is a strict quantitative residual even after optimizing real compression.

For an unordered matching ij let M_ij be the integer m×m matrix of phase intersection counts (row/column sums h). Its doubly stochastic compression B=M/h contributes m−||B||_F² to leakage from W_j and the same in reverse. Let e_ij=mh−max_π sum_a M_(a,π(a)) be the least number of **individual leaf contacts** whose destinations must be changed to make this one matching phase-permuting. After optimal phase relabeling, row deficits d_a sum to e. We have exactly
m−||B||² = 2e/h − (sum d_a² + sum offdiag M_ab²)/h² ≤ 2e(h−1)/h²,
using nonnegative integers whose squares are at least themselves. Also m−||B||²≤m−1, with zero iff phase-permuting. Consequently, writing B_bad for the number of defective unordered branch-pair matchings,
```
sum e_ij > h² rem(q0−rem)/(4(h−1)),
B_bad > rem(q0−rem)/(2(m−1)).
```
For m=2 each e is even.

One more combined support condition: if some branch has no defective incident matching, use those exact matchings to identify the phase charts across all shores. Rooted Moore law for that branch and any j gives sum of the aligned incoming matching matrices J−I; hence their commutators with the common phase-averaging projection sum to zero. A branch with exactly one defective incident matching would leave its nonzero commutator alone, impossible. Thus the defective-pair support cannot have a degree-one vertex whenever it has an isolated vertex. In particular for d≥7 at least THREE matchings are defective (one or two edges would leave isolated vertices and a leaf).

## 4. Numerical mandatory bounds (not claimed sharp)

| d | m | h | strict leakage floor | minimum possible sum e | minimum defective pairs |
|---:|---:|---:|---:|---:|---:|
|7|2|3|>4|6|3|
|7|3|2|>6|7|3|
|57|2|28|>54|394|28|
|57|4|14|>36|136|7|
|57|7|8|>54|124|5|
|57|8|7|>36|74|3|
|57|14|4|>36|49|3|
|57|28|2|>36|37|3|

For the tempting seven-phase degree57 quotient, at least 124 named leaf contacts would need changing across at least five matchings. This is an exact lower bound for ANY equal-size phase partition of a hypothetical graph, not an existence or nonexistence proof. Unequal sizes outside this approximate model are not covered (the source's exact quotient forces equal sizes).

## Replay outline

For the literal tournament use labels (i,x), i∈[0,r), x∈F_p for p=3 or7. Between successive shores i→i+1 take equality matching, last→first take x→x+δ. Nonconsecutive arcs lower shore→higher. Count simple cycles by DFS from the unique smallest vertex in each cycle, and matrix traces with exact integer products. The following provides the exact arithmetic table independently of numerical graph eigenvalues.

```js
for(let d of [7,57]){
 let q0=Math.sqrt(4*d-3),beta=(1+q0)/2;
 for(let m=2;m<d-1;m++)if((d-1)%m===0){
  let h=(d-1)/m,N=d*(m-1),rem=beta*N%q0,def=rem*(q0-rem);
  let moves=Math.floor(def*h*h/(4*(h-1)))+1;
  if(m===2&&moves%2)moves++;
  let pairs=Math.max(3,Math.floor(def/(2*(m-1)))+1);
  console.log({d,m,h,def,moves,pairs})
 }
}
```

Three structural roots: S5885 Moore pentagon tight frame (integral projection positivity), S5965 Frobenius voltage fold (retain the group ring before evaluating), S5974's glued-square marked inversion (a local rank does not give global compatibility). Cauchy's noisy wedge budgets and Euclid's Heawood saturation give the complementary physical cost perspective; Parmenides's cospectral leading/Hamilton higher-order correction separates spectral equality from finer counts. The schedule parity law is exact in its defined contact construction; the Moore floor quantifies an obstruction to that compression, independently of universal Collatz or degree57 existence.

### Literal cycle/trace replay (prime representatives)

```js
function T(p,r,delta){
 let n=p*r,A=Array.from({length:n},()=>new Uint8Array(n));
 let Q=new Set(Array.from({length:(p-1)/2},(_,i)=>(i+1)**2%p));
 for(let u=0;u<n;u++)for(let v=u+1;v<n;v++){
  let i=Math.floor(u/p),j=Math.floor(v/p),x=u%p,y=v%p,b;
  if(i===j)b=Q.has((y-x+p)%p);
  else if(j===i+1)b=x===y;
  else if(i===0&&j===r-1)b=(y+delta)%p!==x;
  else b=true;
  A[u][v]=+b;A[v][u]=+!b
 }
 return A
}
function traces(A,L){
 let n=A.length,B=Array.from({length:n},(_,i)=>Array.from({length:n},(_,j)=>BigInt(i===j))),out=[];
 for(let k=1;k<=L;k++){
  let C=Array.from({length:n},()=>Array(n).fill(0n));
  for(let i=0;i<n;i++)for(let j=0;j<n;j++)if(B[i][j])for(let l=0;l<n;l++)if(A[j][l])C[i][l]+=B[i][j];
  B=C;out.push(B.reduce((s,row,i)=>s+row[i],0n))
 }
 return out
}
function cycles(A,L){
 let n=A.length,tot=0;
 for(let i=0;i<n;i++){
  function dfs(v,used,d){
   if(d===L){if(A[v][i])tot++;return}
   for(let j=i+1;j<n;j++)if(!(used&(1n<<BigInt(j)))&&A[v][j])dfs(j,used|(1n<<BigInt(j)),d+1)
  }
  dfs(i,1n<<BigInt(i),1)
 }
 return tot
}
for(let [p,r] of [[3,3],[3,4],[3,5],[3,6],[7,3],[7,4],[7,5]]){
 let L=r+r%2,A=[T(p,r,0),T(p,r,1),T(p,r,p-1)];
 let C=A.map(a=>cycles(a,L)),TT=A.map(a=>traces(a,L+3));
 for(let k=0;k<L-1;k++)if(TT[0][k]!==TT[1][k]||TT[0][k]!==TT[2][k])throw Error("premature trace");
 let d1=r%2?-r*p:-2*p,d2=r%2?r*p:-2*p;
 if(C[1]-C[0]!==d1||C[2]-C[0]!==d2)throw Error("cycle");
 if(!(r%2)&&TT[1].some((v,i)=>v!==TT[2][i]))throw Error("spectrum");
 console.log({p,r,L,C})
}
```
