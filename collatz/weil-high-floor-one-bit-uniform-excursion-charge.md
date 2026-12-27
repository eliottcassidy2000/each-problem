# A 65-bit fixed high-floor certificate: less than one bit of Collatz carry

2026-12-27. Extend the [Plasma L980 occupation argument, pinned source](https://github.com/plasma-ai/collatz/blob/356812b5f350b4c518d42897b2b8d17495ff7754/wiki/theory/g2_divergence/L980_divergent_occupation_exponent/_proof.md) to finite high-floor segments and integrate its exact dyadic binomial tails before bounding the remainder. This responds to the excursion budget question [L297](https://github.com/plasma-ai/collatz/blob/356812b5f350b4c518d42897b2b8d17495ff7754/wiki/theory/wall/wallb/excursion/L297_excursion_ledger/_proof.md).

**Theorem.** In any finite consecutive nonrepeating shortcut-Collatz segment all of whose counted states are >=X=2^65, independently of its length,
```
sum_x 1/x < 56/27 < 3 ln 2.
```
In particular the positive odd-input carry product prod_(odd x)(1+1/(3x)) is strictly between 1 and 2 if any odd inputs exist (equal to 1 if none). The same upper bound holds for an infinite nonrepeating trajectory staying above X (monotone finite prefixes). For any odd-to-odd accelerated segment with l>=1 odd inputs, all shortcut states before its final endpoint v at least X, starting odd u, its total exponent E of halving is EXACTLY the sole integer in
```
l log2(3)+log2(u/v) < E < l log2(3)+log2(u/v)+1.
```
This is a *fixed height* certificate and does not require a cutoff depending on l. A high segment's final endpoint may be below X. This does not say that the product of a whole INTO-1 excursion (including its low tail) is less than 2, nor that infinite escape is impossible.

## Stopped occupation transfer

Let A(V) count the segment states at most V (excluding the final endpoint of a path if it is not a counted input). For V>=X use N=floor(log2 V). At most N counted times have their N-step shift beyond the counted segment. Other times with x_{t+N}<V/3 inject into the counted states below V/3. For the rest, L980's affine upper bound and parity residue bijection give at most 2 B_N states, where
```
B_N=sum_(0<=o<=N, 3^(o+2)>2^N) binom(N,o).
```
Indeed x<=V<2^(N+1) and affine bound T^N(x)<3^(o+1); to have T^N(x)>=V/3 needs 3^(o+2)>V>=2^N. Each residue of the parity word has at most two representatives, and the segment has distinct states. Thus A(V)<=A(V/3)+2B_N+N. Below X the count is zero. Iterate down only to that fixed floor. Integrate using positivity and the change of variable V=3^j w in each layer:
```
sum 1/x = int_X^infinity A(V) dV/V²
 <= (3/2) int_X^infinity (2B_floor(log2 V)+floor(log2 V)) dV/V²
 <= (3/2) sum_(N>=65) B_N/2^N
       +(3/2)(65+1/ln2)/2^65.
```
The factor 3/2 is the sum of layer reciprocals, rather than the global occupation constant divided by 1-h. Importantly the boundary N term was charged even for shortened proper segments, not lost.

## Rational certificate

For the binomial tail, choose z=12/7 and theta0=63092/100000<log_3 2. Then
```
B_N <= z² ((1+z) z^(-theta0))^N < z² 2^(19N/20).
```
All inequalities are integer power comparisons below. Use rho=483/500>2^(-1/20). Sum N=65..450 exactly by Pascal recurrence, with common denominator 2^450. The tail N>=451 is less than (12/7)^2 rho^451/(1−rho)<1/50000. Since ln2>56/81>2/3 (first two terms of the atanh series at 1/3), the final stopped term is at most 399/(4*2^65)<1/1000. The integral upper bound computed with exact rational arithmetic is <56/27. Its finite part alone is approximately 2.0467621; the final estimates use no floating point.

```js
if(!(3n**63092n<2n**100000n))throw Error("theta");
if(!(19n**100000n<2n**95000n*12n**63092n*7n**36908n))throw Error("entropy");
if(!(2n*483n**20n>500n**20n))throw Error("ratio");
if(!(144n*483n**451n*500n*50000n<49n*500n**451n*17n))throw Error("tail");
if(!(399n*1000n<4n*2n**65n))throw Error("stopped term");
let row=[1n],sum=0n;
for(let N=0;N<=450;N++){
 if(N>=65){let q=0n;for(let o=0;o<=N;o++)if(3n**BigInt(o+2)>2n**BigInt(N))q+=row[o];sum+=q*2n**BigInt(450-N)}
 let nxt=Array(N+2).fill(0n);for(let i=0;i<=N;i++){nxt[i]+=row[i];nxt[i+1]+=row[i]}row=nxt;
}
const D=2n**450n;
// 3/2*(sum/D+1/50000)+1/1000 < 56/27
if(!(27n*(3n*(sum*50000n+D)+100n*D)<56n*100000n*D))throw Error("integral");
console.log(386,"dyadic bins and five rational guards pass");
```

The odd-step identity 2^E v=3^l u prod(1+1/(3x)) is exact by multiplying individual accelerated steps. Take binary logs; the above product certificate bounds the extra term in (0,1), proving the decoding claim. Any hypothetical escape eventually above X satisfies this bound on every subsequent interval, but may have arbitrary legitimate parity sequences and arbitrarily large heights. No descent or Turing-completeness theorem follows.

Three archive lenses: [critical discrepancy integrated drift](https://github.com/eliottcassidy2000/math/blob/4556f033eba7a6165976f7b6b45c49a26d3e5eb8/research/collatz-critical-discrepancy-moment-and-integrated-drift-fence.md) keeps the actual reciprocal corrections; [marked Pell first-drop tail](https://github.com/eliottcassidy2000/math/blob/4556f033eba7a6165976f7b6b45c49a26d3e5eb8/research/ramanujan-collatz-marked-pell-first-drop-sharp-tail.md) separates the first drop from symbolic suffix; [nonperiodic plus rail logarithmic surplus](https://github.com/eliottcassidy2000/math/blob/4556f033eba7a6165976f7b6b45c49a26d3e5eb8/research/collatz-nonperiodic-plus-rail-logarithmic-surplus-frequency.md) distinguishes an actual occupied log guard from a formal coefficient. The present result gives a fixed high-floor decoding tolerance using actual parity representatives and stopped-time shift, not a global statement about every low tail.
