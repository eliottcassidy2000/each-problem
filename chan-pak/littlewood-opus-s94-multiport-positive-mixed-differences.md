# Opus Nov11 S94: full-order multiport interaction floor

Archive [S94 mechanism proof §3](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/04-computation/experiments/s94_chanpak_proof_20261111/mechanism/PROOFS.txt) and [S94 reserved-source commit](https://github.com/eliottcassidy2000/math/commit/adb804e215dab463c3f34c286984b387251832af). Chronological pass 156, actual index5305. The closeout stub itself has no theorem; the surviving mechanism packet proves nonadditivity for two ports. We extend that to every positive mixed difference and every number of substituted ports.

## Multiport conjecture obstruction

Let K be a fixed strongly connected tournament, |K|>=3, and S a nonempty subset of r marked ports. Replace each marked vertex i by an arbitrary nonempty tournament C_i, with usual uniform arcs between modules. Each C_i may grow with an independent nonnegative integer t_i by appending a transitive tail of t_i vertices in ordinal order. Let H(t) be the number of Hamiltonian paths in the resulting tournament. For **any** positive integers a_i, the full mixed forward difference satisfies

    (Δ_1^a_1 ... Δ_r^a_r H)(t)
      >= cyc(K) H(K[S]) product_i Pi_2(C_i join TT_(t_i))
      >= cyc(K) H(K[S]) 2^(Σ_i (|C_i|+t_i)),

where cyc(K) counts directed Hamilton cycles up to cyclic rotation (at least one, by Camion as used in the source), Pi_2 is the count of ordered pairs of paths covering the module with empty parts permitted. Thus every mixed order is strictly positive. The same assertion applies to any smaller nonempty port subset of a larger substitution after treating the other modules at their fixed sizes as part of the quotient; substitution into a strong nontrivial base keeps the quotient strong. The new theorem forbids exact separation of H into a sum of functions each omitting at least one of the r growing coordinates, even if the functions are nonlinear. It does not exclude approximate separation or graph operations outside uniform module substitution with sink tails.

## Proof: all-double walk bank and exact differences

For j>=1 let P_j(C) count ordered j-tuples of nonempty directed paths covering C, P_0(C)=0 for nonempty C. The source two-port formula extends immediately to r ports:

    H=Σ_(j_1,...,j_r>=1) c_j product_i P_(j_i)(C_i),

where c_j counts walks in K visiting port i exactly j_i times, other vertices once, with every consecutive pair a directed arc. A Hamilton path in the substitution contracts maximal module runs to such a walk, and conversely a walk and chosen ordered covers reconstruct exactly one Hamilton path. All coefficients are nonnegative. For general r>=2 there can in principle be infinitely many quotient walks of varying j_i. For each finite substitution only finitely many coefficients contribute since P_j(C_i)=0 for j_i>|C_i|. All forward differences under consideration still involve only finitely many coefficients because the tail lengths have finite increments. Thus no global finite support in j is assumed.

The exact coefficient floor is

    c_(2,...,2) >= cyc(K) H(K[S]).

For each Hamiltonian cycle of K and each Hamiltonian path P=p_1...p_r in K[S], rotate the cycle to start at p_1 and walk through all vertices of K once, followed by p_1 again and the remaining p_2,...,p_r. The final vertex of the cycle points to p_1 because it closes the original directed cycle. Such a walk visits every port twice and every other vertex once; the first |K| entries recover the marked cycle and the last r entries recover P. Thus the construction is injective. It is the all-port analogue of the source's c_22>=1 and retains both cycle multiplicity and the actual port tournament.

Now let C^+=C join singleton. The last new vertex may end any one of j existing ordered paths, or form a singleton inserted at any one of j positions among an ordered (j−1)-cover:

    P_j(C^+) = j P_j(C)+j P_(j−1)(C),
    Δ P_j = (j−1)P_j+j P_(j−1).

All coefficients are nonnegative. Repeated differences are repeated application of this nonnegative operator on the cover vector, hence nonnegative at every order. P_1=H(C) is invariant under sink append. For j=2, ΔP_2=P_2+2P_1=Pi_2, and indeed Δ Pi_2=Pi_2, so Δ^a P_2=Pi_2 for every a>=1. Pi_2(C) >=2^|C| because for every ordered subset/complement division of the vertex set, both induced tournaments have Hamiltonian paths (including the empty convention). Apply the mixed differences termwise to the nonnegative ordered-run expansion; retain only the all-double term. This gives exactly the two stated inequalities. A sum of functions each missing a coordinate has identically zero full mixed difference, proving nonseparability.

When all C_i start as singletons and each a_i=1,t_i=0, there is an exact identity rather than just a lower bound:

    Δ_1...Δ_r H(0)=2^r c_(2,...,2),

since Δ P_1=0, Δ P_2=2 and Δ P_j=0 for j>=3. For a directed 3-cycle and all three ports, c222=3, cyc(K)=1 and H(K[S])=3; therefore the floor is sharp (mixed difference exactly 24). This proves the presence of an irreducible three-way physical interaction in the smallest cyclic tournament, not a pasted-in formal coefficient cube.

## Direct exact small-board control

```js
function H(A){
 let n=A.length,dp=Array.from({length:1<<n},()=>new Int32Array(n));
 for(let v=0;v<n;v++)dp[1<<v][v]=1;
 for(let s=1;s<1<<n;s++)for(let i=0;i<n;i++)if(dp[s][i])
  for(let j=0;j<n;j++)if(!(s>>j&1)&&A[i][j])dp[s|1<<j][j]+=dp[s][i];
 return dp[(1<<n)-1].reduce((a,b)=>a+b);
}
function cycle(A){
 let n=A.length,c=0;
 function rec(x,s){
  if(s===(1<<n)-1){if(A[x][0])c++;return}
  for(let j=1;j<n;j++)if(!(s>>j&1)&&A[x][j])rec(j,s|1<<j);
 }
 rec(0,1);return c;
}
function visits(A,S){
 let n=A.length,goal=Array.from({length:n},(_,i)=>1+(S>>i&1)),rad=[1];
 for(let g of goal)rad.push(rad.at(-1)*(g+1));
 let total=rad[n],dp=Array.from({length:total},()=>new Int32Array(n));
 for(let v=0;v<n;v++)dp[rad[v]][v]=1;
 for(let s=1;s<total;s++)for(let i=0;i<n;i++)if(dp[s][i])
  for(let j=0;j<n;j++)if(A[i][j]&&Math.floor(s/rad[j])%(goal[j]+1)<goal[j])
    dp[s+rad[j]][j]+=dp[s][i];
 return dp[total-1].reduce((a,b)=>a+b);
}
let checks=0;
for(let n=3;n<=5;n++){
 let es=[];for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)es.push([i,j]);
 for(let mask=0;mask<2**es.length;mask++){
  let A=Array.from({length:n},()=>Array(n).fill(0));
  es.forEach(([i,j],k)=>{A[i][j]=mask>>k&1;A[j][i]=1-A[i][j]});
  let c=cycle(A);if(!c)continue;
  for(let S=1;S<2**n;S++){
   let inds=Array.from({length:n},(_,i)=>i).filter(i=>S>>i&1);
   if(inds.length===1)continue;
   let h=H(inds.map(i=>inds.map(j=>A[i][j]))),v=visits(A,S);
   if(v<c*h)throw Error("walk bank");checks++;
  }
 }
}
console.log(checks); // 14416
```

All 14,416 strong-board/marked-subset cases through order5 satisfy the explicit coefficient bound; the all-order proof depends on no census.

## Cross-structure roots

S94's failed bounded-digit additive architecture becomes full irreducible multiport positive mixed difference. S249 connected diagram expansions encode actual path runs; S247 marked module interface degree distinguishes vanishing hidden-bit interactions from the unavoidable growth interactions here; S246's lawful reset criterion explains why we cannot replace the physical return by a scalar identity. Parmenides's [fixed-cover seam closure count](https://github.com/eliottcassidy2000/each-problem/commit/d0f63a48baa8d028568a06dc9d4d10262463d1a9) retains connected Euler seam data and provides a complementary local-to-global multiplicity: our lower bound comes from one explicitly recoverable tour and the full port order, not arbitrary independent seams. No unrestricted digit system, global lower density or Chan–Pak proof follows.
