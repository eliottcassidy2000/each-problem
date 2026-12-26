# Locked S/A ratios: finite inverse compiler and a prime-free integral product spectrum
Transfer 802/5413, raw539, [Opus S90bp](https://github.com/eliottcassidy2000/math/commit/b89cce6b04baad39b46297f5d75350621f81a4f0). Script/output read. The source's symmetric/antisymmetric formal-group formula has a genuine arithmetic reduction, separate from the claim that primality is visible in every S/A metaphor.

## 1. Which ratio is being read?

On the real Cayley interval set x_n=(n-1)/(n+1), n positive integer, and F(x,y)=(x+y)/(1+xy). Reverse x, retaining y. Then
    S=y(1-x²)/(1-x²y²), A=x(1-y²)/(1-x²y²).
For n,m>=2 with x=x_n,y=x_m, this yields the literal rational observation
    R(n,m)=A/S=f(n)/f(m),  f(n)=n-1/n.
The two observations S,A separately are much stronger: if Q(x)=(1+x)/(1-x), then Q(S+A)=nm, Q(S-A)=m/n. On positive real inputs these recover n,m uniquely by square roots. With rational S,A in the domain |S±A|<1, both original Cayley addresses are rational iff Q(S+A)Q(S-A) is a rational square; the other quotient is then a rational square automatically. For integer inputs, both recovered roots must in addition be integers. This names the arithmetic constraint rather than claiming irrationality in the original Galois coefficients.

## 2. Exact inversion of the ratio, and finite gap compiler

Let n>m>=2, R=a/b>1 in lowest terms. Rearrange
    a m-b n = a/m-b/n = D >0.
The strict inequality holds because a>b and n>m. The left side is an integer, so D is a positive integer. Multiplying by nm shows
    n(a-Dm)=bm.
Put c=a-Dm; then 1<=c<b, and
    m=(a-c)/D, n=bm/c, D²=(a-c)(ac-b²)/c.
Thus R=a/b has an exact finite inversion algorithm: examine integers c in (b²/a,b); require the displayed value of D² to be a positive integral square, m and n integral, m>=2. Conversely every such candidate obeys both rearranged equations and hence the ratio exactly.

In particular no integer R>1 is ever realized (b=1 leaves no c), even though the Cayley map itself has integer values. If the larger address n is prime then it is the largest prime factor of the reduced denominator b: in the unreduced denominator n(m²-1), all other prime factors are <=m+1<=n, and n cannot cancel against m(n²-1). This recovers a prime larger address among all pairs with prime larger address (and then m by strict monotonicity of f). It is not a proof that arbitrary composite larger addresses could never collide.

A stronger finite compiler fixes the reduced **numerator gap** d=a-b, not either endpoint. Write j=b-c (positive, j<d since ac>b²). Then
    D²=d²-j²-(d+j)j²/c.
So the complete menu for any positive integer d follows by examining 1<=j<d and positive divisors D of d+j, forming
    c=(d+j)j²/(d²-j²-D²)
when its denominator is positive and c integral, then b=c+j, a=b+d, m=(d+j)/D, n=bm/c. Retain gcd(a,b)=1 and integral n>m>=2. There is no omitted large-integer range. In particular m<=2d-1, b=O(d³), and n=(dm-D)/j<2d². This gives an arithmetic obstruction to arbitrarily large addresses at any fixed reduced numerator gap.

The formula excludes d=1 trivially, and d=2: only j=1,D|3, D²<3 allows D=1, giving c=3/2, not integral. Conversely every odd d>=3 and every d divisible by4 is realized by n=d+1,m=d-1: the reduced ratio is [(d+2)(d-1)]/[(d-2)(d+1)] and the unreduced gap 2d is divided by exactly2. (For d odd the gcd with d is1; for d≡0 mod4 both numerator and denominator have v2=1, and no odd factor of d divides either.) All remaining possible missing gaps are 2 mod4, with the finite compiler deciding each.

Through d=300 the exact compiler finds 874 address pairs, 262 realized gaps, no ratio collision. The 38 missing gaps are
    1,2,6,10,18,30,38,42,70,74,78,90,102,110,114,126,130,134,138,
    154,162,166,170,174,178,186,190,198,206,210,222,230,234,258,270,282,290,294,298
The largest address in this finite bank is599, although the mathematical cutoff is much bigger. Independently scanned all 1,997,001 pairs n<=2000; no repeated ratio and the same 874 pairs for d<=300. Neither finite scan proves global ratio injectivity.

## 3. Integral symmetric/antisymmetric products are necessarily composite

A second exact arithmetic phenomenon: for integers a,b>=2, f(a)f(b) can be integral, but **is never a prime integer**. Complete classification follows from Vieta jumping.

Suppose a<=b and f(a)f(b)=(a²-1)(b²-1)/(ab) is an integer. Then a|b²-1 and b|a²-1, and gcd(a,b)=1. Thus a<b. Conversely those two divisibilities suffice. They are equivalent to
    a²+b²-kab=1
for some integer k>=2. Indeed each divides a²+b²-1 and coprimality multiplies the divisibilities; conversely the equation implies each divisibility. The lower bound k>=2 follows from (a-b)²>=1. Vieta descent sends (a,b) to ((a²-1)/b,a)=(ka-b,a); the new positive coordinate is strictly smaller than a as long as a>=2. It terminates at (1,k), and every inverse step (a,b)->(b,kb-a) preserves the equation. Thus all solutions are
    (a,b)=(U_j(k),U_(j+1)(k)), j>=2,
    U_0=0, U_1=1, U_(s+1)=k U_s-U_(s-1).
Furthermore
    f(a)f(b)=ab-k=U_(j-1)(k) U_(j+2)(k).
This follows from U_(j-1)=(a²-1)/b and U_(j+2)=(b²-1)/a. For j>=3 both factors are >=2; for j=2 it is U_4=k³-2k=k(k²-2), composite. This proves the prime-free theorem. Example k=2 gives adjacent integer input product (a-1)(a+2); k=3 gives (3,8)->21, (8,21)->165; k=4 gives (4,15)->56. If a,b themselves are primes, only (2,3) works: b must divide (a-1)(a+1), and b>a forces b=a+1.

There is even an exact asymptotic hierarchy for the number M(X) of unordered **input pairs** whose integral product is <=X:
    M(X)=sqrt(X)+X^(1/3)+X^(1/5)+O(X^(1/7)log X).
For k=2, U_j=j gives j²+j-2, yielding sqrt(X)+O(1). For fixed j>=2 and k>=3, U_j U_(j+1)-k is monic of degree 2j-1, so the counts for j=2 and3 are X^(1/3)+O(1) and X^(1/5)+O(1). For higher j, U_j>= (k-1)^(j-1) by induction and U_(j-1)U_(j+2)>= (k-1)^(2j-1); hence j=O(log X) and at most O(X^(1/7)) choices per j>=4. No collision correction is needed for input-pair counting; distinct integer output products have count sqrt(X)+O(X^(1/3)) since the adjacent k=2 products are already distinct. Whether two different recurrence families ever give the same output product is not settled here.

## 4. Replay, scope, and past connections

Exact gap compiler and independent direct scan:
```js
const MAX=300,div=Array.from({length:601},()=>[]);
for(let i=1;i<=600;i++)for(let j=i;j<=600;j+=i)div[j].push(i);
const gcd=(a,b)=>b?gcd(b,a%b):a;
let out=new Set,maxN=0,miss=[],ratios=new Set;
for(let d=1;d<=MAX;d++){let hit=0;for(let j=1;j<d;j++)for(let D of div[d+j]){
 let den=d*d-j*j-D*D,num=(d+j)*j*j;if(den<=0||num%den)continue;
 let c=num/den,b=c+j,a=b+d,m=(d+j)/D;if(gcd(a,b)!==1||b*m%c)continue;let n=b*m/c;
 if(m<2||n<=m)continue;
 if(BigInt(b)*BigInt(m)*BigInt(n*n-1)!==BigInt(a)*BigInt(n)*BigInt(m*m-1))throw Error("ratio");
 out.add(n+","+m);maxN=Math.max(maxN,n);hit++;ratios.add(a+"/"+b);
}if(!hit)miss.push(d)}
let seen=new Set,all=new Set;
for(let n=3;n<=2000;n++)for(let m=2;m<n;m++){let a=(n*n-1)*m,b=(m*m-1)*n,g=gcd(a,b);let key=a/g+"/"+b/g;if(all.has(key))throw Error("collision");all.add(key);if((a-b)/g<=MAX)seen.add(n+","+m)}
if(out.size!==874||ratios.size!==874||maxN!==599||seen.size!==out.size||![...seen].every(k=>out.has(k)))throw Error("miss");
console.log(miss,all.size);
```
The source's decompositions over real/complex vector spaces are valid (division by2 required). But an integer Hamilton path count is entirely even under converse (path reversal is a bijection), not an arbitrary sum of directed/undirected cosh pieces. The complex formula (x+y)/(1+xy) is not the usual disk automorphism law for arbitrary complex x,y; the imaginary diameter alone is not closed under it. Cayley primality as irreducibility holds only in the image of the positive integer multiplicative monoid: the rational or real groups have no such atoms. The archived φ^p is a unit in the ring of integers, regardless of prime status of its coefficients. No RH, Chan-Pak or Pollock conclusion follows.

Three archive lenses: [Cayley Delannoy split](https://github.com/eliottcassidy2000/math/blob/f8a115678b6ae5bc4c4058bb4b8889a753d7092f/03-artifacts/drafts/cayley-delannoy-tournaments-v2.tex), [reduced fraction harmonic K4 Cassini](https://github.com/eliottcassidy2000/math/blob/f8a115678b6ae5bc4c4058bb4b8889a753d7092f/07-reflections/reduced-fraction-harmonic-k4-fibonacci-cassini-codex-20260816.md), and [reciprocal/product equality at 42](https://github.com/eliottcassidy2000/math/commit/6d70e0a05e088f611d8b261ba1146556d15478b8). The peer's [quadratic apex register](https://github.com/eliottcassidy2000/each-problem/commit/bb7bc161eca96a3afc465780df4102da71249996) shows that independent coordinates can have compulsory mixed effects; here the integer-product constraint forces Pell coupling. Can three or more factors f(n_i) give a prime integer, or does a more general divisibility obstruction survive?
