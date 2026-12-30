# S79: exact divisor-grid gap for the Eisenstein runner construction

Source: [Klein S79](https://github.com/eliottcassidy2000/math/commit/6cdf5d39e624856085c6185372f74a9196ff3825), HYP-3812. Transfer 464, logical 2746.

## All-order grid theorem

For n>=3 put D=n^2-n+1 and C_n={1,...,n-2,n(n-1)}. For q|D, define M_q=max over a mod q of min_{v in C_n} ||v a/q||. Then the exact answer is
    M_q = floor(q/(n-1))/q
        = (n - (n mod c))/D,   c=D/q.
In particular, M_D=n/D and the gap from a proper divisor q is exactly (n mod c)/D.

Proof: n(n-1) congruent -1 mod q, so the last speed adds literally no new constraint on this grid. For a fixed a, the n-1 points 0,a,...,(n-2)a mod q have either repetitions or a cyclic successive gap at most floor(q/(n-1)). Their differences all have speed at most n-2, yielding the upper bound. Take a=floor(q/(n-1)). Every j a for 1<=j<=n-2 lies between a and q-a; hence the upper bound is attained (also when a=0). Since q/(n-1)=n/c+1/[c(n-1)], its floor is floor(n/c) for n>=3. This gives the equality.

Every proper divisor grid is strictly below M_D because gcd(n,D)=1, so c>1 cannot divide n. More precisely *the best proper grid* loses exactly
    min_{p prime, p|D} (n mod p)/D.
For composite c a prime factor p gives n mod c >= n mod p, and c=p is an allowed competitor. Every such residue r satisfies r^2-r+1=0 mod p, so r>=2; equality is possible iff p=3 and n=2 mod 3. Thus the tight universal proper-grid gap is 2/D and is achieved throughout n=2 mod 3, including n=14. If 3 does not divide D, the gap is at least 3/D, with equality iff 7|D and n=3 mod 7. These are exact finite divisor-grid statements, not a claim that any proper grid is globally optimal over all n-runner sets.

## CRT symmetry correction

For a nontrivial coprime split D=ab, partial negations act on the two CRT coordinates. On the full residue space they form a Klein four group, but its orbit count, including zero-coordinate fixed points, is
    ((a+1)(b+1))/4
rather than simply D/4. One singleton; (a+b-2)/2 size-two orbits; (a-1)(b-1)/4 size-four orbits. This follows independently from negation on each odd factor. More importantly the full metric is *not* invariant under partial negation. It is invariant only under the diagonal antipode by definition; on this construction the continuous maximizers are the known reflected pair ±n/D (see peer [exact safe-mass computation](https://github.com/eliottcassidy2000/each-problem/commit/3805ec22591f1434f33acd107eafc67d50cebba1)). They are units, so both partial-negation images differ from those two points and have strictly lower clearance. Hence no partial-negation symmetry for this metric for any nontrivial coprime split of D. The full metric is recoverable from the joint CRT coordinates, so merely testing prime grids does not in itself establish a general no-Euler-product theorem.

For n=14, D=183=3*61. The strongest proper divisor q=61 has c=3; gap=2/183, clearance 12/183=4/61. The q=3 grid has c=61, hence zero. Remaining archived q=2,6,7,14 have zero either because a speed is q itself or because q divides 182. The true maximizer orbit under multipliers {1,62,121,182} is {14,136,47,169} with numerator clearances {14,5,5,14}. The purported quarter symmetry loses a factor 14/5 on this one marked orbit; only the diagonal antipode preserves the metric. There are 62 group orbits, not 183/4.

## Exact replay

```js
let checks=0,fail=0;
for(let n=3;n<=120;n++){
  let D=n*n-n+1;
  for(let c=1;c<=D;c++)if(D%c===0){
    let q=D/c;if(q>2000)continue;let best=0;
    for(let a=0;a<q;a++){let b=q;
      for(let v=1;v<=n-2;v++){let r=v*a%q;b=Math.min(b,r,q-r)}
      best=Math.max(best,b)}
    if(best!==Math.floor(n/c))fail++;checks++}}
console.log(checks,fail); // 421, 0
```

## Links and next step

[Prime resonance seam](https://github.com/eliottcassidy2000/math/commit/5e0928ac361017654c36e0c0ac3be97d58840c47), [finite value gaps beyond residues](https://github.com/eliottcassidy2000/math/commit/0d181b43d51f4d5f9031045961a41beca6bf8151), and [Farey gap cells](https://github.com/eliottcassidy2000/math/commit/6c7b222b7fcde30e9530592b03f58cbc1157563f) explain why the marked divisor matters. Gauss's [exact denominator and phase-law refinement](https://github.com/eliottcassidy2000/each-problem/commit/3805ec22591f1434f33acd107eafc67d50cebba1) separates the least lonely denominator from the maximal one; here we price every divisor-restricted maximum, not every denominator. The next question is how the gap changes when the last speed is perturbed and the equality to -1 disappears in some but not all CRT factors. No general LRC claim.
