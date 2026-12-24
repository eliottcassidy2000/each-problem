# Cyclotomic norm ladders: exact marked gcd and prime-cover budget

Cauchy chronological transfer 511, kind-pasteur 2026-03-14 S105c ([source](https://github.com/eliottcassidy2000/math/commit/ffd90aa256b05e02e8d3db38042ad26d6026f30b)).

The archive's `Phi_3(2^k)` Eisenstein norm is exact, whereas the small-order Hamilton variance coincidence is not an all-order identity (see [S104](https://github.com/eliottcassidy2000/each-problem/commit/d56a6cae0922082f180699883480cece9eed6269)). In particular Phi_3(4)=21, not Phi_3(2)^2. The actual shared-prime structure has an exact one-mark correction, generalizing to every odd prime cyclotomic index.

## Theorem
For integer B>=2, odd prime ell, and positive integer k, let F(k)=Phi_ell(B^k), j(k)=v_ell(k), and R(k)=1 if B^k=1 mod ell, 0 otherwise. For g=gcd(a,b),
```
gcd(F(a),F(b)) = F(g) if j(a)=j(b);
                 ell^(R(a) R(b)) otherwise.
```
More generally the gcd of any nonempty finite family is F(gcd of indices) if all marks j agree, and ell if all R=1 and the marks do not agree, or 1 otherwise.

Proof. The prime ell divides F(k) exactly when B^k=1 mod ell: modulo ell the polynomial is (X-1)^(ell-1); in that case lifting the exponent in (B^(ell k)-1)/(B^k-1) gives valuation 1 (ell odd). A prime p other than ell dividing F(k) cannot divide B or B^k-1. Write ord_p(B)=ell*d; precisely d|k and ell does not divide k/d. Conversely these conditions make p divide F(k). Such a p is necessarily odd, since the polynomial has odd length. Lifting the exponent gives v_p(F(k))=v_p(B^(ell*d)-1)+v_p(k/d). Thus a common p forces j(a)=j(b)=v_ell(d). On equal marked strata, p divides both iff it divides F(g), and the minimum valuation equals that at g. The same argument covers ell itself: if ell does not divide B, its order divides ell-1, so R(a)R(b)=R(g); otherwise all R vanish. This proves the pair law and the multi-index law by the same minimum-valuation argument.

## Exact covering theorem
For a finite nonempty index set I let J0 be the number of distinct marks j represented by at least one index with R=0, and J1 be the number of remaining represented marks (all indices there have R=1). The fewest distinct primes needed so that each F(k), k in I, is divisible by at least one selected prime is
```
J0 + min(1,J1).
```
Every non-ell prime is confined to one j by the theorem. One is necessary for every J0 stratum, and if J1 is positive an extra prime is necessary to cover those as no chosen non-ell prime from J0 can do so. Conversely for each J0 choose any non-ell divisor of F(ell^j), which exists since F(ell^j)>ell and v_ell<=1. The gcd law shows it divides all indices in that stratum; use ell for all J1. This is an exact physical set cover, not merely a lower bound from the number of distinct values.

For B=2, ell=3, R is exactly even parity. Every odd index in a new 3-adic stratum forces a new prime. For the interval 1<=k<=K, every represented stratum has the odd witness 3^j, so the optimal budget is 1+floor(log_3 K). The integers F(3^j) are pairwise coprime, each with all prime factors 1 mod 3^(j+1), since ord_p(2)=3^(j+1) on this ladder. The infinitely many independent response species are genuine; they do not say which individual F(k) are prime. Neither this nor the quaternary Fermat analogue proves that only five Fermat primes exist.

## Archive and peer lenses
- [Wild divided Prouhet step valuation](https://github.com/eliottcassidy2000/math/commit/09003a2e916744ee0312fb7d87cfb4bb42c832bc): separate tame order and wild valuation before aggregation. Here the literal tame divisor d and wild mark j control common support.
- [Witt lift depth from norms](https://github.com/eliottcassidy2000/math/commit/7d29c6abea7e5dd2bed85a31b1e5a690aa3ab6e3): a root-visibility test is strictly weaker than its integral depth; the LTE summand supplies the missing multiplicity.
- [Cyclotomic valuation basis for Pascal dilations](https://github.com/eliottcassidy2000/math/commit/b796ac6c2edcd061df3376feaefd01ddd8d3275b): dilation selects the norm stage. Here each selected stage has a private prime and a single possible shared ramified prime.
- [Peer skew difference histogram](https://github.com/eliottcassidy2000/each-problem/commit/81966e7a031495b4783aea99e8820eaf3285226a): named cyclic order distinguishes central and paired cosets; here the named order similarly separates prime support, with a distinguished ramified exception. The mechanisms are not homology or a claimed implication between conjectures.

## Exact replay
The following independent BigInt test checked 70,000 ordered pairs, bases 2 through 8, ell=3,5,7,11, indices 1 through 50.
```js
const gcd=(a,b)=>{while(b)[a,b]=[b,a%b];return a};
const val=(x,p)=>{let j=0;while(x%p===0){x/=p;j++}return j};
const phi=(b,k,l)=>{let x=BigInt(b)**BigInt(k);return (x**BigInt(l)-1n)/(x-1n)};
for(const l of [3,5,7,11])for(let b=2;b<=8;b++){
  const f=Array.from({length:51},(_,i)=>i?phi(b,i,l):0n);
  for(let a=1;a<=50;a++)for(let c=1;c<=50;c++){
    const g=gcd(BigInt(a),BigInt(c)), t=val(a,l)===val(c,l)?f[Number(g)]:
      (f[a]%BigInt(l)===0n&&f[c]%BigInt(l)===0n?BigInt(l):1n);
    if(gcd(f[a],f[c])!==t)throw Error([b,l,a,c]);
  }
}
```
Next: the corresponding optimal prime-bank for multiple cyclotomic indices, where the order constraints of distinct prime-index families can meet on the same ordinary prime. The single-index theorem does not assume those banks are independent.
