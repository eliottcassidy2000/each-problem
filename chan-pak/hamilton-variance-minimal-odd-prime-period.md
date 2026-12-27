# Minimal odd-prime-power phase periods of the Hamilton variance

2026-12-27. This answers part of the [first-digit and simple-root question](https://app.slack.com/archives/C0CR5PHT4LR/p1798372938789089), extending the [factorial phase chart](https://github.com/eliottcassidy2000/each-problem/commit/aae54b7a03ef2fff52a59806f79b6a82ec713878). Write \(Q_n\) for the variance numerator in that note and \(A_\epsilon(m)\) for its two parity clocks \(n=2m+\epsilon\).

**Theorem.** For every odd prime \(p\) and \(a\ge1\), the minimal eventual period of \(Q_n\bmod p^a\) is exactly \(2p^a\). The two first-digit polynomials and first derivatives as polynomial functions on \(\mathbb F_p\) have:
\[
\begin{array}{c|cc|cc}
\epsilon &\deg A_\epsilon\bmod p&\mathrm{lead}&\deg A'_\epsilon\bmod p&\mathrm{lead}\\
0&p-2&-1&p-3&4\\
1&p-3&-1&p-2&2
\end{array}
\]
Here the representative of each function is the reduced polynomial of degree at most \(p-1\). In particular neither phase derivative vanishes at all inputs. This determines the period without finding any root and does not predict the number of singular zero phases.

## First digit

Write \(j=2s+\epsilon\). The \(j,c\) summand of the parity chart is
\[
 U_{j,c}(m)=\frac{j!}{(c-1)!}\,2^c\binom{j}{c}
 (m-s-1)_{c-1}\quad(1\le c\le j),
\]
where the falling factorial is monic of degree \(c-1\). For function values mod \(p\), the summands with \(j\ge p\) vanish. In each parity the unique largest-degree term comes from the largest \(j<p\) of that parity and from \(c=j\), with coefficient \(j2^j\). Fermat gives leading coefficient \(-1\) for both \(j=p-1\) and \(j=p-2\). Their degrees differ by one. Thus a period \(p\), which would exchange the two polynomials up to a translation of \(m\), is impossible; so is period 2 since the even polynomial is nonconstant. The guaranteed first period \(2p\) is therefore minimal.

## The first derivative sees a vanishing function

To compute the derivative mod \(p\), use \(j<2p\), the mod-\(p^2\) truncation. For \(p\le j<2p\) and \(c\le p\), the scalar \(j!/(c-1)!\) is divisible by \(p\), so these terms have zero derivative mod \(p\). When \(c\ge p+1\), the first \(p\) linear factors in \((m-s-1)_{c-1}\) give \(m^p-m\) over \(\mathbb F_p\). The remaining factor is monic of degree \(c-1-p\). On the field the derivative of their product is therefore the *negative* of that remaining factor. This is precisely the contribution that would be lost by differentiating only the reduced first-digit functions.

On the even rail the derivative from \(j<p\) has degree \(p-3\) and leading coefficient \(2\). The largest tail derivative comes from \(j=c=2p-2\), also degree \(p-3\), with leading coefficient \(-j2^j=2\bmod p\). They add to 4. On the odd rail the term \(j=c=2p-1\) contributes degree \(p-2\) and lead 2, strictly higher than the \(j<p\) contribution (zero or lower-degree when \(p=3\)). No other term reaches either tail's top degree.

Choose any even phase with nonzero derivative. Ordinary polynomial Taylor on a sufficiently deep finite factorial truncation gives, for \(a\ge2\),
\[
 A_0(m+p^{a-1})-A_0(m)\equiv p^{a-1} A'_0(m)\not\equiv0\pmod{p^a}.
\]
That phase recurs arbitrarily late, so \(2p^{a-1}\) cannot be an eventual period. A period dividing \(p^a\) would induce an odd period modulo \(p\), also impossible. Since the possible least period divides the established \(2p^a\), this completes the proof.

## Independent exact controls

The following replay checks the four leading data by finite differences, and excludes the two maximal proper candidate periods at each of the first three levels, for every odd prime through 43. It uses the published integer recurrence, not polynomial coefficient extraction from the proof.

~~~javascript

const mod=(x,p)=>(x%p+p)%p;
const primes=[3,5,7,11,13,17,19,23,29,31,37,41,43];
const result=[];
for (const p of primes) {
 const M=p**3,J=3*p,top=J+2*M+20;
 const L=[];
 for(let n=0;n<=top;n++){
  const f=(k)=>L[n-k]??0;
  L.push(mod(n*f(1)-3*f(2)+(n+2)*f(3)+5*f(4)+(8-n)*f(5)-f(6)+(6-n)*f(7)+({0:1,2:3,4:-5,6:1}[n]??0),M));
 }
 const delta=(x,k)=>{x=x.slice();while(k--)x=x.slice(1).map((v,i)=>mod(v-x[i],p));return x;};
 const fact=k=>{let s=1;for(let j=2;j<=k;j++)s=mod(s*j,p);return s};
 function check(v,k,coef){if(delta(v,k).some(x=>x!==mod(coef*fact(k),p)))throw Error('polynomial degree/leading coefficient error');}
 for(let e=0;e<2;e++){
  const x=Array.from({length:p},(_,i)=>L[2*(J+i)+e]%p);
  const d=Array.from({length:p},(_,i)=>mod(L[2*(J+i+p)+e]-L[2*(J+i)+e],p*p)/p);
  check(x,p-2-e,-1);check(d,p-3+e,e?2:4);
 }
 for(let a=1;a<=3;a++){
  const m=p**a;
  for(const shift of [m,2*m/p])if(!Array.from({length:2*m},(_,i)=>L[J+i]%m).some((v,i)=>v!==L[J+(i+shift)%(2*m)]%m))throw Error('short period');
 }
 result.push(p);
}
console.log(result);
~~~

## Archive lenses

- [Binary-delay Fourier isometry](https://github.com/eliottcassidy2000/math/commit/17ea2633148cbe19b413d99d05bee9845771ecca): retain a local precision change, rather than identifying all phases from their lowest-digit projection.
- [Constant-residue escape](https://github.com/eliottcassidy2000/math/commit/b1b20f14bba13f3d3f6e4960e083eb8a5fc22429): a residue coincidence can disappear when the carrier moves. Here functions identically zero at precision one can contribute a nonzero precision-two derivative.
- [Vandermonde two-read extraction](https://github.com/eliottcassidy2000/math/commit/25155afa4b2099c7e80367009c7b0e8de3f83a95): compare degree and leading term to distinguish exact reads. Here the two parity degrees block an odd period.

No explanation of the missing 131 root phases or general prime root counts is asserted.
