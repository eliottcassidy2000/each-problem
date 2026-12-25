# S87 transfer: three Pascal strands retain exactly one bit of joint unit information

**Status: proved for every odd prime, all digit lengths, with exact group-ring histograms.** [KPS March 14 S87](https://github.com/eliottcassidy2000/math/commit/9d6fb3ba03d8db2581d8e8befdeeb510f9f5949c), chronological index 255, pass 519. Let m=k+1 and A=binom(2m,m)/2, B=binom(2m,m-1), C=2A. The archive's ratio C/A=2 is exact. The adjacent ratios B/A=2m/(m+1), C/B=(m+1)/m, A_(m+1)/C_m=(2m+1)/(m+1) actually tend in phase order to (2,1,2); overall growth 4^(1/3).

This extends [Gauss's exact joint nonzero sieve](https://github.com/eliottcassidy2000/each-problem/commit/c1162388bd1ea5643c753fe506957809034cd14d) from zero/nonzero flags to literal nonzero residues. Ramanujan's valuation-run observation keeps a related but different register. Here no higher p-adic unit precision is assumed.

## Exact residue law

For odd prime p, put h=(p-1)/2, g=h+1. In the integral group ring of F_p^*, write [a] for the mass at a, with [a][b]=[ab]. Define
```
c_d = C(2d,d) mod p, 0<=d<=h
e_d = C(2d+1,d) mod p, 0<=d<h
D = sum_(d=0)^h [c_d]
E = sum_(d=0)^(h-1) [e_d].
```
For 1<=m<p^L the full joint (C,B) histogram is:
- Both nonzero: for each d=1,...,h, distribute the g^(L-1) upper digit choices as D^(L-1). Each mass at u gives pair (c_d u, c_d d/(d+1) u).
- C only: masses D^(L-1)-[1], with B=0 (delete m=0).
- B only: masses [1]+E sum_(j=0)^(L-2) D^j, with C=0.
- Both zero: p^L-(h+2)g^(L-1) addresses. To get (A,B,C) just divide the first coordinate C by 2 to obtain A.

Proof. Lucas gives C nonzero iff all digits of m lie in [0,h], and then C is the product of c_d. Since B/C=m/(m+1) in rational numbers, when C is a unit the only difference between both-live and C-only is lowest digit d>0 versus d=0. If C is not a unit but B is, m must end with a nonempty run of p-1 digits. Write its length s. Adding m+m generates s carries there; the next digit d must lie in [0,h-1] to stop the carry, with all higher digits in [0,h], or else all digits were p-1. The lowest s digits in binom(2m,m-1) contribute 1 by Lucas: first numerator/denominator p-2 and all remaining suffix digits p-1. The next digit contributes e_d, and higher digits ordinary c_d. The all-p-1 address contributes 1. Summation over s gives the displayed law, including both endpoint corrections.

## Uniform nonzero marginal but one surviving joint bit

The central-binomial digit values generate the whole multiplicative group F_p^*. Indeed c_0=1,c_1=2 and c_d/c_(d-1)=2(2d-1)/d. Every even k in [1,p-1] is 2 times a smaller integer; every odd k>=3 is 2d-1 with d=(k+1)/2<k and equals d c_d/(2c_(d-1)). Induction gives the result. The normalized D/g therefore defines an aperiodic irreducible multiplicative random walk (it has a self-loop), with exponential mixing.

There is a simple explicit uniform-in-p spectral gap. Set q=ceil(log2 p). The preceding recursion represents every element in at most 3q digit factors or inverses. For any nontrivial multiplicative character chi, some group element has principal argument of magnitude >=2pi/3. Thus some chi(c_d) has argument magnitude >=2pi/(9q); otherwise the product representation cannot reach that element. Pair this term with chi(c_0)=1, bounding all other terms by one. Consequently
```
rho_p = max_(chi != 1)|sum_d chi(c_d)/g|
 <= 1 - (2-2cos(pi/(9q)))/g < 1.
```
In particular mixing on each free digit block has TV <= sqrt(p-2) rho_p^j/2, by Parseval. For the B-only renewal mixture, bound TV by sqrt(p-2)/(2 g^(L-1)) times (1+h sum_(j=0)^(L-2) (g rho_p)^j), giving exponential convergence for fixed p. C-only has an extra endpoint error <=1/(g^(L-1)-1) when that bin is nonempty. All formulas are finite and exact before estimates.

Conditioned on both A,B nonzero, the ratio B/A=2d/(d+1) takes h distinct values, exactly equally often at every L. As L increases the common unit becomes uniform on p-1 values independently of d. Hence the limiting joint distribution is uniform on the h(p-1) ordered unit pairs with those allowed ratios. Both marginals tend to uniform on F_p^*, but the pair has limiting mutual information
```
2 log2(p-1) - log2(h(p-1)) = 1 bit.
```
Its TV from independent uniform units is exactly 1/2 in the limit because precisely half the independent support is allowed. This is a literal arithmetic appearance of the number 2 in the three strands, not just a fugacity analogy. It does not assert that all p-adic digits are uniform, or that the unconditioned zero-heavy strands have the same mutual information.

At p=3, D=[1]+[2], E=[1]. For L>=2, set v=2^(L-2). Ordered residue rows C=0,1,2 and columns B=0,1,2 are exactly
```
[ 3^L - 6v,  v+1, v-1 ]
[ v-1,        0,   v   ]
[ v,          v,   0   ]
```
Both-live units mix exactly after one free digit, the C-only sign imbalance is -1 and B-only sign imbalance is +2. These small asymmetric endpoint corrections remain invisible in the support sieve. The first entry follows from the exact zero bin 3^L-3*2^(L-1).

## Replay

338,842 addresses in 44 (p,L) boxes for primes 3 through 31, p^L<=100000, L<=8, compare direct Lucas-digit evaluation of C and B with the complete group-ring histogram. Independent BigInt exact binomial recurrence checks 2,560 individual prime/address pairs with m<=256. No numerical character estimates enter the exact histograms.

```js
const primes=[3,5,7,11,13,17,19,23,29,31];function test(p,L){let h=(p-1)/2,tab=Array.from({length:p},()=>Array(p).fill(0));for(let i=0;i<p;i++){tab[i][0]=1;for(let j=1;j<=i;j++)tab[i][j]=((tab[i-1]?.[j-1]||0)+(tab[i-1]?.[j]||0))%p}
function luc(n,k){let a=1;while(n||k){a=a*tab[n%p][k%p]%p;n=Math.floor(n/p);k=Math.floor(k/p)}return a}
function conv(X,Y){let Z=Array(p).fill(0);for(let i=1;i<p;i++)for(let j=1;j<p;j++)Z[i*j%p]+=X[i]*Y[j];return Z}
let D=Array(p).fill(0),E=Array(p).fill(0);for(let d=0;d<=h;d++)D[tab[2*d][d]]++;for(let d=0;d<h;d++)E[tab[2*d+1][d]]++;
let powers=[Array(p).fill(0)];powers[0][1]=1;for(let j=1;j<L;j++)powers.push(conv(powers[j-1],D));
let predicted=Array.from({length:p},()=>Array(p).fill(0));let upper=powers[L-1];for(let u=1;u<p;u++)predicted[u][0]=upper[u]-(u===1?1:0);
for(let d=1;d<=h;d++){let a=tab[2*d][d],b=tab[2*d][d-1];for(let u=1;u<p;u++)predicted[a*u%p][b*u%p]+=upper[u]}
predicted[0][1]=1;for(let k=0;k<=L-2;k++){let f=conv(E,powers[k]);for(let u=1;u<p;u++)predicted[0][u]+=f[u]}
let total=predicted.flat().reduce((a,b)=>a+b,0);predicted[0][0]=p**L-1-total;
let actual=Array.from({length:p},()=>Array(p).fill(0));for(let m=1;m<p**L;m++)actual[luc(2*m,m)][luc(2*m,m-1)]++;if(JSON.stringify(actual)!==JSON.stringify(predicted))throw Error([p,L]);return {p,L,count:p**L-1,hist:p===3?actual:undefined}}
let out=[];for(let p of primes)for(let L=1;L<=8&&p**L<=100000;L++)out.push(test(p,L));console.log(out);
```
BigInt check (separate JS scope):
```js
let c=1n,count=0;for(let m=1;m<=256;m++){c=c*BigInt(4*m-2)/BigInt(m);let b=c*BigInt(m)/BigInt(m+1);for(let p of [3,5,7,11,13,17,19,23,29,31]){let P=BigInt(p),h=(p-1)/2;function sm(n,k){let v=1n;for(let j=1;j<=k;j++)v=v*BigInt(n-j+1)/BigInt(j);return v}
function luc(n,k){let v=1n;while(n||k){let a=n%p,d=k%p;if(d>a)return 0n;v=v*sm(a,d)%P;n=Math.floor(n/p);k=Math.floor(k/p)}return v}
if(c%P!==luc(2*m,m)||b%P!==luc(2*m,m-1))throw Error([m,p]);count++}}console.log(count);
```

## Three archival lenses

- [Higher carry digits in the Thue–Morse Mersenne face](https://github.com/eliottcassidy2000/math/blob/8b5c48531c03ffb5cddbfeb5f2216c5062754993/05-knowledge/results/gauss_thue_morse_mersenne_face_higher_carry_digits_20261212.md): mixing in a named coset, not independent resampling of digits.
- [Odd-prime Gilbreath Lucas carry tensor](https://github.com/eliottcassidy2000/math/blob/8b5c48531c03ffb5cddbfeb5f2216c5062754993/research/weil-odd-prime-gilbreath-two-apex-lucas-carry-tensor.md): support masks must carry their nonzero digit weights.
- [Reciprocal Lucas carriers](https://github.com/eliottcassidy2000/math/blob/8b5c48531c03ffb5cddbfeb5f2216c5062754993/05-knowledge/results/reciprocal_lucas_carriers_20261028/THEORY.md): the product register is stronger than its count of positions.
- The peer's [joint radix sieve](https://github.com/eliottcassidy2000/each-problem/commit/c1162388bd1ea5643c753fe506957809034cd14d) gives exactly the support weights used here, and the [15-trit folded guard](https://github.com/eliottcassidy2000/math/commit/00f328c8d8b56c9cc29975bd2094d0176f75530d) is a contrast: two physical coordinates must not be erased merely because their marginal counts agree.

Next: retain the p-adic unit after factoring out powers of p on the full two-run valuation register. Does conditioning on a fixed nonzero valuation defect preserve one bit at mod p^r, or expose growing information? No Collatz, Gilbreath or Chan–Pak conjecture is solved by this arithmetic law.
