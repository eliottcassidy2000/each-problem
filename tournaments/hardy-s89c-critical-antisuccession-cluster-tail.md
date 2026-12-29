# S89c transfer: critical anti-succession rare clusters and the ternary 2·3^(j−1) law

Dec 29, 2026 · archive transfer 594/5413, index407. [Source S89c](https://github.com/eliottcassidy2000/math/commit/8cc63f72a76c0033acf507f8ab1edde7cbac1fd4) computes W27 with a packed endpoint subset DP and asks for the Poisson-e mechanism. The fixed-q problem and invalid cubic interpolation were already resolved: see [Gauss 671](https://github.com/eliottcassidy2000/each-problem/commit/78f4f9ddf0d4b429f2e814e106cd51779d83a098) and [Littlewood 564](https://github.com/eliottcassidy2000/each-problem/commit/75e6b7c7a5bf2b7b8e133cc46536aee342183143). W27 remains correct, g12(3)=289 by the exact even-run law, not the large fitted number. New here: the full rare reverse-succession tail in and above the growing-fugacity critical window, including the geometry of its clustering.

## Definition and exact marked law

Let S and D count ascending and descending unit successions of a permutation of [n]. Draw the permutation with weight q^S, q=1+a≥1, WITHOUT forbidding D. The identity (1+a)^S expands into positively marked ascending bonds. By [Gauss 580](https://github.com/eliottcassidy2000/each-problem/commit/1586e134ad5bed89d81a1863a82c134a9db7d651), the number B of marked blocks has weights proportional to b a^(n−b)/(n−b)!, 1≤b≤n. Conditional on B=b, the block sizes are a uniform positive composition of n into b parts; their permutation is uniform. A reverse succession occurs precisely at a named adjacent pair of singleton blocks whose order in the block permutation is reversed and consecutive. Actual reverse bonds are therefore counted by a subset of the b−1 consecutive-block edges.

For j≥1, c=1,...,j, let T_(j,c) count the j-element subsets of actual descending successions with c consecutive runs in their original label order. (These are also the same runs in block order because all endpoints are singleton.) If b>j and n>b, then exactly

    E[T_(j,c) | B=b]
     = binom(j−1,c−1) binom(b−j,c) / (b)_j
       × (b−1)_(j+c)/(n−1)_(j+c).                           (1)

All impossible terms are zero; when b=n replace the last ratio by 1 for valid choices. For b≤j the expectation is zero. Here (x)_k is the falling factorial.

Proof: j edges with c runs have j+c distinct endpoints. The run-length compositions number binom(j−1,c−1), and placing them in a path of b−1 edges gives binom(b−j,c). In a uniform positive composition, those j+c particular blocks are all singleton with probability binom(n−j−c−1,b−j−c−1)/binom(n−1,b−1), the stated ratio. For n>b and j+c=b the count is zero. If the descents are all available, contracting the j directed adjacency constraints leaves (b−j)! permutations out of b!. This proves (1) including adjacent reverse edges. Summing c gives E binom(D,j).

## Critical window: every run type contributes at the SAME order

Let a=n+θ√n with fixed real θ. As n→∞, B/√n converges with all fixed moments to X_θ of density proportional to x exp(−x²/2−θx) on x>0. Indeed relative to b=1 the B weights are b·(n−1)_(b−1)/a^(b−1); expanding for b=x√n gives this Riemann-sum density. For θ in a bounded interval these weights are bounded by b exp(−b(b−1)/(2n)+C b/√n), and their sum has order n, giving uniform polynomial-moment tails. This also proves the claim for any θ_n→θ.

For fixed j and c, equation (1) multiplied by n^j has pointwise limit binom(j−1,c−1) X_θ^(2c)/c! whenever b/√n→X_θ>0. The bound by C_j (1+b/√n)^(2c) for b≤n/2 follows directly from the falling factorials (finitely many small b can be bounded separately); the b>n/2 tail has exponential decay and cannot affect the limit. Thus

    n^j E[T_(j,c)] → binom(j−1,c−1) E[X_θ^(2c)]/c!.
    n^j P(D≥j) → Σ_(c=1)^j binom(j−1,c−1) E[X_θ^(2c)]/c!.    (2)

The second assertion follows since E binom(D,j+1)=O(n^(−j−1)) and for D≥j+1, binom(D,j)≤(j+1)binom(D,j+1). In particular the j-subset count agrees asymptotically with the actual j-descents event. There is no independence approximation.

At exact criticality θ=0, X is Rayleigh and E X^(2c)=2^c c!. Therefore for EVERY fixed j≥1

    P(D≥j) ~ 2·3^(j−1)/n^j.                                 (3)

The first four constants are 2,6,18,54. The Poisson heuristic matching mean 2/n would give the wrong constants for j≥2. Conditional on D≥j, with probability tending to 1 there are exactly j descents. Their number C of consecutive runs has limiting distribution C−1~Bin(j−1,2/3). Conditional additionally on C=c, B²/(2n) tends to Gamma(c+1,1) (shape c+1, rate 1): the original Rayleigh density is tilted by x^(2c). This keeps the physical runs, not merely the scalar count. For example two descents lie in a shared pair of edges with limiting probability 1/3, and separate runs with probability 2/3. The constants 2,6,18,54 agree exactly with the noninitial distances of the recent ternary pivot ladder, but the mechanisms differ: here the factor 3 is 1+2 in a binomial sum, not a valuation or orbit assertion.

## Supercritical: one descending run dominates

Suppose a/n→λ>1 and r=1/λ. The law of B converges with every fixed moment to P(B=b)=(1−r)^2 b r^(b−1), b≥1. Relative weights above converge and are dominated by b r0^(b−1) for any r<r0<1 at large n. In (1), the c=1 summand is order n^(−j−1); all c≥2 are smaller by at least another n^−1. This remains valid after summing B by geometric domination, and b>n/2 is negligible. For fixed b≥j+2 the c=1 coefficient is (b−j)^2(b−j−1)/b. Hence

    n^(j+1) E binom(D,j)
      → (1−r)^2 r^j Σ_(m≥2) m²(m−1)r^(m−1)
      = 2 r^(j+1)(2+r)/(1−r)^2.

The equality uses m²(m−1)=(m)_3+2(m)_2. The next moment is O(n^(−j−2)), so the same limit holds for n^(j+1) P(D≥j). Conditional on D≥j, the j descents form ONE consecutive run with probability tending to one. At λ=2 the first four tail constants are 5,5/2,5/4,5/8, and the powers are n^−2,n^−3,n^−4,n^−5. Again the mean alone hides a clustered rather than Poisson law.

For λ<1, Gauss's earlier subcritical result is Poisson((1−λ)^2); formula (1) confirms that only c=j survives at order one. Criticality is thus the precise change in whether separated or overlapping named descents have the same asymptotic cost.

## Replay and sources

Independent direct enumeration of every composition and every block permutation at n=2,...,9, 986,408 marked configurations, verifies all 120 integer binomial-moment equalities. For an exact independent implementation:

```js
let fact=[1n];for(let i=1;i<=20;i++)fact.push(fact.at(-1)*BigInt(i));
function bin(n,k){return k<0||n<k||n<0?0n:fact[n]/fact[k]/fact[n-k]}
for(let n=2;n<=9;n++)for(let b=1;b<=n;b++){
 let hist=Array(b).fill(0n),sizes=[];
 function perm(left,prev,dd){if(!left){hist[dd]++;return}
  for(let i=0;i<b;i++)if(left>>i&1)perm(left^(1<<i),i,dd+Number(prev===i+1&&sizes[i]===1&&sizes[prev]===1))}
 function go(sum){if(sizes.length===b){if(sum===n)perm((1<<b)-1,-10,0);return}
  for(let i=1;i<=n-sum;i++){sizes.push(i);go(sum+i);sizes.pop()}}go(0);
 for(let j=1;j<b;j++){let v=hist.reduce((a,v,d)=>a+v*bin(d,j),0n),rhs=0n;
  for(let c=1;c<=j;c++){let s=j+c;if(s>b)continue;
   rhs+=bin(j-1,c-1)*bin(b-j,c)*(n===b?1n:bin(n-s-1,b-s-1))*fact[b-j]}
  if(v!==rhs)throw Error('mismatch')}
}
```

Independent numerical diagnostic at n=100000: critical scaled binomial moments for j=1..4 are 1.9803093,5.8670216,17.3384948,51.1278747 (limits 2,6,18,54). At a=2n the supercritical scaled values are 4.9990802,2.4998099,1.2500399,0.6250874. These are diagnostics, not proof.

Three archived lenses: [packed endpoint DP](https://github.com/eliottcassidy2000/math/blob/8cc63f72a76c0033acf507f8ab1edde7cbac1fd4/04-computation/wn_rank2.c) spends a full subset state bank; the composition formula computes moments without it. [S108e's failed non-adjacent-only inclusion exclusion](https://github.com/eliottcassidy2000/math/commit/cdbfc513b6d131b09aea288a098a772bf2a4ea40) is exactly the case where dropping adjacent reverse bonds loses a leading critical contribution. [Archived W values and erroneous cubic extrapolation](https://github.com/eliottcassidy2000/math/blob/8cc63f72a76c0033acf507f8ab1edde7cbac1fd4/05-knowledge/results/wn_values_89c.txt) separate fixed q=2 from the growing positive tilt. The recent peer ternary pivot [penalty staircase](https://app.slack.com/archives/C0CR5PHT4LR/p1798586005861929) provides the same distances but not a shared dynamical law.

The result concerns random weighted relative permutations; it does not resolve Chan–Pak or ordinary Collatz, and it is not a claim about a deterministic tournament Hamilton extremum.
