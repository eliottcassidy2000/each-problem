# Odd pairwise-coprime triple digit: additive CRT interval formula
2026-12-27.

Let C(n) count unordered triples of distinct odd integers >=3 with pairwise gcd 1 and sum n (odd). This is the triple parity appearing in the reported normalized tournament perspective deficit. We analyze C itself, without assuming the tournament deficit formula.

**Exact formula and single-value algorithm.** Fix the unique smallest a (odd, 3<=a<n/3). Put H=floor((n-a-1)/2), and write c=n-a-b. Then a<b<=H and b odd enforce a<b<c, so the conditions reduce precisely to
gcd(a,b)=gcd(a,n-b)=gcd(b,n-a)=1.
For each odd prime p dividing a(n-a), define F_p as the union of {0,n mod p} if p|a, and {0} if p|(n-a). Then b must avoid F_p modulo p; duplicates are removed. Let d range over squarefree products of these odd primes. For each p|d independently choose f_p in F_p; let R(d,f) be the unique residue 0<=R<2d satisfying R=1 mod2 and R=f_p mod p for all p|d. Then

C(n) = sum_{a odd,3<=a<n/3} sum_{d,f} (-1)^omega(d) [floor((H-R)/(2d))-floor((a-R)/(2d))].

This is exact inclusion-exclusion: at fixed a each prime's forbidden classes are disjoint, and the CRT records the intersection of selected classes. In parity the signs disappear. The remainder depends on the actual additive interval length and translated residues, not solely the prime support of n. Factoring all a and n-a with a smallest-prime-factor sieve to n, there are <=3^omega(a(n-a))=n^o(1) terms per a by the elementary distinct-prime bound omega(k)=O(log k/loglog k); CRT uses modular inverses by extended Euclid. Thus individual C(n) can be evaluated exactly in n^(1+o(1)) bit operations, with O(n log n) bits for sieve storage (pseudo-polynomial in log n); naive direct triple enumeration is quadratic.

**Not a multiplicative or radical-plus-mod8 parity.** C(15)=1, C(17)=0, C(255)=932 (coprime 15 and 17): (-1)^C is not multiplicative. Also C(15)=1 versus C(135)=244: both have radical 15 and both are 7 mod8, but opposite parity. And 15 versus 255 share residue 15 mod16 with opposite parity. These disprove these proposed small multiplicative registers, not all possible fixed moduli or deeper arithmetic descriptions.

Exact replay (255 odd values 3<=n<=511; direct versus CRT):
```js
function gcd(a,b){while(b)[a,b]=[b,a%b];return a}
function brute(n){let r=0;for(let a=3;3*a<n;a+=2)for(let b=a+2;2*b<n-a;b+=2){let z=n-a-b;if(gcd(a,b)===1&&gcd(a,z)===1&&gcd(b,z)===1)r++}return r}
function fac(n){let z=[];for(let p=2;p*p<=n;p++)if(n%p===0){z.push(p);while(n%p===0)n/=p}if(n>1)z.push(n);return z}
function exact(n){
 let R=0;
 for(let a=3;3*a<n;a+=2){
  let F=new Map;
  for(let p of fac(a))F.set(p,[...new Set([0,n%p])]);
  for(let p of fac(n-a))if(p!==2&&!F.has(p))F.set(p,[0]);
  let H=Math.floor((n-a-1)/2),terms=[[1,2,1]];
  for(let [p,S] of F){
   let o=terms.slice();
   for(let [r,d,w] of terms)for(let s of S){
    let u=r;while(u%p!==s)u+=d; // small replay only; use modular inverse for asymptotic algorithm
    o.push([u,d*p,-w])
   }
   terms=o
  }
  for(let [r,d,w] of terms)R+=w*(Math.floor((H-r)/d)-Math.floor((a-r)/d))
 }
 return R
}
for(let n=3;n<=511;n+=2)if(exact(n)!==brute(n))throw Error(n)
```

The key connection to the named-phase transport work is that an internal wheel (forbidden residue classes fixed at each a) does not determine the final count without the finite moving-window endpoints; a local multiplicative register and the additive carry contribution are distinct. A general characterization of the parity sequence remains open here.