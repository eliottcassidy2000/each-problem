# Sierpinski: a factorization-free simultaneous smooth-odd-order obstruction

This extends the team's negative mark m test, which originally excluded only pure dyadic finite covers (and the later reverse-carrier tests at bounded odd cofactor). It is an unconditional *finite-cover obstruction with no dyadic-height bound*. It is not a proof that 78557 is minimal.

Define L_B=lcm of all positive odd integers <=B. For N=k+2^m (k odd), take J_0=bitlength(N). Suppose gcd(N,2^(2^J_0 L_B)-1)=1. Then every odd prime p|N has ord_p(2) with odd part NOT dividing L_B. Indeed ord_p(2) divides p-1<N, so its dyadic exponent is <J_0. If its odd part divided L_B, the computed gcd would contain p. Conversely the gcd test detects exactly whether such a prime divisor exists, with no factorization of N.

**Theorem.** For each of the five remaining k, no finite collection of prime guards whose orders have odd parts dividing L_100001 can cover all positive exponents. Certified marks (k,m) are (21181,28), (22699,1250), (24737,233), (55459,314), (67607,189). For these choices the gcd in the preceding paragraph is exactly 1. The modulus L_100001 is much larger than the numeral 100001: 144328 binary digits. An allowed odd cofactor may thus be a product of thousands of small prime powers, not merely <=100001.

Proof of cover exclusion: for any fixed finite collection of primes p with allowed orders, let M be its order lcm and choose any positive n≡-m mod M. If p divides k2^n+1, multiplication by 2^m gives p|k+2^m=N. This contradicts the gcd certificate. In fact for EVERY J>=0, the entire positive residue class n≡-m mod 2^J L_B avoids every prime whose order divides 2^J L_B. The bank can contain arbitrarily large primes and arbitrary dyadic heights as long as it is finite (or the orders have a common finite bound). A genuine finite covering of any of the five must include an odd prime-power axis exceeding 100001 in at least one order. This is stronger than requiring an odd cofactor larger than 100001. It does not rule out a cover containing such an axis, nor an infinite family of growing guards or produce a prime term.

**Independent exact computation.** Build L_B as a product, one maximal power <=B of every odd prime <=B (9591 factors). Sequential modular exponentiation by these powers avoids materializing the enormous exponent. Below is complete standalone JS. The same five gcds were also obtained by building the lcm iteratively over every odd d and then a single binary modular exponentiation. No probable-prime test, factorization of the negative-mark integer, or historical Proth test is involved.

```js
const gcd=(a,b)=>{while(b)[a,b]=[b,a%b];return a<0n?-a:a};
function pow(a,e,n){let y=1n;
 for(;e;e>>=1n,a=a*a%n)if(e&1n)y=y*a%n;return y}
const B=100001, mark=new Uint8Array(B+1),powers=[];
for(let p=2;p<=B;p++)if(!mark[p]){
 for(let j=p*p;j<=B;j+=p)mark[j]=1;
 if(p>2){let u=p;while(u*p<=B)u*=p;powers.push(u)}
}
for(let [k,m] of [[21181,28],[22699,1250],[24737,233],[55459,314],[67607,189]]){
 let N=(1n<<BigInt(m))+BigInt(k),J=N.toString(2).length,x=2n;
 for(let i=0;i<J;i++)x=x*x%N;
 for(const u of powers)x=pow(x,BigInt(u),N);
 let g=gcd(N,x-1n);if(g!==1n)throw Error("bad");
 console.log(k,m,J,(x&((1n<<64n)-1n)).toString(),g.toString())
}
```
Output rows k,m,J,low64 of final modular power,gcd:
```
21181 28 29 142296169 1
22699 1250 1251 3509045288948069303 1
24737 233 234 12076240404254761520 1
55459 314 315 13561977779716697726 1
67607 189 190 16579894354846844197 1
```

For contrast, the shorter marks (28,26,89,134,189) already exclude all individual odd cofactors <=100001 via 250005 sequential gcds, but three fail the *product* test against L_100001. The longer marks above repair all three. This illustrates why retaining a common subgroup modulus rather than an independent list of small cofactors matters. The construction uses the actual negative integer mark, not a density estimate for a forward phase histogram. Next challenge: find a uniform family of marks for B→infinity or prove such marks cannot exist for some k. The former would exclude every finite prime covering of that k, still not suffice to prove a prime occurrence without an additional finite-cover theorem.
