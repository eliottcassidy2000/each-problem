# Transfer 650 — zero-free bad prime tuples require TWO short independent resonances

Named archive index 2932, mac-mini:2026-07-03:S28, [actual source HYP-4054](https://github.com/eliottcassidy2000/math/commit/5d6d9011829737bb0431069017cd7c6bb20a4a64). Two scope corrections: the expected fraction for independent uniformly sampled tuple coordinates modulo a prime p is exactly ((p-1)/p)(g/p)^r, with g the integer count of safe nonzero one-coordinate values (not a literal constant (6/7)^13). A CRT density does not lower-bound the least height of a surviving tuple. The earlier [uniform strict-margin theorem](https://github.com/eliottcassidy2000/each-problem/commit/250d39840bc29d5b5da62c06ba3ad6fe755d995f) proves exact low-frequency transfer with all true zero relations retained. Here we get a stronger unconditional *local* obstruction and a sharp leading asymptotic for the full blocking density.

## Rank-one relations can never obstruct the full safe cube

Fix r>=2 and 0<h<1/3. Let a primitive integer vector m have at least two nonzero entries, and H_m={x in (R/Z)^r:m dot x=0 mod1}. There is a point of H_m where every circular clearance is at least 1/3.

Indeed if sum_i m_i is even, choose x_i=1/2. Otherwise L=sum_i |m_i| is odd and at least 3 (there are at least two nonzero entries); choose x_i=1/2+sgn(m_i)/(2L). The scalar product is (sum m_i+1)/2, integral; each coordinate is in [1/3,2/3]. The bounds are sharp on the primitive relation (1,1,1), where the sum of three coordinates in (1/3,2/3) cannot be an integer. This proof also permits negative entries and unused coordinates. Primitive coordinate relations e_i alone are the essential exception.

## Local theorem

There is an explicit integer D=D(r,h) such that, for all primes p>2D^2, every tuple v in (F_p^*)^r with NO strict h-safe numerator a/p has two Q-linearly independent integer vectors m,n of supnorm <=D satisfying m dot v=n dot v=0 mod p. In particular the bad zero-free set is contained in finitely many codimension-two linear subspaces uniformly in p.

Proof. Use the [S26 localized powered Fejér guard](https://github.com/eliottcassidy2000/each-problem/commit/c1571f239eb1bed2380894e5d07471ed60936d3a) with epsilon=(1/3-h)/2, B=ceil(2/epsilon), s=ceil(log_2(2Br)), ell=4rs, K=10B ell, D=ell(B-1). The product kernel F on the r-torus centered at x0 is nonnegative, bounded by one and has frequencies k_i in [-D,D]. Its value is <=16^(-ell) outside the epsilon phase cube about x0. On ANY closed subgroup H containing x0 it has mean >=(2K)^(-r)>16^(-ell). The proof is unchanged: independent points of H in the same K^r partition box have difference Haar-uniform in H; the squared-sum pigeonhole gives a return set of Haar mass >=K^(-r) where each kernel factor exceeds 1/2. For a trivial short-resonance space use H=(R/Z)^r and x0=(1/2,...,1/2).

Suppose now the Q-linear span of the short modular resonance vectors has dimension one. Let m be the primitive integer generator of that rational line, with supnorm <=D. It is itself a modular relation: an original short nonzero multiple is k m with |k|<=D<p, so k is invertible modp. Since every coordinate of v is nonzero, m has at least two nonzero entries. Use H=H_m and the point x0 constructed above. The integer characters identically one on H_m are exactly the multiples of m, because m is primitive and may be extended to an integral unimodular basis. Thus all short frequencies annihilated by the grid a v/p are EXACTLY those annihilated by H_m; each short multiple of m vanishes modp, and no other short vector does by the rank-one hypothesis. This establishes

    (1/p) sum_{a=0}^{p-1} F(a v/p) = int_H F(x) d Haar_H(x).

The average exceeds the outside-cube ceiling. Some sample is within epsilon in every coordinate of x0, hence has clearance >h. It cannot have a=0. The same argument with the full torus handles the rank-zero case. Contradiction. Integer independent vectors m,n have a nonzero two-by-two minor of magnitude at most 2D^2; for p>2D^2 they remain linearly independent modp, so their common homogeneous kernel has exactly p^(r-2) vectors.

Consequences:

1. Let f_p be the bad fraction of all r-tuples in Fp^r sampled independently with replacement. Tuples with some zero coordinate are all bad for h>0. The remaining bad tuples are at most (2D+1)^(2r) p^(r-2). Hence

       f_p = r/p + O_(r,h)(1/p^2).

   The same leading term holds for weak safety (>=h), since failure of weak safety implies failure of strict safety. In the zero-free sample the bad proportion is O_(r,h)(p^(-2)). This substantially improves S28's constant-density Markov bound, and gives -log f_p=log p-log r+O(1/p). It is a *density*, not a statement about the smallest possible height.

2. For primes P_j all larger than the cutoff, product P<=M, the count of positive r-tuples <=M that are zero-free and have no safe numerator at EVERY P_j is <= (2M/P)^r product_j [C P_j^(r-2)] = 2^r C^k M^r/P^2, where k is their count. If P tends to infinity, C^k=P^o(1) for distinct large primes. This is a rigorous CRT rarity statement in complete boxes up to rounding; it is not a minimum-height obstruction when only one specially aligned tuple is needed. The transfer649 construction explicitly demonstrates such alignment at named primes.

3. For a fixed integer tuple with maximum speed M whose short EXACT relation span has rank <=1, every bad prime p>2D² either divides a coordinate or divides some nonzero scalar m dot v with supnorm <=D. Otherwise both independent short modular relations would be exact, contradicting the hypothesis. A product of these finitely many nonzero scalars and the coordinates has logarithm O_(r,h)(log(2M)); Chebyshev's theta bound gives a good prime O_(r,h)(log(2M)), including when a single short exact relation exists. There is no such conclusion here for rank>=2 of the short exact relation lattice. In particular the consecutive bank has many exact relations and a zero-free bad prime family at h=1/(r+1); no contradiction.

## Exact center replay

For every primitive support>=2 vector in [-4,4]^r with 2<=r<=5, check the rational center with denominator 2L directly. 62,136 exact centers, of which 33,000 require odd correction.

```js
let checks=0,odd=0;
for(let r=2;r<=5;r++){
 let M=Array(r).fill(0);
 function go(i){
  if(i<r){for(let a=-4;a<=4;a++){M[i]=a;go(i+1)}return}
  let g=0;for(let a of M){let b=Math.abs(a);while(b)[g,b]=[b,g%b]}
  if(g!==1||M.filter(x=>x!==0).length<2)return;
  let L=M.reduce((s,x)=>s+Math.abs(x),0),sum=M.reduce((s,x)=>s+x,0),q=2*L;
  let a=M.map(x=>L+(sum%2?Math.sign(x):0));
  let z=a.reduce((s,x,j)=>s+x*M[j],0);
  if(z%q||a.some(x=>3*Math.min(x,q-x)<q))throw Error("center");
  checks++;if(sum%2)odd++;
 }go(0)
}
if(checks!==62136||odd!==33000)throw Error("ledger");
```

Three actual archive diffs: [primitive balanced overlap-mass lattices](https://github.com/eliottcassidy2000/math/commit/367a7644bc1ac3011f9877646a19e1575595d098) keep generators primitive, not merely pairwise differences; [divergent resonance atlas and short-vector redirection](https://github.com/eliottcassidy2000/math/commit/465ae6eab63ed76933904cb758ffbe2bbdc02158) warns why an absolute full-frequency sum is inappropriate; [coupled torus projection floor](https://github.com/eliottcassidy2000/math/commit/ecc0eafdeda41a1b80b88408231117933688d9a1) keeps the actual subgroup and the witness. Compare the peer [uniform-margin prime theorem](https://github.com/eliottcassidy2000/each-problem/commit/250d39840bc29d5b5da62c06ba3ad6fe755d995f) and earlier [rank-one modular projection](https://github.com/eliottcassidy2000/each-problem/commit/23f055f6b1885d2e18066ff9e70818636bd4d408). This is an unconditional finite-field rarity and resonance-rank result, not a proof of unrestricted LRC or a global capacity contradiction.
