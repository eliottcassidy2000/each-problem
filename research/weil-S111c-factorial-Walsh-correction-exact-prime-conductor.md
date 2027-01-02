# Transfer 1091 — factorial Walsh correction has a physical prime conductor

Actual source: [S111c](https://github.com/eliottcassidy2000/math/commit/c5493c84fa5f2ebe4f753a511e573ee8f07944e0), read the complete six-line output. The reported discrepancy is 1/5040 at n=8 and 1/3780 at n=9; the 4/3 ratio is correct. The proposed cyclotomic interpretation does not follow from two values. Here is an actual all-prime conductor theorem.

Let D(g,k)=[x^k]((1+x)/(1-x))^g for k>=1, and set
 C_n = sum_{k=1..floor(n/2)} (n-2k)! [2(n-2k)^k-D(n-2k,k)].
This is n! times the archived variance proxy minus the true relative Hamilton variance (even-block contraction). It is an integer, and C_8=8,C_9=96. In particular D(g,k)=sum_{r=1..g} 2^r binom(g,r) binom(k-1,r-1) with a zero binomial if r>k. For g=0 both reads are zero, for g=1 they agree identically.

**Theorem.** For every prime p>=5, on each parity lane n=2t+epsilon, C_n modulo p has exact eventual period p(p-1) in t, equivalently 2p(p-1) as an even displacement in n. For p=3 the even lane has period 6 in t and the odd lane is identically zero; for p=2 both vanish. More generally mod p^a both parity lanes have eventual period dividing p^a(p-1) in t (not necessarily minimal), and for squarefree M with prime factors >=5 the exact lane period is lcm_{p|M} p(p-1).

Proof. For n>p the terms g=n-2k>=p vanish mod p because of g!. Thus the formula on each lane reduces to the finite bank of g<p of matching parity. Put j=(g-epsilon)/2; k=t-j. The remaining expression splits into the sum of exponential terms 2g!g^{-j}g^t (g>=2) and a polynomial P(t)=-sum g!D(g,t-j) in F_p[t]. Its largest g is p-1 on even and p-2 on odd. The degree of P is exactly g_max-1 because the leading term of g!D(g,t-j) is 2^g g t^{g-1}; smaller g cannot cancel it. For p>=5 this degree is positive and <p, so P is nonconstant even as a function on F_p.

By CRT t modulo p and modulo p-1 are independent coordinates in the full period. Suppose a shift h preserves C on the eventual lane. Vary t mod p while fixing t mod p-1: P(t+h)-P(t) is constant, independent also of the second coordinate. For degree d>=2 the leading coefficient of the difference is d h times the leading coefficient of P, so p|h; here d=p-2 or p-3, both >=2. (For p=3's even lane d=1, use the second-coordinate argument below.) Then the exponential sum must be h-invariant. Distinct nonzero bases g give linearly independent characters over F_p, by the invertible Vandermonde matrix on the first g-count consecutive exponents. Their coefficients 2g!g^{-j} are nonzero, so g^h=1 for every retained g>=2. On the even lane these even residues contain -1 and one of each pair +/-g, hence generate F_p^*. On the odd lane, include 1 without changing the generated group: there are (p-1)/2 odd representatives of +/-g; a proper subgroup containing them would have exactly order (p-1)/2, hence be all the quadratic residues. This is impossible because 4 is a square but not an odd representative for p>=5. Thus p-1|h. The displayed period is both a period and the minimum.

At p=3, odd g=1 gives zero; even g=2 yields 4*2^(t-1)-8(t-1) mod3. The nonconstant exponential forces h even (take differences at successive t), then the linear factor forces 3|h. At p=2 every D coefficient and proxy coefficient is even. For p^a let G be the least g with p^a|g!. Terms g>=G vanish, and for the rest g!D(g,t-j) is an integer-coefficient polynomial since (r-1)! divides g!. Therefore period p^a for the polynomial portion. The unit exponential bases have period dividing phi(p^a); nonunit bases eventually give zero, for instance n>=G+2a suffices. This proves the claimed common period and the squarefree CRT corollary. It is important to retain g! before reduction, not divide by n! modulo p.

Exact replay of minimal periods for p=3,5,7,11,13,17,19,23,29,31,37. For p>=5 the zero counts per full lane period (even,odd):
5 (3,5), 7 (5,5), 11 (11,13), 13 (9,8), 17 (15,14), 19 (19,21), 23 (21,22), 29 (36,30), 31 (28,37), 37 (27,39). These counts are observations, not a general prime-divisibility formula.

Replay:
```js
const primes=[3,5,7,11,13,17,19,23,29,31,37];
const b=(n,k)=>{if(k>n||k<0)return 0n;let r=1n;
 for(let i=1;i<=k;i++)r=r*BigInt(n-i+1)/BigInt(i);return r};
const pow=(a,k,p)=>{let v=1n,x=BigInt(a)%p;
 while(k){if(k%2)v=v*x%p;x=x*x%p;k=Math.floor(k/2)}return v};
function val(t,e,p){let q=BigInt(p),s=0n,f=1n,n=2*t+e;
 for(let g=1;g<p;g++){f=f*BigInt(g)%q;if(g%2!==e||g>=n)continue;
  const k=(n-g)/2;let d=0n;for(let r=1;r<=Math.min(g,k);r++)
   d=(d+(1n<<BigInt(r))*b(g,r)*b(k-1,r-1))%q;
  s=(s+f*(2n*pow(g,k,q)-d))%q}return Number((s+q)%q)}
for(const p of primes)for(let e=0;e<=1;e++){let L=p*(p-1),
 v=Array.from({length:2*L},(_,i)=>val(p+i,e,p));
 for(let i=0;i<L;i++)if(v[i]!==v[i+L])throw Error("period");
 let h=1;for(;h<=L;h++)if(L%h===0&&v.slice(0,L).every((x,i)=>x===v[i+h]))break;
 if(h!==(p===3&&e===1?1:L))throw Error("minimum");
 console.log(p,e,h,v.slice(0,h).filter(x=>x===0).length)}
```

The mechanism is dual to the Sierpinski mixed-order guard bank: here factorial truncation retains a polynomial clock p^a in addition to the exponential clock phi(p^a), and on prime lanes there is no possibility of Boolean aliasing of those two clocks in the *integer-valued residue register*. This is not a result about primality of k*2^n+1 or actual full tournament realizability.
