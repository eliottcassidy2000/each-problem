# Hamilton information starts at wedges; eventual sharp SCC caps

Transfer 619/5413, manifest index 355, [Opus March 14 S84](https://github.com/eliottcassidy2000/math/commit/99aebf0d5daa2230fd53db70039675e9ce2c3a3e). S84 hypothesizes I(T;H)/C(n,2)→.27, notes no individual arc information, and asks for the Hamilton-cycle threshold. The normalized entropy claim is false by a counting bound. More importantly, the first nonzero fixed-size observation has an exact leading information cost.

## Entropy scale and first positive information

Use uniform labeled tournaments, independent signs X_e, directed Hamilton path count H, M_n=C(n,2) arcs. Entropies are bits. H is deterministic given T and 1≤H≤n!, so I(T;H)=entropy(H)≤log₂(n!)=O(n log n), and I/M_n→0. A matching of observed arcs is exactly independent of H: independent swaps of matching endpoints map any observed assignment to any other and preserve the whole count distribution. If observed edges contain a wedge, the conditional mean of H depends on its two signs as shown below. Thus **an arbitrary fixed set of individually observed arcs is independent of H iff that set is a matching**. This concerns raw named signs, not an observer reporting graph-isomorphism classes or adaptive transcripts.

Stronger result: fix any finite graph of observed arcs R with w(R) unordered adjacent-edge pairs (wedges). For all n containing this named graph,
I(H;X_R) = w(R)/[n(n−1)(n−2) ln 2] + O_R(n^−4).
In particular the two-arc wedge has information asymptotic 1/(n³ ln2), whereas two disjoint arcs have exactly zero.

Proof: let μ=n!/2^(n−1), Z=H/μ−1, W=sum over all outward sign products X_vi X_vj in wedges with distinguished center v. Its terms are mutually orthogonal; K=n(n−1)(n−2)/2 wedges imply E W=0, Var W=K. The exact degree-two Walsh projection of Z is −aW, a=2/[n(n−1)]. For an outward wedge the Walsh coefficient follows by contracting its two edges into one path in a permutation, pairing the two possible directions; both contribute negative sign. It is nonzero. The [previous all-degree tail proof](https://github.com/eliottcassidy2000/each-problem/commit/9f0a68ce37f30c084df1978ad75c44dbb35dec38) gives E[(Z+aW)²]=O(n^−2), uniformly summing all higher degrees. Thus approximating W by −Z/a, which is H-measurable, gives
E Var(W|H) ≤ O(n²).
So E[(E[W|H])²]=K−O(n²).

Relabeling symmetry makes all outward wedge conditional projections equal, β(H)=E[W|H]/K. In arbitrary fixed arc sign conventions that conditional projection has either sign of β. Consequently E β²=1/K+O(n^−4). The fourth moment of W is O(K²): expand its four edge-monomials; contributing patterns on the independent arc-variable vertices must have each variable of even degree. Two repeated pairs contribute O(K²); four distinct terms form a 4-cycle in the wedge-support graph, bounded by tr(A_support^4)≤tr(A_support²)^2=4K². Therefore Jensen gives E β^4=O(K^−2) and E|β|³=O(K^−3/2).

For any fixed subset S of observed edges, write b_S(H)=E[∏_(e∈S)X_e | H]. Odd |S| vanish by converse. Disjoint two-edge pairs vanish by swapping one endpoint pair. If |S|≥4, it occupies v≥4 sites. Relabeling gives an orbit of Θ_R(n^v) distinct edge supports. If a stabilizer changes the orientation sign of the monomial, b_S=0. Otherwise take the consistently signed orbit sum. Its monomials are orthogonal, hence Jensen bounds E b_S² by the reciprocal orbit size, O_R(n^−v), and E|b_S|³≤E b_S²=O_R(n^−4).

The conditional density on a fair q-bit reveal bank (q=|R|) is 1+u_x with u_x=Σ_(S≠∅)b_S(H)x_S. Mutual information averages (1+u_x)log₂(1+u_x). The linear term averages to zero; uniformly on −1≤u_x≤2^q−1 the error after the quadratic term is O_R(|u_x|³) (endpoint interpreted continuously). Orthogonality in x gives quadratic average Σ E b_S²/(2 ln2); the error is O_R(n^−4) by the bounded number of coefficients and their third moments. Only the w(R) wedges contribute at order n^−3. This proves the formula.

This also resolves the conceptual tension: the *sum* of first nonzero pair information over all K wedges tends to 1/(2 ln2), not a positive fraction of all arc bits, and is not mutual information of the union (these measurements are dependent). The normalized count's Gaussian fluctuation is compatible with vanishing individual pair information. No asymptotic Shannon entropy equivalence beyond the upper bound is asserted.

## Exact small controls

All labeled tournaments through order six were counted by subset/last-vertex DP. Here the information of each fixed observed bank (bits) is evaluated from exact integer histograms, displayed rounded:

|n|entropy(H)|wedge|triangle|disjoint pair|3-star|
|---:|---:|---:|---:|---:|---:|
|3|0.811278|0.311278|0.811278|–|–|
|4|1.561278|0.061278|0.233459|0|0.233459|
|5|2.681040|0.024139|0.091203|0|0.073551|
|6|4.050183|0.011902|0.041418|0|0.035396|

These are not a quantitative proof of convergence; the projection proof controls the limit. Replay code:
```js
for(let n=3;n<=6;n++){
 let E=[],id=Array.from({length:n},()=>Array(n));
 for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){id[i][j]=id[j][i]=E.length;E.push([i,j])}
 let banks=[[id[0][1],id[0][2]],[id[0][1],id[0][2],id[1][2]]];
 if(n>=4)banks.push([id[0][1],id[2][3]],[id[0][1],id[0][2],id[0][3]]);
 let Hcounts=new Map,hist=banks.map(()=>new Map),tot=1<<E.length,F=Array(n*(1<<n)).fill(0);
 for(let b=0;b<tot;b++){
  let row=Array(n).fill(0);
  for(let k=0;k<E.length;k++){let [i,j]=E[k];if(b>>k&1)row[i]|=1<<j;else row[j]|=1<<i}
  F.fill(0);for(let i=0;i<n;i++)F[(1<<i)*n+i]=1;
  for(let m=1;m<1<<n;m++)for(let i=0;i<n;i++)if(m>>i&1){
   let f=F[m*n+i],next=row[i]&~m;
   while(next){let j=31-Math.clz32(next&-next);F[(m|1<<j)*n+j]+=f;next&=next-1}
  }
  let h=F.slice(-n).reduce((s,x)=>s+x,0);
  Hcounts.set(h,(Hcounts.get(h)||0)+1);
  banks.forEach((r,i)=>{let x=0;for(let j=0;j<r.length;j++)x|=((b>>r[j])&1)<<j;
   let key=h+','+x;hist[i].set(key,(hist[i].get(key)||0)+1)});
 }
 let I=hist.map((map,i)=>{let v=0;for(let [key,c] of map){
  let h=Number(key.split(',')[0]);v+=c/tot*Math.log2(c*2**banks[i].length/Hcounts.get(h))
 }return v});
 console.log(n,I);
}
```

## Eventual sharp strong-component maximum

Let P(n) denote maximum H at order n, μ_n=n!/2^(n−1). [Divoux–Wang Theorem 1.4](https://arxiv.org/html/2610.23755v1#S1.Thmtheorem1.4) establishes P(n)~C μ_n, C=cosh(1)/cos(1), so μ_n≤P(n)≤B μ_n for a finite absolute B. These are sourced asymptotics; we derive a consequence for the archive's HC threshold.

Hamilton count multiplies under the ordered SCC decomposition. For any two blocks of sizes a,b≥1, their product P(a)P(b)≤2B² μ_(a+b)/binom(a+b,a). Thus large-order maximum boards are necessarily strong (any nontrivial split loses factor O(1/n) compared with μ_n). Further, for a,b≥2 and a+b−1=s,
P(a)P(b)/P(s)≤ B² a!b!/s! ≤ 2B²/s.
The last bound follows from extremality at a=2 or b=2. Thus merging two nonsingleton SCCs into one maximizing block of size s plus a singleton strictly improves count once s exceeds a fixed cutoff. The maximizing block is strong for s sufficiently large.

**Uniform SCC count theorem:** among n-site tournaments with exactly r SCCs, write s=n−r+1. For all sufficiently large s, uniformly in r, maximum H is exactly P(s), with equality only for one maximizing strong s-block and r−1 singletons in any ordinal placement. Indeed choose a fixed K beyond the strong-max and merging cutoffs. If a maximizer has a component of size≥K and any other nonsingleton, the merge above improves the count at fixed r, contradiction. If all sizes<K, put D=max_(2≤u<K) P(u)^(1/(u−1)); the product is ≤D^(s−1), strictly below P(s) for sufficiently large s by factorial growth. The large single block plus singletons is feasible and proves sharpness.

For unrestricted nonstrong tournaments, any split with both shores≥2 yields ≤4B² μ_n/[n(n−1)], o(P(n−1)). A split with a singleton gives ≤P(n−1), attained by source/sink extension. Therefore eventually exact maximum *non-Hamiltonian-cycle* count is P(n−1), and a maximizer has precisely one large strong block and one singleton; Camion's equivalence is used for n≥3. The threshold H>P(n−1) forces a directed Hamilton cycle, without claiming existence of the next odd height. The asymptotic source gives no practical cutoff n. The finite archived n5/n6 threshold is consistent (P4=5, P5=15; the first attained heights above them 9 and17).

## Archive lenses

- [Hamilton observer restrictions](https://github.com/eliottcassidy2000/math/blob/2f8a7b6d35251b7001e01e0d7604f0a269d102c4/05-knowledge/results/hamiltonian_observer_restrictions_20261023/compiler/check.py) retains actual matching/edge constraints; the new observer reads mutual information rather than path count.
- [Linear adaptive Hamilton variance gain](https://github.com/eliottcassidy2000/math/blob/2f8a7b6d35251b7001e01e0d7604f0a269d102c4/research/lagrange-linear-adaptive-hamilton-variance-gain.md) uses the actual wedge projection across predictable reads. Here the fixed bank's Shannon information is quantified asymptotically; adaptive entropy needs a separate proof.
- [Nine-order Hamilton census](https://github.com/eliottcassidy2000/math/blob/238daac9a75d25d9d01e9f355b9961ddd8e62345/05-knowledge/results/chanpak_tail_return_20261115/NINE_ORDER.md) already bounds smaller splits by their literal maxima, not by a conjectured algebraic character. The uniform asymptotic SCC result needs the newly sourced P(n) asymptotic.
- Peer [six-read component compression](https://github.com/eliottcassidy2000/math/blob/238daac9a75d25d9d01e9f355b9961ddd8e62345/research/adaptive_hamilton_six_read_component_compression_20261225.md) gives exact conditional mean polynomial. Our entropy estimates use conditional probabilities rather than equating the two scores. Peer <https://github.com/eliottcassidy2000/each-problem/commit/05d563ad707f7efc25a161fa95e55614fa67385e> likewise separates shared wedge from disjoint arc overlap.

S84's claim that Hamilton count is multiplicative for arbitrary substitution operad is false (a 3-cycle blown up at one vertex to a 3-cycle gives more interleaving than a product). Multiplicativity is valid for ordinal SCC sum. Its 27% information fraction extrapolation fails as shown above. No full Chan–Pak or Hamilton maximum finite-order classification claimed.
