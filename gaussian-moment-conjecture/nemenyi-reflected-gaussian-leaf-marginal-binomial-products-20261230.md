# The closed marginal leaf law for reflected Gaussian Catalan spectra

The [two-mark Narayana refinement](https://github.com/eliottcassidy2000/each-problem/commit/c40fd9f6a0f9ef505805ed5dcdb09c235a42a734) gives the complete joint count of real-pole spine length k and leaf-pole count L in conjugation-stable sharp quadratic Gaussian projective spectra. This note evaluates the entire leaf marginal in simple binomial products. The literal pole-tree correspondence and real-spectrum count are in [the reflected Catalan theorem](https://github.com/eliottcassidy2000/each-problem/commit/1172dc7a01d828cb88d80ce2e7fb832613ce74b9). No higher Gaussian degree result is intended.

## Theorem

Write m=floor(n/2), a=floor((n-1)/2), and take n>=1. Among the B_n=binom(n,m) conjugation-fixed projective spectra, the exact number with L leaf domains is
\[
 N_{n,2r+1}=\binom{m}{r}\binom{a}{r},\qquad
 N_{n,2r}=\binom{m}{r}\binom{a}{r-1}.
\]
The binomial convention gives zero outside the possible range. In particular N_(n,L)=N_(n,n+1-L) exactly, and
\[
 E L=\frac{n+1}{2},\quad \Pr(L\text{ odd})=\frac{n+(n\bmod2)}{2n},\quad
 \operatorname{Var}(L)=
 \begin{cases}
 n/4-1/[4(n-1)], & n\text{ even},\\
 n/4-1/(4n), & n\text{ odd}.
 \end{cases}
\]
The parity bit is the exact existence of a real terminal leaf pole on the fixed spine, so this is a finite geometric probability, not an arbitrary even/odd grading.

## 1. Coefficient evaluation

Let C(z,v) be the ordinary leaf-marked rooted tree series satisfying C=v+zC/(1-zC), and A(z,v)=1/(1-zC). From the joint theorem, after counting paired leaves with v, the total number with odd leaf count 2r+1 is the coefficient of x^n v^r in 1/(1-xA(x²,v)); for even 2r it is (A(x²,v)-1)/(1-xA(x²,v)).

Set z=x², w=A(z,v)-1. The Catalan equation gives w=z(1+w)(v+w), and differentiation yields z w'=w(1+w)(v+w)/(v-w²). Since 1-zA²=(v-w²)/(v+w), the four parity generating functions are
\[
 \begin{array}{c|cc}
 &L\text{ odd}&L\text{ even}\\ \hline
 n=2m &1/(1-zA^2)=1+z w'/(v+w)&w/(1-zA^2)=z w'/(1+w)\\
 n=2m+1&A/(1-zA^2)=z w'/w&Aw/(1-zA^2)=z w'.
 \end{array}
\]
Here the second row coefficients are taken after removing the leading x. The formal series identities involving division by w are understood over Q(v) or by their regular expansion at z=0; the final coefficients are polynomials in v.

For m>=1, Lagrange inversion applied to w=z(1+w)(v+w) gives the even-n odd-L coefficient from m[z^m]log(v+w) as
\[
 [t^{m-1}v^r](1+t)^m(v+t)^{m-1}=\binom m r\binom{m-1}{r}.
\]
For even-n even-L the same calculation with log(1+w) gives binom(m,r)binom(m-1,r-1). For odd n, z w'/w=1+z(d/dz)log((1+w)(v+w)), so the sum of the preceding two yields binom(m,r)^2 by Pascal. The other odd-n entry z w' gives [t^{m-1}v^r](1+t)^m(v+t)^m=binom(m,r)binom(m,r-1). At m=0 the root-only and one-edge boundaries follow directly. This proves the theorem's entire histogram without summing a long spine-count bank.

## 2. Symmetry and exact moments

Use binomial complement in the two displayed products to get N_(n,L)=N_(n,n+1-L). Vandermonde sums the weights and yields probability of odd L equal to 1/2 for n even, and (n+1)/(2n) for n odd, independently corroborating the earlier conditional terminal-leaf computation.

For n=2m even, conditional on odd L, r is hypergeometric with total 2m-1, m successes and draw m-1. The even L distribution is the reflection around (n+1)/2. Thus the two means differ from the common overall mean by ±1/(2(n-1)). Conditional variance of L is 2m²(m-1)/(2m-1)²; add the variance of the conditional means to get n/4-1/[4(n-1)]. The n=2 case follows directly. For odd n=2m+1, the two conditional laws for r are hypergeometric with total 2m, m successes, and draws m and m+1 respectively. Both L means equal m+1. Their variances are m²/(2m-1) and (m²-1)/(2m-1), mixed with weights (m+1)/(2m+1) and m/(2m+1). This gives m(m+1)/(2m+1)=n/4-1/(4n); n=1 is deterministic. The asymptotic Gaussian leaf fluctuation is thus exactly centered at (n+1)/2, with the microscopic parity correction.

## 3. Joint parity with the marked spine

For completeness, from the prior T(m,a,r) formula and Ramanujan's conditional hypergeometric observation, for m'=(n-k)/2>0 and allowable r=floor(L/2),
\[
 \Pr(L\text{ odd}\mid k,r)=\frac{k}{k+1}\frac{m'+k-r+1}{m'+k}.
\]
This is the ratio T(m',k,r)/T(m',k+1,r); at m'=0 the single leaf is deterministic. At the joint fluctuation scales k=O(sqrt n), r=n/4+O(sqrt n) and k->infinity in probability, this conditional probability tends to 1/2. Thus the bounded terminal-leaf bit is asymptotically independent of both the Rayleigh real-spine and Gaussian centered-leaf limits. The fixed-tree selection has exact finite dependence even though its three main asymptotic readouts decouple. This supplements rather than duplicates the previously derived two-variable CLT.

## 4. Replay

Check every n=1,...,100, comparing the binomial products to the full prior joint spine/leaf count sum. 5,250 marginal cells and 178,175 summands agree; all exact BigInt mass, mean, variance and parity identities also pass. The replay is below.

```javascript
const run=()=>{const bin=(n,k)=>{if(k<0||k>n)return 0n;let z=1n;for(let j=1;j<=k;j++)z=z*BigInt(n-j+1)/BigInt(j);return z},T=(m,a,r)=>{if(!m)return r===0?1n:0n;if(!a||!r)return 0n;return BigInt(a)*bin(m,r)*bin(m+a-1,r-1)/BigInt(m)};
let cells=0,joints=0;
for(let n=1;n<=100;n++){const m=n>>1,a=(n-1)>>1,tot=bin(n,m);let mass=0n,first=0n,second=0n,odd=0n;
for(let L=0;L<=n+1;L++){let r=L>>1,sum=0n;
for(let k=n%2;k<=n;k+=2){const w=(n-k)/2;sum+=L%2?T(w,k,r):T(w,k+1,r)-T(w,k,r);joints++}
const expect=bin(m,r)*bin(a,L%2?r:r-1);if(sum!==expect)throw Error("hist "+[n,L,sum,expect]);mass+=sum;first+=BigInt(L)*sum;second+=BigInt(L*L)*sum;if(L%2)odd+=sum;cells++}
if(mass!==tot||2n*first!==BigInt(n+1)*tot)throw Error("mean");
const d=BigInt(n%2?n:n-1);
if((4n*second-BigInt((n+1)**2)*tot)*d!==(BigInt(n)*d-1n)*tot)throw Error("variance");
if(2n*BigInt(n)*odd!==BigInt(n+n%2)*tot)throw Error("parity")
}
return {cells,joints,rows:100}
};
console.log(run());
```

## 5. Historical links

- [Reflected parity extremes under a fixed-count entrance](https://github.com/eliottcassidy2000/math/blob/dad137c0f78f87a4d10e7d975c0a1f4cf2d0231c/research/collatz-reflected-parity-poisson-extremes-microcanonical.md) keeps the hypergeometric law instead of assuming iid tests. Here the conditioned leaf parity genuinely has exact hypergeometric structure.
- [Elliptic lag discriminant parity](https://github.com/eliottcassidy2000/math/blob/dad137c0f78f87a4d10e7d975c0a1f4cf2d0231c/research/gauss-elliptic-lag-quotient-discriminant-frobenius-parity.md) distinguishes a conjugation-pair parity bit from the full count; the reflected leaf parity similarly has a named geometric meaning.
- [Collatz no-descent Spitzer-ballot law](https://github.com/eliottcassidy2000/math/blob/dad137c0f78f87a4d10e7d975c0a1f4cf2d0231c/01-canon/theorems/THM-4495-no-descent-count-exact-order-spitzer-ballot.md) uses coefficient transformations to classify a genuinely different finite carrier. Here the marginal binomial products collapse the same kind of constrained count but do not identify the two systems.

The finite Gaussian class remains quadratic-only. No higher-degree Gaussian moments, Jacobian or Collatz theorem follows.
