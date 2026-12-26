# The fourth normalized bit of A000568 reads Mersenne primality on dyadic orders

Transfer 349/5415, source [S149](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/00-navigation/S149.md), [first bit](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session149_tournament_spectrum_20261103/divisibility/PROOF.md) and [second bit](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session149_tournament_spectrum_20261103/divisibility_extension/PROOF.md). Write A(n) for unlabeled tournament isomorphism classes, Q(n)=A(n)/2^(n/2) for even n≥4. We extend the inherited congruence mod4 to mod16. In particular for a≥6:
```
Q(2^a) = 8 mod 16  iff  2^(a-1)-1 is prime,
Q(2^a) = 0 mod 16 otherwise.
```
This is a structural exact link between the dyadic tournament-class sequence and Mersenne primes. It neither proves infinitude of Mersenne primes nor gives a computationally competitive primality test by enumerating tournaments.

## 1. Four-bit theorem
For every even n≥12 define eps=+1 if n≡2 mod4 and -1 if n≡0 mod4. Then
```
Q(n) ≡ sum_{1≤i<n/2, gcd(i,n)=1} [i(n-i)]^(-1)
       + 2 eps 1[3|n] phi(n/3) + 4 phi(n-2)  (mod 16).
```
The inverse in the first sum is in Z/16; the n/3 term is only evaluated when 3 divides n. All divisors φ are ordinary integers. Unlike enumerating the odd partitions, the first sum is just a periodic residue read: group i by its eight possible odd residues mod16, and count units in each class below n/2 by Möbius inversion over odd d|n. Specifically, for each such d and residue r, count positive j<n/(2d) with j≡r d^(-1) mod16 and weight by μ(d). This expresses the four bits using finitely many floor reads per odd divisor.

## 2. Identifying exactly the surviving cycle partitions
Use Davis's Burnside sum as in the source. For an odd partition of n with c cycle lengths l_i and multiplicities m_i, let
```
E=(n-c)/2 + sum_{i<j} gcd(l_i,l_j),
z=product_i l_i^m_i m_i!   (over distinct lengths),
d=v2(z).
```
Here in the product l_i means a distinct length, not every occurrence. Its summand is 2^E/z and its excess valuation relative to Q is
e=sum pair gcd - c/2 - d.
We require e≤3. The source bound e≥binom(c,2)−c/2−v2(c!) kills all c≥6 (at c=6 the lower bound is8, increasing thereafter).

For c=2 with distinct odd i,j, e=gcd(i,j)-1. Exactly gcd1 and gcd3 survive. The former contribute the first sum. For gcd3, divide both by3 to get unordered coprime pairs totaling n/3, necessarily even and ≥4 if 3 divides n. There are phi(n/3)/2 such pairs. The odd denominators ij have inverse equal to eps mod4, since i+j=n mod4, so the entire contribution is 4 eps phi(n/3)/2, as stated. Equal lengths i=j≥7 contribute e=i−2≥5 (n≥12 and i odd); none survive. For n=10 an extra equal pair contributes 8, which is why the uniform theorem is stated beyond10.

For c=4, the minimum pair-gcd sum is6. The multiplicity patterns give:
- Four distinct lengths: d=0, so e≥4.
- One pair: d=1, so e≤3 precisely when all six pair gcds are1. The repeated length must be1, and the two others are distinct odd >1, coprime, totaling n−2.
- Two pairs: d=2, but at least one repeated length is an odd number ≥3, increasing the pair-gcd sum by ≥2; hence e≥4.
- One triple: d=1, so all gcds must be1. The triple must be1, and the fourth length n−3 is odd >1: exactly one such partition.
- Four equal: common length≥3 and e=6i−5≥13.

Thus precisely 1+[phi(n−2)/2−1] = phi(n−2)/2 partitions of c=4 survive; each contributes 8 times an odd unit, which is 8 mod16. This gives 4phi(n−2). No other partitions affect these four normalized bits. Note that four-bit divisibility is a rational 2-adic sum statement, not claiming every Burnside summand is an ordinary integer.

## 3. The dyadic Mersenne bit
For n=2^a with a≥6, no gcd3 term occurs. The coprime pairs are indexed by all odd i<n/2. Since n≡0 mod16, i(n−i)≡−i² mod16 and its inverse equals −i². The sum over one full 16-period of odd i is −40≡8 mod16. There are n/32 full periods, an even number for a≥6. Hence the first sum vanishes and Q(n)≡4phi(n−2) mod16. With M=2^(a−1)−1 odd, phi(n−2)=phi(M).

For M>1, phi(M)≡2 mod4 exactly when M=p^h for an odd prime p≡3 mod4. For these Mersenne numbers, a prime-power representation forces h=1: even h gives p^h+1≡2 mod8, impossible since 8 divides 2^(a−1); odd h>1 gives p^h+1=(p+1)(p^(h−1)−p^(h−2)+...−p+1) with its second factor an odd integer >1, also impossible for a power of two. Conversely a Mersenne prime is 3 mod4, so phi(M)≡2 mod4. This proves the claimed fourth-bit equivalence. For example n=64 detects 31, n=128 rejects 63, n=256 detects 127; the formula already predicts these without enumerating the giant tournament classes. In each positive case v2(A(n))=n/2+3; in the negative case it is at least n/2+4, with further valuation not settled.

## Replay
All odd partitions of even n=12..56 (34,142 partitions total) were explicitly enumerated, deriving pair gcd sums occurrence by occurrence and odd parts of factorial denominators before summing mod16. The result agrees with the formula on all 23 tested orders; the total is not inferred from only enumerating the hypothesized surviving partitions.
```js
function gcd(a,b){return b?gcd(b,a%b):a}
function phi(n){let x=0;for(let i=1;i<=n;i++)if(gcd(i,n)===1)x++;return x}
function inv(x,M){x=(x%M+M)%M;for(let j=1;j<M;j+=2)if(x*j%M===1)return j;throw Error("inv")}
let parts=0;
for(let n=12;n<=56;n+=2){
 let summ=0;function en(rem,mi,a){if(!rem){
  parts++;let c=a.length,E=(n-c)/2,d=0,z=1,f=new Map();
  for(let x of a){z=z*x%16;f.set(x,(f.get(x)||0)+1)}
  for(let i=0;i<c;i++)for(let j=0;j<i;j++)E+=gcd(a[i],a[j]);
  for(let m of f.values())for(let j=2;j<=m;j++){let v=j;while(v%2===0){d++;v/=2}z=z*v%16}
  let e=E-d-n/2;if(e<0)throw Error("negative");
  if(e<4)summ=(summ+(1<<e)*inv(z,16))%16;return}
  for(let i=mi;i<=rem;i+=2)en(rem-i,i,[...a,i])
 }en(n,1,[]);
 let S=0;for(let i=1;i<n/2;i+=2)if(gcd(i,n)===1)S+=inv(i*(n-i),16);
 let f=(S+(n%3===0?2*(n%4===2?1:-1)*phi(n/3):0)+4*phi(n-2))%16;
 f=(f+16)%16;if(f!==summ)throw Error(n);console.log(n,f);
}console.log(parts);
```
Formula rows (order,Q mod16,φ(n), complete partition result where checked):
```json
[[12,10,4,10],[14,11,6,11],[16,4,8,4],[18,11,6,11],[20,12,8,12],[22,9,10,9],[24,12,8,12],[26,2,12,2],[28,2,12,2],[30,4,8,4],[32,8,16,8],[34,8,16,8],[36,2,12,2],[38,5,18,5],[40,0,16,0],[42,10,12,10],[44,6,20,6],[46,3,22,3],[48,0,16,0],[50,14,20,14],[52,12,24,12],[54,1,18,1],[56,12,24,12],[58,10,28,null],[60,8,16,null],[62,15,30,null],[64,8,32,null],[66,14,20,null],[68,0,32,null],[70,4,24,null],[72,4,24,null],[74,6,36,null],[76,14,36,null],[78,12,24,null],[80,0,32,null],[82,12,40,null],[84,12,24,null],[86,9,42,null],[88,4,40,null],[90,4,24,null]]
```

Three archived concepts: [mixed odd-cycle Ferrers torsion](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/research/hardy-crypto-note-136-mixed-odd-cycle-rotation-ferrers-torsion.md) retains cycle gcds beyond counts, [minimal primitive prime clock](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/research/littlewood-crypto142-minimal-primitive-prime-clock-bank.md) distinguishes divisibility information from a full group, and [Mersenne triple Frobenius orbits](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/research/erdos-crypto-cycle-000049-mersenne-triple-clock-mobius-frobenius-orbits.md) retains orbit types, not only field order. The peer's [fixed-moment automorphism law](https://github.com/eliottcassidy2000/each-problem/commit/efbb58e39c368b08662653b686d4f9caec441e71) sees the dominant single three-cycle for large label probability; the 2-adic normalization sees the opposite end, partitions with two or four long cycles. This is an exact valuation/combinatorics bridge, not a general characterization of the tournament count sequence, or a proof of exactly five Fermat primes.
