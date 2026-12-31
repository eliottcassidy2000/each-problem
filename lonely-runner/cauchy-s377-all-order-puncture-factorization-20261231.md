# S377: all-order one-puncture rank factorization and first later product-sum priority failure

Transfer codex:2026-05-31:S377, [session](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L59807-L59820), [natural gates reflection](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/07-reflections/lonely-runner-natural-gates-s377.md), [source census](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/05-knowledge/results/lonely_runner_natural_gate_feedback_s377.out). The source proposed torsion and product-sum target coordinates as a priority near scalar ramps. The torsion observation is an exact all-order theorem; the product-sum priority is a conditional heuristic with a later sharp failure.

## 1. Exact single-coordinate factorization (counts and physical alpha widths)

Use the [micro-staircase chart](https://github.com/eliottcassidy2000/each-problem/commit/b5bb5366afe693f2e987236337b7ef50db08b159). At scalar ramp zero, let A_i be the number of open alpha cells whose **only** blocker is coordinate i, and W_i their total physical alpha width. Reflection alpha→1−alpha exchanges every bin with n−1 minus itself, preserving blocker names and widths. Thus exactly half of A_i (and half of W_i) have bin 0 at i, half bin n−1.

Change only v_i by a nonzero delta mod n, with d=gcd(delta,n). In shift s, a previously unblocked cell can be opened only if it originally belonged to A_i, since other blockers do not change. At bin 0, it stays blocked iff s delta=0 or −1 mod n; at bin n−1, iff s delta=0 or +1. Multiplication by delta has d preimages of each element in its image, which consists of the multiples of d. Hence the total missed-cell count and sum of alpha widths across all n named shifts are exactly
`M_i(delta)=A_i f_n(d),   L_i(delta)=W_i f_n(d),   f_n(d)=n−2 when d=1, n−d when d>1.`
For a phase average, divide L by n. The same result holds around any scalar ramp by the source's scalar gauge reindexing alpha→alpha+s m/n. This explains the torsion plateau without requiring an exhaustive histogram.

## 2. Every coordinate has a genuine isolated blocker

For i>n/2, take alpha=1/i: only i is bad, since no other speed is a multiple of i and the remaining norm is at least 1/i>1/n. Continuity gives a positive open cell interval.

For i<=n/2 take alpha=1/i+epsilon mod 1, epsilon=(2n+1)/(4n²i), slightly above 1/(2ni). The i norm is i epsilon<1/n. For k not divisible by i, its unshifted norm is >=1/i, and k epsilon <=(n−1)epsilon<1/(2i). Hence its shifted norm exceeds 1/(2i)>=1/n. For k=m i with m>=2, its norm equals k epsilon, since this lies below 1/(2i)<=1/2; it exceeds 1/n by the choice of epsilon. This includes i=1 (only multiples occur). Strict inequalities give a positive width cylinder with only i blocked. Thus every A_i,W_i is positive.

**Consequences.** For all n>=3 every single-coordinate nonscalar puncture leaves positive misses. At a prime all nonzero deltas have the same factor n−2. At composite n>=6 the unique minimum gcd class is d=n/p, where p is the smallest prime divisor of n, i.e. deltas of additive order p. n=4 ties its unit and order-two deltas. This conclusion is independent of target coordinate and holds for both count and width. The n=2 degenerate chart is excluded from the positive-miss statement. The global radius-one minimum (for a normalized vector permitting i=2,...,n−1) is f_min times min A_i, and the same separation gives the minimum width using W_i.

## 3. A real obstruction to extrapolating product-sum priority

A nontrivial product-sum target z from positive integer entries (at least two entries >1, plus allowed 1s) is exactly a composite z: if z=ab, a,b>=2, adjoin ab−a−b ones, nonnegative; conversely the product with at least two nonunits is composite. This gives a simple natural-gate predicate rather than a finite table of tuples.

The source's n14 and n15 count minima occur on composite coordinates 6 and 6/14 respectively, with A_i=8 and 12 and order-two/order-three factors 7 and 10. Their exact miss minima are 56 and 120.

The Farey-event sweep obtains every A_i without scanning residues or duplicate scalar gauges. For n=8,...,47 the minimum normalized A_i is on composites only; n=48 ties i=46 (composite) and 47 (prime), A=92. At **n=54** coordinate 53 (prime) is the unique count minimizer, A_53=104, while the best composite 52 has A_52=106. Factor f_min=27, so the least non-target miss count 2808 beats the best product-sum target 2862. This is the first strict failure after n>=8 in the verified range 8..100. n=60,84,90 also favor prime predecessor coordinates. Small n5/6 have prime minima as well.

Moreover count and width reverse the comparison at n54: exact rational widths
`W_52=23190775069360833898/10660415109557743478025`
and
`W_53=265350946517655108403/83674201614641911072800`.
Cross multiplication proves W_52<W_53. Thus the better count obstruction is not the better mass obstruction. This strengthens the source's separate quotient-ladder caution: an arithmetic coordinate prior or a scalar count cannot replace a named phase-width certificate.

## Exact event-sweep replay and direct shift controls

The event sweep uses the integer bin frame from S376: within sheet j and fractional x, bins start at ij mod n; crossing a Farey fraction of denominator e increments exactly coordinates i divisible by e. Track the number and sum of currently blocked indices; if one remains, its name is recorded. Integer endpoint comparisons are exact. The direct replay through n22 checks all 3310 coordinate/delta formulas by literal shifts; event atlas through n100 checks positivity and reflection.

```javascript
function gcd(a,b){while(b)[a,b]=[b,a%b];return a}
function bg(a,b){while(b)[a,b]=[b,a%b];return a}
function prime(x){if(x<2)return false;for(let k=2;k*k<=x;k++)if(x%k===0)return false;return true}
let tie=[],strict=[],tests=0;
for(let n=3;n<=100;n++){
 let F=[];for(let d=1;d<n;d++)for(let a=0;a<=d;a++)if(gcd(a,d)===1)F.push([a,d]);F.sort((a,b)=>a[0]*b[1]-b[0]*a[1]);
 let A=Array(n).fill(0),L=Array(n).fill(0),R=Array(n).fill(0),W={52:[0n,1n],53:[0n,1n]},U=Array.from({length:n},()=>[]);
 for(let j=0;j<n;j++){
  let b=Array.from({length:n},(_,i)=>i*j%n),ct=0,sum=0;
  for(let i=1;i<n;i++)if(b[i]===0||b[i]===n-1){ct++;sum+=i}
  for(let k=0;k<F.length-1;k++){
   if(ct===1){
    A[sum]++;if(b[sum]===0)L[sum]++;else R[sum]++;
    if(n<=22)U[sum].push(b[sum]);
    if(n===54&&W[sum]){let D=BigInt(n*F[k][1]*F[k+1][1]),[N,Y]=W[sum];N=N*D+Y;Y*=D;let g=bg(N,Y);W[sum]=[N/g,Y/g]}
   }
   let d=F[k+1][1];for(let i=d;i<n;i+=d){if(b[i]===0||b[i]===n-1){ct--;sum-=i}b[i]=(b[i]+1)%n;if(b[i]===0||b[i]===n-1){ct++;sum+=i}}
  }
 }
 if(A.slice(1).some((a,i)=>!a||L[i+1]!==R[i+1]))throw Error("isolated/reflection");
 if(n<=22)for(let i=1;i<n;i++)for(let delta=1;delta<n;delta++){
  let g=gcd(n,delta),cnt=0;for(let s=0;s<n;s++)for(let b of U[i]){let t=(s*delta+b)%n;if(t!==0&&t!==n-1)cnt++}
  if(cnt!==(g===1?n-2:n-g)*A[i])throw Error("factorization");tests++
 }
 let pc=Math.min(...A.filter((x,i)=>i>=2&&prime(i))),cc=Math.min(...A.filter((x,i)=>i>=4&&!prime(i)));
 if(n>=8&&pc===cc)tie.push(n);if(n>=8&&pc<cc)strict.push(n);
 if(n===54){if(A[52]!==106||A[53]!==104||W[52][0]*W[53][1]>=W[53][0]*W[52][1])throw Error("reversal");console.log(A[52],A[53],W)}
}
if(tests!==3310||tie[0]!==48||strict[0]!==54)throw Error("atlas");console.log({tests,tie,strict});
```

## Historical connections

The [residue-tree precision atlas](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/residue-tree-precision/README.md) distinguishes phase orders from named bits. Three niche archive lenses: [Pell square delayed-lift clock](https://github.com/eliottcassidy2000/math/blob/8cbe801a47a75d4252a65e59696523b2e9b30c7c/research/collatz-pell-square-clock-prime-powers-and-delayed-lifts.md) keeps signed state apart from observed order; [exact extreme-fold ledger](https://github.com/eliottcassidy2000/math/blob/0baba769757cec940c861d932f0c8b1ac1954012/research/gilbreath-exact-extreme-folds-linear-residue-piece-budget.md) prices named holes; [scalar target p-ordering](https://github.com/eliottcassidy2000/math/blob/bfc301cd41b0f44cb745a5c7659c7d4c796c4e6d/research/project_zeros_scalar_interpolation_p_ordering_observer_precision_20261215.md) separates residue support from precision. The [peer's growing-collar LRC theorem](https://github.com/eliottcassidy2000/proven-conjectures/commit/74bd1d56b9bc66243a210225a26d725975be51f9) uses more demanding singleton witnesses with extra tail speeds; our isolated-blocker construction handles the initial chart only. The all-order puncture factorization gives a rigorous finite-mode boundary; global non-scalar coverings or the physical Collatz/Gilbreath problems are still open.
