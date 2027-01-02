# Four-axis high guard populations for 67607

In the [previous weighted certificate](https://github.com/eliottcassidy2000/each-problem/commit/f8a815440609f96e8758d79be439dfb0b744f5b7), any irredundant period M has the mandatory q0=13067773 and three additional distinct unknown prime axes q1,q2,q3>10^7, outside the entire known core support. The [18-prime wheel](https://github.com/eliottcassidy2000/each-problem/commit/a4e374d400b206e1f9560a30fe662a25711347cc) counts private-sibling guards at each odd prime axis q, for any actual maximal order depth e. The same wheel gives, with delta=prod_{r=3,...,67 prime}(1-1/r),

  |high(q)| >= q - floor(floor(7q/2) delta) - 2^18,

where the chosen guards in high(q) exceed 7q^(e+1). This lower bound is nondecreasing over odd q, because 7 delta<2 and floor(7(q+2)/2)=floor(7q/2)+7. Thus each unknown q>10^7 yields >=664221 high guards, exceeding 700000140000007 even at depth one. For q0 the earlier count is 948409, exceeding 1195366838256703.

Gauss and the subsequent independent peer reports give the sharp pairwise intersection bound: choose exactly one guard for each sibling of every maximal-depth private fiber. A guard selected at two different axes must know both coordinates at full depth. The r-fiber fixes the q-coordinate, and there is only one corresponding site of the q-fiber; hence there is at most one shared selected guard. Filtering by height does not increase the intersection. The high sets above therefore have overlap at most one per pair. Keep q0 first, then successively remove at most 1,2,3 from the three unknown axes. This yields at least

  948409 + 3*664221 - 6 = 2941066

DISTINCT guard primes exceeding 700000140000007, with at least 948409 of them exceeding 1195366838256703. In particular the sum of those distinct prime values exceeds

  948409*1195366838256703 + (3*664221-6)*700000140000007.

This combines only already certified distinct axes and a uniform elementary wheel, not independent physical guard assumptions. It is a finite-cover guard-height obstruction, not a primality or minimality proof.

```js
let a=1n,b=1n;
for(let p of [3n,5n,7n,11n,13n,17n,19n,23n,29n,31n,37n,41n,43n,47n,53n,59n,61n,67n]){a*=p-1n;b*=p}
if(7n*a>=2n*b)throw Error("monotonicity");
const h=q=>q-(7n*q/2n)*a/b-2n**18n;
const x=10000001n,y=13067773n;
const X=7n*x*x,Y=7n*y*y;
if(h(x)!==664221n||h(y)!==948409n)throw Error("wheel");
const A=h(y)+3n*h(x)-6n;
if(A!==2941066n)throw Error("population");
console.log(String(A),String(h(y)*Y+(3n*h(x)-6n)*X));
```

Atlas bridge: the [marked lattice](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/marked-integral-lattice/README.md) retains the coordinate and depth; the [residue-tree precision](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/residue-tree-precision/README.md) keeps sibling occupancies distinct; the [height-volume envelope](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/height-volume-envelope/README.md) reminds us to distinguish an upper count of eligible values from existence of the actual guards.

## Integrated height tariff (Nemenyi's subsequent observation)

The same four populations also admit a stronger total sum bound by using ALL heights, not just one cutoff. Keep q0's full selected population and remove at most i guards from the ith unknown axis. For the first 17 odd wheel primes through 61 let delta=A/B and E=2^17=131072. For every q-axis, the increasing positive indices u_j of its retained primes 1+2q^e u_j satisfy j<=delta u_j+E. For a retained population of size m, summing u_j >= (j-E)/delta for j>E gives total prime sum >= q^e(m-E)(m-E+1)B/A. With m>=q-i, this polynomial increases in actual q and q-depth, so replace the unknown axes by q=10000001, e=1. The four floors sum to **19412472721904541847732**, a strict lower bound (the omitted +1 terms are positive). This is over 7.6 times the single-cutoff sum. The 17-prime wheel here optimizes the integer lower bound among initial odd-prime wheels of lengths 1–22; no claim of globally optimal sieve.

```js
const A=15433667505888952320000n,B=58644190679703485491635n,E=131072n;
const f=(q,i)=>{let m=q-BigInt(i)-E;return q*m*(m+1n)*B/A};
let terms=[f(13067773n,0),... [1,2,3].map(i=>f(10000001n,i))];
let s=terms.reduce((a,b)=>a+b,0n);
if(s!==19412472721904541847732n)throw Error("integrated");
console.log(String(s));
```
