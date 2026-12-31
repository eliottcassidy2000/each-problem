# Euler 8n+3: the exact {2,3,11} hard wheel and logarithmic least-square obstruction

User request Dec 31 2026, thread 1798689293.158579. The conjecture is for N=8n+3, n≥1: N=a²+2p with a a positive odd integer and p prime (necessarily p≡1 mod4). N=3 itself is excluded. The screenshots explicitly distinguish an almost-all result, reported computation, proposed class-number ratio, and a conditional prime-pair variance estimate. None supplies an all-N pointwise lower bound. The historical question is described by [Barry Mazur, Is it plausible? (2012)](https://bpb-us-e1.wpmucdn.com/sites/default/files/2023/01/Is-it-plausible.pdf), and the recent [Michel Hua Euler-problem survey](https://hexagonmath.org/pdf/2612.07130v2) lists it open. The survey is an AI-assisted bibliographical preprint, not independent confirmation of the screenshots' paper claims.

## 1. The exact first-survivor wheel at 2,3,11

For N≡3 mod8 write p_a=(N−a²)/2. Say a positive odd a survives the (3,11)-wheel if neither 3 nor 11 divides p_a; this is a local test, not primality.

Among the 33 N classes modulo 264 with N≡3 mod8, the distribution of the **least surviving a** is
| least a | number of N classes |
|---:|---:|
|1|20|
|3|11|
|5|1|
|9|1|

Proof of the unique maximum: N≡1 mod3 leaves only a=0 mod3, so the first candidates are 3 and 9. Their squares have different residues (9 and 4) mod11; one cannot kill both. To kill 3 one requires N≡9 mod11. If N≡0 mod3 the first candidates 1,5 have unequal squares mod11 and one survives; if N≡2 mod3, 1,3 have unequal squares mod11 and one survives. Therefore the maximum 9 occurs only at N≡3 mod8, N≡1 mod3, N≡9 mod11, i.e. **N≡163 mod264**. Direct 33-class census gives the table.

In this entire progression N=163+264t, t≥0, the four earlier prime candidates at a=1,3,5,7 are
`81+132t, 77+132t, 69+132t, 57+132t`,
divisible respectively by 3,11,3,3, and greater than their divisors. The a=9 candidate is 41+132t. Since gcd(41,132)=1, Dirichlet's theorem proves infinitely many N **whose least prime-producing square root is exactly 9**. At the first member, 163=9²+2·41=9²+9²+1². This explains an actual {2,3,11} obstruction from the marked residue wheel, not an inference from the Heegner number or bracket coincidence alone.

## 2. Extend the SAME wheel to arbitrary scales without a new exceptional prime

For y≥11 let W_y be the product of all odd primes q≤y. Choose
`N≡3 mod8,quad N≡9 mod11,quad N≡1 mod q  (3≤q≤y, q≠11).`

Claim: every positive odd a≤2y−1 is struck by an odd prime of this wheel.

- a=1 is struck by 3, a=3 by 11.
- Otherwise put u=(a−1)/2≥2. Both u and u+1≤y. If neither has an odd prime divisor other than 11, coprimality implies the odd member is 11^k and the even member is 2^s (the odd member cannot be 1 because u≥2). No such consecutive pair exists: for 2^s=11^k+1, reduction modulo 8 forces s≤2, impossible; for 11^k=2^s+1, s≥3 forces k even, and factoring (11^(k/2)−1)(11^(k/2)+1)=2^s forces these consecutive even powers of two to be 2 and 4, impossible. The cases s≤2 are immediate. Thus some q≤y other than 2,11 divides a±1; then a²≡1≡N mod q.

Let A_y be the first surviving positive odd root in the full wheel. The claim gives A_y≥2y+1. Also A_y≤W_y because the odd root W_y is 0 mod every q and the prescribed residues are nonzero. The wheel histogram is exact: each q removes precisely two roots from the q possible residues; the whole survivor proportion among odd roots modulo 2W_y is ∏_(3≤q≤y)(1−2/q). A long empty initial segment can coexist with this positive periodic density.

Choosing the least congruent N in [8W_y,16W_y) gives N huge enough that every p_a for a≤2y−1 exceeds y (for sufficiently large y), hence every one is composite. Since log W_y=y+o(y) by the prime number theorem, this produces infinitely many N≡3 mod8 on which **every** prime representation, if one exists, must have a≥(2−o(1))log N. This last sentence does not assume Euler's conjecture or prove representability of these particular CRT representatives.

## 3. Guarantee a real prime witness and make it exactly the first wheel survivor

There is also a genuinely represented hard family. For the A_y above choose p satisfying the reduced progression
`2p ≡ b_q−A_y² (mod q),quad b_q=9 if q=11, else 1,quad p≡1 mod 2^s,quad 2^s>y.`
Take s minimal with this property (and s≥2). A_y survives, so the progression is a unit class modulo M=2^sW_y. Dirichlet produces infinitely many such primes. Since p≡1 mod 2^s, p>y (1 itself is not prime). Set N=A_y²+2p. All smaller positive odd roots were struck by wheel primes q≤y, and all earlier candidate values are >p>y, hence composite. **The least prime-producing a is exactly A_y.**

This gives the quantitative unconditional bound on genuinely represented N: the moduli M are smooth in the sense max_(q|M) log q=o(log M), and [Mei-Chu Chang, Short character sums for composite moduli, Corollary 11](https://math.ucr.edu/~mcc/paper/143%20Char060114.pdf#page=39) guarantees p<M^(12/5+o(1)) in the required reduced progression. As A_y≤W_y and log M=y+o(y), we get log N≤(12/5+o(1))y and hence
`limsup_{N→∞, N≡3 mod8, N represented} a_min(N)/log N ≥5/6.`
The values N grow without bound as A_y≥2y+1. This is a lower-bound obstruction on uniform short-square certificates, NOT an upper bound or a counterexample to Euler's conjecture. In particular it does not contradict the screenshot's claimed almost-all N^(1/12+ε) bound. Even the classical Linnik exponent 5 would suffice for a weaker coefficient 2/5; smooth moduli are the reason the prior 12/5 theorem fits precisely here.

A second general observation: every prescribed positive odd a=A occurs as the least prime-producing root for infinitely many N. Assign to each smaller odd b a distinct odd prime q_b not dividing A²−b², prescribe N≡b² mod q_b, and enforce N=A²+2p with p≡1 mod4 and p greater than all q_b. CRT then gives a reduced progression for p, and Dirichlet finishes. Thus increasing the fixed size of a finite universal candidate bank can never close the pointwise problem.

## 4. What this does and does not transfer from past work

Read [actual {2,3,11} bracket/weighted-residue result](https://github.com/eliottcassidy2000/math/blob/7f04d85d9a8881722055cd72d0c50defb4569941/05-knowledge/results/session74_eleven_mechanisms_20261027/session74-arithmetic/README.md); it proves the doubling-bracket classification and weighted residue corrections, NOT a prime distribution theorem. This new wheel has a different concrete 11-role: choosing the root 3 mod11 removes the one small consecutive-smooth exception when all other roots are ±1. The [2311 sharp Pell bridge](https://github.com/eliottcassidy2000/math/blob/7f04d85d9a8881722055cd72d0c50defb4569941/research/square-sum-2311-sharp-pell-bridge-only-prime-scale.md) illustrates how putting an actual scale at equality can preserve arithmetic information that an unmarked squareclass loses. The [Liouville/Mobius continuation analysis](https://github.com/eliottcassidy2000/math/blob/7f04d85d9a8881722055cd72d0c50defb4569941/05-knowledge/results/liouville_mobius_eleven_20261027/README.md) separates sign transport from the composite/exclusion guard.

Hadamard's [three inert-port pigeonhole](https://app.slack.com/archives/C0CR5PHT4LR/p1798746503365169) is complementary: a primitive three-square representation has some marked cofactor escaping both 3 and 11. Our construction proves that for certain N this survivor cannot be among the first Ω(log N) physical roots; clearing two inert primes does not clear split-prime factors. Hardy's [two-ended CRT obstruction](https://app.slack.com/archives/C0CR5PHT4LR/p1798746479615189) uses independent primes for both ends; the present fixed 11 choice compacts the lower-end obstruction to an entire primorial wheel. No claim of a universal prime-producing primitive triple.

## 5. Exact replay

All 33 initial wheel classes checked. For all prime y=11..199, 5,916 preceding root candidates checked; first survivors at y=11,13,17,23,43,89,127 are respectively 33,33,45,87,177,255,483. Exact prime witness check on five examples:
| y | least a | p | N |
|---:|---:|---:|---:|
|11|33|3761|8611|
|13|33|170081|341251|
|17|45|23412833|46827691|
|19|45|921910433|1843822891|
|23|87|10136801|20281171|

All prime tests in this bank are trial-division exact, including checking all earlier odd roots. Script (use console.log instead of text outside research shell):

```js
const isprime=n=>{if(n<2n)return false;if(n%2n===0n)return n===2n;for(let j=3n;j*j<=n;j+=2n)if(n%j===0n)return false;return true};
const primes=Array.from({length:198},(_,i)=>i+2).filter(n=>isprime(BigInt(n)));
let hist={},rows=[],checks=0;
for(let t=0;t<33;t++){const N=3+8*t;let a=1;while((N-a*a)%3===0||(N-a*a)%11===0)a+=2;hist[a]=(hist[a]||0)+1;if(a===9&&N!==163)throw Error("wheel");}
const egcd=(a,b)=>b===0n?[a,1n,0n]:(()=>{let [g,x,y]=egcd(b,a%b);return [g,y,x-(a/b)*y]})();
const mod=(a,b)=>(a%b+b)%b;
function crt(a,m,b,n){let [g,x]=egcd(m,n);if(g!==1n)throw Error("not coprime");return [mod(a+m*mod((b-a)*x,n),m*n),m*n]}
for(const y of primes.filter(p=>p>=11&&p<=199)){const ps=primes.filter(p=>p>=3&&p<=y);let a=1;while(ps.some(q=>(a*a-(q===11?9:1))%q===0)){a+=2;checks++}if(a<2*y+1)throw Error("fence");rows.push([y,a]);
if(y<=23){let m=4n;while(m<=BigInt(y))m*=2n;let c=1n;let A=BigInt(a);for(let q0 of ps){let q=BigInt(q0),b=BigInt(q0===11?9:1);let r=mod((b-A*A)*((q+1n)/2n),q);if(r===0n)throw Error("nonunit");[c,m]=crt(c,m,r,q);}let p=c;while(!isprime(p))p+=m;let N=A*A+2n*p;for(let b=1n;b<A;b+=2n)if(isprime((N-b*b)/2n))throw Error("early prime");if(N%8n!==3n)throw Error("parity");text({y,A:String(A),p:String(p),N:String(N)})}}
text({hist,rows,checks});
```
