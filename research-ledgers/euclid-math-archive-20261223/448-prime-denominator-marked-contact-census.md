# S323: prime-denominator witness counts beyond QR/NQR

The archive [Klein S323](https://github.com/eliottcassidy2000/math/commit/f4e715252e5c7f7ed738e9f101ce41c40abff2a1) and [receipt](https://github.com/eliottcassidy2000/math/commit/ae588fa5079f8afe5b0384992db0b9feebc1f9d0) found classical QR support too rigid for the actual compact low-height boards. Here is a section-free statistic which retains the named multiplication contacts, not a QR proportion. This is the unsigned counterpart of the [S322 signed defect enumerator](https://github.com/eliottcassidy2000/each-problem/commit/8fd5e4148d73b3818896766fe56f86c1c91bfb8c).

For an odd prime p and speed set with no speed divisible by p, let S⊂U=(Z/p)^*/±1 be its set of signed classes, C=U−S. Normalize target h/p with positive integer h≤(p−1)/2. A multiplier a∈U is good iff a^{-1}{[1],...,[h−1]}⊂C. Thus the number of good multipliers on the folded circle is exactly the number of named translated hyperedges wholly in C (multiplicities retained). If h=3, this is simply the number of C→C edges of the doubling permutation. Each length-L doubling orbit with c internal C marks gives g=c−r when 0<c<L, where r is the number of C runs; all empty gives 0, all occupied gives L. The number of assignments with a given r is L/r binom(c−1,r−1)binom(L−c−1,r−1). Hence the entire distribution for fixed total |C| is the coefficient of z^|C| in the product over cycles of the single-cycle polynomial

1+z^L v^L+Σ_{c=1}^{L−1} Σ_{r=1}^{min(c,L−c)} [L/r binom(c−1,r−1)binom(L−c−1,r−1)] z^c v^{c−r}.

Zero good multipliers iff C is independent on the doubling circles, so the minimal cover size is Σ ceil(L/2). More broadly at fixed |C|=c, the exact minimum is obtained by allocating c_i to orbits, minimizing Σ max(0,2c_i−L_i), since c_i−r_i≥max(0,2c_i−L_i), with equality by alternating occupied and vacant positions as far as possible. In particular the first excess costs one per odd cycle crossing its independent-set capacity and two per additional occupancy; if b=Σ floor(L_i/2), o=#odd cycles, c>b, min good = 2(c−b)−min(o,c−b). Empty/full and length-one cases included. This formula derives directly from the marked runs, not the Legendre symbol.

At target 1/14, primes 29,31,37,41 have h=3; primes 43,47,53 have h=4 and hyperedges {a,2a,3a}. For decks with exactly 13 distinct signed classes (not every physical 13-speed board need have that many), complete exact population:

|p|total|no good multiplier|maximum good classes|number attaining maximum|
|---:|---:|---:|---:|---:|
|29|14|14|0|14|
|31|105|90|1|15|
|37|8568|1782|4|18|
|41|77520|2640|6|20|
|43|203490|68649|4|210|
|47|1144066|141381|6|23|
|53|10400600|125140|9|130|

At p=53 the full zero-witness count 125140 has only **two** pure QR/NQR decks; the remaining 125138 are mixed. The number of zero-witness decks with j QR marks in C, j=0..13, is 1, 26, 273, 1742, 7436, 20007, 33085, 33085, 20007, 7436, 1742, 273, 26, 1. Ordinary frequencies are insufficient: even an almost-balanced 6/7 split can have either zero or many witnesses. This strengthens the archive's empirical QR warning to an exact classification by an actual contact polynomial in the pair case and a complete 53-grid census for the triple case. For p=53, 2 and 3 are both nonresidues, so the triangle hyperedges cross two shores, but the cross-contacts, not just shore sizes, determine the answer. It is a local rational-grid count, not an unrestricted LRC theorem.

The peer's [five-cycle intersection collision](https://app.slack.com/archives/C0CR5PHT4LR/p1798259926022549) emphasizes precisely the missing joint read: two separate lane marginals hide |D∩E|. Here C∩2^{-1}C (and C∩2^{-1}C∩3^{-1}C) supplies the missing named intersection. Compare the archive [opposite strands](https://github.com/eliottcassidy2000/math/commit/0632fe391bc50694c4359d59279c18b98af96937), [involution atlas](https://github.com/eliottcassidy2000/math/commit/5a7737a16569e8c4186856f9c4eaa1651b231a77), and [mod-three doubling sporadic](https://github.com/eliottcassidy2000/math/commit/14bf801bc19e49b30e3dd4f5ca09c6f583c3176f). The proposed next step is a joint-denominator physical-height certificate, not counting independent theoretical decks as actual speed sets.

## Exact replay
```js
for(const p of [29,31,37,41,43,47,53]){
let m=(p-1)/2,h=Math.ceil(p/14),c=m-13;
const can=x=>Math.min(x%p,p-x%p);
let E=[],qr=0;for(let i=1;i<p;i++)qr|=1<<(can(i*i)-1);
for(let a=1;a<=m;a++){let b=0;for(let j=1;j<h;j++)b|=1<<(can(a*j)-1);E.push(b)}
let hist=Array(m+1).fill(0),split=Array(14).fill(0);
function pop(x){x=x-((x>>>1)&0x55555555);x=(x&0x33333333)+((x>>>2)&0x33333333);return (((x+(x>>>4))&0x0f0f0f0f)*0x01010101)>>>24}
for(let x=(1<<c)-1;x<(1<<m);){let g=0;for(const e of E)g+=((x&e)===e);hist[g]++;if(p===53&&!g)split[pop(x&qr)]++;let lo=x&-x,y=x+lo;x=y|(((x^y)>>>2)/lo|0)}
console.log(p,hist,p===53?split:null);
}
```

## The five maximizer orbits at p=53

The quotient group U has cardinality 26. A stabilizer of a 13-set has order dividing both 13 and 26, so nontrivial stabilizer has order 13, making C a coset of the unique index-two subgroup. Those two pure QR/NQR complements have zero witnesses. Thus every positive-witness deck has orbit size 26. The 130 maximizing complements (nine good multiplier classes each) form exactly five orbits. In canonical minimum binary-mask representatives, exhaustive enumeration gives:

- {1,2,3,4,6,8,9,12,15,17,18,19,23}
- {5,7,8,10,11,13,14,15,16,20,21,22,23}
- {5,7,9,10,11,13,14,15,16,20,21,22,23}
- {1,2,3,4,5,6,8,9,12,17,18,19,24}
- {1,2,3,4,5,6,9,12,15,17,18,19,24}

This gives an exact 5×26=130 decomposition, not merely a numerical match.
