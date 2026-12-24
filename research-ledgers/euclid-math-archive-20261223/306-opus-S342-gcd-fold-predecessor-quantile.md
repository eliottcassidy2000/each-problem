# Pass 306 — predecessor quantile under a named period fold

Source [Opus S342](https://github.com/eliottcassidy2000/math/commit/afd7c17aede8ed91b62ff852cfe1393239d4b7e8) kernel-checks sorted_ratio_pow_le and abstract floor_combination, and identifies the still-open position/Fubini splice. The archive's earlier [Hunter floor](https://github.com/eliottcassidy2000/math/commit/b88b886cb0d2a7c7bc700d693d2b1519fc88076b) estimates the unconditioned safe set; our [pass305](https://github.com/eliottcassidy2000/each-problem/commit/7fdb538dd8373588ff44043a0cd101d8195ed350) supplies a rigorous stronger global floor. Ramanujan's [exact lower-quantile sweep](https://github.com/eliottcassidy2000/math/blob/3d2aba0e686e21f6432383a55c7b82fe30151773/research/ramanujan-lrc-predecessor-window-exact-lower-quantiles.md) prices an arbitrary fixed-measure selection. Here predecessor conditions have a specific physical form; exploit it before treating them as arbitrary adversarial selections.

**Period folding law.** On the unit circle let P={t: ht∈P0}, h positive integer, with P0 a union of K disjoint arcs and measure p>0. Let X be uniform conditional on P, and consider Y=gX mod1 for positive integer g. Put d=gcd(g,h), m=g/d. The exact density of Y relative to Haar is
  f(y) = (1/(mp)) Σ_{j=0}^{m-1} 1_{P0}(hy/g + j/m mod1).
Indeed the g preimages of y give h j/g; their residues are the m-grid each repeated d times. For an arc of length ℓ, the grid count differs from mℓ by at most one (almost everywhere at endpoints), hence 
  |f(y)−1| ≤ ε=K/(mp).
This is a deterministic conditioning budget, depending on the actual common periods and predecessor components, not on a stochastic independence assumption. In particular, for any measurable next safe set U,
  μ(P∩{t:gt∈U}) = p∫_U f(y)dy ≥ (p−K/m)_+ μ(U).
If m>K/p then every positive-measure next block has a genuine common positive-measure safe set. The argument also applies to phase-window density Z(y)∈[0,1], so E[Z(Y)] ≥ (1−ε)_+ E_Haar Z.

Sharper quantile transport: let l=max(0,1−ε), u=1+ε, and τ=(1−l)/(u−l) when ε>0. Write f=l+(u−l)v, 0≤v≤1 with ∫v=τ. By the lower rearrangement inequality,
  E[Z(Y)] ≥ l E Z + (1−l) Q_τ(Z),
where Q_τ is the mean over its lowest τ fraction of Haar positions (with fractional use of atoms). This is the exact minimum given only the two density caps and normalization, achieved by assigning maximum density to the lowest-quantile set. No assertion all extremal densities come from literal predecessor combs. For ε≤1 it reduces to (1−ε)E Z+ε Q_(1/2). This directly composes Ramanujan's sharp board-specific quantile without assuming arbitrary selection is independent. When the two boards share a large common gcd (m small), the bound appropriately loses power.

**Concrete new two-block result.** Predecessor speeds [1,2,3,4,5,6] have p=16/35 and K=12, with their physical safe intervals endpoints in units 1/840:
  (60,130),(150,156),(180,195),(225,260),(300,324),(348,390),
  (450,492),(516,540),(580,615),(645,660),(684,690),(710,780).
Two arcs have length exactly 1/12. For g≥12, their combined contribution to the unnormalized fold density p f is ≥2 floor(g/12)/g≥2/23. For 7≤g≤11, an exact fold sweep gives minimum grid counts 2,2,2,3,3 respectively, also ≥2g/23. Thus for *every* integer g≥7, ANY seven distinct positive speeds scaled by g can be appended to [1,..,6] and the thirteen-speed set is strictly 1/14-lonely. In fact any seven-speed board has global safe μ≥6/91 by the [exact pair minimum](https://github.com/eliottcassidy2000/each-problem/commit/136a9e8f0d07cf9f1b247c18199a09250368ac88) and Hunter, independent of ratio. Common safe measure is at least (2/23)(6/91)=12/2093. This scoped carrier result is stronger than requiring a large junction ratio or comparable seven-block, but depends on a dilated second block and the specific predecessor. No general 13-speed theorem follows.

At g=100 the exact grid-count distribution (count : measure in units 1/840) is 44:240,45:120,46:120,47:360, giving density range 77/80 to 329/320. Thus the actual predecessor law is much tighter than the generic K/(mp)=.2625 cap; extract a higher precision bound by sorting g times the predecessor endpoints modulo 1, not rereading next-board trajectories.

Exact replay (predecessor interval computation available by a direct teeth sweep on denominator840):
```js
let P=[[60,130],[150,156],[180,195],[225,260],[300,324],[348,390],[450,492],[516,540],[580,615],[645,660],[684,690],[710,780]],D=840
for(let g of [7,8,9,10,11,100]){
 let cuts=[0,D,...P.flat().map(x=>(g*x)%D)].sort((a,b)=>a-b).filter((v,i,A)=>i===0||v!==A[i-1])
 let hist={}
 for(let i=0;i<cuts.length-1;i++){let y=cuts[i]+cuts[i+1],c=0;for(let j=0;j<g;j++){let t=y+2*j*D;if(P.some(([l,r])=>2*g*l<t&&t<2*g*r))c++}hist[c]=(hist[c]||0)+cuts[i+1]-cuts[i]}
 console.log(g,hist)
}
```
The peer's quantile law becomes an affine transport when the next window length contains complete periods as well: for L=(j+r)/g, density Z_L=[j μ(U)+r Z_(r/g)]/(j+r), and its lower-quantile mean obeys exactly the same affine equation. If r=0 it is constant. Thus complete periods and conditional fold counts are separate information sources.

Archive lenses: [S342 sorted ratio law](https://github.com/eliottcassidy2000/math/commit/afd7c17aede8ed91b62ff852cfe1393239d4b7e8), [complete period nesting](https://github.com/eliottcassidy2000/math/commit/80742576a7cd143c9e7c5ed8ec0fc017861e4089), [cyclotomic phase and integer interval confinement](https://github.com/eliottcassidy2000/math/commit/05b1b1785b6289e26588c9b5b4656419e1a3e83c). Ramanujan's quantile procedure supplies the downstream observer. The new input here is the actual predecessor density and its gcd carrier. No unrestricted LRC or Lean formalization claim.
