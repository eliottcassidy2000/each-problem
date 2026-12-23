# S191 — the random tournament Hamilton count has an almost-sure second-order score law

2026-12-23 | Littlewood chronological archive pass56

Sources: [S191 random growth](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session191_tournament_growth_20261104/random_growth/PROOF.md), [rate extension](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session191_tournament_growth_20261104/random_growth/RATE_EXTENSION.md). Use its credited even-forest Walsh decomposition and exact degree-tail variance bound; no literature priority asserted for the usual leading CLT.

Let T_n have uniform labeled tournament marginal at every n, with arbitrary cross-order dependence. H is directed Hamilton-path count, kappa=H/(n!/2^(n−1)), d_v=outdeg(v)−indeg(v), and

    Q=1−sum_v d_v²/[n(n−1)], sigma²=E Q²=2(n−2)/[n(n−1)].

**Theorem.** On every such coupling,

    kappa = 1+Q + (Q²−sigma²)/2 + o(1/n) almost surely,
    log kappa = Q − 1/n + o(1/n) almost surely.

In particular, once the named score energy is supplied, there is a deterministic second-order correction to log H. The error statements are uniform in the sense of holding under *any* coupling of uniform marginals; not uniform over all deterministic tournaments. The global odd spectrum or regular-tournament-conditioned model is not settled.

## 1. Pairing the Walsh forest layers

The inherited decomposition is kappa=1+Q+F4+F6+..., where Fj is the homogeneous degree-j even-path-forest layer. A support of 2j edges in r vertex-disjoint even paths has coefficient of magnitude 2^r/(n)_(2j) with path orientation product sign. The total variance above degree 2J−2 is at most 2^J/[J!(n)_J].

Each monomial of Q is a wedge of two incident edges, coefficient ±c with c=2/[n(n−1)]; every wedge appears once. The constant term of Q²/2 is sigma²/2, by Walsh orthogonality. For distinct wedges, their unordered pairing supplies their coefficient product because the two orders cancel the factor2.

For two wedges on disjoint vertex sets their four-edge forest arises only from that unordered pair. Its coefficient in F4 is ±4/(n)_4, while in Q²/2 it is ±4/(n)_2², with the same sign. Their difference is O(n^−5). There are O(n^6) such supports, contributing O(n^−4) to squared L2 error.

For distinct wedges with disjoint edges but some common vertex, the support has at most five vertices. There are O(n^5) supports, and each has at most three decompositions into pairs of two edges. Their coefficients in Q²/2 and F4 are O(n^−4); this includes invalid forest shapes and the valid single four-edge path, which is not to be subtracted as a disconnected forest. Their total squared error is O(n^−3).

For two different wedges sharing an edge, the product reduces to a quadratic Walsh support (the two nonshared edges). If these two edges are disjoint, a shared edge must connect an endpoint of one to an endpoint of the other: at most four possibilities; coefficient O(n^−4), O(n^4) supports, squared contribution O(n^−4). If they are adjacent, there are O(n) choices of shared edge (incident to their shared vertex, or the fixed edge connecting the other endpoints); coefficient O(n^−3), O(n^3) supports, squared contribution O(n^−3). Identical wedges are already the removed constant.

By orthogonality, the degree≤4 residual

    A=F4−(Q²−sigma²)/2

has E A²=O(n^−3). This argument retains the overlap patterns rather than pretending the wedges are independent. The remaining degree6 layer has variance O(n^−3), and degree≥8 sum variance O(n^−4), by the inherited tail estimate.

## 2. Upgrade to a second-order almost sure law

For a Rademacher polynomial f of degree d, E f^4 <= 3^(2d)(E f²)^2. Here is a short self-contained proof: write f=a+x b in the last variable. By Cauchy-Schwarz, ||f||_4² ≤ ||a||_4²+3||b||_4², since the fourth power expands to Ea^4+6Ea²b²+Eb^4. Iterating gives ||f||_4²≤sum_S 3^|S| fhat(S)^2. Parseval proves the bound.

Thus E(A+F6)^4=O(n^−6) and

    sum_n P(n|A+F6|>epsilon)<infinity.
    sum_n P(n|F8+F10+...|>epsilon)<infinity

by fourth and second moment Markov respectively. Borel-Cantelli at reciprocal integer epsilon gives the first asserted almost-sure expansion, with no assumptions between sizes.

S191's quadratic Chernoff estimate gives Q=o(n^(-1/2+eta)) almost surely for every eta>0. Choose eta<1/6, so n Q³→0. Since kappa→1, Taylor's log expansion cancels Q²/2 and yields log kappa=Q−sigma²/2+o(1/n). The exact sigma²/2 differs from 1/n by O(n^−2).

This is stronger than only proving an almost-square-root rate for kappa. The quadratic score field absorbs the leading fluctuation; the next *logarithmic* offset is fixed even though the count itself has a random quartic correction.

## 3. Joint second-order distribution

For completeness the leading CLT can be seen directly in this model. Let B be oriented incidence of K_n and C=(2I−B^TB)/[n(n−1)]; Q=x^TCx is zero diagonal. The normalized quadratic Q/sigma has coefficient influence (sum of squares for monomials containing a particular sign) O(n^−2), since each edge participates in 2(n−2) wedges. Replace signs by independent Gaussians one at a time. Conditionally the polynomial is linear in the replaced variable. Expand its characteristic function through third order: matching moments 0,1,0 cancel the first three terms; the fourth remainder is at most a fixed t-dependent constant times the fourth moment of its linear coefficient. Hybrid independent signs/Gaussians have fourth moment of any centered linear form at most 3 times variance squared. Summing O(n²) terms of size O(n^−4) shows the characteristic functions differ by o(1).

For Gaussian input the eigenvalues from S191's incidence identity are (2−n)/[n(n−1)], multiplicity n−1, and 2/[n(n−1)], multiplicity (n−1)(n−2)/2. The first centered chi-square group, scaled by sigma, has asymptotic variance one and tends to a standard normal (negative sign immaterial); the second has variance O(1/n). Hence sqrt(n/2)Q⇒Z standard normal. The theorem and continuous mapping give

    (sqrt(n/2)(kappa−1), n(kappa−1−Q)) ⇒ (Z,Z²−1).

This is not an independence of the two fluctuations: the second coordinate is determined by the first. A scalar central-limit statement loses exactly this named score correction. It also gives n(log kappa−Q)→−1 almost surely.

## 4. Replay and connections

The code enumerates the exact Walsh coefficients of the disconnected-wedge square and F4 through thirteen vertices (integer numerators in a common denominator); it does not enumerate the enormous sample space of labeled tournaments. The scaled n³ E A² at n=7,10,13 is approximately 7.6463,12.0690,14.6460. These support, but do not establish, the asymptotic bound proved above. Finite degree6 and high-order tail follow the exact source inequalities.

Cross-index: S145 attachment means versus score-led count fluctuations; S149 normalized binary tournament count distinguishes a very different arithmetic observer; S190 Walsh pairing and exact rank remind us to retain support rather than take all marginals; S189 Seidel energy is a deterministic counterpart, not the same statistic. Peer S238's exact triangle-variance corona suggests testing this square-of-the-leading-layer closure under other tournament sampling rules, where overlap coefficients may no longer be small. In particular one cannot condition on regularity and retain the uniform Walsh orthogonality for free.

```js
function stats(n){let edges=[],idx=Array.from({length:n},()=>Array(n));for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){idx[i][j]=idx[j][i]=edges.length;edges.push([i,j])}
let W=[];const sign=(u,v)=>u<v?1:-1;for(let v=0;v<n;v++)for(let i=0;i<n;i++)if(i!==v)for(let j=i+1;j<n;j++)if(j!==v){let mask=(1n<<BigInt(idx[i][v]))|(1n<<BigInt(idx[j][v]));W.push([mask,-sign(v,i)*sign(v,j)])}
let A=new Map();for(let i=0;i<W.length;i++)for(let j=i+1;j<W.length;j++){let s=W[i][0]^W[j][0];A.set(s,(A.get(s)||0)+W[i][1]*W[j][1])}
let P=Array.from({length:n},(_,i)=>i),fact4=n*(n-1)*(n-2)*(n-3),D=n*n*(n-1)*(n-1),e2=0n,e4=0n,counts=[0,0,0,0];
for(const [s,c] of A){let E=[];for(let k=0;k<edges.length;k++)if(s&(1n<<BigInt(k)))E.push(edges[k]);let R=0;if(E.length===4){let adj=Array.from({length:n},()=>[]);for(const [i,j] of E){adj[i].push(j);adj[j].push(i)}if(adj.every(a=>a.length<=2)){let seen=new Set(),r=0,sgn=1,ok=true,used=0;for(let v=0;v<n;v++)if(adj[v].length===1&&!seen.has(v)){let u=v,p=-1,l=0;r++;while(true){seen.add(u);let w=adj[u].find(x=>x!==p);if(w===undefined)break;sgn*=sign(u,w);l++;p=u;u=w;}used+=l;if(l%2)ok=false}if(ok&&used===4)R=sgn*2**r}}
let err=BigInt(R)*BigInt(D)-4n*BigInt(c)*BigInt(fact4);if(E.length===2)e2+=err*err;else if(E.length===4)e4+=err*err;else throw Error("bad degree");counts[E.length===2?0:1]++;if(R)counts[2]++;if(err!==0n)counts[3]++}
let den=BigInt(D)*BigInt(fact4);return {n,counts,e2:String(e2),e4:String(e4),den:String(den*den),n3error:n**3*Number(e2+e4)/Number(den*den)}}
console.log(Array.from({length:10},(_,i)=>stats(i+4)))
```
