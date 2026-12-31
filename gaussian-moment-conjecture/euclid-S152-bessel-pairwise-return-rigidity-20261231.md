# S152 — The Bessel bridge makes every return moment pairwise disjoint in the zero-shift consecutive binomial straddle

Actual historical source [mac-mini S152 / THM-1760](https://github.com/eliottcassidy2000/math/commit/b3f4dcc476f8ddf362bb950e570f290c134c23b3), its [theorem file](https://github.com/eliottcassidy2000/math/blob/b3f4dcc476f8ddf362bb950e570f290c134c23b3/01-canon/theorems/THM-1760-single-straddle-gmc2-proved-by-reduction-to-the-radial-layer.md), exact script and output. The tower identity is valid. The claimed general localization/max-law jump is not supplied by that identity (see previous [S151 free synchronous atoms](https://github.com/eliottcassidy2000/each-problem/commit/f8b7a36dbb4e358cef8feb26891d30c39a130d4c)). We instead close an unbounded low-shift regime left by the large-shift Rouché bounds.

**Theorem.** Put V=ZW, and use the circular complex Gaussian functional E[Z^a W^b]=a! δ_ab. For any positive integer p and nonzero α,c set
P=α Z^p+W(b+cV).
The only potentially nonzero moments occur at m=j(p+1). At most ONE of these return moments can vanish, for any complex b. In particular a nonzero two-sided polynomial in this chart has first nonzero moment at p+1 or 2(p+1), and the latter bound is sharp at every p. For a prescribed j the zero set consists of exactly jp distinct ratios b/c, each algebraic of degree jp over Q. The zero sets for DIFFERENT j are disjoint. If b/c belongs to a number field of degree D not divisible by jp, that moment cannot vanish. If b,c are rational, p≥2, every return is nonzero.

## Exact deduction from a classical theorem

With n=jp the historical balanced-term identity gives
E[P^{j(p+1)}] = binom(j(p+1),j) α^j c^n L[V^n(V+b/c)^n], where L(V^d)=d!.
The normalized radial polynomial
F_n(x)=L[V^n(V+x)^n]/n!=Σ_{k=0}^n [(n+k)!/(k!(n−k)!)] x^{n−k}
is exactly the reverse Bessel polynomial z_n(x)=x^n y_n(2/x) in Section 2 of [Filaseta–Trifonov, The Irreducibility of the Bessel Polynomials](https://people.math.sc.edu/filaseta/trifmaterial/papers/besselconj.pdf). Their main theorem proves irreducibility over Q for all n≥1 (indeed with arbitrary integer coefficient multipliers of unit leading and constant multipliers); no asymptotic exception. Thus F_n is irreducible, separable and degree n. Two distinct return labels yield two monic irreducible polynomials of distinct degrees, hence no common root even over C. Each has n distinct roots of degree n. F_n(0)=(2n)!/n!≠0, so both negative-charge terms remain present. The field divisibility follows from the tower law. Sharpness follows by choosing any root of F_p, in which case F_{2p}≠0.

Degenerate q constant (c=0, b≠0) or pure V term (b=0,c≠0) has every return nonzero directly. If α=0 or both b=c=0, moments are one-sided and vanish. This is not a new Bessel irreducibility theorem, nor a proof for nonzero radial shift, wider binomial strides, three or more radial terms or unrestricted GMC(2).

The previous S149 work used large-N Rouché disks and S150 used common-node limiting systems for arbitrary radial supports. This zero-shift stride-one physical chart instead identifies an exact family of rational irreducibles and controls *all* returns, not just the first two. For P=αZ^p+WV^a(b+cV^d), the radial layer becomes n-degree coefficient polynomial with factorial tariff (n(a+1)+dk)!, and for a>0 or d>1 it is no longer the above classical Bessel family.

## Exact auxiliary check

Over the prime 1000000007, every pair F_i,F_j with 1≤i≤32 and i<j≤64 was coprime (1520 comparisons). The following modular replay is only an independent finite check; the theorem rests on the published characteristic-zero irreducibility.

```js
const P=1000000007n; function mod(x){return (x%P+P)%P} function pow(a,n){let r=1n;while(n){if(n&1n)r=r*a%P;a=a*a%P;n>>=1n}return r}
function F(n){let a=Array(n+1).fill(0n);let c=1n;a[n]=c;for(let j=1;j<=n;j++){c=c*BigInt(n-j+1)*BigInt(n+j)%P*pow(BigInt(j),P-2n)%P;a[n-j]=c}return a}
function gcd(a,b){while(b.length){while(a.length>=b.length){let q=a.at(-1)*pow(b.at(-1),P-2n)%P,d=a.length-b.length;for(let j=0;j<b.length;j++)a[d+j]=mod(a[d+j]-q*b[j]);while(a.length&&a.at(-1)===0n)a.pop()}[a,b]=[b,a]}return a.length-1}
let checked=0;for(let i=1;i<=32;i++)for(let j=i+1;j<=64;j++){if(gcd(F(i),F(j))!==0)throw Error([i,j]);checked++}console.log(checked);
```

Archive bridges: [Morgan–Voyce coefficient and discriminant](https://github.com/eliottcassidy2000/each-problem/commit/de28ba290849bbd69159f235876d6d1f87ca78eb) similarly identifies a named polynomial family from a finite spectral register; [Eisenstein specialization](https://github.com/eliottcassidy2000/math/commit/5a56516faeecab854bd09a72119b279c77ba1a10) distinguishes irreducibility from mere low-degree checks; [degree-dependent moment detection](https://github.com/eliottcassidy2000/math/commit/0c76311af1051674bd37327f0042f53b247db033) separates first detection from the entire return bank. Next: generalized Bessel/Laguerre families with fixed nonzero radial shift, with no assumption that their irreducibility is automatic.
