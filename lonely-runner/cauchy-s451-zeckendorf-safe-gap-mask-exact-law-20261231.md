# S451: exact cyclic Zeckendorf masks and their uniform-spacing law

**PROVED for instantaneous circular configurations and the uniform-spacing null model**, not an all-time integer-speed result. Transfers the [S451 Zeckendorf reflection](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/07-reflections/lrc-zeckendorf-bridge-s451.md) and [actual computation](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/04-computation/lrc_zeckendorf_bridge_s451.py). Source codex:2026-05-31:S451. The no-adjacent rule becomes an exact combinatorial model with a sharp realization/quantifier warning.

Place N≥3 distinct sites around the circle. Let g_i>0 be the N cyclic gaps, sum 1, and let s_i=1[g_i≥1/N]. A site is lonely at threshold 1/N iff both its preceding and following gap are safe. Indeed nearest distance on a circle is the minimum of the adjacent positive gaps (if an oriented adjacent gap exceeds one half, the opposite path goes through the other neighbor). Thus there is **no lonely site anywhere** iff the safe mask is an independent set of C_N. The all-zero mask is impossible because the gaps sum to one.

## Every nonempty mask is physically realizable

For a nonempty safe mask with k safe positions use integer gaps

    unsafe: k,       safe: N+k,

on a circle of circumference 2Nk. The total is 2Nk, each unsafe gap is 1/(2N), and each safe gap equals (N+k)/(2Nk)≥1/N. With cumulative position numerators p_i and t=1/(2Nk), the N−1 nonzero p_i are distinct positive integer speeds and the remaining site is the stationary one. Dividing all speeds by gcd and multiplying t accordingly preserves the configuration. This works even for the all-safe mask (the regular N-gon).

Consequently every nonempty cyclic independent set occurs as an actual instantaneous no-lonely safe mask of an integer-speed configuration. There are exactly

    I(C_N,1)−1 = Lucas_N−1

such masks, or n/(n−k)·binom(n−k,k) with exactly k≥1 safe positions. At N=14 the count is 842. Cutting at a marked unsafe gap restricts the others to a path and gives the literal Zeckendorf independence structure. But there is no forbidden independent mask that could by itself prove LRC; the time evolution, not one snapshot, must rule out being trapped in those masks. This proves the reason no adjacency-only argument can be sufficient.

## Exact null-model law, not an integer trajectory

Now independently uniform N−1 sites plus root zero, sorted clockwise. The gaps have Dirichlet(1,...,1) distribution (uniform on the simplex), since the joint ordered-location density is constant and the coordinate change to gaps has unit determinant.

For any fixed k distinct gap indices the probability all are safe is

    a_k=(1−k/N)^(N−1)

by translating the selected gaps by 1/N and rescaling the remaining simplex. In particular the full probability of a given k-position *exact* safe mask is

    P_k=Σ_{j=0}^{N−k} (−1)^j binom(N−k,j) a_(k+j).

The coordinate marks are exchangeable but **not independent**. Consequently the exact probability of no lonely site is

    Σ_{k=1}^{floor(N/2)} [N/(N−k)] binom(N−k,k) P_k.

No-lonely configurations therefore have a literal cyclic independent-set measure, but weighting by unit fugacity alone would discard all the simplex correlations.

If Y is the number of lonely sites in this model, then

    E Y=N a_2,
    Var Y=N a_2(1−a_2)+2N(a_3−a_2²)+N(N−3)(a_4−a_2²)

for N≥4. The second expression distinguishes adjacent sites sharing one safe gap and nonadjacent sites using four. Expanding a_j=e^(-j)[1+(j−j²/2)/N+O(N^-2)] gives

    E Y/N → e^-2,
    Var Y/N → e^-2+2e^-3−7e^-4 >0.

## Exponential obstruction in the null model

Represent the uniform simplex as g_i=E_i/S, S=ΣE_i, E_i iid standard exponential. For c>1, whenever S≤cN every adjacent pair with both E_i≥c gives a lonely site. The high flags are independent Bernoulli with θ=e^-c. Their cyclic no-adjacent probability is trace(M^N), where

    M = [[1−θ, θ], [1−θ, 0]].

The eigenvalues are λ±=((1−θ)±sqrt((1−θ)^2+4θ(1−θ)))/2, with |λ−|<λ+. Thus

    P(Y=0) ≤ (c e^(1−c))^N + 2 λ_+^N.

The first term is the exponential-sum Chernoff bound (optimize exponent 1−1/c). For c=7/5 both exponential rates exceed .05, so P(Y=0)≤3 exp(−.05N). This does not assert randomness of any fixed trajectory t↦vt: all no-lonely masks are physically obtainable at some one time, as proved above. The result suggests a statistical heuristic for how sparse the bad configuration region is, not a substitute for arithmetic orbit intersection.

## Exact replay

For N=3..14, every nonempty mask was constructed using the integer gaps above; the actual circular distances were compared directly against 1/N. 32,748 masks; the no-lonely subcounts are 3,6,10,17,28,46,75,122,198,321,520,842, in agreement with the Lucas formula.

```js
let checks=0,counts=[];
for(let n=3;n<=14;n++){
 let c=0;
 for(let m=1;m<2**n;m++){
  let k=0,adj=false;
  for(let i=0;i<n;i++)if(m>>i&1){k++;if(m>>((i+1)%n)&1)adj=true}
  if(!adj)c++;
  let gaps=Array.from({length:n},(_,i)=>m>>i&1?n+k:k),Q=2*n*k;
  if(gaps.reduce((s,x)=>s+x,0)!==Q)throw Error("sum");
  let pos=[0];for(let i=0;i<n-1;i++)pos.push(pos[i]+gaps[i]);
  let lonely=0;
  for(let i=0;i<n;i++)if(pos.every((x,j)=>i===j||n*Math.min(Math.abs(x-pos[i]),Q-Math.abs(x-pos[i]))>=Q))lonely++;
  if((lonely===0)!==!adj)throw Error("mask");
  checks++;
 }
 counts.push([n,c]);
}
console.log({checks,counts});
```

Three archive joins: [S451's Zeckendorf fugacity model](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/07-reflections/lrc-zeckendorf-bridge-s451.md) is precisely the path-versus-cycle cut; [S431 physical bracket](https://github.com/eliottcassidy2000/each-problem/commit/8c5715a149cf617537306fafb7845721c52ab9ee) reconnects the root-specific scalar; [S450 two-grid decoder](https://github.com/eliottcassidy2000/each-problem/commit/8c9718254f19c9ed9b798ffcf921dc4bc775180f) keeps the actual orbit's boundary. The [Hardy rare-run law](https://github.com/eliottcassidy2000/each-problem/commit/b75ee2c7be4170f0398e0cd802aa12a5672c67b9) uses the complementary cyclic word geometry, with independent bits rather than constrained simplectic spacings. Counterexample searches need to constrain the actual speed-dependent path across these masks.
