# S89c transfer: joint forward/backward succession law and finite Poisson correction

2027-01-01, Shannon. Read actual [S89c handoff](https://github.com/eliottcassidy2000/math/commit/8f12b47148fbf77c84e5a74516c16a345123538b), complete [pi_a000255_89c.py](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/04-computation/pi_a000255_89c.py) and [pi_pgf_moments_89c.py](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/04-computation/pi_pgf_moments_89c.py). The source's compatibility count is correct, while its proposed CV² limit 1/4 is false (the previously established Walsh variance asymptotic is 2/n). The new result retains both kinds of unit successions jointly and supplies a conditional finite-size law.

Fix the reference ordering (1,...,n), let F,R be counts of forward and reverse reference adjacencies in an independent uniform permutation. Define Q_n(x,y)=E[x^F y^R], a=x−1,b=y−1,t=a+b,g_j=a^j+b^j. Exact formula:
```
Q_n(x,y) = sum_{S⊆{1,...,n−1}} [(n−|S|)!/n!] product_{runs C of S} g_|C|.
```
Expand the product over edges using x^indicator=1+a·indicator, y similarly. On a selected reference run, all adjacent constraints must agree in direction because otherwise the permutation would have two predecessors or two successors at an interior site. Each compatible directed run contracts to one ordered block, leaving (n−s)! permutations. Hence the formula for both indeterminates, not just the weighted specialization.

Uniformly for x,y in every fixed compact complex disk,
```
Q_n(x,y)=exp(t) [1 + (g2-t²-t)/n
 + (t⁴/2+2t³+t²−g2(t²+3t+1)+g3+g2²/2)/n² + O(n^(-3))].
```
Thus F,R converge jointly to independent Poisson(1), but their first correction is exactly −2ab−a−b. In particular covariance(F,R)=−2/n+O(n^-2), and each mean is exactly (n−1)/n.

Proof of expansion: a selected bank of s edges and j nonempty runs has binom(n−s,j) position choices for each fixed ordered composition of s into j parts. At j=s the normalized weight of all singleton runs is
(1/s!) prod_{i=0}^{s−1}(n−s−i)/(n−i)
= (1/s!)[1−s²/n+s²(s−1)²/(2n²)+O(poly(s)/n³)].
The exponential sum gives −(t²+t) first correction, then t⁴/2+2t³+t². One length-two run (j=s−1) contributes g2 t^(s−2)/(s−2)! times [1/n−(s−1)²/n²+O(poly(s)/n³)]; the next coefficient is −g2(t²+3t+1). At j=s−2, either a length-three run or two length-two runs occur, giving g3+g2²/2. For rigorous uniform remainder, bound each s term by (2M)^s/s! with M=max(1,|a|,|b|), since binom(n−1,s)(n−s)!/n!<=1/s!. Discard s>ceil(log n) with superpolynomially small tail. In remaining terms, run deficit h=s−j>=3 contributes total bounded by O((2M)^s/s! * (s²/n)^3 exp(s²/n)), using binom(s−1,h)/(s−h)! <= s^(2h)/(s! h!) and binom(n−s,j)(n−s)!/n!<=n^(-h)exp(O(s²/n))/j!. The lower-defect Taylor remainders are likewise summable polynomial multiples of (2M)^s/s!. This gives the stated compact-uniform error (and differentiation by Cauchy).

## Conditional common-edge law
Compatibility is R=0. Set y=0, a=x−1. The expansion simplifies to
Q_n(x,0)=e^(x−2)[1+x/n+(a−a²)/n²+O(n^-3)].
Thus
```
E[x^F | R=0]=exp(x−1)[1+(x−1)/n−(x−1)²/n²+O(n^-3)].
```
Compatibility rate e^-1(1+1/n) to this precision. Conditioning on compatible pairs loses the reverse count but adds the exact finite corrections to the Poisson common-edge law. Moreover size-bias by 2^F models two actual planted Hamilton paths; its common-edge PGF is Q_n(2x,0)/Q_n(2,0), i.e. exp(2(x−1))[1+2(x−1)/n + (−6(x−1)−4(x−1)²)/n²+O(n^-3)]. This yields the planted Poisson(2) limit with explicit first two corrections.

Uniform random tournament H has E H²/(E H)²=Q_n(2,0), since each pair with F common edges and no reverse edges has probability 2^[-2(n−1)+F]. Substitution a=1,b=−1 gives Q=1+2/n+0/n²+O(n^-3). The source's finite values through 7 are correct; n=8 CV²=131/560<1/4, n=9 1097/5184, n=10 3121/16200. No conjectural limiting gamma or lognormal fit is needed. This is consistent with earlier Walsh analyses, but proves the stronger two-variable conditional correction.

## Exact replay
For n=2,...,9 enumerate permutations once, retaining their (F,R) histogram. Check both generating-polynomial evaluations for all x,y in {-1,0,1,2,3}; all 200 integer comparisons pass.
```js
let facts=[1n];for(let i=1;i<=14;i++)facts.push(facts.at(-1)*BigInt(i));
let checks=0;for(let n=2;n<=9;n++){let hist=Array.from({length:n},()=>Array(n).fill(0n));function rec(m,last,f,b){if(m===(1<<n)-1){hist[f][b]++;return}for(let i=0;i<n;i++)if(!(m>>i&1))rec(m|1<<i,i,f+(last>=0&&i===last+1?1:0),b+(last>=0&&i===last-1?1:0))}rec(0,-1,0,0);
for(let x of [-1n,0n,1n,2n,3n])for(let y of [-1n,0n,1n,2n,3n]){let got=0n;for(let i=0;i<n;i++)for(let j=0;j<n;j++)got+=hist[i][j]*x**BigInt(i)*y**BigInt(j);let exp=0n;for(let S=0;S<1<<(n-1);S++){let k=0,r=0,w=1n;for(let i=0;i<n;i++){if(i<n-1&&S>>i&1){k++;r++}else if(r){w*=(x-1n)**BigInt(r)+(y-1n)**BigInt(r);r=0}}exp+=facts[n-k]*w}if(got!==exp)throw Error("bad");checks++}}if(checks!==200)throw Error("count");
```
No general independence (P5) or Hamilton extremality is inferred from these two random orderings.
