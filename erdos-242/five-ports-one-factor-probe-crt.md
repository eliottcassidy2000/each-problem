# The same five Erdős–Straus first denominators: 90% by single-factor probes

The [five-port bank](https://github.com/eliottcassidy2000/math/commit/9d7d5c06c6536e7920c8d1c42fc442c971d6532b) certifies 77.0058748% of primes p≡1 mod 840 by testing p modulo 11,23,47,59,83. Keep **exactly** those first denominators N_q=(p+q)/4. Adding a single known prime factor at a time, using only congruences of p, raises the certified limiting fraction to **90.0086004%** when the auxiliary primes go through 431. No factorization of N_q is required for these certificates. The percentage refers to the hard progression and the explicit sufficient classes, not to the unrestricted exception set.

## Certificate and exact product

For q=11,23,47,59,83 the divisor C_q=3,6,6,15,21 respectively is forced by the hard progression. Precompute T_q, the nonzero classes t modulo q for which the divisors of C_q·t in the following formal sense have an opposite pair: use every prime-factor copy of C_q, then one new factor with residue t. In the actual application the new factor is a prime ℓ>7, ℓ≠q; if p≡−q mod ℓ then ℓ divides N_q and is coprime to C_q. So an opposite pair for these forced copies is an opposite pair in N_q, with the elementary [divisor-box reconstruction](https://github.com/eliottcassidy2000/math/blob/498e8690c06aefd4438b973e0d89fb007ce83c9e/research/erdos_straus_two_divisor_boxes_signed_cycles_20261213.md). Unlike the original five-port test, this implication works even when p is a square modulo q; another nonsquare factor can be hidden in N_q.

For each auxiliary prime ℓ, take the **union** of the nonzero classes −q modulo ℓ with ℓ mod q in T_q and q≠ℓ. If ℓ is also an original bank prime, union this with its original guaranteed classes before counting. The exact proportion left over is the product, over distinct primes ℓ, of one minus the size of this union divided by ℓ−1, by CRT and the prime number theorem in fixed progressions. At the auxiliary cutoff 431 there are 59 primes outside the bank with a nonempty local union and a total of 90 such auxiliary classes. The replay certifies that 421 is still below 90% and 431 is above. This is minimal only for this increasing-prime scan and the stated rules.

For example p=2521 has residues (2,14,30,43,31), missing all five original bank tests. Its p≡30 mod 53 certifies the mod-23 port. From only 6·53 dividing N=636 we read opposite divisors 2 and 159, returning (636,70588,5611746). The exact decomposition is given by the [square-subgroup note](https://github.com/eliottcassidy2000/each-problem/blob/b14baaaacf348db0aa698ad4ceca216d3696ffc2/erdos-242/square-subgroup-complete-interval-antipodal-test.md).

## Growing the auxiliary cutoff, not the denominator bank

Write U(Y) for the limiting prime fraction in the progression that evades the original marks and all auxiliary probes up to Y. Then
```
U(Y) ~ C (log Y)^(-3518571/3008170),   C>0.
```
For ℓ>83 the marks −q are pairwise distinct, whether or not several apply, so the effective union size is exactly the sum of the five indicators. The precomputed T_q have respective sizes (3,9,9,9,9). Expand the logarithm of the exact product: the difference between its first-order term and −Σ_ℓ c(ℓ)/ℓ is summable. [Williams' Mertens theorem for progressions](https://doi.org/10.1016/0022-314X(74)90032-8) applied to the five fixed moduli gives exponent 3/10+9/22+9/46+9/58+9/82. In particular the full five-row success set has relative density 1 in the progression: for every fixed Y its lower density is at least 1−U(Y), and then let Y increase. This is an **iterated-limit density statement**, not a bound uniform in X and Y, not a stronger fixed-row sieve exponent in X, and not exclusion of a single arbitrarily large surviving prime.

## Replay of the local sets and the finite density comparison

```js
const Q=[11,23,47,59,83],C=[[3],[2,3],[2,3],[3,5],[3,7]];
const B=[[7,8,10],[7,10,11,15,17,19,20,21,22],[11,15,22,23,31,35,39,41,43,44,45,46],[18,23,39,44,47,54,55,56,58],[47,53,55,62,71,76,79,80,82]];
function prime(x){if(x<2)return false;for(let j=2;j*j<=x;j++)if(x%j===0)return false;return true;}
const T=Q.map((q,i)=>Array.from({length:q},(_,z)=>{
 if(z===0)return false;
 let D=new Set([1]);
 for(const t of [...C[i],z])for(const d of [...D])D.add(d*t%q);
 return [...D].some(d=>D.has(q-d));
}));
if(String(T.map(a=>a.filter(Boolean).length))!=="3,9,9,9,9")throw Error("trigger sets");
function scan(Y){
 let n=1n,d=1n,marked=0,classes=0;
 for(let l=11;l<=Math.max(Y,83);l++)if(prime(l)){
  const j=Q.indexOf(l), classesHere=new Set(j>=0?B[j]:[]);
  if(l<=Y)for(let i=0;i<Q.length;i++)
   if(Q[i]!==l&&T[i][l%Q[i]])classesHere.add((l-Q[i]%l)%l);
  if(j<0&&classesHere.size){marked++;classes+=classesHere.size;}
  n*=BigInt(l-1-classesHere.size);d*=BigInt(l-1);
 }
 return {n,d,marked,classes};
}
const a=scan(421),b=scan(431);
if(10n*a.n<=a.d||10n*b.n>=b.d||b.marked!==59||b.classes!==90)throw Error("density");
const [p,x,y,z]=[2521n,636n,70588n,5611746n];
if(4n*x*y*z!==p*(x*y+x*z+y*z))throw Error("sample");
```
