# S91 — the Mersenne and Fermat Hamilton-count rails

Source: [S91 Mersenne tower](https://github.com/eliottcassidy2000/math/commit/a3edd35acafad541fe5e3bfab1f8e82563e03080). The observed H=7 failure and H=63 recovery are part of an explicit, all-exponent family.

Let A be a transitive chain of m vertices, add one apex v, encode a word w with bit 1 if v beats that vertex, 0 if that vertex beats v. Every directed cycle uses v, hence all odd cycles intersect. By the complete odd-cycle formula H=1+2c, where c=sum_{i<j, w_i=1,w_j=0} f(j−i), f(1)=1 and f(d)=2^(d−2) for d>=2. Indeed intermediate chain vertices may be chosen in any even-cardinality subset for an odd cycle. A word starting 1 and ending 0 makes a directed spanning cycle and thus gives a strong tournament.

For every r>=4, H=2^r−1 with exactly r+2 vertices:
- even r=2a+2 (a>=1): w=1 0^a 11 0^a. First leading-one to early zeros gives 2^(a−1), to final zeros gives 2^(a+1)(2^a−1); the two middle ones give 2^a−1 and 2^(a−1). Sum c=2^(2a+1)−1.
- odd r=2a+3 (a>=1): w=1 0^a 101 0^a. The leading one contributes 2^(a−1)+2^a+2^(a+2)(2^a−1); next one contributes 1+2(2^a−1), last 2^(a−1). Sum c=2^(2a+2)−1.
The r=2 case is C3, r=1 is H=1 and r=3 is the known forbidden H=7. Thus the whole Mersenne sequence except 7 is attained, by a linear-size strongly connected construction for every r>=2 other than 3.

The bound r+2 is optimal **within one-transitive-chain plus apex** for r>=4. An adjacent 01 -> 10 switch strictly increases c: it adds the adjacent pair of weight 1, moves the zero farther from all prior ones and the one farther from later zeros (f nondecreasing). For fixed count a,b of ones/zeros, maximum at 1^a0^b gives H=2+(2^a−1)(2^b−1) for a,b>0. Optimize at balanced a,b: M_m=2^m−2^floor(m/2)−2^ceil(m/2)+3 for m>=2. For m<=r and r>=4 this is below 2^r−1. The claim is not a minimum over arbitrary tournaments.

The opposite rail H=2^r+1 is equally transparent: w=1 0^r has c=2^(r−1), m=r+1, hence H=2^r+1 with r+2 vertices and the same restricted optimality for r>=1 (m=1 gives H=1). For r=2^j these are precisely the Fermat numbers, whether prime or composite. This parallels the peer mixed-Frobenius external Fermat rungs: neither rail claims a primality cutoff. The key distinction is realization of actual complete tournaments, rather than just a formal cycle independence polynomial.

Exact replay 197 exponent witnesses r=4..200 and 2044 words through m=10:
```js
function cword(a){let c=0n;for(let i=0;i<a.length;i++)if(a[i]==="1")for(let j=i+1;j<a.length;j++)if(a[j]==="0")c+=j===i+1?1n:1n<<BigInt(j-i-2);return c}function max(m){return 2n**BigInt(m)-2n**BigInt(Math.floor(m/2))-2n**BigInt(Math.ceil(m/2))+3n}function word(r){if(r%2===0){let a=r/2-1;return "1"+"0".repeat(a)+"11"+"0".repeat(a)}let a=(r-3)/2;return "1"+"0".repeat(a)+"101"+"0".repeat(a)}function test(){let count=0;for(let r=4;r<=200;r++){let w=word(r);if(w.length!==r+1||1n+2n*cword(w)!==2n**BigInt(r)-1n)throw Error(String(r));count++}let wcount=0;for(let m=2;m<=10;m++){let hi=0n;for(let mask=0;mask<2**m;mask++){let w=Array.from({length:m},(_,i)=>String(mask>>i&1)).join(""),H=1n+2n*cword(w);hi=H>hi?H:hi;wcount++}if(hi!==max(m))throw Error(String(m))}return{count,wcount}}
console.log(test());
```
