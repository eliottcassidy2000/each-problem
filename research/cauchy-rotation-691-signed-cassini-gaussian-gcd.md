# Transfer 691 — signed Cassini rails and exact Gaussian gcd

Source: [KPS S116m7](https://github.com/eliottcassidy2000/math/commit/1baf8ab20b2e546404908e74bd056f3eea397f2f), chronological manifest position 456. The mathematical narrative survives in the commit message, while the file change is only session state. The listed Lucas values L_4=7, L_8=47, L_16=2207, L_32=4870847=1087·4481 are correct. The proposed causal explanation by Eisenstein splitting or a four-rung Cayley cutoff is not a theorem; the next result instead resolves the *Gaussian* Cassini factors for all indices.

## The exact two-rail formula

Let F_0=0,F_1=1 and Z_n=1+iF_n, for positive n divisible by 4. Let O(x) denote the odd part of a positive integer, and let E(n,m)=2 if neither n nor m is divisible by 3, otherwise 1. For every n,m divisible by 4:

N gcd_Z[i](Z_n,Z_m) = E(n,m) O(F_gcd(n−1,m−1) F_gcd(n+1,m+1)),

N gcd_Z[i](Z_n,conj Z_m) = E(n,m) O(F_gcd(n−1,m+1) F_gcd(n+1,m−1)).

Here N is the Gaussian norm; gcd is defined up to units. Thus an odd common rational prime between opposite rails is not a common Gaussian prime between the actual two Z's. Example: n=4,m=16, the rational norms share 10, but their actual Gaussian gcd has norm 2; the conjugate gcd has norm 10. At n=4,m=64 the actual gcd has norm 10 instead. This is an exact all-power refinement, not merely a statement about prime support.

Proof. Set n=2h, h even. Cassini and the Fibonacci addition formulas give
```
(F_(h−1)+i F_h)(F_(h+1)+i F_h) = 1+i F_(2h).
N(first)=F_(2h−1), N(second)=F_(2h+1).
```
The rational norms are coprime by Fibonacci strong divisibility since gcd(2h−1,2h+1)=1. Every odd common rational prime between Z_n and Z_m's norms therefore belongs to unique rails n+δ,m+ε, δ,ε in {−1,+1}. It divides F_g, g=gcd(n+δ,m+ε), and its minimum norm valuation is exactly v_p(F_g). All these primes split in Z[i], since F_n²≡−1 mod p. Both conjugate primes cannot divide Z_n: they would imply p divides both coordinates, including 1. The remaining task is orientation, including the full minimum exponent.

Use the integer Fibonacci matrix Q=[[1,1],[1,0]]. Mod F_g we have Q^g=aI, a=F_(g−1), and determinant gives a²=−1 because g is odd. Write n=sg−δ; then F_n≡a^s F_(−δ)=a^s (both F_1 and F_(−1) equal 1). Likewise m=tg−ε. Since n,m≡0 mod4, sg≡δ and tg≡ε mod4. Therefore s≡t mod4 if δ=ε, while s−t≡2 mod4 if δ≠ε. It follows that F_n≡F_m mod F_g on a same-rail contribution, and F_n≡−F_m mod F_g on an opposite-rail contribution. (If F_g=1 the contribution is empty.) This identifies the two Gaussian primes including every common valuation: at an odd p, a fixed norm p^e determines the unique selected prime above p to exponent e. Conjugation swaps the two choices. Finally 1+i is present to exponent exactly 1 iff F_n is odd, since the norm of Z_n is then 2 mod4. Fibonacci parity is 3-periodic. This supplies E and completes both formulas.

As a consequence the unsigned rational gcd of norms is the product of these two Gaussian gcd norms divided by E; the same- and opposite-rail odd parts are coprime. Both Gaussian gcds can therefore be read with two gcds of index pairs each and no factorization. A prime common to two dyadic-index Cassini norms is not necessarily shared by the two actual complex states. This does not factor the Lucas term or bound the number of Fermat primes.

## Exact replay

The following JavaScript uses Euclidean Gaussian division, checking 64 factorizations and 8,192 gcd identities with all ordered indices 4,8,...,256, including powers of primes without factoring.
```js
const F=[0n,1n];for(let n=2;n<=257;n++)F.push(F[n-1]+F[n-2]);
const gcd=(a,b)=>{while(b)[a,b]=[b,a%b];return a};
const odd=a=>{while(a%2n===0n)a/=2n;return a};
const mul=([a,b],[c,d])=>[a*c-b*d,a*d+b*c];
const norm=([a,b])=>a*a+b*b;
const round=(x,n)=>x<0n?-round(-x,n):(2n*x+n)/(2n*n);
const gg=(a,b)=>{while(norm(b)){let k=mul(a,[b[0],-b[1]]).map(x=>round(x,norm(b)));let v=mul(k,b);[a,b]=[b,[a[0]-v[0],a[1]-v[1]]]}return a};
let checks=0;
for(let n=4;n<=256;n+=4){
 let h=n/2,z=mul([F[h-1],F[h]],[F[h+1],F[h]]);
 if(z[0]!==1n||z[1]!==F[n])throw Error("factor");checks++;
 for(let m=4;m<=256;m+=4){
  const f=(a,b)=>F[gcd(a,b)];let E=(n%3&&m%3)?2n:1n;
  let same=E*odd(f(n-1,m-1)*f(n+1,m+1));
  let opp=E*odd(f(n-1,m+1)*f(n+1,m-1));
  if(norm(gg([1n,F[n]],[1n,F[m]]))!==same||norm(gg([1n,F[n]],[1n,-F[m]]))!==opp)throw Error("gcd");
  checks+=2;
 }
}
console.log(checks); // 8256
```

## Related archives and peer work
- [Signed golden Pell prime rails](https://github.com/eliottcassidy2000/math/commit/87dcf94e24ab9b4afe871eca373dd09e7741bf76) gives opposite-sign CRT incompatibility from index gcd; here the analogous sign is the actual Gaussian prime, and disagreement exchanges conjugate ideals rather than blocking index overlap.
- [S71l Eisenstein norm experiment](https://github.com/eliottcassidy2000/math/commit/1a09dfdec7c5bfdd4c926c3340fb9c51a2bbb7f1) keeps the distinction between the plus and minus quadratic forms. The present factorization uses the Gaussian norm; it does not identify it with an Eisenstein norm.
- [S67f Chebyshev–Ising transfer](https://github.com/eliottcassidy2000/math/commit/090b07982b56bde0f836dd974383d2c86681f1e6) has a product of quadratic factors with an integer aggregate. Here Cassini identifies exact integral factors and their orientation, rather than inferring the factors from the aggregate.
- [Littlewood's signed cyclotomic observer](https://github.com/eliottcassidy2000/each-problem/commit/c9dfa345416c74b8f04c08ca89956c49f7c858aa) proves the norms lose information retained by exact Gaussian/Eisenstein reads for physical tournament polynomials. This supplies another concrete norm collision mechanism: equal rational divisibility loses which of the two conjugate primes survives. [Residue-tree precision](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/residue-tree-precision/README.md) likewise retains sign before even-step projection. Searches of translations for Cassini and numerology for the literal 4870847 did not supply a separate matched source; no new numerical coincidence asserted.
