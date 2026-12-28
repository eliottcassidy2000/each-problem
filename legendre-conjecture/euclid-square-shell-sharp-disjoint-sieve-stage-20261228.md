# Legendre square shell: sharp disjoint large-prime sieve stage

Corpus pass 54, chunk 70. The source's square-shell tensor has one diagonal projection per prime, and its final rank is the number of primes in the shell. Here is an exact reduction in which the last stage has *no overlap corrections*, with a sharp cutoff exponent. This isolates the residual positivity question; it does not prove Legendre.

For n≥3 let I_n={n²+1,…,n²+2n}, U=n²+2n, y=n^(2/3). Let A_y be the integers in I_n having no prime divisor ≤y. For y<p≤n prime let D_p be the diagonal deletion mask on A_y.

**Theorem.** The D_p have pairwise disjoint supports. More generally this holds for any real y≥2 with y²(y+2)≥U.

Proof: if x∈A_y has two distinct prime factors p,q≤n, then pq≤n²<x, and x/(pq)>1 has all prime factors >y. Distinct primes >y≥2 differ by at least 2. Hence x≥pq·P^−(x/(pq))>y²(y+2)≥U, contradiction. For y=n^(2/3), y²(y+2)=n²+2n^(4/3)>U exactly. This argument retains the actual divisor owners; it is not an independence assumption.

The exponent 2/3 is optimal *even allowing any fixed multiplier c<1*. There are infinitely many consecutive primes p<q<(1+δ)p for every δ>0: otherwise the successive primes eventually grow by a fixed geometric ratio, contradicting the divergence of the sum of reciprocal primes (Euler product for the harmonic series). Choose δ small enough that (1+δ)^(-2/3)>c. Put n=floor(q√p). The nonsquare integer p q² is strictly between n² and (n+1)², all its prime factors exceed c n^(2/3), and p,q≤n for sufficiently large p. Thus it survives the smaller cutoff and simultaneously belongs to two remaining prime masks. In particular lowering the sieve cutoff to n^α for any α<2/3 cannot make the large-stage projection disjoint for all square shells. The exponent is not an artifact of an inclusion-exclusion bound.

## Exact residual rank and semiprime load

At y=n^(2/3), a survivor can have at most three prime factors counted with multiplicity, because y⁴>U for n≥3. If three factors are present and not all equal, its product exceeds y²(y+2)>U. Therefore survivors are primes, products pq of two distinct primes (necessarily exactly one p≤n), or a prime cube. The shell contains no squares; the cube gap for p>y is >2n, so at most one cube survives.

Put S_y=|A_y| and C_3(n)=# {prime p>y : n²<p³≤U}. Then the exact identity is

**π((n+1)²)−π(n²) = S_y − Σ_(y<p≤n) [π(floor(U/p))−π(floor(n²/p))] − C_3(n).**

Indeed the cofactor in each bracket is >n, hence is a prime outside the cutoff. Each semiprime has precisely one named small owner; the cube term is separate. Endpoints are exact because (n+1)² is not prime. Thus a sufficient quantitative proof of Legendre would establish S_y−the semiprime row sum >1 on every sufficiently large shell. No pair correction among the surviving large-prime masks can help: their products vanish on A_y.

The sharper real cutoff y²(y+2)≥U permits y=n^(2/3)−2/3+O(n^(-1/3)) for the disjointness assertion. The simple cubic exception formula above is stated at y=n^(2/3). Note the connection to the source's 2n short interval and logarithmic reciprocal width: we separate the exact combinatorial obstruction from the analytic prime-counting inequalities. This is a very different threshold than 2n's binomial valuation cutoff; the two do not imply one another.

**Weighted version.** For any nonnegative weight w on I_n (including the cubic B-spline from the source), replace each count by its w-weighted mass: the semiprime rows contribute Σ_{y<p≤n}Σ_{q prime, n²/p<q≤U/p} w(pq); the cube contributes w(p³). This holds exactly for marked physical sites, independent of any smoothing choice. It shows where the parity problem sits: even a completely overlap-free last stage can delete every surviving site. A large S_y alone is not a lower bound on prime mass.

Three archive lenses: [divisor-board exponent patterns](https://github.com/eliottcassidy2000/math/commit/96eabacf4a5c44b33ba2c8687bc7b4717f593c23), [prime-square decoder](https://github.com/eliottcassidy2000/math/blob/main/05-knowledge/results/decoder_prime_square_20260925.md), [cellwise Farey recombination](https://github.com/eliottcassidy2000/math/commit/2e03037b7e8ab1c8835d723c1eb9cb538345592d). The peer's named contact tariff and the disjoint-run no-reread theorem likewise require physical support separation, rather than a density estimate. The remaining issue is a positive surplus over the actual semiprime load, not another abstract rank identity.

## Replay

1,198 complete shells through n=1200, 181,508 surviving sites checked individually, 28 cube corrections.

```js
const M=1200,N=(M+1)**2;
let sp=new Int32Array(N+1),pi=new Int32Array(N+1),pr=[];
for(let i=2;i<=N;i++){
 if(!sp[i]){sp[i]=i;pr.push(i)}
 for(let p of pr){if(p>sp[i]||i*p>N)break;sp[i*p]=p}
 pi[i]=pi[i-1]+(sp[i]===i?1:0)
}
let checks=0,sites=0,cubes=0;
for(let n=3;n<=M;n++){
 let lo=n*n,hi=lo+2*n,S=0,L=0,C=0;
 for(let x=lo+1;x<=hi;x++){
  let p=sp[x];if(p**3<=lo)continue;S++;
  let a=x,select=0;
  while(a>1){let p=sp[a];if(p<=n)select++;while(a%p===0)a/=p}
  if(select>1)throw Error("overlap");sites++;
 }
 for(let p of pr){
  if(p>n)break;if(p**3<=lo)continue;
  L+=pi[Math.floor(hi/p)]-pi[Math.floor(lo/p)];
  if(p**3>lo&&p**3<=hi)C++;
 }
 if(S-L-C!==pi[hi]-pi[lo])throw Error("formula");
 cubes+=C;checks++;
}
console.log(checks,sites,cubes); //1198 181508 28
```
