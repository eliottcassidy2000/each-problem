# mac-mini S1: exact log-divergent commensuration table, and signed repair boundary

Transfer 586/5399, logical index 2868, mac-mini:2026-07-02:S1. Actual [THM-602 master resonance lattice](https://github.com/eliottcassidy2000/math/blob/afb61575fb314c8d78745a7b29b8ae00a3e87112/01-canon/theorems/THM-602-master-resonance-lattice-decomposition.md), Part C, claims that the deviation table eventually vanishes by the 7-commensurate rows and that no infinite series remain. The commensurate rows are genuine; the proposed finite support does not follow. This note quantifies its failure even for nearly equal coprime pairs. Part A's rank and HNF assertions have separate earlier counterexamples and corrections. No new Lean replay.

## Exact coefficient of the missing tail

For unshifted danger arcs at h=1/14 let Delta(a,b)=mu(D_a cap D_b)−1/49, with gcd(a,b)=1. Then by absolutely convergent pair Fourier expansion,

    Delta(a,b)=D(a mod14,b mod14)/(ab),
    D(r,s)=B2({(s−r)/14})−B2({(s+r)/14}),
    B2(x)=x²−x+1/6.

Indeed the common Fourier frequencies are bk,ak and the product of the two interval sine coefficients resolves into a difference of cosines; sum cos(2pi k x)/k²=pi² B2({x}). The formula also follows from literal determinant clipping. Exact vanishing is equivalent to 7|ab, as proved independently in the preceding S118 transfer by the physical denominator obstruction.

Define D=0 on residue pairs with gcd(r,s,14)>1 (unattainable for coprime a,b). Finite integer table of 196 D-values: 144 legal pairs, 36 zero therein. Multiplicities of 196|D| are
    0:36, 4:8, 8:8, 12:16, 16:16, 20:16, 24:12, 32:16, 36:8, 40:4, 48:4.
Hence sum |D|=2304/196=576/49. Each row and column of D sums to zero, by symmetry s -> -s (or r -> -r) and identical legality. Positive and negative absolute totals are equal. These precise constants are checked by this standalone finite integer loop:

```js
let total=0,n=0,rs=Array(14).fill(0),cs=Array(14).fill(0),hist={};
for(let r=0;r<14;r++)for(let s=0;s<14;s++){
 if((r%2===0&&s%2===0)||(r%7===0&&s%7===0))continue;n++;
 let t=(s-r+14)%14,u=(s+r)%14,d=t*t-14*t-u*u+14*u;
 rs[r]+=d;cs[s]+=d;total+=Math.abs(d);
 hist[Math.abs(d)]=(hist[Math.abs(d)]??0)+1;
}
if(n!==144||total!==2304||rs.some(Boolean)||cs.some(Boolean))throw Error("table");
```

**Theorem (ordered square).**

    sum_{1<=a,b<=X, gcd(a,b)=1} |Delta(a,b)|
      = [24/(49 pi²)] (log X)² + O(log X).

**Theorem (near-equal wedge).** For every fixed K>1,

    sum_{a<=X, a<b<=Ka, gcd(a,b)=1} |Delta(a,b)|
      = [24 log K/(49 pi²)] log X + O_K(1).

In particular deleting small-height patterns or restricting to ratios below any constant >1 does not remove the divergent absolute tail. The signed sum over the same wedge converges as X grows, by row/column residue cancellation, not by finite support.

## Proof of analytic asymptotics

For fixed allowed residues r,s mod14, use Möbius inversion in the gcd; divisors d of the gcd must be coprime to 14. For H_r(Y)=sum_{n<=Y,n≡r mod14} 1/n, H_r(Y)=(log Y)/14+O(1) uniformly over the 14 residues and Y>=1. Thus the coprime weighted count in one residue pair is

    sum_{d<=X, (d,14)=1} mu(d)/d²
       * H_(r d^-1)(X/d) H_(s d^-1)(X/d)
    = delta14 (log X)² + O(log X),

since the series sum (log d)^j/d² converges for each fixed j. The common density
    delta14 = (1/196) prod_{p not dividing 14}(1−p^-2) = 1/(24 pi²).
Multiplying by sum |D| gives the square coefficient.

For the wedge, partition the a-coordinate into shells R<=a<2R, plus the final truncated shell. In each shell scale to a/R in [1,2], b/R in (a/R,K a/R]. After Möbius inversion the smooth weight in scaled coordinates is 1/(xy) on a polygon bounded away from the axes. The residue grid at divisor d has mesh 14d/R. Its weighted Riemann sum differs from the integral by O_K(d/R) after normalization (interior Lipschitz estimate and O(R/d) boundary cells); for d comparable to R the same statement holds with a constant error. Multiplying by 1/d² and summing d<=2R gives O_K(log R/R), with omitted Möbius tail O_K(1/R). Each residue class's weighted integral is delta14 log2 log K, or delta14 log(X/R) log K on the last shell. Summing the geometric error series gives O_K(1), and the log integrals telescope to log X. The signed coefficient sum is zero, so the signed wedge shell masses are O_K(log R/R). This also proves convergence with any partial final shell; no ordering of individual terms is implied by this grouped convergence.

## The actual max-minus-mean table also diverges

For arbitrary relative determinant phase delta, the first Fourier coefficient of the centered pair overlap has magnitude |sin(pi a/7)sin(pi b/7)|/(pi² ab). If neither speed is divisible by seven, this is >=sin²(pi/7)/(pi² ab). The centered function has mean zero, so its positive maximum and the absolute negative minimum are each at least half this coefficient (integral absolute value <= twice either excursion). Thus the archive's nonnegative max-minus-mean table is bounded below by c/(ab) on the same positive-density residue bank. Its ordered-square sum is Omega(log² X), and every fixed-ratio wedge sum Omega(log X). The Bernoulli range bound <=1/(4ab) gives matching upper orders. This directly concerns Part C's nonnegative table, not just signed substitution at zero phase.

A usable replacement must preserve the actual resonance set or exploit cancellation, truncation with a justified weight, or an L² tail. For example sum of squared max deviations over a+b>H is O(1/H) by splitting at a>H/2 or b>H/2, and in a fixed ratio wedge it is O_K(1/H²). That is an absolutely summable square tail, not an absolute-sum or a bound for the specific physical local interval.

## Three fresh archived mechanisms

- [Signed-resonance conditional convergence](https://github.com/eliottcassidy2000/math/commit/8d9999211ad109d19f2c0bcb2575021652c84f7b) already warns about support-three harmonic absolute tails; here the table across *different reduced pairs* itself has a precise PZ-style absolute obstruction and signed residue cancellation.
- [Centered-spike wheel harmonic critical window](https://github.com/eliottcassidy2000/math/commit/14eeaf4f74ee9514612b9e58195f0046756ed6f1) keeps the endpoint multiplicity inside the harmonic weight. The present exact coefficient likewise needs all residue multiplicities, not a count of prime-7 exceptions.
- [Three-coin coprime residue rectangle](https://github.com/eliottcassidy2000/math/commit/6214560dc510fa8acde7a52b70d085a630b03a6c) turns a primitive lattice into a literal rectangle; the Mobius restriction here is the necessary analogue for enumerating genuine primitive relation directions.

Peer bridge: [Cauchy's signed triple-phase Bernoulli ledger](https://github.com/eliottcassidy2000/each-problem/commit/44f6b196d3818befb56e94fbfea3e0f20cd37679) retains the signed relation coefficients before phase summation. Pair residue cancellation is exact in the grouped wedge, but cancellation across actual local drifting patterns is not certified by averaging over the full primitive bank. This identifies the failure of the proposed finite-support argument, not a counterexample to Lonely Runner.
