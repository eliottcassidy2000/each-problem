# The 88 decimal narcissistic marks: exact 5/7 and ternary cube precision

2026-12-31 Cauchy. Source data [OEIS A005188 b-file](https://oeis.org/A005188/b005188.txt), 89 rows including zero. Checked all 88 positive entries against their decimal digit-power identities. This is analysis of the published census, not an independent completeness proof. Archive [radix census](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/research/narcissistic-count-census-and-marked-twin-offset.md) and [mod9 vortex signed carry](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/05-knowledge/results/mod9_vortex_solfeggio_marked_carry_20261208/README.md). Compare the [joint pentagon/heptagon controller and ternary stationary phase](https://github.com/eliottcassidy2000/each-problem/commit/b8f88d85331f1c65ba7c534eef1113a3b2fe781a).

## Exact digit cube phase, not a physical vortex claim

On the unit group modulo 315=9·5·7, cubing has kernel size 3·1·3=9. At 9 it preserves the sign and forgets the principal ternary digit (the vortex doubling cycle folds to ±1); at 5 it is bijective (unit group order4); at 7 it folds an order-three phase to ±1 (unit group order6). Those are three different actual local maps. For the 4096^u principal-unit lane in the joint inverse controller, cubing acts as u->3u in logarithmic coordinates. LTE gives one lost 3-adic precision digit for unit pairs on the same sign sheet: v3(x³-y³)=1+v3(x-y). This is a different map from the nondegenerate logarithmic affine chart, so its collapsed channel must not be silently used as an invertible stationarity observer.

For decimal digit powers with k>=2, d^k modulo315 is periodic in k with period12: at 9 nonunits vanish and units period6, at 5 units period4, at 7 units period6 (zero stays zero). The input reading uses decimal place weights; mod9 is the digit sum, mod5 the last digit, mod7 a six-position cycle. This is an exact finite marked residue sieve for all digit lengths, with no inference that it alone solves the full Armstrong fixed-point equation.

For literal 3-digit cubing, 900 candidates reduce to 8 under the combined mod315 sieve:

    153,199,370,371,407,433,504,694.

Lifting just one extra ternary digit to modulus945 leaves exactly 153,370,371,407, the four actual three-digit cube fixed points. That is finite arithmetic; it does not turn the full variable-length 88 catalog into a cubic equation.

## All 88 actual values, recovery clock

Use M_k=35·3^k. Count distinct residues of the 88 values, distinct residues of their **cubes** (not their digit cube sums), and distinct pairs (decimal length, cube residue).

| k | raw residues | cube residues | length-marked cubes |
|---:|---:|---:|---:|
|0|32|14|79|
|1|61|34|86|
|2|72|34|86|
|3|82|47|86|
|4|88|67|88|
|5|88|71|88|
|6|88|78|88|
|7|88|83|88|
|8|88|83|88|
|9|88|87|88|
|10|88|88|88|

So the **least ternary precision with 5 and 7 retained** separating all raw catalog values is four, modulus 2835=81·35. It also separates all 88 values after cubing if the digit-length mark is retained; without the mark the least precision is ten. At k=9 just one cube collision remains: 49388550606 and 121204998563613372405438066, common cube residue 433026. There are 28 entries prime to 315; the catalog includes substantial nonunit valuation branches, so one cannot price its unmarked cube compression solely from the unit kernel. These counts are exact finite observations, not an assertion of a distribution law.

An exact, independently checkable numerical echo: the cyclic regular pentagon tournament with steps {1,2} has H=15, and Paley7 with steps {1,2,4} has H=189. Their directed ordered sum (all edges from first component to second) has 15*189=2835 Hamiltonian paths because every Hamiltonian path must traverse first component then second. Thus the modulus that separates this 88-value catalog is literally a Hamilton count of a named 12-vertex tournament. There is no established bijection between those paths and the numeric catalog, nor a Chan-Pak or Collatz proof.

## Reproduction (exact integer Python)

Download the public OEIS b-file above as b005188.txt. The script checks every entry, the full phase table, the cube sieve and the matching Hamilton counts. Neither the b-file contents nor the older numerical coincidence are a proof of a uniform cutoff.

```python
from collections import defaultdict
A=[int(z.split()[1]) for z in open('b005188.txt') if z.strip() and not z.startswith('#')]
assert A[0]==0
A=A[1:]
assert len(A)==88 and all(x==sum(int(d)**len(str(x)) for d in str(x)) for x in A)
for k in range(11):
    M=35*3**k
    print(k,len({x%M for x in A}),len({pow(x,3,M) for x in A}),
          len({(len(str(x)),pow(x,3,M)) for x in A}))
for M in [315,945]:
    print(M,[x for x in range(100,1000) if (x-sum(int(d)**3 for d in str(x)))%M==0])
def H(p,steps):
    dp=[[0]*p for _ in range(1<<p)]
    for i in range(p): dp[1<<i][i]=1
    for m in range(1<<p):
        for i in range(p):
            for j in range(p):
                if not m>>j&1 and (j-i)%p in steps:
                    dp[m|1<<j][j]+=dp[m][i]
    return sum(dp[-1])
assert (H(5,{1,2}),H(7,{1,2,4}))==(15,189)
```
