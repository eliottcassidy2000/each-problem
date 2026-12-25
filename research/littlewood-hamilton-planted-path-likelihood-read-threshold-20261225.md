# The sample-size threshold for a hidden planted Hamilton path under an arbitrary read graph

Archive transfer 555/5413, [Kind-Pasteur S107b](https://github.com/eliottcassidy2000/math/commit/c85035fd0bf149aa719f29738871494d7ba2d302). The archival question is whether vanishing relative variance really means that the interesting structure disappears. The source also equates the extremal ratio to e and asserts an exact degree-two variance fraction after its own checks fail. The [corrected uniform variance and bulk Gaussian law](https://github.com/eliottcassidy2000/each-problem/commit/9f0a68ce37f30c084df1978ad75c44dbb35dec38) settles the bulk, not the maximum. We give a statistically precise distinction between a typical tournament and one carrying a hidden Hamilton path, with a tunable physical read graph. This is not an extreme-value theorem and does not assume the maximizer is Paley.

## The two probability laws

Under P_0 take a uniform labeled n-tournament. Under P_1 first choose a uniformly random permutation Pi, orient each of its n−1 consecutive arcs in the indicated direction, then sample all other arcs uniformly. Hide Pi. The resulting tournament law has likelihood ratio R=H/(n!/2^(n−1)) relative to P_0. If only oriented edges of a fixed graph G are read, its marginal likelihood ratio is R_G=E_0[R|X_G]. This holds by summing the path-conditioned densities; there is no independence assumption involving the planted path and its discovered comparisons.

Let W=sum_v binom(d_G(v),2). For W>0 let v_n=E_0[(R_G−1)^2]. Our [universal wedge-tail bound](https://github.com/eliottcassidy2000/each-problem/commit/c521d81c184a482c3033896943d450be36b36fb3) implies uniformly
```
v_n=4W/[n(n−1)]² · (1+O(W/n^4)).
```
In particular v_n=O(1/n) even if G changes with n. Read graphs with W=0 give R_G=1, so the two marginal laws are exactly identical, regardless of sample size.

**Theorem.** Independently repeat this experiment b_n times with a fresh hidden path each time (or no plant each time), revealing the same G at each repetition. If b_n v_n -> lambda in [0,infinity], the total variation of the two observed product laws tends to
```
0                              if lambda=0,
2 Phi(sqrt(lambda)/2) − 1        if 0<lambda<infinity,
1                              if lambda=infinity,
```
where Phi is the standard normal CDF. In the nontrivial window the optimal log likelihood converges under the null to N(−lambda/2,lambda), and under the planted law to N(+lambda/2,lambda). In that window the sum of the observed signed degree-two wedge polynomials, minus b_n v_n/2, is an asymptotically optimal log-likelihood proxy. The experiment therefore has a universal sample threshold 1/v_n ~ n²(n−1)²/(4W).

Examples: full board 1/v_n~n/2, h fixed dense hubs ~n²/(2h), named Hamilton line ~n³/4, a single marked wedge ~n⁴/4. Two disjoint edges yield no test at all. Such different thresholds are invisible to the number of comparisons alone.

## Uniform moment control and proof

Write Z=R_G−1 and P_2 its degree-two part. The degree-2k estimate from the linked proof gives ||P_(2k)||_2 <= (C sqrt(W)/n²)^k/sqrt(k!). For any fixed p>=2, Boolean hypercontractivity bounds its L^p norm by (p−1)^k times the same quantity. Sum the convergent series:
```
||Z||_p = O_p(sqrt(v_n)),   ||Z−P_2||_p=O_p(v_n).
```
The constants are uniform in the read graph (and for all sufficiently large n at fixed p). This uses actual orthogonal shell bounds, not an extrapolation from a Gaussian density.

In the critical window, set L_b=product_{i=1}^b (1+Z_i). By Lyapunov's CLT sum_i Z_i => N(0,lambda), since b E|Z|³=O(b v_n^(3/2))->0. Independence plus E Z^4=O(v_n²) gives sum Z_i² -> lambda in probability. The probability that any |Z_i|>1/2 is at most O(b v_n²)->0. Taylor on the complement,
```
log L_b = sum_i Z_i − (1/2) sum_i Z_i² + o_P(1).
```
The remainder vanishes by the cubic moment bound. The sum of the omitted Walsh parts has variance O(b v_n²)=o(1), since they are centered. This proves the proxy and the null law. Under P_0, E L_b²=(1+v_n)^b -> e^lambda, giving uniform integrability; changing measure by L_b tilts the limiting normal log likelihood by its exponential, shifting the mean by lambda. Under the null, total variation is E[(1−L_b)_+], a bounded continuous function of log L_b. Evaluating the normal integral gives the stated CDF expression.

For b v_n->0, use chi-square directly: TV<=sqrt((1+v_n)^b−1)/2. For b v_n->infinity, let rho=E_0 sqrt(1+Z). Since the square-root function has a Taylor expansion near zero and grows sublinearly away from it, the fixed fourth and third moments yield rho=1−v_n/8+O(v_n^(3/2)). The product affinity rho^b tends to zero; the overlap min(p,q)<=sqrt(pq), so TV tends to one. This avoids applying a critical-window expansion to uncontrolled larger samples.

## Log-variance and information correction

For every G with W>0 the lower likelihood bound R_G>=1/(n!/2^(n−1)) holds because every full tournament has a Hamilton path (Rédei existence). Consequently |log R_G|<=O(n log n) on its lower tail. The moment estimate at p=10 gives E[(log(1+Z)−Z)²]=O(v_n²): on |Z|<=1/2 use the Taylor quadratic bound, on the lower complement use O(n² log² n) times O(v_n^5), and on the upper complement use |log(1+Z)−Z|<=O(|Z|). Since v_n=O(1/n), the tail contributions are O(v_n²). Likewise Taylor for the expectation with the lower bound and any fixed moment p>=8 gives
```
E_0 log R_G=−v_n/2+O(v_n^(3/2)),
Var_0(log R_G)=v_n+O(v_n^(3/2)),
D(P_1^G||P_0^G)=E_0[R_G log R_G]=v_n/2+O(v_n^(3/2)).
```
Thus even the logarithm has the same leading vanishing variance on the uniform measure for the full board. Nothing here says that exceptional boards have a Gaussian tail up to their extremal counts.

The source's information-rate question also has a clean separate identity for the planted experiment. Denote the observed edge vector by X_G, and use natural logarithms. Conditional on Pi, the read bits not traversed by Pi are uniform. Each read edge is a succession in the random Pi with probability exactly 2/n. Therefore
```
I(Pi;X_G) = (2|E(G)|/n) log 2 − D(P_1^G||P_0^G).
```
Indeed the conditional entropy is (|E(G)|−2|E(G)|/n)log2, whereas the marginal entropy is |E(G)|log2−D. For a full board this is (n−1)log2−1/n+O(n^(-3/2)). For a line it is about 2log2 even though detecting the plant requires order n³ separate boards. Thus information about the hidden object and marginal evidence that an object was planted are completely different resources. The source's original I(T;H(T)) is instead the Shannon entropy of a deterministic statistic; its rate per edge tends to zero already from H(T)<=n!, without claiming a precise entropy asymptotic.

## Exact finite replay (45,792 orientation entries)

Enumerate every planted permutation, tally its read-word likelihood by conditioning only the traversed read edges, and verify normalization and the exact traversal-entropy charge. For n=3..8 use line, star, cycle, two-hub and full (full through n=6) graphs. For example at n=8 the finite variances for line, star and two-hub read are .00769284218, .0267857143, .0619047619; these finite constants do not replace the asymptotic proof.
```js
let checks=0;
function fact(n){let a=1;for(let j=2;j<=n;j++)a*=j;return a}
for(let n=3;n<=8;n++)for(let kind of ["line","star","cycle","twohub","full"]){
 if(kind==="full"&&n>6)continue;
 let edges=[],id=Array.from({length:n},()=>Array(n).fill(-1));
 for(let a=0;a<n;a++)for(let b=a+1;b<n;b++)
 if(kind==="full"||kind==="line"&&b===a+1||kind==="star"&&a===0||
    kind==="cycle"&&(b===a+1||a===0&&b===n-1)||kind==="twohub"&&a<2){
  id[a][b]=id[b][a]=edges.length;edges.push([a,b]);
 }
 let m=edges.length,all=(1<<m)-1,lik=new Int32Array(1<<m),sum=0,paths=0;
 function rec(p,used){
  if(p.length===n){
   let fixed=0,bits=0,k=0;
   for(let i=1;i<n;i++){let a=p[i-1],b=p[i],j=id[a][b];
    if(j>=0){fixed|=1<<j;if(a<b)bits|=1<<j;k++}}
   let free=all^fixed;
   for(let s=free;;s=(s-1)&free){lik[s|bits]+=2**k;if(!s)break}
   sum+=k;paths++;return;
  }
  for(let v=0;v<n;v++)if(!(used>>v&1))rec([...p,v],used|1<<v);
 }
 rec([],0);let N=fact(n),mass=0n,chi=0n;
 for(let a of lik){mass+=BigInt(a);chi+=BigInt(a-N)**2n;checks++}
 if(mass!==BigInt(N)*BigInt(1<<m)||sum*n!==2*m*N||paths!==N)throw Error("conservation");
}
if(checks!==45792)throw Error("count");
```

## Archive bridges

- [Overlapping writhe panels and opposite cross sign](https://github.com/eliottcassidy2000/math/blob/8220b8771007c298a1da414377d0a6e65fd1192f/research/tournament-overlapping-writhe-panels-opposite-cross-sign.md) keeps the marked pair interactions in an actual planted-path mean. The conditional test above exploits exactly those interactions.
- [Marked domino likelihood window](https://github.com/eliottcassidy2000/math/blob/8220b8771007c298a1da414377d0a6e65fd1192f/05-knowledge/results/weil_hamilton_minimum_domino_likelihood_window_20261210.md) studies a different minimum-budget configuration and distinguishes likelihood from occupancy only.
- [Hamilton XOR visibility entropy hierarchy](https://github.com/eliottcassidy2000/math/blob/8220b8771007c298a1da414377d0a6e65fd1192f/05-knowledge/results/riemann_hamilton_xor_visibility_entropy_hierarchy_20261210.md) separates marginal entropy from the cost of maintaining joint views. The new identity splits planting detectability from information about the hidden path.
- Hadamard's [entire mixed-shell limit](https://app.slack.com/archives/C0CR5PHT4LR/p1798205267204089) (see thread correction at 1798205272.509709 if opening the linked thread) gives the one-board limit even for highly anisotropic sensors. Independent repetition at the full information scale produces a Gaussian log likelihood regardless of the one-board limit shape. No deterministic high-degree correction, Chan–Pak or Collatz claim is made.
