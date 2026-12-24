# Exact entropy of squarefree square-sigma sources in logarithmic prime banks

Transfer 283/5415, index 4928, main S82 (2026-10-28) [source square-sigma note](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session82_decimal_aliquot_square_sum_20261028/SQUARE_SIGMA_EDGES.md). The archived proof ensures infinitely many squarefree sources with square divisor sum and arbitrarily large least prime factor. Here we obtain an exact logarithmic counting rate in every constant-multiple logarithmic prime bank. Unconditional deduction from the classical prime number theorem for fixed arithmetic progressions, e.g. [Soprunov, Theorem 2.1](https://academic.csuohio.edu/soprunov-ivan/wp-content/uploads/sites/93/2023/02/primes.pdf), not a claim of new proof of that theorem. No literature priority assertion.

Fix B≥2, and let N_lambda(X) count integers 1<n≤X, all of whose prime divisors lie in (B,lambda log X], squarefree, with sigma(n) square. Use natural logarithms unless log₂ is specified. Let h₂ be binary entropy. For every fixed lambda>0,
```
log₂ N_lambda(X) = (lambda h₂(min(1/2,1/lambda))+o(1)) log X/loglog X.
```
In particular lambda=2 has rate 2 bits on that scale. As lambda grows the coefficient diverges, so the unrestricted odd squarefree square-sigma source count with primes>B exceeds exp(A log X/loglog X) eventually for EVERY fixed A. This is not a polynomial lower bound or a statement about prime aliquot targets.

## 1. The square-class matrix loses a vanishing fraction of coordinates
For y growing, the m=pi(y)−pi(B) odd prime columns are marked by the vector of exponents of p+1 modulo 2. Let r(y) be rank over F₂. Every selection in its kernel gives square sigma by multiplicativity on squarefree products. All nonzero row labels are primes dividing at least one p+1.

Fix an integer L≥2. At most pi(y/L) row labels have q≤y/L. For q>y/L dividing p+1, we have p=kq−1 prime with integer k≤L+1. For each fixed k, the number of such simultaneous primes q,kq−1 with q≤y+1 is o(y/log y). To prove this, take any finite bank of primes ell≥3 with ell not dividing k. Apart from finitely many cases q=ell or kq−1=ell, the prime q must avoid both 0 and the nonzero residue k⁻¹ mod ell. By CRT the remaining fraction of reduced residues modulo their product is product(1−1/(ell−1)). The prime number theorem in these fixed progressions makes that fraction an upper bound for limsup of the simultaneous prime count divided by y/log y. Enlarge the fixed bank: Euler's divergent prime reciprocal sum forces the product to zero. This order of limits uses no uniform-in-modulus estimate and no prime-pair conjecture.

Consequently for fixed L, r(y)≤pi(y/L)+o(y/log y), so limsup r(y)/pi(y)≤1/L. Let L→∞; r(y)=o(m). The kernel has dimension (1−o(1))m, stronger than the old dyadic half-rank sufficient construction.

## 2. Exact weighted cutoff via systematic bits
Put y=lambda log X; m∼lambda log X/loglog X. Row reduce: any assignments on m−r independent free columns determine unique assignments on r pivot columns. Set K=floor(log X/log y). If at most K−r free coordinates are chosen, the entire selected set has at most K primes and product≤y^K≤X. Thus
```
N_lambda(X) ≥ sum_{j=0}^{K−r} binom(m−r,j)−1
```
with cutoff capped at m−r. Here (K−r)/(m−r)→1/lambda. Stirling (or a single near-maximal binomial in the sum) gives liminf log₂(N)/m at least h₂(min(1/2,1/lambda)).

For the upper bound even ignore square-sigma constraints. Fix δ between 0 and 1. The number of columns p≤y^(1−δ) is o(m), so selecting their bits costs o(m). Every other chosen prime costs at least (1−δ)log y of logarithmic product budget. Their cardinality is at most log X/((1−δ)log y). Thus the limsup entropy per column is at most h₂(min(1/2,1/[lambda(1−δ)])). Let δ→0. This proves the equality.

As lambda→∞, lambda h₂(1/lambda)=log₂ lambda+1/ln 2+o(1); for each fixed target A choose a fixed sufficiently large lambda before letting X→∞. Hence the unrestricted superconstant rate as stated. For every n counted, odd composite n>1 has sigma(n) an even square, so s(n)>0 and s(n)≠n (if equality, square sigma=2n≡2 mod4). A prime n with square sigma is necessarily 3, which can be excluded by B≥3. For B=2 the exceptional prime 3 gives the genuine 3→1 edge anyway. These are positive square-sum aliquot edges, not necessarily distinct target counts.

## 3. Finite rank replay
|y|odd-prime columns|rank|nullity|
|---:|---:|---:|---:|
|100|24|9|15|
|1000|167|47|120|
|10000|1228|287|941|
|100000|9591|1883|7708|
Exact parity vectors and Gaussian elimination checked all 11,010 columns. These data illustrate the rank defect but are not needed for the asymptotic deduction.
```js
for(let y of [100,1000,10000,100000]){
 let sp=new Int32Array(y+2);
 for(let i=2;i<sp.length;i++)if(!sp[i])for(let j=i;j<sp.length;j+=i)if(!sp[j])sp[j]=i;
 let ps=[];for(let i=2;i<=y;i++)if(sp[i]===i)ps.push(i);
 let id=new Map(ps.map((p,i)=>[p,i])),basis=new Map();
 for(let p of ps.slice(1)){
  let m=p+1,v=0n;
  while(m>1){let q=sp[m];v^=1n<<BigInt(id.get(q));m/=q;}
  for(let j=0;j<ps.length&&v;j++){
   if((v>>BigInt(j)&1n)===0n)continue;
   let b=basis.get(j);if(b)v^=b;else{basis.set(j,v);break;}
  }
 }
 console.log(y,ps.length-1,basis.size,ps.length-1-basis.size);
}
```
Note: for these odd prime columns p+1 is even and all prime factors are ≤(y+1)/2≤y, so the row labels in the replay are available.

## Archive connections
- [Exact valuation profile restoration for aliquot observations](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session81_counterexample_families_20261028/ALIQUOT_OBSERVERS.md) distinguishes noninjective summary from fully named prime information; here elimination keeps actual marked free coordinates.
- [Fiber-port source alignment](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session82_decimal_aliquot_square_sum_20261028/FIBER_PORTS.md) warns that the projected count does not identify actual targets.
- [Mixed sigma-square overlap in the Eisenstein register](https://github.com/eliottcassidy2000/math/tree/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/grid_aliquot_overlap_20261028) keeps the exact factorization guard, here squarefree support rather than general divisor shapes.
- [Peer's pinned Tribonacci freedom](https://github.com/eliottcassidy2000/each-problem/commit/e97fd54c53b871488c09ca186b9efef88b97a370) likewise retains named free slots. Here the pivotal correction costs o(m) rather than prescribing every residue freely; this does not imply a prime target distribution.
