# Nonunit-tail filtration of A000568: all arities and sharp prime-sum onset

Corpus pass 73 (frozen chunk 76, lines 28545–28938; also read overlapping chunk 75, lines 28130–28544). The adjacent discussion treats the first available bit of each odd-cycle Burnside sector and its Poisson smoothing, then the marked binary/ternary square-shell sieve. We strengthen the sector theorem by resolving every number of nonunit cycles, both parities. The new leading bit is exactly a coprime tuple census with a sharp first nonzero order given by a sum of distinct odd primes.

## Definitions and theorem

Let U(n)=A000568(n)/2^floor(n/2). Fix 1≤k≤n of the same parity as n; a Burnside profile is a multiset of k positive odd integers a_i summing to n. Let T_(k,r)(n) be the portion of the normalized Burnside sum whose profiles have at least r nonunit parts, 1≤r≤k. Put

    B_k = (k(k−2)+(k mod 2))/2,
    E_(k,r) = B_k − v2((k−r)!),
    q = r + ((k−r) mod 2).

All statements are in the 2-adic integers (odd denominators invertible). Then:
1. Every term of T_(k,r) has valuation ≥ E_(k,r).
2. T_(k,r)/2^E_(k,r) modulo 2 is precisely the parity of the following unordered distinct pairwise-coprime odd q-tuples of sum n−k+q: when q=r, all entries >1; when q=r+1, entries ≥1 (at most one 1).
3. In particular its first nonzero coefficient in the n direction occurs exactly at
       n_0(k,r)=k−r+Σ_(i=1)^r p_i,
   where p_i is the i-th odd prime. At n_0 the valuation of the full tail is precisely E_(k,r). For every smaller n of the correct parity the indicated bit vanishes. This is a first-bit statement: nonzero higher-valuation terms can appear earlier.
4. For odd k≥3 and n>k, after subtracting the explicit one-nonunit profile 2^B_k/[(k−1)!(n−k+1)], the first potentially nonzero residual is exactly at bit B_k−v2((k−2)!), i.e. v2(k−1) bits above the leading sector; there it reads the full shifted coprime triple tape. This removes the earlier restriction to residue classes k mod 4 or 8.

## Proof

Only permutations with odd cycles fix tournaments. Their arc-orbit count is (n−k)/2+Σ_(i<j)gcd(a_i,a_j). Divide the fixed-board count by the profile centralizer and by 2^floor(n/2). For a profile with j nonunit parts, multiplicity m_l of length l, and G=Σ_(i<h)(gcd(a_i,a_h)−1), its valuation is

    B_k−v2((k−j)!)+G−Σ_(l>1)v2(m_l!).

The contribution from equal nonunit lengths alone to G is at least Σ_(l>1) 2 binom(m_l,2). For every m≥2, m(m−1)>v2(m!), since v2(m!)≤m−1. Thus G−Σ_(l>1)v2(m_l!)≥0, and equality holds exactly when the nonunit lengths are pairwise coprime (which forces them distinct). This is the key distinction: a repeated nonunit can never buy back its full gcd cost with its factorial rebate.

For j≥r, monotonicity of v2(s!) proves the lower bound. Equality requires both the coprime condition and v2((k−j)!)=v2((k−r)!). If k−r is even, the only possible j is r; if k−r is odd, j can be r or r+1 because a single odd factor costs zero but the next positive even factor costs at least one. There are no further cases. Each equality term has odd unit after division by 2^E, hence counts as 1 mod 2. In the two-case plateau append one 1 to a j=r tuple, or retain the j=r+1 tuple unchanged. Adding back the omitted ones gives exactly the required q-tuple sum, and the operation is bijective.

For the onset: distinct pairwise-coprime odd nonunits have distinct prime divisors. Choose one prime divisor of each; each selected prime is at most its part, and the sum of any r distinct odd primes is at least the sum of the first r. Equality is unique and requires every nonunit to be one of those first r primes. For j>r the excess cost in n compared to k is Σ(a_i−1), which increases strictly in the minimal possible j. Consequently the j=r profile with the first r odd primes uniquely supplies the first bit at n_0. For odd k take r=2: q=3, n−k+3 is the marked sum, and v2((k−1)!)-v2((k−2)!)=v2(k−1), proving the fourth assertion.

## Sharp examples and the real smoothing boundary

For odd k, the leading sector arrives at B_k−v2((k−1)!) with n≥k. The r=2 tail first reads at n=k+6, with nonunit parts 3,5; a repeated 3,3 occurs at lower n but has a strictly higher valuation. At k=5 the leading bit is 5, the coprime-triple tail bit is 7 (first n=11), the r=4 tail bit is 8 (first n=27, from 3+5+7+11+1). At k=9 the leading bit is 25, triple tail bit is 28 (first n=15), and r=4 tail bit is 29 (first n=31). The numbers 5,7,11,27,28,31 are structural in this map, not evidence about Fermat primality or Pollock.

Let b_(k,r)(n) be the bit described above, for n≥max(2,k) of the correct parity, zero elsewhere. For x>0 the exponential two-pointed smoothing e^(−x)Σ b_(k,r)(n)x^(n−2)/(n−2)! is ≤Pr(Poisson(x)≥max(0,n_0−2), N≡k mod2). The support threshold is exact; a signed sine background or an evaluation at pi does not establish an arithmetic identity. This refines the earlier arity-only tail by keeping the number of nonunit slots.

## Exact replay

Enumerated 176,944 odd partitions over orders 1 through 65; checked 1,145,759 tail/profile pairs and 249 first-onset instances. The following standalone JavaScript reproduces the arithmetic (replace the host-specific final text() with console.log()).

```js
function v2(n){let z=0;while(n>0&&n%2===0){z++;n/=2}return z}
function vf(n){let z=0;while(n){n=Math.floor(n/2);z+=n}return z}
function gcd(a,b){while(b)[a,b]=[b,a%b];return a}
function* parts(n,k,a=[]){if(!n){yield a;return}for(let u=k;u<=n;u+=2)yield*parts(n-u,u,[...a,u])}
let profiles=0,checks=0,first=0;const p=[3,5,7,11,13,17,19,23,29,31,37,41,43,47];
for(let n=1;n<=65;n++){
 const sums=new Map();
 for(const a of parts(n,1)){profiles++;let k=a.length,r=a.filter(x=>x>1).length,base=(k*(k-2)+(n%2))/2,g=0,m=new Map();
 for(let i=0;i<k;i++){m.set(a[i],(m.get(a[i])||0)+1);for(let j=0;j<i;j++)g+=gcd(a[i],a[j])-1}
 let val=base+g-[...m.values()].reduce((s,x)=>s+vf(x),0);
 if(r){let E=base-vf(k-r),cp=g===0;if(val<E||((val===E)!==cp))throw Error("profile "+a)}
 for(let q=1;q<=r;q++){let E=base-vf(k-q);let eq=g===0&&vf(k-r)===vf(k-q);if((val===E)!==eq||val<E)throw Error("tail");let key=k+","+q;let ob=sums.get(key)||[0,0];ob[0]^=+(val===E);ob[1]^=+(eq);sums.set(key,ob);checks++}
 }
 for(let k=1;k<=n;k++)if(k%2===n%2)for(let r=1;r<=Math.min(k,p.length);r++){let onset=k-r+p.slice(0,r).reduce((s,x)=>s+x,0),s=sums.get(k+","+r)||[0,0];if(s[0]!==s[1]||n<onset&&s[0]||n===onset&&s[0]!==1)throw Error("onset "+[n,k,r,onset,s]);if(n===onset)first++}
}
text({profiles,checks,first})
```

## Archive, peer, and next obligation

- [Hadamard's third normalized bit and divisor-only even reader](https://github.com/eliottcassidy2000/math/blob/a06d2db0dcc8cca2991dedb2b3e5fd449a445210/research/hadamard-a000568-third-normalized-bit-coprime-triples.md) uses coprime triangles rather than prime triangles; the tail theorem identifies exactly where that coprimality register is read at every odd arity.
- [Riemann's sixth-bit signed K4 and first repeated three-loop](https://github.com/eliottcassidy2000/math/blob/a06d2db0dcc8cca2991dedb2b3e5fd449a445210/research/riemann-a000568-sixth-bit-signed-k4-and-first-three-loop.md) distinguishes a repeated-3 excess from a factorial rebate. The present proof prices all multiplicities at every arity.
- [Ramanujan's Witt simultaneous sector strict ceiling](https://github.com/eliottcassidy2000/math/blob/a06d2db0dcc8cca2991dedb2b3e5fd449a445210/research/ramanujan-witt-depth-three-common-sector-strict-ceiling.md), via [atlas A05](https://github.com/eliottcassidy2000/abstract-structures/blob/main/atlas/2026-12-12-shannon-marked-reads-and-common-witnesses.md), supplies a related filtered-chart principle: separate unavoidable valuation from an excess and retain equality charts. Here equality depends on actual pairwise gcd, not solely on the histogram of parts.
- [Peer exact shifted triple sector](https://github.com/eliottcassidy2000/each-problem/commit/6f67ba3b93f848f44a378229066d22ca0c03c1ab) proves the first two/three bits for odd k. This is a strict generalization to every tail and both parities. [Peer marked 24-state triangle action](https://github.com/eliottcassidy2000/each-problem/commit/62ddc2a69a039245a7de2e88608f4652645c6dee) separates a central bit from an order-three action; the factorial plateau here instead identifies a genuine optional unit slot. Neither identifies a marked action with an unmarked Burnside coefficient.

Next target: finite-prime wheel error for the new q-tuple tails. At q=3 our previous [exact wheel period](https://github.com/eliottcassidy2000/each-problem/commit/44d62100f125fb2af5623274b1b87230cf8f60f3) gives the first omitted-prime defect. For larger q, the two colliding multiples must leave enough distinct compatible nonunit slots, so the onset is not just 4p+1. This is an exact filtration of the normalized class count; it does not prove the full parity tape nonperiodic, Legendre, Collatz, Schanuel, or Chan–Pak.
