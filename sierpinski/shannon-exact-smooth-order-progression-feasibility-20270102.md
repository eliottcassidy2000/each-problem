# Exact smooth-order feasibility of fixed-anchor coprime progression banks

Jan 2, 2027. Source inspiration: [the penultimate-skip prime-grid classifier](https://github.com/eliottcassidy2000/each-problem/commit/72c119977fd883d384d813db12b657559f72af5f) reduces an unbounded clock to marked phases; here the relevant phases come from integer resultants rather than geometric clearance. This extends the [hexagonal phase-mass cutoff](https://github.com/eliottcassidy2000/each-problem/commit/0c023ccdbb421a44bdbb50f0983f7865b9e2386d). The theorem is unconditional, but concerns finite coprime banks, not the existence of primes in a Sierpiński sequence.

## Theorem (exact existence, not just a necessary sieve)

Fix an even integer A>=2 and B>=1. Seek M>0 such that all B+1 integers Z_i=A 2^(iM)+1, i=0,...,B, are pairwise coprime. Put
- D_h=A^h-(-1)^h (1<=h<=B), N=max_h D_h;
- E=product over primes q<=B of q^floor(log_q N);
- H_h=gcd(D_h, 2^E-1), H=lcm_h H_h, t=ord_H(2), with t=1 if H=1.

For i<j let h=(j-i)/gcd(i,j), with gcd(0,j)=j. A residue m mod t is viable iff for EVERY such pair
gcd(H_h, A 2^(im)+1, A 2^(jm)+1)=1.
There exists a coprime progression bank of step M congruent to m mod t iff m is viable. Each viable class in fact contains a positive-density arithmetic progression of successful steps. All H_h and t can be computed by modular exponentiation, gcd, lcm and removal of known small prime factors from E, without factoring the D_h.

Proof. Any common prime p of Z_i,Z_j is odd, coprime to A; x=2^M has x^(j-i)=1 and A x^i=-1 mod p. Raising the second equation to h makes x^(ih)=1, so p|D_h and p<=N. This elimination is valid even when i=0. Necessity of the viable test follows because every H_h divides H, so each modular expression depends only on m mod t.

For sufficiency, choose 0<=m<t, set D=gcd(m,t), L=t/D, and choose a positive u congruent to m/D mod L and coprime to every prime <=N. This is possible by CRT: m/D is already a unit modulo L (including L=1), and one can additionally prescribe u=1 mod each prime p<=N not dividing L. Let M=D u, so M=m mod t. If a common p occurs, its order s=ord_p(2) divides (j-i)D u and s<=p-1<N. All prime factors of u exceed N. Therefore s divides (j-i)D, which is B-smooth because D|t|E. As s<N, its prime powers fit E; s|E and p|H_h. Since the congruence M=m mod t retains all marked values modulo H, the viable test prohibits p. This proves the converse. The same CRT gives a full arithmetic progression of u, of modulus L times the product of primes <=N not dividing L; hence the resulting successful M form a progression of positive density 1/[t times that product]. Different viable m may require different D. No claim that every lift of m succeeds.

For B=2, A=4 gives H=15, t=4, viable m=1,3, despite nontrivial H_1=5; a smooth-order-free anchor would reject it. Even for the five unresolved constants, the viable residue set can be nonempty without every lift being successful.

## Multi-clock extension

Replace the bank by Z_i=A_i 2^(e_i M)+1 with distinct nonnegative exponents e_i and positive even A_i. For a pair e_i<e_j let g=gcd(e_i,e_j). The common-prime elimination now gives the nonnegative norm
R_ij=abs( (-1)^(e_j/g) A_j^(e_i/g) - (-1)^(e_i/g) A_i^(e_j/g)).
Assume every R_ij is nonzero. Use N=max R_ij, B=max(e_j-e_i), H_ij=gcd(R_ij,2^E-1); the identical proof works with the pair-specific H_ij. (If a norm is 1, its constraint is empty.) Thus two or more missing clock marks need not be averaged or forced to share an anchor. Zero resultants are deliberately excluded: the common-prime size bound fails there. This is a finite decision theorem, not a bounded-size efficient algorithm or a prime existence result.

## Exact small replay

A=k2^r; for B=2,3,4,5 the columns give the period t, viable-residue counts, and the actual number of successful steps 1<=M<=100. All 51,175 nontrivial smooth-pair checks and 81,600 actual-pair gcd checks were exact; every successful actual step passed the necessary test. No four-term bank with r<=4 exists for the first four unresolved coefficients; for 67607 only r=3 supports length five. These are all-step impossibility certificates for those specific anchored ranges, not global bounds on arbitrary r.

| k | r | periods | viable counts | actual successes |
|---:|---:|---|---|---|
| 21181 | 1 | 2, 162, 324, 1620 | 0, 0, 0, 0 | 0, 0, 0, 0 |
| 21181 | 2 | 4, 12, 72, 1800 | 2, 0, 0, 0 | 50, 0, 0, 0 |
| 21181 | 3 | 2, 6, 12, 12 | 0, 0, 0, 0 | 0, 0, 0, 0 |
| 21181 | 4 | 8, 72, 144, 720 | 8, 0, 0, 0 | 82, 0, 0, 0 |
| 22699 | 1 | 2, 36, 36, 180 | 0, 0, 0, 0 | 0, 0, 0, 0 |
| 22699 | 2 | 8, 72, 72, 360 | 6, 0, 0, 0 | 50, 0, 0, 0 |
| 22699 | 3 | 2, 18, 36, 180 | 0, 0, 0, 0 | 0, 0, 0, 0 |
| 22699 | 4 | 4, 36, 72, 360 | 2, 0, 0, 0 | 44, 0, 0, 0 |
| 24737 | 1 | 4, 12, 24, 600 | 2, 0, 0, 0 | 50, 0, 0, 0 |
| 24737 | 2 | 2, 6, 12, 180 | 0, 0, 0, 0 | 0, 0, 0, 0 |
| 24737 | 3 | 8, 24, 24, 120 | 6, 0, 0, 0 | 50, 0, 0, 0 |
| 24737 | 4 | 2, 54, 108, 540 | 0, 0, 0, 0 | 0, 0, 0, 0 |
| 55459 | 1 | 2, 6, 12, 60 | 0, 0, 0, 0 | 0, 0, 0, 0 |
| 55459 | 2 | 4, 12, 12, 3000 | 4, 0, 0, 0 | 45, 0, 0, 0 |
| 55459 | 3 | 2, 18, 36, 540 | 0, 0, 0, 0 | 0, 0, 0, 0 |
| 55459 | 4 | 4, 12, 12, 60 | 2, 0, 0, 0 | 49, 0, 0, 0 |
| 67607 | 1 | 4, 12, 24, 120 | 2, 0, 0, 0 | 50, 0, 0, 0 |
| 67607 | 2 | 2, 1296, 1296, 6480 | 0, 0, 0, 0 | 0, 0, 0, 0 |
| 67607 | 3 | 8, 72, 72, 1800 | 8, 6, 3, 0 | 71, 6, 3, 0 |
| 67607 | 4 | 16, 48, 48, 720 | 0, 0, 0, 0 | 0, 0, 0, 0 |
| 78557 | 1 | 4, 36, 36, 180 | 2, 0, 0, 0 | 33, 0, 0, 0 |
| 78557 | 2 | 2, 6, 12, 300 | 0, 0, 0, 0 | 0, 0, 0, 0 |
| 78557 | 3 | 4, 36, 36, 36 | 4, 6, 0, 0 | 89, 17, 0, 0 |
| 78557 | 4 | 2, 18, 36, 180 | 0, 0, 0, 0 | 0, 0, 0, 0 |

Replay kernel:
```js
function gcd(a,b){if(b<0n)b=-b;while(b)[a,b]=[b,a%b];return a}
function pow(a,b,n){if(n===1n)return 0n;let r=1n;for(a%=n;b;b>>=1n,a=a*a%n)if(b&1n)r=r*a%n;return r}
function bank(A,B){
 let ds=[0n];for(let h=1;h<=B;h++)ds.push(A**BigInt(h)-(h%2?-1n:1n));
 let N=ds[B], E=1n,ps=[];
 for(let p=2;p<=B;p++){if(ps.some(q=>p%q===0))continue;ps.push(p);let q=BigInt(p);while(q<=N){E*=BigInt(p);q*=BigInt(p)}}
 let hs=ds.map((d,i)=>i?gcd(d,pow(2n,E,d)-1n):0n);
 let H=hs.slice(1).reduce((a,b)=>a/gcd(a,b)*b,1n), t=E;
 for(let p of ps){let q=BigInt(p);while(t%q===0n&&pow(2n,t/q,H)===1n%H)t/=q}
 let pairs=[];for(let i=0;i<=B;i++)for(let j=i+1;j<=B;j++)pairs.push([i,j,hs[Number(BigInt(j-i)/gcd(BigInt(i),BigInt(j)))]]);
 let good=0,checks=0,hits=0,actualChecks=0;
 for(let m=0n;m<t;m++){let ok=true;for(let [i,j,h] of pairs){if(h===1n)continue;checks++;if(gcd(gcd(A*pow(2n,BigInt(i)*m,h)+1n,A*pow(2n,BigInt(j)*m,h)+1n),h)>1n){ok=false;break}}if(ok)good++}
 for(let m=1n;m<=100n;m++){let z=Array.from({length:B+1},(_,i)=>A*2n**(m*BigInt(i))+1n),ok=true;for(let i=0;i<=B;i++)for(let j=i+1;j<=B;j++){actualChecks++;if(gcd(z[i],z[j])!==1n)ok=false}if(ok){hits++;for(let [i,j,h] of pairs)if(gcd(gcd(z[i],z[j]),h)!==1n)throw Error("necessary test")}}
 return {t:String(t),good,checks,hits,actualChecks}
}
for(let k of [21181,22699,24737,55459,67607,78557])for(let r=1;r<=4;r++)for(let B=2;B<=5;B++)console.log(k,r,B,bank(BigInt(k)*2n**BigInt(r),B));
```

## Archived mechanisms and limits

- [Aliquot binary landing](https://github.com/eliottcassidy2000/math/commit/ef2c71a010b254eedd897624638d0fa9cd5d861c): a resultant/norm and the order of 2 are independent registers. Here the small prime factors of an order are the exact feasibility register.
- [Paley 27 addition phase budget](https://github.com/eliottcassidy2000/math/commit/fb335bd639a9dc765c7156baa89b84d910030f5c): the operation determines the required relative phase. Here the i,j pair and its primitive gap determine which norm should be read.
- [Joint Kummer saturation](https://github.com/eliottcassidy2000/math/commit/85e6a75bae20cc66c92c557aa67f253d0acc2dcb): common marks before stacking; the CRT construction is the simultaneous lift, not independent local choices.

A finite successful progression rules out a covering bank with fewer primes than its length, but cannot rule out a covering bank of arbitrary size or prove a single term prime. The actual minimum 78557 remains open.