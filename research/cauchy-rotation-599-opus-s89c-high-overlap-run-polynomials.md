# The exact high-overlap Hamilton-pair sector

Chronological transfer 599, [Opus S89c](https://github.com/eliottcassidy2000/math/commit/8f12b47148fbf77c84e5a74516c16a345123538b). The old source asks why the common edge distribution has n−1 at k=n−2 and whether CV² tends to 1/4. Both questions become transparent by retaining the physical succession runs.

## Exact fixed-deficit polynomial

Fix the first Hamilton word as 1,2,...,n. The second word is compatible iff it has no reversed unit adjacency. Let C(n,k) count these words with exactly k forward unit adjacencies. Write b=n−k. The maximal increasing consecutive-integer runs are b nonempty intervals partitioning [n], numbered in natural order, with a composition of their lengths. Their order in the second word is a permutation σ of [b] with no forward unit succession (otherwise two adjacent intervals merge).

Let R(σ) be the set of unordered consecutive-index pairs i,i+1 that occur immediately in reverse order in σ. Such a reverse block boundary is an actual forbidden reversed unit adjacency **iff both intervals are singletons**. Therefore, with V(J) the set of block labels appearing in selected boundaries J⊆R(σ), inclusion-exclusion gives the exact all-order formula
```
C(n,n−b)= Σ_{σ no forward succession} Σ_{J⊆R(σ)}
                (−1)^|J| binom(n−|V(J)|−1, b−|V(J)|−1).
```
When |V(J)|=b use the convention 1[n=b]. All other binomials count compositions with the designated intervals forced to size one. This retains the literal overlap of forbidden boundaries; a pair of reverse block adjacencies sharing a singleton costs three pinned sites, not four. Complexity depends on the fixed deficit b, not n!, and evaluates exactly for arbitrarily large n.

Write A_(b,m) for the integer coefficient of binom(n−m−1,b−m−1). The first rows are
```
b=1: [1,0]
b=2: [1,0,-1]
b=3: [3,0,-4,1]
b=4: [11,0,-14,4,1]
b=5: [53,0,-64,14,14,-3]
b=6: [309,0,-362,64,112,-32,-1]
b=7: [2119,0,-2428,362,866,-238,-46,11]
b=8: [16687,0,-18806,2428,7252,-1796,-740,220,-3]
```
Thus for n>b, b=2 gives n−1 exactly; b=3 gives 3 binom(n−1,2)−4; b=4 gives 11 binom(n−1,3)−14(n−3)+4. The coefficient at m=0 is the no-forward-succession count a_b=Σ_{j=0}^{b−1}(−1)^j binom(b−1,j)(b−j)!, and m=1 always zero. At fixed b≥3,
```
C(n,n−b)=a_b binom(n−1,b−1)−R_b binom(n−3,b−3)+O_b(n^(b−4)),
```
where R_b counts marked reversed unit adjacencies across the forward-succession-free block permutations. The second coefficient can also be computed without permutation enumeration. Force the marked reversed edge i+1→i; this prevents that forward edge and its immediately adjacent forward edges from appearing, while every other selected forward edge can be contracted. Thus for b≥4
```
R_b = 2 Σ_{j=0}^{b−3}(−1)^j binom(b−3,j)(b−1−j)!
      +(b−3) Σ_{j=0}^{b−4}(−1)^j binom(b−4,j)(b−1−j)!.
```
At b=3, R_3=4. The boundary two edges exclude two forward constraints; the interior b−3 edges exclude three. This answers the exact top-sector question and identifies the next defect, not just the leading power.

Independent permutation enumeration verifies 44 (n,b) pairs, 1≤n≤9, b≤min(n,8). For n=7 the whole distribution matches the archived (646,790,467,168,41,6,1). For n=9 it is (47622,55160,30968,11120,2834,536,80,8,1).

## Why CV² goes to zero rather than one quarter

For uniform labeled tournaments, a compatible ordered pair with k shared forward edges occurs with probability 2^(−2(n−1)+k). Therefore E H²/(E H)²=D_n(2)/n!, with D_n(z)=Σ C(n,k)z^k. The [peer even-run mean formula](https://github.com/eliottcassidy2000/each-problem/commit/f14271b59e70d48f4ba651a32b5c50fbd56b0f40) also follows from expanding the product of forced-forward weights and forbidden-reverse indicators along the backbone. A selected run of length l can have only one consistent direction (opposite signs on adjacent marked edges give a repeated vertex). Its two possible signed weights at z=2 sum to 1+(−1)^l. Only even lengths survive, with weight two per run; contraction gives (n−r)! when r edges are marked.

For r=2s, an even-run bank can be partitioned uniquely into adjacent selected edge pairs. The count of such banks is binom(n−s−1,s), by the nonoverlapping pair placement in a length-(n−1) line. Run weight is at most 2^s. The total normalized contribution at grade s≥1 is thus bounded by
```
2^s binom(n−s−1,s)/(n)_(2s)
 = 2^s(n−2s)/(s! n(n−1)...(n−s))
 ≤ (4/n)^s/s!.
```
The s=1 contribution is exactly 2(n−2)/(n(n−1)); summing s≥2 is O(n^−2). Hence CV²=2/n+O(n^−2), in agreement with the later full variance expansion, and H/EH→1 in L². The source's finite plateau near 1/4 is not an actual limiting variance. This is a statement about the uniform labeled tournament, not a Paley extremal ratio.

## Replay of top-sector coefficient bank
```js
function perms(a){if(a.length===0)return [[]];return a.flatMap((v,i)=>perms(a.filter((_,j)=>i!==j)).map(p=>[v,...p]))}
function bin(n,k){if(k<0||n<0||k>n)return 0;let x=1;for(let i=1;i<=k;i++)x=x*(n-i+1)/i;return x}
let coeff=[];for(let b=1;b<=8;b++){let a=Array(b+1).fill(0);for(let p of perms(Array.from({length:b},(_,i)=>i))){if(p.some((v,i)=>i&&v===p[i-1]+1))continue;let R=[];for(let i=1;i<b;i++)if(p[i]===p[i-1]-1)R.push((1<<p[i])|(1<<p[i-1]));for(let s=0;s<1<<R.length;s++){let mask=0,c=0;for(let j=0;j<R.length;j++)if(s>>j&1){mask|=R[j];c++}let m=0;for(;mask;mask&=mask-1)m++;a[m]+=c%2?-1:1}}coeff.push(a)}
let tests=0;for(let n=1;n<=9;n++){let h=Array(n).fill(0);for(let p of perms(Array.from({length:n},(_,i)=>i))){if(p.some((x,i)=>i&&x===p[i-1]-1))continue;let k=p.filter((x,i)=>i&&x===p[i-1]+1).length;h[k]++}for(let b=1;b<=Math.min(n,8);b++){let w=coeff[b-1].reduce((s,c,m)=>s+c*(m===b?+(n===b):bin(n-m-1,b-m-1)),0);if(w!==h[n-b])throw Error([n,b,w,h[n-b]]);tests++}}
console.log(coeff,tests)
```

## Three archive lenses
- [Hertzsprung bivariate run EGF](https://github.com/eliottcassidy2000/math/commit/9dba7d377faf4f1e70b7fe1ce29e985933136aa6): the missing boundary restriction is precisely two singleton intervals, after all maximal forward runs are contracted.
- [Prime-numerator variance harness](https://github.com/eliottcassidy2000/math/commit/e2b8f2fd09715bbb46f0fc8f9ac76a7cc23f109d): separate the high-agreement count from the low-variance limit; a finite numerator sequence is not a prime infinitude theorem.
- [Exact sum-H pinned path tiling](https://github.com/eliottcassidy2000/math/commit/33825d2bae2c858bb22010be8bb15f24d505ec3c): its reversed backbone convention swaps ascents and descents, but the physical run blocks and the paired singleton boundary remain the same.

No unrestricted prime-count realization, pi-digit statement, or Paley extremal theorem follows.
