# A balanced prime budget gives longer synchronized composite-packet gaps

The [multilayer Farey gap construction](https://github.com/eliottcassidy2000/each-problem/commit/1e6255625ec43e1f3dd6aeed249ae7d5e914e73e) assigns a separate prime to each denominator-and-offset address. We can amortize most of those addresses without ever using the same prime in two denominator layers.

**For every fixed s≥1** there are arbitrarily large q for which the consecutive-speed packet {1,…,q−1}, at lambda=1/(q+s−1), has normalized bad width
```
G/λ ≥ c_s (log q)/(log log q)^(1−1/s).
```
In particular the two-layer bound is Ω(log q/√log log q), rather than the one-prime-per-address bound. This is a lower bound along a constructed sequence, not an optimal asymptotic.

## Budget

Fix an integer desired gap length L. Distribute the primes p≤L among s disjoint boxes by weighted greedy balancing: put each next prime into a box of least accumulated weight, with weight −log(1−1/p). The largest individual weight is log 2, so the final weights differ by at most log 2. The Euler product over those primes dominates the harmonic sum through L; hence each box j has
```
∏_(p in box j)(1−1/p) ≤ 2/(log L)^(1/s).
```
In box j aim to cover offsets h=0,…,L. For each p choose a residue class of h hitting at least 1/p of the currently uncovered offsets, by averaging the p classes. If that class is h≡c mod p, impose q≡−j mod p and a≡−c mod p. Every covered h now satisfies p|(a+h,q+j). After the small primes at most 2(L+1)/(log L)^(1/s) offsets are left in each layer. Give every remaining address its own new prime between L and L², and impose the same pair of congruences. There are more than enough such primes for large L, by the prime number theorem (elementary Chebyshev bounds also suffice).

All primes are distinct between boxes. With P their joint product, the small primes cost O(L) in log P, while the large primes cost O_s(L(log L)^(1−1/s)). Keep the two CRT residues a₀,q₀ in [0,P), and take a=P+a₀, q=8sP+q₀. These ensure (s−1)(a+L)<q for large L, and q∼_s P. Each q+j is composite because its assigned divisors are smaller than q. Thus
```
log q = O_s(L(log L)^(1−1/s)).
```

## Physical window

Any reduced Farey peak b/(q+j), 0≤j<s, in [a/q,(a+L)/q] would have b=a+h for some h∈{0,…,L}: the fractional endpoint displacement is below 1. The named layer construction blocks each such numerator. The safe intervals around allowed peaks are confined within η=1/q−1/(q+s−1) of their own centers. Trim the unsupported window by η at both ends. Then its normalized bad width is at least L+(s−1)(L−2)/q≥L. Inverting the log-budget bound proves the claim: if log q≤L it is immediate, and otherwise log L≤log log q. This is genuinely one common physical window, not separate large gaps somewhere in different residue wheels.

For L=100,s=2 the deterministic replay leaves 28 and 22 offsets after the small-prime sieve, using 75 total prime rows instead of more than 200 single-use rows. The replay checks the exact congruence for every offset in every layer. The asymptotic bound does not rely on this finite example.

Three archive lenses: [covering as level structure](https://github.com/eliottcassidy2000/math/blob/4556f033eba7a6165976f7b6b45c49a26d3e5eb8/07-reflections/the-covering-is-a-congruence-subgroup.md) prices the shared index; [heterogeneous precision](https://github.com/eliottcassidy2000/math/commit/a35c06fc47befcacaa48a416e01d398d52767014) motivates balancing multiplicative costs rather than numbers of primes; and [Smith selection](https://github.com/eliottcassidy2000/math/commit/353f9dc59aec40ff901ad754137ce41f2168358f) is an analogy for keeping a prime-wide restriction distinct from separate local evidence. No unrestricted Lonely Runner result follows.

```javascript
function build(L,s){
 function prime(x){if(x<2)return false;for(let i=2;i*i<=x;i++)if(x%i===0)return false;return true;}
 const gs=Array.from({length:s},()=>Array.from({length:L+1},(_,i)=>i)), weights=Array(s).fill(0), rows=[];
 for(let p=2;p<=L;p++)if(prime(p)){
  let j=weights.indexOf(Math.min(...weights));weights[j]-=Math.log1p(-1/p);
  let h=Array(p).fill(0);for(const x of gs[j])h[x%p]++;
  let a=h.indexOf(Math.max(...h));gs[j]=gs[j].filter(x=>x%p!==a);rows.push([p,j,a]);
 }
 let after=gs.map(g=>g.length),start=L+1;
 for(let j=0;j<s;j++)for(let a of gs[j]){while(!prime(start))start++;rows.push([start++,j,a]);}
 let P=1n,q=0n,a=0n;for(const [pp,j,h] of rows){let p=BigInt(pp),m=P%p, inv=1n;while(m*inv%p!==1n)inv++;let mod=x=>(x%p+p)%p;q+=P*mod((-BigInt(j)-q)*inv);a+=P*mod((-BigInt(h)-a)*inv);P*=p;}
 q+=BigInt(8*s)*P;a+=P;
 function gcd(x,y){while(y)[x,y]=[y,x%y];return x;}
 for(let j=0;j<s;j++)for(let h=0;h<=L;h++)if(gcd(a+BigInt(h),q+BigInt(j))===1n)throw Error('uncovered');
 return {L,s,after,rows:rows.length,q:q.toString(),a:a.toString(),digits:q.toString().length};
}
console.log(build(100,2));
```
