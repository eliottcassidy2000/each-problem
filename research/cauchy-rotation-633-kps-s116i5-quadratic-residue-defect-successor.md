# Transfer 633 — sharp quadratic-residue defect of composite pages and the exact successor chart

Historical [S116i5](https://github.com/eliottcassidy2000/math/commit/346eabc8b1df2d53f2e0ecb2dfc89613cc431126) describes positive integers in Cayley coordinates A(n)=(n−1)/(n+1) and suggests that the prime address (p−1)/2 counts its own nonzero quadratic residues. The count is an actual primality characterization for odd pages, and it admits a sharp quantitative gap. We separate it from the archived unsupported claims about an uncertainty principle or forbidden Hamilton counts.

## 1. Prime squares are exactly the minimum-defect composite pages

For odd n>=3 let R(n) count distinct square residues modulo n, including zero, and put
 D(n)=(n+1)/2−R(n).
The quotient x~−x has (n+1)/2 classes; squaring can only merge them further. D is therefore a literal number of lost antipodal output classes, not a count of prime factors.

By CRT, R is multiplicative on coprime moduli. For odd prime p and e>=1, every nonzero square has valuation 2j<e and its unit part is a unit square modulo p^(e−2j); there are phi(p^(e−2j))/2 of those. Hence
 R(p^e)=1+1/2 sum_{0<=j<=floor((e−1)/2)} phi(p^(e−2j))
 =1+p(p^e−1)/(2(p+1)) for e even,
 =1+(p^(e+1)−1)/(2(p+1)) for e odd.
Equivalently D(p^e)=(p^e−1)/(2(p+1)) if e even, and (p^e−p)/(2(p+1)) if e odd.

**Theorem.** D(n)=0 iff n is prime. For every odd composite n,
 D(n)>=(sqrt(n)−1)/2,
with equality exactly at n=p² for an odd prime p.

Proof: for a prime the formula gives D=0. For e even >=2, the quotient (p^e−1)/(p+1) equals (sqrt(n)−1)(sqrt(n)+1)/(p+1), proving the bound with equality iff e=2. For odd e>=3, writing t=sqrt(n)>=p^(3/2) gives t+1/t>p+1 for p>=3 (already t>p+1), equivalently n+1>(p+1)sqrt(n); this gives the strict bound (n−p)/(p+1)>sqrt(n)−1.

For n with at least two distinct prime factors, split n=ab with a,b odd coprime >=3. Since R(a)<=(a+1)/2 and likewise for b,
 D(n)>=(a−1)(b−1)/4.
The right side exceeds (sqrt(ab)−1)/2. Indeed (a−1)(b−1)−2sqrt(ab)+2 is zero at a=b=3 and strictly increasing in either variable on [3,infinity)² (differentiate, or write a'=sqrt(a) and compare the two linear factors). Coprimality excludes equality. This also proves strict positivity for all composites. The primality criterion can thus be stated as: for odd n>=3 the address numerator (n−1)/2 is the count of nonzero distinct square residues iff n is prime; it is not a computationally efficient primality test.

**Stronger many-prime gap.** The local R(p^e)/p^e is <=(p+1)/(2p), with equality iff e=1. This follows from the displayed formulas; alternatively reduction mod p lifts each square class into at most p^(e−1) classes, and the zero class omits some lifts when e>=2. For r distinct odd prime factors the product bound is largest at the squarefree product of the r smallest odd primes, with exact equality only there. In particular for r>=2, R(n)/n<=((3+1)/6)((5+1)/10)=2/5, with equality only at n=15. Thus D(n)>=n/10+1/2 for every odd n with at least two distinct prime factors. Prime-square pages instead have D=(p−1)/2, sublinear in area. The two defects are quantitatively different; no cancellation of different prime factors can produce a near-half density at a fixed multi-prime page.

This extends the prime, p³, p²qr exponent profiles: D(p³)=p(p−1)/2, whereas R(p²qr)=((p²−p+2)/2)((q+1)/2)((r+1)/2) for three distinct odd primes. It uses the square *image* of the diagonal of a multiplication table, not its zero-product rank or the number of square roots in a fiber.

## 2. Addition is a different Möbius motion, not an inaccessible coordinate

On the Cayley address line, successor n -> n+t has the exact rational chart
 S_t(x)=[t+(2−t)x]/[t+2−tx].
Multiplication n -> mn (m>0) is
 M_m(x)=[(m−1)+(m+1)x]/[(m+1)+(m−1)x].
These are conjugations by Q(x)=(1+x)/(1−x) of ordinary translations and dilations. Thus S_t S_s=S_(t+s), M_m M_l=M_(ml), and
 M_m S_t M_m^(-1)=S_(mt).
The two motions cannot simultaneously be conjugated into translations on an abelian group: they do not commute for t nonzero and m !=1. Equivalently the commutator is the translation S_((m−1)t). This is a genuine obstruction to *simultaneous abelian linearization*, not an assertion that additive and multiplicative information cannot coexist or that one can derive Goldbach from this chart.

In rapidity r(n)=1/2 log n, compare the two orders on n>0 with t>0,m>1:
 r(m(n+t))−r(mn+t)=1/2 log[1+(m−1)t/(mn+t)].
This is positive and shrinks asymptotically as (m−1)t/(2mn) for fixed m,t and n->infinity. It gives an exact marked arithmetic cost for exchanging the addition and multiplication steps. The usual successor itself is parabolic in projective coordinates, despite not being a translation of rapidity.

## 3. Exact controls
All odd n=3,...,2501 (1,250 boards) replayed using the literal set {i² mod n: 0<=i<n}; CRT counts match, D vanishes exactly for primes, and (2D+1)²>=n for composites. Equality occurs at 9,25,49,121,169,289,361,529,841,961,1369,1681,1849,2209, exactly the prime squares in the range. The multi-prime density fence 5R<=2n also passes. Proof above is unconditional and all-order.
```js
function Rpe(p,e){let n=p**e;return e%2===0?1+p*(n-1)/(2*(p+1)):1+(p*n-1)/(2*(p+1))}
for(let n=3;n<=2501;n+=2){
 let a=n,F=[];
 for(let p=3;p*p<=a;p+=2)if(a%p===0){
  let e=0;while(a%p===0){a/=p;e++}F.push([p,e]);
 }
 if(a>1)F.push([a,1]);
 let R=F.reduce((s,[p,e])=>s*Rpe(p,e),1),S=new Set();
 for(let i=0;i<n;i++)S.add(i*i%n);
 let D=(n+1)/2-R,prime=F.length===1&&F[0][1]===1;
 if(S.size!==R||(D===0)!==prime)throw Error("count");
 if(!prime&&(2*D+1)**2<n)throw Error("gap");
 if(F.length>=2&&5*R>2*n)throw Error("density");
}
```

## 4. Archive and peer lenses
- [Weighted zero-product Smith slots](https://github.com/eliottcassidy2000/math/commit/9e16335932b48bff00b0530b516a653e506e3bbf): the same multiplication table carries a block-sum rank register and a physical residue-pair weight. Our square-image deficit is a third register, with distinct p² versus p²qr behavior.
- [Zeckendorf origin erasure on divisor staircases](https://github.com/eliottcassidy2000/math/commit/e78173e3e7bcbc625bf643de4c8f9dbb74a32a78) keeps the zero endpoint explicit. Here omitting zero without changing the antipodal reference count would give a false defect.
- [Ramified chord residue fibers and prime-square straddles](https://github.com/eliottcassidy2000/math/commit/f0d941080c3d6d1acd509ea0d0e461b05af84100) classifies square-root multiplicities, a useful dual: the current theorem counts image classes after forgetting individual roots, distinguishing repeated-prime from CRT mergers quantitatively.
- [Gauss real-quadratic spectral unit split](https://github.com/eliottcassidy2000/each-problem/commit/899f8764b940a25536648f086a67c59e03c03ddb) uses named QR/NQR shores at a prime. The half-size QR shore cannot be presumed to transfer to composite pages; the gap bound specifies the loss.

Atlas search “quadratic residue count prime defect” across each-problem, abstract-structures, translations, numerology gave no direct hit. The local counts are elementary CRT facts; the sharp composite gap and the exact combined Möbius register are the transfer. They give neither Fermat-prime exhaustion nor Goldbach, Gilbreath, or Collatz descent.
