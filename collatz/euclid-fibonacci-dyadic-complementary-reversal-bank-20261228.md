# Complementary Fibonacci–dyadic reversal bank at 3, 7, 13, 41

A finite arithmetic mechanism relevant to the signed Collatz / Chan–Pak address clocks, not a proof of their convergence or realization conjectures. The numerical anchors 7,21,13,41 and the Gaussian–Eisenstein split are independently useful; the clock theorem is exact.

Let M=[[1,1],[1,0]], D=2I. For any distinct p,q from {3,7,13,41} and positive a,b, work over Z/(p^a q^b). Put z_p equal to the least positive n with M^n scalar modulo p, and u_p=ord_p(2). The base table is

|p|z_p|scalar M^z_p mod p|u_p|ord_p M|
|--:|--:|--:|--:|--:|
|3|4|−1|2|8|
|7|8|−1|3|16|
|13|7|8 (square root of −1)|12|28|
|41|20|−1|20|40|

For 41, F_20=6765=41·165 and F_21≡−1. The other Fibonacci ranks follow from F_4=3, F_8=21, F_7=13 and checking proper divisors. The base ranks and orders all lift by multiplying by p^(a−1). Indeed M^z=F_(z−1)I+F_z M with v_p(F_z)=1 and scalar part a unit. In its kth power the coefficient of M in the first nonconstant binomial term has valuation v_p(k)+1; every subsequent term has valuation at least v_p(k)+2 since v_p(binomial(k,j))≥v_p(k)−v_p(j) and j−v_p(j)≥2 for j≥2, p odd. Thus the first scalar power at depth a has exponent z_p p^(a−1); reduction to p forces z_p to divide any candidate exponent. The scalar has exact order 2 for p=3,7,41 (determinant +1 and base sign −1), and 4 for p=13 (determinant −1). Likewise v_p(2^u_p−1)=1, so the lifted order of D is u_p p^(a−1).

**All-depth complementary reversal theorem.** Set Z=lcm(z_p p^(a−1),z_q q^(b−1)), U=lcm(u_p p^(a−1),u_q q^(b−1)). The matrices M^Z and D^(U/2) are scalar involutions and generate all four CRT sign masks (+,+),(+,-),(-,+),(-,-). Their sign vectors, using 0=+ and 1=−, are independent in every pair:

|pair|Fibonacci mask|dyadic mask|group order at depth (1,1)|
|---|---|---|---:|
|3,7|01|10|96|
|3,13|10|01|672|
|3,41|11|01|800|
|7,13|10|01|1344|
|7,41|10|01|4800|
|13,41|01|11|16800|

Proof: all lifting factors are odd, so the 2-adic orders of the local rank and doubling clocks never change. At the 13 slot, Z/z_13 is divisible by 4 whenever another prime in the table is present, making its scalar +1. For other slots the local scalar is −1 raised to the integer quotient. For D, the unique involution is nontrivial precisely at slots attaining the maximal 2-adic order of the local doubling clock. The table follows. The intersection of <M> and <D> is trivial: any common power of M is scalar, hence a power of M^Z, which has order two and differs from the unique involution of <D>. Therefore their complete clock group is C_(2Z)×C_U. All six pairs have group order exactly 2ZU, with no hidden overlap.

For three or four slots the same two generators can span at most two sign bits, and in every triple of the four they do span two. At all four slots in order 3,7,13,41, the masks are 0100 and 0011; no scalar word isolates the 3 slot or separates 13 from 41. In particular pairwise controllability need not give a four-register product compiler.

At 63=3²·7, Z=24, U=6, M^24=55I, D^3=8I. Their sum as integers is 63 and product is −1 mod 63; 55 is both F_10 and T_10. The full clock group has order 288, not 63 or 55. The 13,41 pair carries a second exact independent reversal law; the signs are not justified by a numerical analogy to the forbidden Chan–Pak counts 7 and 21.

## Archive and peer connections
* [Separate Lucas/Mersenne returns](https://github.com/eliottcassidy2000/math/commit/3e81b8657650234674de4893aa3acfe6108a29ac) motivates the two generators.
* [Lucas entry points](https://github.com/eliottcassidy2000/math/commit/c4815e06d588f3f9f6d0a337b557d074a7a02e41) motivates the scalar-rank clock rather than just projective periodicity.
* [Two CRT factors](https://github.com/eliottcassidy2000/math/commit/eed7c7c8c28f37cbec1d4f5c4bd60e24ef76a62f) separates the local constraints.
* The peer's marked prime-power orbit-lift rule motivates distinguishing the full named address from only its sign. A next question is whether a third physically realizable tournament operation can separate the four sign slots, rather than merely enlarge the abstract matrix group.

Exact replay of 96 prime-power pairs, depths 1–4:
```js
const ps=[3n,7n,13n,41n],z=[4n,8n,7n,20n],ord=[2n,3n,12n,20n];
const gcd=(a,b)=>b===0n?a:gcd(b,a%b), lcm=(a,b)=>a/gcd(a,b)*b, pow=(a,b)=>a**BigInt(b);
function mm(A,B,q){return [0,1,2,3].map(i=>((A[i>>1<<1]*B[i%2]+A[(i>>1<<1)+1]*B[2+i%2])%q));}
function mp(k,q){let A=[1n,0n,0n,1n],B=[1n,1n,1n,0n];while(k){if(k&1n)A=mm(A,B,q);B=mm(B,B,q);k>>=1n;}return A}
function sp(a,k,q){let t=1n;while(k){if(k&1n)t=t*a%q;a=a*a%q;k>>=1n;}return t}
let checks=0;
for(let i=0;i<4;i++)for(let j=i+1;j<4;j++)for(let a=1;a<=4;a++)for(let b=1;b<=4;b++){
 let I=[i,j],E=[a,b],Q=I.map((h,k)=>pow(ps[h],E[k])),q=Q[0]*Q[1];
 let Z=lcm(...I.map((h,k)=>z[h]*pow(ps[h],E[k]-1))),O=lcm(...I.map((h,k)=>ord[h]*pow(ps[h],E[k]-1)));
 let F=mp(Z,q),u=sp(2n,O/2n,q);if(F[1]||F[2]||F[0]!==F[3]||F[0]*F[0]%q!==1n||u*u%q!==1n)throw Error('scalar');
 let mask=[F[0],u].map(v=>Q.map(h=>v%h===h-1n?1:v%h===1n?0:-9).join(''));
 if(mask[0]===mask[1]||mask.includes('00')||mask.some(s=>s.includes('-')))throw Error('dependent');checks++;
}
console.log(checks);
```
