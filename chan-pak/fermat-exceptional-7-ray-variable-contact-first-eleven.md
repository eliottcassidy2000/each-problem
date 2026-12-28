# Variable-contact compiler reaches every first eleven exceptional positive Collatz inverse targets

## Exact claim

Let x_k=(7·4^k−1)/3, k>=1. Because 3x_k+1=7·4^k, the ordinary accelerated odd Collatz map sends x_k to the forbidden Chan–Pak value 7 with exact valuation 2k. The next ordinary step is T(7)=11. This is the exceptional inverse ray in [the conditional equivalence](https://app.slack.com/archives/C0CR5PHT4LR/p1798476894947219). We construct actual tournament Hamilton-path counts equal to **all x_k for 1<=k<=11**, including the five proved one-apex failures 149,597,9557,152917,2446677. In particular 9786709 is reached using only 18 vertices.

The words below take the chain in increasing order and bit a=1 means X beats the named site. For two apices orient X→Y and encode a,b by digit 2a+b. One-apex words contain only binary a. No periodicity or fixed module architecture is imposed.

| k | target | apex count | vertices | literal word |
|--:|--:|--:|--:|--|
|1|9|1|5|`1000`|
|2|37|1|7|`101100`|
|3|149|2|8|`212302`|
|4|597|2|10|`20210221`|
|5|2389|1|13|`101111101100`|
|6|9557|2|12|`1130231212`|
|7|38229|1|17|`1010001000101000`|
|8|152917|2|15|`2131220131232`|
|9|611669|1|22|`100010010010100101110`|
|10|2446677|2|19|`10121112213223330`|
|11|9786709|2|18|`2213113223302030`|

Independent literal subset DP over the complete oriented graph verifies every two-apex witness listed (all six, maximum 19 vertices). Independently, the one-apex six-state assignment DP verifies the other five. The exact one-apex formula 1+sum_{i<j}w_i(1-w_j)(2^(j-i-1)+1[j=i+1]) also gives those values. All positive counts are actual, not congruences.

## Variable word search and proof certificate

We use the [18-state-per-apex-order compiler](https://github.com/eliottcassidy2000/each-problem/commit/ae7ed50960c26ac2a07379e85744d2f2ed3f125e) and [Littlewood's 230519 extension and triangular spectrum](https://github.com/eliottcassidy2000/each-problem/blob/08c6e69064392e6741eea972d823973b52a16f70/chan-pak/littlewood-two-apex-pumping-spectrum-and-230519-cover.md). For a current word retain the prefix state P_j and backward acceptance covector Q_j. Replacing its j-th symbol by s gives exactly P_j T_s Q_(j+1), requiring only 36-state multiplication rather than new exponential subset count. Thus search local single-port replacements by absolute target error, restarting from other words; the optimization is heuristic but the resulting certificates are deterministic.

Here is a self-contained independent verification of the listed six two-apex boards, using the literal graph rather than the heuristic:
```js
const words={"3":"212302","4":"20210221","6":"1130231212","8":"2131220131232","10":"10121112213223330","11":"2213113223302030"};
for(const [k,w] of Object.entries(words)) {
 const m=w.length,n=m+2,X=m,Y=m+1,A=new Uint32Array(n);
 for(let i=0;i<m;i++){
  for(let j=i+1;j<m;j++)A[i]|=1<<j;
  const s=+w[i];
  if(s&2)A[X]|=1<<i;else A[i]|=1<<X;
  if(s&1)A[Y]|=1<<i;else A[i]|=1<<Y;
 }
 A[X]|=1<<Y;
 const dp=new Float64Array((1<<n)*n);
 for(let i=0;i<n;i++)dp[(1<<i)*n+i]=1;
 for(let S=1;S<(1<<n);S++)for(let i=0;i<n;i++){
  let c=dp[S*n+i]; if(!c)continue;
  let r=A[i]&~S;
  while(r){const b=r&-r;r-=b;dp[(S|b)*n+31-Math.clz32(b)]+=c;}
 }
 let H=0;for(let i=0;i<n;i++)H+=dp[((1<<n)-1)*n+i];
 if(H!==(7*4**(+k)-1)/3)throw Error(k);
 console.log(k,H);
}
```
All counts are small enough for exact integer arithmetic (every subboard path count bounded by 2×3^17, apart from apex-only subboards with smaller bounds).

The all-order fixed-period obstruction and fixed-quotient homogeneous module obstruction are genuinely complementary: the construction here picks different words, not an eventual periodic block. The next unverified rung is k=12 (39146837; no exhaustion attempted or asserted). These results do not yield the one uniform inverse compiler required for Chan–Pak. Likewise T(x_k) hitting a forbidden value and then an attained 11 does not prove convergence of arbitrary odd integers. Under the conditional first-hit equivalence, these six certificates pay exact exceptional edges but leave infinitely many others.

## Parallel archived extensions
S7012 shows the genuine complementary signed ray x_k+y_k=4^(k+1), y_k=(5*4^k+1)/3, and the separate affine fixed-point deck. S7013 identifies the exact dyadic-vs-projective discrepancy depth. S7014 obtains an all-mark trace product and sharp concavity bound. S7015 counts labeled simultaneous anti-automorphism tournaments precisely. S7016 removes every odd modulus resonance with two fixed five-site reader pairs, still not absolute count coverage.

Three archival lenses: [absolute increment vs pair-only majorant](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L16991-L16999) (a bound on the pair statistic cannot replace the third register); [rooted/incident-word extension](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L45931-L45939) (named orientation retained); [fiber-PGF sidecars](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L71331-L71339) (future continuation and literal state must not be collapsed). 
