# S5971 — all-packet global Euler natural boundary and complete 3-adic inverse lift

[Source: Mersenne Euler scales and Collatz packets](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/collatz_euler_packet_hierarchy_20261209/README.md). The source proved a local boundary for a restricted exponent series and its first two global asymptotic terms; it explicitly left the global boundary unproved. Here we prove **the imaginary axis is a natural boundary for the global Euler product for every m≥2**, with meromorphic continuation throughout Re s>0. The proof is unconditional, involving no RH hypothesis. We also give a complete all-depth inverse-packet 3-adic isometry. These concern the restricted exponent set and programmable positive Collatz branches, not the Collatz conjecture or RH for ζ.

## 1. Factorization of the first two complete packets

Write B=2^m, K=B−1, H=B²−1 and F(x)=sum_{j≥0} x^(B^j−1)/(1−x^(2B^j)), the local exponent series. Let F1 be its first two summands (j=0,1). The concealed factorization is
```
F1 = 1/(1−x²) + x^K/(1−x^(2B))
   = (1+x^K)(1−x^(B+1))/[(1−x²)(1−x^(2B))].
R = 1/F1 = (1−x²)(1−x^(2B))/[(1+x^K)(1−x^(B+1))].
```
Thus the entire Euler product below the next Mersenne exponent is already known, not just its first two poles. Define integer c_n by the unique formal expansion F=prod_n (1−x^n)^(-c_n), peeling the first unmatched coefficient at each n. For n<H:
```
c_2=c_K=c_(2B)=+1, c_(B+1)=c_(2K)=−1,
all other c_n=0.
```
For H≤n<2H, c_n=[x^(n−H)]R, since log(F/F1)=x^H R mod x^(2H) and no higher multiple of a newly introduced exponent has yet arrived. In particular the next Mersenne exponent c_H=1 for every m. The same identity works at every new packet: if F_L sums j=0..L and H_L=B^L−1, the new Euler exponents relative to F_(L−1) across [H_L,2H_L) are precisely the reciprocal coefficients of F_(L−1). It is a marked packet compiler, not merely a list of exponents. Independent exact logarithmic derivative recurrence verifies every first and second shelf coefficient through 2H−1 for m=2,3,4,5 (2,708 checks).

## 2. All m: the LOCAL exponent series has a zero strictly inside the disk

This is a different fact from the source's dense dyadic boundary. Suppose F were zero-free on |x|<1, so L=log F is analytic there, L(0)=0. Since F has 0/1 coefficients, Re L(re^{iθ})≤log(1/(1−r)). The nth nonconstant Fourier coefficient of Re L and its nonnegative complement gives
|[x^n]L|≤2 log(1/(1−r))/r^n. Take r=1−1/n (n≥2), using r^(-n)≤4. Thus
```
|[x^n]L| ≤ 8 log n ≤ 8 ceil(log₂ n).
```
This elementary coefficient bound needs no numerical zero localization.

For m≥4 choose r0=B/4≥4, q=2B r0=B²/2, n=2H+q<3H. Since the next packet begins at B³−1>3H and the correction in the denominator of the j=2 summand starts at 3H+2, formal logarithms give
```
[x^n]log F = [x^n]log F1 + R_(H+q) − (1/2)[x^q]R².
```
The first term has absolute value ≤6B/n<1 by section 1. The second has absolute value ≤8: for a nonnegative index below 2H, the equation K a+(B+1)b=index has at most two nonnegative solutions, since gcd(K,B+1)=1 and the difference between successive solutions shifts a by B+1 and b by K. The numerator of R has four signed terms. For the third term use the literal two-dimensional exponent construction q=r0 K+r0(B+1). The numerator of R² is (1−x²)²(1−x^(2B))². A shift 2i+2Bj, i,j=0..2, changes the unique remaining solution to (a,b)=(r0+i−j,r0−i−j), both nonnegative. Uniqueness follows from q<H. Its denominator-square coefficient is (-1)^a(a+1)(b+1). The numerator sign (-1)^(i+j) makes every term the SAME sign (-1)^r0=+1. Summing the binomial weights gives
```
[x^q] R² = 16(r0²−1) = B²−16.
```
(Evaluate (r0+1−j)²−i² under independent Bin(2,1/2) i,j.) Consequently |[x^n]log F|≥B²/2−17>8(2m+2)≥8 ceil(log₂ n) for every m≥4, contradiction.

Exactly two small m remain. Let g_n=n[x^n]log F; the exact integer recurrence g_n=n f_n−sum_{i<n} g_i f_(n−i) uses only the 0/1 local coefficients. At m=2,n=54, g=3005>8·54·6=2592. At m=3,n=174, g=11138>8·174·8=11136. Both strictly violate the same bound. Thus F has a zero at some nonzero ρ with |ρ|<1 for EVERY m≥2. No unverified complex root computations.

## 3. Global meromorphic continuation and natural boundary

Let D_m(s)=prod_p F(p^(-s)), absolutely convergent for Re s>1/2. For any N≥2 peel the finite Euler exponents:
```
D_m(s)=prod_{n≤N} ζ(ns)^(c_n) * prod_p [F(p^(-s)) prod_{n≤N}(1−p^(-ns))^(c_n)].
```
The bracket is 1+O(x^(N+1)) at x=0 and analytic for |x|<1 (denominators from negative exponents have no zeros there). Hence the remaining product converges normally to a holomorphic function for Re s>1/(N+1), possibly with zeros from finitely many local factors, and agrees on overlaps. This gives the claimed meromorphic continuation.

Fix ANY real τ. Let ρ=e^(−a+iθ), a>0, be one interior local zero from section 2. For every prime p∈[P,2P], choose integer k so that
s_p=(a+i(−θ+2πk))/log p
has imaginary part nearest τ. Then p^(-s_p)=ρ, Re s_p→0+, Im s_p→τ. Take N=ceil(log(2P)/a)+1 so the global remainder product is holomorphic at every s_p and vanishes there. For a cancellation by the zeta prefactor one must have n s_p equal to a zeta zero or the pole 1 for some n≤N. For each fixed zero or pole w of positive real part, n a/log p=Re w can hold for at most one prime p: two would give a rational ratio of distinct prime logarithms, impossible by unique factorization. All possible w have imaginary parts O_τ(log P), so the [classical zero-count bound, e.g. Hasanalizade–Shen–Wong](https://arxiv.org/abs/2107.06506) gives only O_τ(log P log log P) possible exceptional primes. There are ≫P/log P primes in the interval by the prime number theorem. Consequently for arbitrarily large P an uncancelled actual zero of D_m lies arbitrarily close to iτ from the right. A nonzero meromorphic function cannot continue through an accumulation point of its own zeros, even if that point would be a pole. EVERY point of Re s=0 is therefore a natural boundary.

This argument counts actual possible zeta cancellations; it does NOT identify a local root with a global zero blindly. No assumption on positions of nontrivial zeta zeros is used. It generalizes to any similar analytic local factor with inside-disk zero and integral Euler exponents.

For completeness the c_n have infinitely many positive and infinitely many negative terms. If eventually nonnegative, remove the finite negative factors: the resulting nonnegative product is analytic throughout the disk, so at real x<1 it is the monotone limit of its partial products by coefficientwise monotone convergence. Arbitrarily many positive powers force growth faster than the original bound F(x)≤1/(1−x) after allowing the finite removed factors. If eventually nonpositive, do the analogous construction for 1/F and remove its finite negative factors; the resulting series has nonnegative coefficients and a pole inside the disk at ρ, but is analytic on the entire positive real interval (0,1). This contradicts Pringsheim's theorem (a power series with nonnegative coefficients and finite positive radius must be singular on the positive axis at that radius). In the above continuation the order at s=1/n is exactly −c_n, since all other real zeta values involved are finite nonzero and the residual product is strictly positive there. Thus infinitely many real poles AND zeros also accumulate at 0.

## 4. Full 3-adic lift of prescribed positive packet branches

Take source's unit parent y (odd, 3∤y), choose j0≥m least in the unique class 2^j y≡−1 mod3^m, and d=2·3^(m−1). For t≥0 define
x(t)=2^m(2^(j0+dt)y+1)/3^m−1.
The source's 2 out of 3 unit lifts is actually an isometric bijection at EVERY 3-adic depth:
```
v₃(x(t)−x(u))=v₃(t−u)  (t≠u).
```
Subtract and use v₃(2^(d(t−u))−1)=m+v₃(t−u) by LTE, all remaining factors units. Therefore the choices 0≤t<3^a map bijectively to all residues modulo 3^a. Exactly 2·3^(a−1) are units; any desired unit residue of the next node has a unique phase. Moreover the isometry extends by completion to Z₃, with inverse compatible at every depth, but only nonnegative integer t provides the specified positive finite route. The shortest j≥m for a prescribed residue is explicitly j0+d t0; all later compatible j differ by d·3^a. This gives an embedded multi-branch guarded tree of actual descent witnesses with arbitrary finite unit address at each node; the source's binary tree is the a=1 case. This does not certify every integer lies in the tree.

Exact modular replay: m=2..6, all 33 odd unit parents below 100, a=1..5; 825 charts, 59,895 actual phases, bijective each time. 99 first packet physical landing checks (m=2..4). Inverse word remains m odds then j evens, so for odd parents distinct phase choices are physically identifiable. θ on the scalar circle and the 3-adic t mark are quite different objects.

## 5. Replay and archive links

```js
function euler(m,N){
 let f=Array(N+1).fill(0n),g=Array(N+1).fill(0n),c=Array(N+1).fill(0n);
 for(let j=0;j<=N;j++){let x=j+1,k=0;while(!(x&1)){x>>=1;k++}f[j]=BigInt(k%m===0)}
 for(let n=1;n<=N;n++){let s=BigInt(n)*f[n];for(let i=1;i<n;i++)s-=g[i]*f[n-i];g[n]=s;
  for(let d=1;d<n;d++)if(n%d===0)s-=BigInt(d)*c[d];if(s%BigInt(n))throw Error("integer");c[n]=s/BigInt(n)}
 return {c,g};
}
console.log(String(euler(2,54).g[54]),String(euler(3,174).g[174]));
for(let m=2;m<=5;m++){let B=2**m,H=B*B-1,K=B-1,N=2*H-1,{c}=euler(m,N),v=Array(H).fill(0n);
 for(let j=0;j<H;j++)v[j]=BigInt(+(j===0)- +(j===2)- +(j===2*B)+ +(j===2*B+2))-(v[j-K]??0n)+(v[j-(B+1)]??0n)+(v[j-2*B]??0n);
 let base=new Map([[2,1n],[K,1n],[B+1,-1n],[2*K,-1n],[2*B,1n]]);
 for(let n=1;n<=N;n++)if(c[n] !== (n<H?(base.get(n)??0n):v[n-H]))throw Error("shelf");
 console.log(m,N)}
```

Three archive roots: S5970's irrational natural boundary (a phase singularity, whereas here primes carry the singularities), the [prior signed primitive cyclotomic rail](../aliquot/hadamard-archive-5953-signed-primitive-rail-parity.md) (actual factorization beyond first Mersenne term), and [S5965's full Frobenius voltage variable](../tournament-structure/hadamard-archive-5965-cyclic-prime-power-frobenius-voltage-fold.md) (peel integral exponents before any field reduction). Lagrange's sharp-duration pair-mass boundary uses ternary root-of-unity phases and gives a third, distinct mechanism for the same analytic phenomenon. Cauchy and Neményi's exact phase/valuation banks complement the full inverse packet isometry. No universal Collatz proof or conclusion about absolute shtuka existence is claimed.
