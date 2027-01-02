# Exact eventual prime-denominator obstruction for the AP/Goddyn-Wong core

Transfer 2534, actual 2270/raw 2273, [KPS S35 reflection](https://github.com/eliottcassidy2000/math/commit/f3991f9e5e082066ec54069b0675b1117e46f662). Actual source diff read: the absolute denominator shortcut is false. Transfer [2512](https://github.com/eliottcassidy2000/each-problem/commit/f92b97f77ade097c9f404fce2b7e179741b62625) proved logarithmic prime-denominator aperture via a finite small-residue bank. Here the bank is evaluated exactly for the core in the original construction, reducing 313 residues to five.

Let C={1,2,...,11,13}, let w be an arbitrary positive integer, and use threshold 1/14. For every prime D>2520,

**there is NO safe time a/D for C union {w} iff w≡0,±12,±24 (mod D).**

This includes the two genuine tight extensions (AP and Goddyn-Wong) as the only nonzero obstruction classes at all sufficiently large prime denominators. It is a statement on a fixed core and prime grids, not a classification of all extremal sets and not an absolute denominator bound.

## Proof

The exact strict-safe core set is the disjoint union of the four intervals

(15/182,13/154), (29/70,41/98), (57/98,41/70), (141/154,167/182).

To verify this, partition the period at all t=(14j±1)/(14c), c in C. Every linear-distance inequality has constant truth in each open cell, so the literal midpoint test is exact. The rational replay below gives precisely these four intervals.

First, if all prime-grid samples in the core fail w, the same holds in I=(90/1092,92/1092) contained in the first strict-safe interval. Its length is 1/546. For D>=2184 the consecutive integer sample block contains L points with L-1>=D/1092. Each centered residue wa mod D then lies strictly in the bad arc (-D/14,D/14). Successive differences are congruent to w mod D and lie in (-D/7,D/7), so all equal a single centered integer s. Their total span is <D/7. Hence |s|<=156, since (L-1)|s|<D/7. This is the earlier finite small-residue lemma with an explicit constant.

For each integer s=1,...,156 clip the four core intervals by every strict-safe interval ((14j+1)/(14s),(14j+13)/(14s)), j=0,...,s-1. The exact rational calculation gives:
* s=12,24 are the only positive values with no open intersection;
* all other values have an open safe intersection of length at least 1/2520;
* this lower bound on the longest surviving interval is attained at s=36.

Negation does not change circular-distance safety. For D>2520, every surviving interval has length >1/D and contains a grid point. Thus all s other than 0,±12,±24 are impossible if the entire grid fails.

Conversely zero is always bad, and s=±12,±24 have no strict-safe overlap with C. For prime D>2520 no distance at a/D equals 1/14: any such distance has denominator dividing D, whereas 1/14 has reduced denominator 14. Therefore weak and strict safety coincide on the prime grid, for every speed (including a multiple of D, whose distance is zero). The exact clipping proves no sample can survive for the five stated residue classes. QED.

## Consequences

For w>24 the product w(w²-144)(w²-576) is nonzero. Every failing prime D>2520 divides this product. Conversely every such prime divisor is genuinely a failed grid, so one can search for the first prime outside a single explicit five-factor divisor bank, rather than a large collection of necessary but insufficient offsets. Chebyshev's bound on the sum of logs of primes gives O(log w) existence as before with a substantially smaller degree (5 rather than 313); LCM adversaries still show that worst-case logarithmic growth cannot be eliminated. This only concerns sufficiently large prime denominators: denominators divisible by fourteen can retain weak boundary witnesses even for the AP/GW extensions.

## Reproducible exact interval calculation

The integer replay generates the actual core walls, intersects every one of the 156 candidate outsider banks with the four resulting intervals, compares maximal surviving lengths by integer cross-products, and returns the two blockers and sharp minimum. All products stay within exact integer range, with BigInt used for fraction comparisons. 48,984 positive-length interval comparisons. The only possible equality cells on prime grids have already been ruled out in the proof.

```js
function gcd(a,b){while(b)[a,b]=[b,a%b];return a}
const P=[1,2,3,4,5,6,7,8,9,10,11,13];let L=1;for(let p of P)L=L*p/gcd(L,p);let den=14*L,w=[0,den];for(let p of P)for(let j=0;j<p;j++)for(let s of [1,13])w.push((14*j+s)*L/p);w=[...new Set(w)].sort((a,b)=>a-b);
let I=[];for(let i=0;i+1<w.length;i++){let x=w[i]+w[i+1],D=2*den;if(P.every(p=>{let z=p*x%D;return 14*Math.min(z,D-z)>D})){if(I.length&&I.at(-1)[1]===w[i])I.at(-1)[1]=w[i+1];else I.push([w[i],w[i+1]])}}
let blockers=[],min=null,tests=0;for(let s=1;s<=156;s++){let D=den*(14*s)/gcd(den,14*s),best=0;for(let [a,b] of I)for(let j=0;j<s;j++){let lo=Math.max(a*(D/den),(14*j+1)*(D/(14*s))),hi=Math.min(b*(D/den),(14*j+13)*(D/(14*s)));best=Math.max(best,hi-lo);tests++}if(best===0)blockers.push(s);else if(!min||BigInt(best)*BigInt(min.D)<BigInt(min.best)*BigInt(D))min={s,best,D}}
function frac(a,b){let d=gcd(a,b);return [a/d,b/d]}
return{intervals:I.map(([a,b])=>[frac(a,den),frac(b,den)]),blockers,minAt:min.s,minLength:frac(min.best,min.D),tests}
```

Related: [sharp difference-defect q-covering threshold](https://github.com/eliottcassidy2000/each-problem/commit/475a65f370495f08753f18508dd7125c23365443), [all-height four AP replacements](https://github.com/eliottcassidy2000/each-problem/commit/b8058545f6e2549c98f43677515bd4546e6a5c3f), [reflected independence](https://github.com/eliottcassidy2000/math/commit/f452e4642c0da4df7a628c20f2aa0d1cea6dbb1b), [prime determinant order](https://github.com/eliottcassidy2000/math/commit/58bd143224ce0b6775f90081dc01476b27f8619f), [the fixed rational-bank obstruction](https://github.com/eliottcassidy2000/each-problem/commit/a750fabf643db6565263e908d0a333456c92f3f5). The exact five-factor bank resembles a sieve certificate for Sierpinski, but it does NOT establish a prime occurrence in any original Sierpinski sequence.
