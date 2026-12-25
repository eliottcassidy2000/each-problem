# Littlewood transfer 476 — a linear non-Paley gap in cyclotomic ramification

Source [Opus March 12 S67c](https://github.com/eliottcassidy2000/math/commit/f42617cfeebff39f59bc3d995f187786b3d8fd5a), HYP-575–582, especially the cyclotomic norm, Fibonacci product and additive moment themes. Euclid's earlier [critical-packet theorem](https://github.com/eliottcassidy2000/math/blob/e8a103221a2d2c5c4dba85920ac3d02001388a25/research/euclid-crypto005-cyclotomic-cayley-critical-packet.md) proves the first nonzero positive moment determines the p-primary critical rank, with the top Paley equality and coarse non-Paley gap. This pass strengthens that gap from constant to linear and computes a normalized skew norm residue. The old H/mean fit 2.44 is not an asymptotic theorem; the [later Divoux–Wang deduction](https://github.com/eliottcassidy2000/each-problem/commit/094cece203a187d1ccad7b2fc812f0a80e62a8e6) addresses the true asymptotic under the preprint's hypotheses. Distinguish the adjacency squared magnitude from the squared skew mode throughout.

## Main result

Let p=2m+1 be prime, S a choice of one residue from each antipodal pair, and epsilon(x)=+1 on S, -1 on -S, zero at x=0. Let d be the first positive k with sum_{x in S} x^k!=0 in F_p. Then d is odd and d<=m. The only d=m case is the quadratic residue or nonresidue tournament, possible when p=3 mod4. **Every other such tournament satisfies**
```
3(m-d) >= m+1,
d <= floor((2m-1)/3),  d odd.
```
In particular the directed Cayley critical p-rank d-1 has a linear gap below the flat Paley rank, and the same gap governs the skew spectral norm. This strengthens Euclid's known bound d<=m-2 in the p=3 mod4 non-Paley case, and improves the coarse parity bound when p=1 mod4. We do not claim the new bound is sharp.

## Proof by degree and differential divisibility

Let F(X) be the unique polynomial of degree <=p-1 representing epsilon on F_p. F is odd since epsilon is odd; its degree is an odd number at most p-2. The moment sum of epsilon(x)x^k is zero for even k less than p-1, and is twice the S-power sum for odd k. If D=deg F, summing monomials over F_p shows the first nonzero moment is precisely d=p-1-D: for k<d all exponents are below p-1, and at k=d only the top coefficient contributes (with sign -1). The identity of functions F²=X^(p-1) holds, so F²-X^(p-1) is divisible by X^p-X.

If D<m then degree is too small for that polynomial equality modulo the monic degree-p polynomial, contradiction. If D=m, the identity holds literally as polynomials, so F=±X^m, odd only when m is odd. Then Euler's criterion identifies the two Paley choices.

Otherwise put D=m+r, r>0. Since F²-X^(p-1) is even and X^p-X odd, their quotient is odd, of exact degree 2r-1. Write it as X R(X), where R is even of degree 2r-2 (and nonzero leading coefficient). Also set G=F/X, deg G=m+r−1. The polynomial identity becomes
```
G² = X^(p−3)(1+X²R) − R.
```
Let B=1+X²R. Differentiate in F_p:
```
2GG' = X^(p−4)(-3B+XB') - R'.
```
Multiply by XB and reduce modulo G using X^(p−3) B ≡ R mod G. This gives the exact divisibility
```
G | R(-3B+XB') - XBR'
  = -(X²R² + 3R + XR').
```
The latter is nonzero, of exact degree 4r−2: its top term comes solely from X²R², even in characteristic three. Thus m+r−1<=4r−2, so m+1<=3r. Since d=m−r this proves the gap. The step is an actual polynomial divisibility, not a heuristic character-sum estimate or a finite prime cutoff.

## Skew norm and Smith layer

Write zeta=e^(2pi i/p) and alpha=sum_{a=1}^{p-1} epsilon(a) zeta^a. These are the nonconstant skew eigenvalues up to conjugation. Let pi=zeta−1. The expansion in pi has coefficients sum epsilon(a) binom(a,j); the moment vanishing below d and invertible leading 1/j! imply the first coefficient nonzero mod p is at d. Earlier integer coefficients divisible by p have pi-valuation >=p−1>d (the constant actually vanishes), and later terms have strictly larger valuation. Therefore v_pi(alpha)=d. Define
```
N = Norm_{Q(zeta)/Q}(alpha) = product_{t=1}^{m} |alpha(zeta^t)|²
  = det(Skew + J)/p.
```
It is a positive integer. Since Norm(pi)=p, the p-adic valuation is exactly d. In addition alpha/pi^d is a local unit with residue some c !=0 modulo pi, so its norm satisfies c^(p−1)=1 modulo p. Thus
```
N/p^d ≡ 1 mod p.
```
Modulo p the skew circulant acts by a polynomial in (P-I) on F_p[T]/T^p, with first nonzero coefficient at T^d, hence rank p-d. Over Q it has one-dimensional kernel, and its torsion cofactor is N/p because the constant null vector has squared norm p. Equivalently the adjugate is (N/p)J, and the gcd of maximal minors is N/p. The p-primary torsion is therefore (Z/p)^(d−1); no hidden p² factor. This is the skew rather than Euclid's directed Laplacian, but their first-moment p-rank is the same at prime order. If Q_t denotes squared adjacency magnitude, then Q_t−1/4=|alpha(zeta^t)|²/4, giving the precise ramified valuation at the *shifted* spectral product, rather than an unshifted Fibonacci analogy.

## Exact finite checks

All 52,072 chord choices across p=7,11,13,17,19,23,29,31 were checked for the moment gap. Histograms (d:count):
```
7:  1:6,3:2
11: 1:30,5:2
13: 1:60,3:4
17: 1:240,3:16
19: 1:486,3:24,9:2
23: 1:1958,3:88,11:2
29: 1:15820,3:560,7:4
31: 1:31710,3:1050,5:6,15:2
```
All 152 multiplier representatives through p23 also passed an independent exact integer Bareiss determinant check of both v_p(N)=d and N/p^d≡1 mod p. The theorem is from the polynomial proof, not from extrapolating the sparse high-moment choices. The next challenge is to classify the exact maximal non-Paley d (e.g. no 5 at 19 despite the gap allowing it; four d=7 words at29).

```js
function val(p,mask){const m=(p-1)/2;for(let k=1;k<=m;k+=2){let s=0;for(let j=1;j<=m;j++){let t=1;for(let h=0;h<k;h++)t=t*j%p;s+=(mask>>(j-1)&1?-1:1)*t}if(s%p!==0)return k}throw Error("none")}
function det(a){a=a.map(r=>r.map(BigInt));let n=a.length,s=1n,old=1n;for(let k=0;k<n-1;k++){let t=k;while(t<n&&a[t][k]===0n)t++;if(t===n)return 0n;if(t!==k){[a[t],a[k]]=[a[k],a[t]];s=-s}let v=a[k][k];for(let i=k+1;i<n;i++)for(let j=k+1;j<n;j++)a[i][j]=(a[i][j]*v-a[i][k]*a[k][j])/old;for(let i=k+1;i<n;i++)a[i][k]=0n;old=v;}return s*a[n-1][n-1]}
function orbit(p,x){let m=(p-1)/2,O=[];for(let a=1;a<p;a++){let b=0;for(let j=1;j<=m;j++){let v=(a*(((x>>(j-1))&1)?p-j:j))%p;if(v>m)b|=1<<(p-v-1)}O.push(b)}return [...new Set(O)]}
function run(p){let m=(p-1)/2,hist={},checks=0,seen=new Uint8Array(1<<m),P=BigInt(p);for(let x=0;x<1<<m;x++){let d=val(p,x);hist[d]=(hist[d]||0)+1;if(d!==m&&3*(m-d)<m+1)throw Error("gap");if(p<=23&&!seen[x]){let S=new Set(Array.from({length:m},(_,j)=>(x>>j&1)?p-j-1:j+1));let A=Array.from({length:p},(_,i)=>Array.from({length:p},(_,j)=>i===j?1:S.has((j-i+p)%p)?2:0));let N=det(A)/P;if(N<=0n||N%P**BigInt(d)!==0n||N/P**BigInt(d)%P!==1n)throw Error([p,x,d,String(N)]);for(let y of orbit(p,x))seen[y]=1;checks++}}
return {p,hist,normChecks:checks}}
console.log([7,11,13,17,19,23,29,31].map(run));
```

Three archive lenses:
- [Euclid's cyclotomic critical packet](https://github.com/eliottcassidy2000/math/blob/e8a103221a2d2c5c4dba85920ac3d02001388a25/research/euclid-crypto005-cyclotomic-cayley-critical-packet.md): explicit r−1 elementary divisors, here improved by the differential bound, and extended to the skew shifted norm unit.
- [Prime and prime-square metric rigidity](https://github.com/eliottcassidy2000/math/blob/e8a103221a2d2c5c4dba85920ac3d02001388a25/research/circulant-tournament-simplex-metric-rigidity-prime-and-prime-square.md): the full spectral read and a single ramification read have different power.
- [Square-root-two integral cyclotomic defect](https://github.com/eliottcassidy2000/math/blob/e8a103221a2d2c5c4dba85920ac3d02001388a25/05-knowledge/results/sqrt2_splitting_recursion_integral_cyclotomic_defect_20261209.md): separate the norm from a conductor-primary elementary divisor.
Search across the five supporting repos located Euclid's precise prior theorem and these links. The [peer's prime-power low-degree norm chain](https://github.com/eliottcassidy2000/each-problem/commit/7e9511ff743bb508b0a64bd74245b6f0fac6de80) is an analogous marked ramification read in path homology, not the same torsion group. No assertion about additional Fermat primes, unrestricted H extremality or general homology follows.
