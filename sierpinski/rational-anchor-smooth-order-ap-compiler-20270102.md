# Rational anchors for arithmetic-progression coprime packs

2027-01-02. The fixed-norm progression identity in [our earlier proof](https://github.com/eliottcassidy2000/each-problem/commit/e7be728c7065d8524bab3342aad94e0990272405) prompted stronger positive and signed integer-anchor smooth-order compilers. The following extension permits a genuine rational anchor, not a starting exponent. It opens an additional search variable but does not establish unbounded packs.

## 1. Rational anchor theorem

Let k>1 be odd, B>=2, a/b a reduced rational number (b>0), all prime factors of b greater than B. Put U=(-k)^b 2^max(a,0), V=2^max(-a,0), C=|U-V|, H=max(|U|,V). Since k is odd >1, |U| != V; C is odd unless a=0; in all cases ignore the prime 2. Suppose no odd prime divisor of C has its doubling order supported entirely on primes <=B.

Let P be the product of primes <=B and let E=B*bitlength(H)+1. Set M=P^E. Choose a positive integer r with br=a mod M (possible since gcd(b,M)=1). Then the B+1 terms k*2^(r+iM)+1, 0<=i<=B, are pairwise coprime.

Proof. If p divides two terms with index gap d in [1,B], then p is odd and t=ord_p(2) divides dM. At either term with exponent n=r+iM, we have (-k)^b 2^(bn)=1 mod p, while bn-a is a multiple of M. Therefore U/V = 2^(a-bn) mod p and raising to d gives p|U^d-V^d. This integer is nonzero and has absolute value at most 2H^B, so t<=p-1<2^(B*bitlength(H)+1). Every prime axis of t is <=B since t|dM. Every prime-power exponent of t is consequently <=E, hence t|M. This forces U/V=1 mod p, so p|C with B-smooth doubling order, contradiction.

For b=1 this includes both signed and positive integer anchors. For b>1 the norm is a new arithmetic object; the actual positive progression start is constructed through an inverse mod M, not by pretending that fractional powers of two are integers.

## 2. Factor-free smooth test and five rational anchors

For any odd C>1, define L as the product of the largest powers q^e<C over primes q<=B, omitting q>=C. If gcd(C,2^L-1)=1 then the smooth-order condition holds: every B-smooth order of an odd prime p|C is <=p-1<C, so divides L. Compute the huge exponent L without constructing it: successively raise the residue 2 modulo C to those prime powers.

With B=100 and b=101, the following negative rational anchors are verified, using C=k^101+2^h (a=-h) and 25 prime axes. All are genuinely nonintegral and b is coprime to the step modulus.

| k | a | b | bits of C | final residue hex suffix |
|---:|---:|---:|---:|---|
|21181|-20|101|1452|edc9c182511408ed6fab0b69|
|22699|-322|101|1462|2aca70bbef6c1708461f4e94|
|24737|-13|101|1475|d5ee74f37611bbb9837b86cf|
|55459|-10|101|1592|d84f5f9d6e20b1b2515e21b4|
|67607|-89|101|1621|14e905d9777e2b7b5fd659ed|

All five final gcds equal one, so the rational-anchor construction supplies 101-term AP packs. This does not improve the much larger recent positive/signed anchor lengths; the purpose is to verify a genuinely new norm family, not set a finite record.

Independent check of the concurrent 100,001-term positive anchor claim: for B=100000, exactly 9592 prime axes are <=B, and the anchors r=(68,190,607,130,531) in the same k order produce C=k2^r+1 and final gcd 1 in all five cases. Their bit lengths are 83,205,622,146,548; final residue hex suffixes are 1fd027b806b56ef9db654, 898d6a4cc95af01a32306570, b5f9ded02e35da2878f30db4, 9863d99952422c72ad8ab9ff, 0d090612032aecff1bb1252b.

## Replay

```js
const gcd=(a,b)=>{while(b)[a,b]=[b,a%b];return a<0n?-a:a};
const pow=(a,b,m)=>{let z=1n;while(b){if(b&1n)z=z*a%m;a=a*a%m;b>>=1n}return z};
function primes(B){const f=new Uint8Array(B+1),P=[];for(let i=2;i<=B;i++)if(!f[i]){P.push(i);for(let j=i*i;j<=B;j+=i)f[j]=1}return P}
function smooth(C,P){let z=2n;for(let q0 of P){let q=BigInt(q0);if(q>=C)continue;let e=q;while(e*q<C)e*=q;z=pow(z,e,C);}return [gcd(z-1n,C),z.toString(16).slice(-24)]}
const K=[21181,22699,24737,55459,67607],H=[20,322,13,10,89],R=[68,190,607,130,531];
let P=primes(100),W=primes(100000);
if(P.length!==25||W.length!==9592)throw Error("sieve");
for(let i=0;i<K.length;i++){
  const k=BigInt(K[i]);
  let [g,z]=smooth(k**101n+(1n<<BigInt(H[i])),P);
  if(g!==1n)throw Error("rational anchor");console.log(K[i],H[i],z);
  [g,z]=smooth((k<<BigInt(R[i]))+1n,W);
  if(g!==1n)throw Error("positive anchor");console.log(K[i],R[i],z);
}
```

## 3. Scope of the missing implication

An arbitrarily large AP packing excludes all finite prime covers. The reverse implication does not follow from congruence combinatorics or from unrestricted packs. For k=1 this even fails with ordinary integers: gcd(2^a+1,2^b+1)>1 iff v_2(a)=v_2(b), and every four-term AP repeats a valuation, while no finite prime cover exists. Thus a uniform proof must exploit multiplicative independence of 2 and the fixed odd k>1 or a different strong arithmetic input. The rational-anchor construction offers more independent norms to test; its denominator must itself avoid all small step axes, so it is not a uniform gate. No new positive prime witness follows, and the minimality conjecture remains open.
