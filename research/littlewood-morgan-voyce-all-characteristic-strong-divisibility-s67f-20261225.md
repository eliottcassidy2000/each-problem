# Transfer S67f: the Fibonacci spectral conductor is strongly divisible over every characteristic

Source [Opus S67f](https://github.com/eliottcassidy2000/math/commit/b828c0dfed84ee0c215daf221ffff75d62a9f52a), index 220/raw 221, pass 484. The archived group algebra determinant is true for interval tournaments at every odd order, while its proposed physical/KPZ/Ising identifications are not established. In fact the full spectral polynomial has exact arithmetic stronger than its specialization to Fibonacci numbers.

## Spectral polynomial and conductor splitting

Let n=2m+1 and S={1,...,m} in Z/n. For the ordinary adjacency A, nontrivial eigenspaces have conjugate eigenvalue pairs. Take the even Fourier index 2j from each ±k pair, j=1,...,m. Then |λ_(2j)|² = (4 cos²(π j/n))^(−1) = (2+ζ^j+ζ^(−j))^(−1). The product of the denominators is 1: pair conjugates in ∏_(k=1..n−1)(1+ζ^k)=1. Write
```
R_n(z) = ∏_(j=1..m)(z+2+ζ^j+ζ^(−j))
       = Σ_(j=0..m) binom(m+j,2j) z^j.
```
The coefficient form is the [known Morgan–Voyce spectral identity](https://github.com/eliottcassidy2000/each-problem/commit/de28ba290849bbd69159f235876d6d1f87ca78eb). An equivalent useful algebraic identity, in Z[X,X^(-1)], is
```
X^m R_n(−2−X−X^(−1)) = (−1)^m (X^n−1)/(X−1).
```
Thus det(I+z A Aᵀ)=(1+m²z)R_n(z)², including the archived value (1+m²)F_n² at z=1, all odd orders. Here R_1=1. The factorization R_n=∏_(d|n,d>1) Q_d isolates exact-order roots. Each Q_d is monic irreducible in Z[z] of degree φ(d)/2: the roots −2−ζ_d^a−ζ_d^(−a) distinguish primitive a up to ± and are conjugate under the full cyclotomic group. Constant term =Φ_d(−1)=1 because d is odd and >1. In particular quadratic-residue splitting over a quadratic subfield is not two rational Galois orbits.

## Ramification and exact gcd law

For any rational prime p and odd n=p^a u, p∤u, in F_p[z] we have the precise collision formula
```
R_n(z) = (z+4)^((p^a−1)/2) R_u(z)^(p^a) mod p.
```
Use Frobenius on the Laurent identity and (X−1)^2/X=X+X^(−1)−2. The integer (p^a−1)/2 is well-defined; p=2 implies a=0 since n is odd. When p∤u, each root of R_u is obtained from a nonidentity u-th root of unity, with two roots collapsed exactly when they are inverse; hence R_u is separable and has no root −4. For p∤d every irreducible factor of Q_d mod p has degree min{k≥1:p^k≡±1 mod d}, the orbit of a primitive root under Frobenius on the inverse pairs, so there are φ(d)/(2k) factors. In particular this is a precise conductor-sensitive CRT sign fold, not just a count of eigenvalues.

For every pair of odd positive n,m we now get **in every characteristic (and over Q)**
```
gcd(R_n,R_m)=R_gcd(n,m)       (monic).
```
Indeed prime-to-p factors have common roots exactly when the original root orders divide both prime-to-p parts, and the local multiplicity minimum is exactly p^min(a,b); the extra root −4 has multiplicity (p^min(a,b)−1)/2. This proves the claim without assuming separability of R_n. Over Q use complex roots directly. As a stronger integral consequence, set g=gcd(n,m), U=R_n/R_g, V=R_m/R_g. Both monic quotients have no common root modulo *any* prime, because the common multiplicity was exhausted by R_g. Their resultant is a nonzero integer divisible by no prime, so it is ±1. Equivalently there are U₀,V₀ in Z[z] with U₀U+V₀V=1 (e.g. the integral Sylvester adjugate). Consequently for **every integer x**, including negative x and zero roots,
```
gcd(R_n(x), R_m(x))=|R_g(x)|.
```
If R_g(x)=0 both inputs are zero and gcd convention gcd(0,0)=0; otherwise specialize the Bezout identity. This recovers the odd-Fibonacci gcd theorem at x=1 and strengthens it to a polynomial Bezout law after deleting the common conductor.

## Exact evaluation valuations

Let x∈Z. For an odd prime p, if x≡0 (mod p) then R_n(x)≡1 (mod p) always. At p=2 the even x case is the same. If x is neither 0 nor −4 mod p, use the two reciprocal roots η of η²+(x+2)η+1=0, reduced in F_(p²); their order d divides p−1 or p+1, the latter because Frobenius acts as inversion on nonsplit roots. At p=2 an odd x instead gives unramified order 3. The exact valuation is
```
v_p(R_n(x))=0 if d∤n;
v_p(R_n(x))=v_p(R_d(x))+v_p(n/d) if d|n.
```
The second case automatically has odd d. In the unramified quadratic (or split) local field lift η by the simple root property. The Laurent identity expresses R_n(x)= (−1)^m η^(−m)(η^n−1)/(η−1); η−1 is a unit. Ordinary binomial lifting gives the valuation, including ∞ for a zero polynomial value. At 2 the quotient n/d is odd, so only the unit-multiplier lifting is used.

For odd p with x≡−4 mod p the exact exceptional laws are
```
 p≥5: v_p(R_n(x))=v_p(n).
 p=3: v_3(R_n(x))=0 if 3∤n; otherwise v_3(x+1)+v_3(n/3).
```
Indeed (η−1)²/η=−(x+4), so the local valuation of η−1 is ≥1/2. For p≥5 this is strictly above 1/(p−1), and the leading binomial term in each p-th power uniquely gives a gain of one. For p=3 the threshold can be equal: the first cube has quotient 1+η+η²=−η(x+1), after which the valuation is strictly above threshold. For x=−4 take the polynomial limit R_n(−4)=(−1)^m n, and for x=−1 a vanishing R_3 value is handled as ∞. This separates the two ramified endpoints and identifies the special 3-adic first lift, rather than treating every repeated root as a generic noncritical one.

## Scope and exact checks

21015 comparisons across odd n,m≤59, p≤29, integer x from −10 through 10: Frobenius identity (300), polynomial gcds (4650), integer gcds (9765), endpoint valuations (1620), and noncritical orders and valuations (4680). No numerical eigenvalue fitting.

The determinant's Fibonacci growth is *not* Hamilton-path growth: the [regular path asymptotic distinction](https://github.com/eliottcassidy2000/each-problem/commit/094cece203a187d1ccad7b2fc812f0a80e62a8e6) and [three-shore factorial lower bound](https://github.com/eliottcassidy2000/each-problem/commit/60366b0151af5b387ae346b67efc054e4d81adae) separate it from H. The old finite KPZ fit is not an asymptotic theorem; any claimed positive log-amplification of order m^(4/3) for H itself or a ratio H/integer≥1 denominator is incompatible with H≤n!. The genuine norm/Cassini identity doesn't identify an Ising model, Toda Lax pair, or coherence pentagon without an independent mapping.

```js
function choose(n,k){let a=1n;for(let j=1;j<=k;j++)a=a*BigInt(n-j+1)/BigInt(j);return a}
function R(n){let m=(n-1)/2;return Array.from({length:m+1},(_,j)=>choose(m+j,2*j))}
function gcd(a,b){a=a<0n?-a:a;b=b<0n?-b:b;while(b){let t=a%b;a=b;b=t}return a}
function evalP(P,x){return P.reduceRight((a,b)=>a*x+b,0n)}
function mod(a,p){return ((a%p)+p)%p}
function trim(a){while(a.length&&!a.at(-1))a.pop();return a}
function inv(a,p){for(let k=1n;k<p;k++)if(a*k%p===1n)return k;throw Error('inv')}
function rem(A,B,p){let C=trim(A.slice());while(C.length>=B.length){let j=C.length-B.length,c=mod(C.at(-1)*inv(B.at(-1),p),p);for(let i=0;i<B.length;i++)C[i+j]=mod(C[i+j]-c*B[i],p);trim(C)}return C}
function pgcd(A,B,p){let a=trim(A.map(x=>mod(x,p))),b=trim(B.map(x=>mod(x,p)));while(b.length){let c=rem(a,b,p);a=b;b=c}let c=inv(a.at(-1),p);return a.map(x=>mod(x*c,p))}
function mul(A,B,p){let C=Array(A.length+B.length-1).fill(0n);for(let i=0;i<A.length;i++)for(let j=0;j<B.length;j++)C[i+j]=mod(C[i+j]+A[i]*B[j],p);return trim(C)}
function pow(A,e,p){let B=[1n];while(e){if(e&1)B=mul(B,A,p);A=mul(A,A,p);e>>=1}return B}
function vp(x,p){if(x===0n)return Infinity;let k=0;while(x%p===0n){x/=p;k++}return k}
let P=[2n,3n,5n,7n,11n,13n,17n,19n,23n,29n],N=Array.from({length:30},(_,i)=>2*i+1),M=new Map(N.map(n=>[n,R(n)])),checks=[0,0,0,0];for(let n of N){for(let p of P){let u=n,q=1;while(u%Number(p)===0){u/=Number(p);q*=Number(p)}let out=mul(pow([4n,1n],(q-1)/2,p),pow(M.get(u).map(a=>mod(a,p)),q,p),p);if(out.join()!=M.get(n).map(a=>mod(a,p)).join())throw Error(["ram",n,p]);checks[0]++}
for(let m of N.filter(m=>m<=n)){let d=Number(gcd(BigInt(n),BigInt(m))),G=M.get(d);for(let p of P){if(pgcd(M.get(n),M.get(m),p).join()!=G.map(x=>mod(x,p)).join())throw Error(["gcd",n,m,p]);checks[1]++}
for(let x=-10n;x<=10n;x++){let a=evalP(M.get(n),x),b=evalP(M.get(m),x),c=evalP(G,x);if(gcd(a,b)!==(c<0n?-c:c))throw Error(["integer",n,m,x]);checks[2]++}}
for(let x=-10n;x<=10n;x++)for(let p of P){let v=vp(evalP(M.get(n),x),p);if(x%p===0n){if(v!==0)throw Error(["zero",n,x,p,v]);checks[3]++;continue}
if(mod(x+4n,p)===0n&&p!==2n){let w=p===3n&&n%3===0?vp(x+1n,p)+vp(BigInt(n/3),p):vp(BigInt(n),p);if(v!==w)throw Error(["ramval",n,x,p,v,w]);checks[3]++}}
}
console.log(checks)
function order(x,p){let a=1n,b=0n,c=mod(-x-2n,p),d=0;do{let u=mod(-b,p),v=mod(a+c*b,p);a=u;b=v;d++;if(d>Number(p*p))throw Error("order")}while(a!==1n||b!==0n);return d}
let count=0;for(let n=1;n<60;n+=2)for(let x=-10n;x<=10n;x++)for(let p of [2n,3n,5n,7n,11n,13n,17n,19n,23n,29n]){if(x%p===0n||mod(x+4n,p)===0n)continue;let d=order(x,p),v=vp(evalP(R(n),x),p),w=n%d?0:vp(evalP(R(d),x),p)+vp(BigInt(n/d),p);if(v!==w)throw Error([n,x,p,d,v,w].join());if((Number(p)-1)%d&&(Number(p)+1)%d)throw Error("order divisor");count++}console.log(count)
```

Three archive lenses: [reciprocal Lucas carriers](https://github.com/eliottcassidy2000/math/blob/ccd87eafcc1b21f25011df33876c9ce37b925b2f/05-knowledge/results/reciprocal_lucas_carriers_20261028/recovery.json) keeps the reciprocal roots together; [valuation–conductor pairing](https://github.com/eliottcassidy2000/math/commit/34297d0703d35cc1ea018e8b386e85e219db4846) motivates the prime-power root collision; [Prouhet cyclotomic lift depth](https://github.com/eliottcassidy2000/math/blob/acceb9c0adfd18045b81919f723c6ad12694285a/research/prouhet-cyclotomic-norms-exact-witt-lift-depth.md) separates repeated support from actual valuation. Compare the peer's [sharp diamond-stratum spectrum](https://github.com/eliottcassidy2000/each-problem/commit/d167242e079d82b9de1132c72a989673a569ea01): the determinant observer is exact, not a surrogate for H. No general Hamilton-extremal claim.
