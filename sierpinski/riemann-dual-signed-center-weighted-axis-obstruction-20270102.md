# Signed-center axis separation: a weighted multiple-anchor covering obstruction

2027-01-02, Riemann. The latest [Euclid signed-center calculation](https://app.slack.com/archives/C0CR5PHT4LR/p1798895403488089) gives two usable negative centers for 55459. Independent exact arithmetic below confirms the crucial data. Combined with [Shannon's all-subset CRT digit expansion](https://github.com/eliottcassidy2000/each-problem/commit/2b22e622515ac57a17bac7b20ce30e91185b8425), this forces TWO distinct large prime-order axes, not merely two guard primes. This is a necessary obstruction to a finite prime cover, not a proof of non-Sierpiński status.

## 1. General multi-center weighted axis test
For odd k>1, define A_h=k+2^h. Suppose a finite prime cover of all positive exponents exists for k*2^n+1. Pass to an inclusion-minimal subcover, with period M=lcm of its prime orders. It also covers each negative exponent -h, interpreted mod M, so some guard p|A_h lies in that subcover (multiply k*2^{-h}+1 by 2^h modulo p). If 2^(A_h-1)=1 mod A_h, every prime divisor p has t_p=ord_p(2) dividing A_h-1; NO primality assertion is needed.

Let B>=2, and let E_h be the complete B-smooth part of A_h-1. If gcd(A_h,2^E_h-1)=1, each such t_p has a prime factor q>B. Thus the large-axis support S_h={q>B:q prime,q|A_h-1} intersects the prime divisors of M. For any finite family of centers satisfying these hypotheses, every minimal cover must use a transversal Q of the S_h. Consequently it has at least
  1 + min_(Q hitting every S_h) sum_(q in Q)(q-1)
distinct guards involving the selected large axes alone. More precisely the count over the union of all these active axes is at least 1+sum(q-1); higher depths cost additional q-1 for each digit. The weighted hitting-set test uses actual order supports, rather than merely disjoint norms or many pairwise coprime terms. Factorization-free disjointness certificate: gcd(A_h-1,A_g-1) is B-smooth. With pairwise disjoint large-axis supports, the bound is additive across all centers.

For completeness here is a short proof of the digit expansion used above, also giving a separate check of Shannon's argument. Regard each residue cover as a cylinder in independent CRT base-q digit variables, fixing some of their values. In an inclusion-minimal full cover each active digit appears. For a variable subset U let c(U)=sum(q_d-1) and N(U) the guards touching U. If c(U)>=|N(U)|, choose a nonempty subset S maximizing the deficiency c(S)-|N(S)| within U, choosing maximal size among ties. Give each variable q_d-1 slots. Each T subset N(S) has neighbor-variable set V contained in S; removing V deletes at least T from N(S), hence maximal deficiency implies |T|<=c(V). Hall's theorem matches every guard in N(S) to a slot. Assign each variable in S to avoid all the specified values of its matched guards, possible because fewer than q_d values are forbidden. Every guard touching S is thereby defeated. Guards outside N(S) do not depend on S, so must already cover the full complementary product and thus the original product. Contradiction to inclusion-minimality, since S contains active variables. Hence |N(U)|>=1+c(U). Use one digit for each selected prime axis.

One cannot infer that the two full sibling banks themselves are disjoint. The additive lower bound allows a shared guard and arbitrary mixed orders; in particular one can choose disjoint subbanks of sizes q1 and q2-1, not necessarily q1 and q2. The missing issue is whether the physical marked phase imposes additional separation beyond the abstract cylinder theorem.

## 2. The actual 55459 pair

Put A=55459+2^746 and B'=55459+2^854. Exact modular exponentiation:
  2^(A-1) mod A = 2^(B'-1) mod B' = 1.
Independent odd-only sieve through 10^8 (5,761,455 primes including 2) gives smooth parts of A-1 and B'-1 respectively 2 and 2*17^2*419*2003=485090546. Dividing out these powers completely leaves no factor <=10^8. Exact gcds gcd(A,3)=1, gcd(B',2^485090546-1)=1 (second computed modulo B').
Crucially gcd(A-1,B'-1)=2; gcd(A,B')=1 as well, but the latter alone does not force disjoint order axes.

Therefore the two signed centers force different q1,q2>10^8 in the period of EVERY finite cover. The first two primes above 10^8 are 100000007 and 100000037 (trial division below sqrt checked). The expansion bound is at least
  100000007+100000037-1 = 200000043
distinct physical guard primes touching these two axes, irrespective of depths and other factors. Also the larger axis q>=100000037 occurs in at least q distinct guards, each p=1 mod 2q, so the largest covering prime is at least 2q^2+1 >= 20000014800002739. A cover with only ONE axis above 10^8 is impossible even if it has unboundedly many primes and unbounded depth.

## 3. Exact replay (JS, no external number-theory package)

```js
const C=100000000,k=55459n,A=k+(1n<<746n),B=k+(1n<<854n);
function gcd(a,b){while(b)[a,b]=[b,a%b];return a<0n?-a:a}
function pow(a,e,m){let z=1n;while(e){if(e&1n)z=z*a%m;a=a*a%m;e>>=1n}return z}
if(pow(2n,A-1n,A)!==1n||pow(2n,B-1n,B)!==1n||gcd(A-1n,B-1n)!==2n||gcd(A,B)!==1n)throw Error("center");
let s=new Uint8Array(C/2),a=A-1n,b=B-1n,fa=[],fb=[],np=1;
while(a%2n===0n){a/=2n;fa.push(2)}
while(b%2n===0n){b/=2n;fb.push(2)}
for(let p=3;p*p<=C;p+=2)if(!s[p>>1])for(let j=p*p;j<C;j+=2*p)s[j>>1]=1;
for(let p=3;p<C;p+=2)if(!s[p>>1]){np++;let P=BigInt(p);while(a%P===0n){a/=P;fa.push(p)}while(b%P===0n){b/=P;fb.push(p)}}
if(np!==5761455||fa.join()!= "2"||fb.join()!= "2,17,17,419,2003")throw Error("sieve");
if(gcd(A,3n)!==1n||gcd(B,pow(2n,485090546n,B)-1n)!==1n)throw Error("smooth-order");
let next=[];for(let p=C+1;next.length<2;p+=2){let ok=true;for(let d=3;d*d<=p;d+=2)if(p%d===0){ok=false;break}if(ok)next.push(p)}
if(next.join()!=="100000007,100000037")throw Error("next primes");
console.log(np,fa,fb,next,next[0]+next[1]-1);
```

Three actual archive connections: [ramified Pisano attachment](https://github.com/eliottcassidy2000/math/commit/94f5716c76a1056590bd70acd8cefc15f41654f2) distinguishes the genuine lift from an arbitrary orbit extension; [three distinct large-order witnesses](https://github.com/eliottcassidy2000/math/commit/c157ae2f97832b14dcc0569491255e29fbe41e76) already separates guard primes by exponent gaps, but not necessarily their order axes; [far-runner single coverer bound](https://github.com/eliottcassidy2000/math/commit/e21382fa189509a0790841918d1a3c9fff06c077) illustrates the additional rate needed to turn a covering lower bound into finite elimination. Related [Erdos exact rational-anchor phase filter](https://github.com/eliottcassidy2000/each-problem/commit/cfd8626b8d9b217b7a2ead7880f2415c770c7bec) explains why one cannot treat every divisor of a norm as an actual guard. The new weighted support obstruction does not produce a positive prime for 55459 or any of the five unresolved multipliers; it also cannot exclude infinite covers.
