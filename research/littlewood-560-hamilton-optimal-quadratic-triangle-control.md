# Exact optimal quadratic triangle-count control for random tournament Hamilton paths

Cycle pass 560, index 296: [Kind-Pasteur S107g](https://github.com/eliottcassidy2000/math/commit/2cc546b3bf69f9e3f75eae052e162dd8e8f22bce). The archived "exact" n=8 verification is actually 50,000 Monte Carlo samples, and its estimate 0.23722172 is outside 1% of the proposed 59/252. The corrected exact even-path forest rule gives E2=3/14, E4=2/105, E6=1/1680, total 131/560 (the actual n=8 variance ratio); the grand prediction exceeds this by 1/5040. The n=7 coincidence 131/504 does not explain the formula. This pass develops an exact second-order control instead of repeating that statistical test.

## Result

Let R=H/(n!/2^(n−1)), x_{ij}=±1 be independent fair upper-triangular arc signs, x_{ji}=−x_{ij}, and S be the sum of x_{iv}x_{vj} over unordered endpoint pairs i,j for each middle vertex v (reversing both arcs leaves the product unchanged). Put W=n(n−1)(n−2)/2; E S=0 and E S²=W. If c3 counts directed triangles then S=4(c3−E c3), from the score-square identity. Let (n)_j denote falling factorial, zero when j>n. Define

Z=S²−W−2(4−n)S,
V=E Z²=((n)_6+11(n)_5)/2+2(n)_4,
D=E[(R−1)Z]=(n−4)(n−3).

For n≥4 the unique least-squares quadratic in the observed triangle count is

R_hat=1+2S/(n)_2+(D/V)Z.

Its exact residual variance is Var(R)−4W/(n)_2²−D²/V. In particular the residual **fourth shell** has energy 2(n−4)²/(n)_4−D²/V = 16/n³+O(n^−4). The entire residual variance is (52/3)n^−3+O(n^−4). Thus the quadratic control removes the n^−2 variance scale but not the entire fourth shell. This is an optimal quadratic approximation, not an optimal arbitrary nonlinear triangle-count decoder, and not a direct confidence interval for the old Monte Carlo variance estimate.

## Proof of the signed wedge square

Use the oriented incidence B of K_n, so the wedge coefficient w_{ef}=−B_{ve}B_{vf} when e,f meet at v. In the Boolean product S², identical wedges contribute W. For two surviving edges e,f sharing v, the common edge g of the two wedges can be any of the n−3 other spokes or the chord joining their outside endpoints. The signs are respectively −w_{ef} and +w_{ef}. Thus the degree-two part of S² is 2(4−n)S. For disjoint e,f the four possible connectors cancel in pairs. Hence Z is pure degree four.

For four distinct edges, Z is obtained by all pairings of those edges into two wedges, each weighted by twice the product of its coefficients. The complete list of supports with nonzero coefficient is:

| Shape | Number | absolute coefficient |
|---|---:|---:|
| two vertex-disjoint wedges | (n)_6/8 | 2 |
| four-edge path | (n)_5/2 | 2 |
| degree-three fork with one length-two arm | (n)_5/2 | 2 |
| four-spoke star | (n)_5/24 | 6 |
| four-cycle | (n)_4/8 | 4 |

Indeed each of the first three has one pairing; the three pairings in a star have the same product, as do the two pairings in a cycle. A triangle with a pendant edge has two opposite products, summing to zero. All other shapes lack a wedge partition. Squaring the entries gives V above. This finite shape list follows by separating disjoint wedge vertex sets, a one-vertex intersection, and a two-vertex intersection (edge-disjoint wedges sharing all three vertices are impossible).

The Hamilton expansion from the permutation average assigns coefficients only to forests of even paths, with magnitude 2^c/(n)_{2k} for 2k edges and c components. So R2=2S/(n)_2. Of the fourth-shell shapes above only disjoint wedges and the four-edge path contribute, with signs agreeing with Z. Their contribution to D is ((n)_6+2(n)_5)/(n)_4, as stated. Orthogonality of Walsh degrees proves the optimal quadratic projection; uniqueness follows from positive orthogonal variances W,V. All signs are on named edges, not aggregate unsigned wedge products.

Finally V=n^6/2−2n^5+O(n^4), D²=n^4−14n^3+O(n²), hence D²/V=2/n²−20/n³+O(n^−4). E4=2/n²−4/n³+O(n^−4). The sixth shell's leading term is three disjoint wedges with multiplicity (n)_9/(2³3!), so E6=(4/3)n^−3+O(n^−4). All remaining terms sum to O(n^−4): use the [even-path wedge injection](https://github.com/eliottcassidy2000/each-problem/commit/c521d81c184a482c3033896943d450be36b36fb3), E_{2k}≤(4e^4 W/n⁴)^k/k!. This proves the stated total.

## Replay

Exact integer wedge products at n=4,...,9 and permutation/signed four-support contraction checks at n≤7: [{"n":4,"wedge":12,"z":31,"norm":48,"cov":0,"checks":0},{"n":5,"wedge":30,"z":246,"norm":900,"cov":2,"checks":120},{"n":6,"wedge":60,"z":1171,"norm":5040,"cov":6,"checks":3600},{"n":7,"wedge":105,"z":3991,"norm":18060,"cov":12,"checks":75600},{"n":8,"wedge":168,"z":10949,"norm":50400,"cov":null,"checks":0},{"n":9,"wedge":252,"z":25831,"norm":119448,"cov":null,"checks":0}]. The latter comprise 79,320 signed contraction terms. The following code reproduces the finite denominator-free checks:

```js
for(let n=4;n<=9;n++){
  let E=[],idx=Array.from({length:n},()=>[]);
  for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){
    idx[i][j]=idx[j][i]=E.length;E.push([i,j]);
  }
  let w=new Map();
  for(let v=0;v<n;v++)for(let i=0;i<n;i++)if(i!==v)
    for(let j=i+1;j<n;j++)if(j!==v){
      const m=(1n<<BigInt(idx[i][v]))|(1n<<BigInt(idx[j][v]));
      w.set(m,(i<v?1:-1)*(v<j?1:-1));
    }
  let z=new Map();
  for(const [a,x] of w)for(const [b,y] of w)
    z.set(a^b,(z.get(a^b)||0)+x*y);
  let norm=0;
  for(const [m,c] of z){
    if(m===0n){if(c!==w.size)throw Error("constant");continue}
    if(w.has(m)){if(c!==2*(4-n)*w.get(m))throw Error("degree two");continue}
    norm+=c*c;
  }
  const P=k=>Array.from({length:k},(_,i)=>n-i).reduce((a,b)=>a*b,1);
  if(norm!==(P(6)+11*P(5))/2+2*P(4))throw Error("norm");
}
```

## Archive and peer bridges

* [Switching coronal second-moment and deletion Gram](https://github.com/eliottcassidy2000/math/blob/8489cdea5934e259b9b0eebd9bb30db849a1e101/07-reflections/tournament-switching-coronal-second-moment-deletion-gram-and-join-law-codex-20260803.md): square the named observer before discarding its mixed coordinates.
* [Walsh OCF generating-function atlas](https://github.com/eliottcassidy2000/math/blob/8489cdea5934e259b9b0eebd9bb30db849a1e101/04-computation/lrc14_generating_function_payload_atlas_codex_s273.py): path shape decomposition supplies the distinct-support versus cycle distinction.
* [Snark apex-boundary and defect compiler](https://github.com/eliottcassidy2000/math/blob/8489cdea5934e259b9b0eebd9bb30db849a1e101/07-reflections/snark-apex-boundary-atlas-defect-budget-and-cross-frontier-compilers-codex-20260825.md): retain the literal obstruction rather than replace it by the aggregate; fork and star shapes are the new losses of a scalar triangle count.
* [Peer's named path/cycle covariance](https://github.com/eliottcassidy2000/each-problem/commit/9e27342f5c0518001478e2892c7e3d56c921dcf1) distinguishes a closed fourth shell from an open four-edge path. Here their different wedge-pairing multiplicities specify the exact optimal scalar-square correction.

Next: identify the limiting law of the residual at n^(3/2), where the connected five-site trees and the disjoint three-wedge Hermite cube have the same scale. A degree-six Hermite correction can remove the latter but not the named tree terms.
