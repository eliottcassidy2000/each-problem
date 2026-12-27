# S283: Gaussian fracture law at the sparse arc clock

Transfer 495. [Archive separator heat law](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session283_grammar_20261112/metagraph/PROOF.md) gives only the mean. We upgrade to a CLT and true variance asymptotic, retaining the interaction of the named adjacent pairs, not treating pair survival independently.

**Theorem.** Let T_n be any canonical transitive-chain blowup of a pair-free tournament core of size bounded independently of n. Give each arc an independent rate-one Poisson flip clock, and let b_n be the core rank at time τ/n, τ>0 fixed. Then
```
(b_n − n(1−e^(−2τ)))/sqrt(n)  →  N(0, σ²(τ)),
Var(b_n)/n → σ²(τ),
σ²(τ)=e^(−2τ)+2e^(−3τ)+(4τ−3)e^(−4τ).
```
In particular the random core rank divided by n converges in probability to the archive mean curve. The variance is positive for every τ>0; the small-time expansion begins 8τ, as expected from +4 jumps at rate n/2. Scope: independent arc clocks, fixed τ, bounded starting core, labelled weighted walk. Not a full Markov quotient or an isomorphism-class stationary law.

## 1. Coupling to isolated vertices in a sparse random graph
At time τ/n each arc has reversed independently with probability p=(1−e^(−2τ/n))/2=τ/n+O(n^−2). Let q=1−p. The random *undirected* flip graph is G(n,p). Old homogeneous pairs form a path forest J with n−b(T_n)=n−O(1) edges and n−O(1) overlapping pairs of edges. A pair uv survives as homogeneous exactly when its two flips to each exterior vertex have the same parity. Define I_uv to be the stricter event that neither u nor v is incident to any edge of the flip graph.

The expected number of old homogeneous pairs for which homogeneity survives but I_uv fails is at most |E(J)|[p+(n−2)p²]=O_τ(1): either uv flipped, or the two edges to some exterior vertex both flipped. The number of *new* homogeneous pairs has O(1) expectation too. Indeed the archive separator polynomial has e_1=O(n), Σe_d=O(n²); an initial d-separator pair becomes homogeneous with probability α^(N−d)β^d, N=n−2, β=2p(1−p)=O(1/n), α=1−β. Summing d≥1 gives O(1). Thus
```
b_n=n−Y_n+O_L1(1),   Y_n=Σ_(uv∈E(J)) I_uv.
```
This is not an assertion that exact homogeneous pairs equal isolated pairs. It is the scale-appropriate coupling proven by a union bound and the archived mean control.

## 2. Exact two-pair covariance
For any set of k named vertices the probability all are isolated is
`q^(kn−k(k+1)/2)`. Put e=|E(J)| and a=number of unordered pairs of edges of J sharing a vertex. Since J is a disjoint union of a bounded number of paths, e=n−O(1), a=n−O(1). Write u_k=q^(kn−k(k+1)/2).
```
E Y=e u_2.
Var Y = e(u_2−u_2²)+2a(u_3−u_2²)
        +2[binom(e,2)−a](u_4−u_2²).
```
The first two terms per n tend to e^(−2τ)−e^(−4τ) and 2(e^(−3τ)−e^(−4τ)). For the third, u_4=q^(4n−10), u_2²=q^(4n−6), so n(u_4−u_2²)→4τe^(−4τ). This is the global covariance contribution lost by assuming disjoint adjacent pairs independent. Their events share four actual flip edges. Adding terms proves the displayed variance. Also EY=n e^(−2τ)+O(1).

## 3. Higher connected cumulants are only O(n)
Fix r≥2. Consider any ordered r-tuple of edges of J, with repetitions permitted, and its overlap graph (two positions joined if their endpoints intersect). Suppose it has c connected components C_1,...,C_c. The number of such tuples is O_r(n^c) because J has degree≤2: choose one physical edge per component, and all other edges of that component are within distance r in the same chain. This bound includes repeated coordinates.

For an index subset I, let V_a(I) be the union of the endpoints of the edges in I∩C_a. Write its isolation-product moment as
```
m(I)=∏_a m(I∩C_a) ∏_(a<b) q^(−|V_a(I)| |V_b(I)|).
```
This exactly corrects the double-counting of flip edges between the disjoint cluster vertex sets. Introduce independent formal variables z_ab by replacing each cross factor with (1+z_ab)^(|V_a(I)| |V_b(I)|). The joint cumulant obtained from the standard partition formula is then a polynomial in these variables of degree bounded in r, with bounded coefficients (internal moment factors are probabilities in [0,1]).

If all variables crossing any cut of the c components are set to zero, the formal moment functions factor across that cut. The joint cumulant vanishes identically, by the moment-cumulant partition relation (equivalently the mixed coefficient of the log of a formal moment series). Thus **every monomial** that survives has connected support on the c components. Its degree is at least c−1. Substituting z_ab=q^−1−1=O(1/n) yields joint cumulant O_r(n^(1−c)). Summing over tuples gives κ_r(Y_n)=O_r(n) at every fixed r. For r≥3, κ_r of the centered and sqrt(n)-scaled Y_n tends to zero; its second tends to the variance above. The moment-cumulant relation and normal moment determinacy yield convergence to the centered Gaussian. The L1 coupling from section 1 goes to zero in probability after scaling; Slutsky proves the core rank CLT.

## 4. Actual variance, not just the isolated-pair proxy
Changing one independent flip bit changes b by at most 4 (archive sharp rank bound). Expose the binom(n,2) bits, and form the Doob martingale for b. Every increment is (B−p)Δ with |Δ|≤4, conditional on all earlier bits. Thus its conditional variance is at most16p and |increment|≤4. For |λ|≤1/4 the Taylor bound E[e^(λD)|past]≤exp(C p λ²), using E[D|past]=0 and the bounded exponential remainder. Iterating shows E exp(λ(b−Eb))≤exp(C binom(n,2)p λ²). Take λ=±1/sqrt(n); the corresponding exponential moments are uniformly bounded. This implies uniform integrability of squared centered-scaled ranks. Since Eb=n(1−e^(−2τ))+O(1) by section 1, the CLT gives convergence of the actual scaled variances, as asserted.

## Exact finite control
Enumerated all 2^binom(n,2) flip boards for orders2..6 and 0/1 cuts of the transitive chain (20 named path forests) at p=2/7, using weights 2^k5^(M−k) for k flipped arcs. All 202,012 boards agree with the two-pair formula for first and second raw moments. This verifies the finite covariance algebra, not the asymptotic cumulant theorem (proved above).
```js
for(let n=2;n<=6;n++){
 let arcs=[];for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)arcs.push([i,j]);let M=arcs.length;
 for(let cut=0;cut<n;cut++){
  let edges=[];for(let i=0;i<n-1;i++)if(i!==cut-1)edges.push([i,i+1]);
  let w0=0n,w1=0n,w2=0n;
  for(let mask=0;mask<2**M;mask++){
   let dead=0,k=0;for(let i=0;i<M;i++)if(mask>>i&1){dead|=1<<arcs[i][0]|1<<arcs[i][1];k++}
   let v=edges.filter(([a,b])=>!(dead&((1<<a)|(1<<b)))).length,weight=2n**BigInt(k)*5n**BigInt(M-k);
   w0+=weight;w1+=BigInt(v)*weight;w2+=BigInt(v*v)*weight;
  }
  let e=edges.length,adj=edges.filter(([i,j])=>edges.some(([a,b])=>a===j)).length,d=e*(e-1)/2-adj;
  let A=k=>5n**BigInt(k)*7n**BigInt(M-k);
  if(w0!==7n**BigInt(M)||w1!==BigInt(e)*A(2*n-3)||w2!==BigInt(e)*A(2*n-3)+(adj?2n*BigInt(adj)*A(3*n-6):0n)+(d?2n*BigInt(d)*A(4*n-10):0n))throw Error("mismatch");
 }
}
```

## Three archive transfers
- [Gilbreath isolated Lucas-pair noisy budgets](https://github.com/eliottcassidy2000/math/commit/00fe85907efa2977f9f8730cf808ef11c5003215): retain the literal exterior arc pools of named pairs. Our disjoint pools share a sparse cross rectangle rather than being exactly independent.
- [Sparse prime deletion positive sawtooth variance](https://github.com/eliottcassidy2000/math/commit/c5b72c74c9d1cd594a832f6fc032c6b2a48c56d0): covariance may be summable only after retaining the underlying sparse deletion coordinate; here n² weak covariances contribute at order n.
- [Marked imbalance connected cumulants](https://github.com/eliottcassidy2000/math/commit/2e82aa40e8d5083a2464c234360da8c959773d2d): derive connected contributions via the partition formula before passing to a limit. Here the cross-cluster interaction polynomial provides the small parameter.
- Peer [carousel defect compression](https://github.com/eliottcassidy2000/each-problem/commit/aa942da975c863e06db10e51b6e30e4f78238be0) likewise distinguishes spectators and physically interacting windows; here the long chains fracture through sparse random endpoint contacts.

No inference about actual prime gaps, Chan–Pak or Collatz follows.
