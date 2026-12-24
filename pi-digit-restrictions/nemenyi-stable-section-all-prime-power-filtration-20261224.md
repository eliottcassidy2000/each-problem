# Exact all-prime-power filtration for unique residue-section words

Second pass index 5427. [Frozen p² source](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/sessions/2026-12-22_stable_phase_degree16_prime_square/README.md). The prime-square filtration extends to arbitrary modulus p^e on any period p^T; no assumption T=e. This is an exact local alphabet statement, not a classification of stable decimal alphabets at all primes.

Let e≥2, p prime, A⊂Z/p^e a section of reduction onto F_p with representative 0 for 0. Consider cyclic words f of period dividing p^T, f(0)=0, values in A. Write D=d+1, n_t=p^t, φ_t=n_t−n_(t−1). Define t to be the largest integer 1≤t≤T with D≥n_t+(e−2)φ_t. If none exists, the count of words satisfying Δ^D f=0 is 1. Otherwise it is exactly
```
p^( min(n_t, D−(e−1)φ_t) − 1 ).
```
For e=1 the ordinary Jordan-block count is p^(min(p^T,D)−1). In particular the e≥2 filtration has explicit gaps between its degree bands even if the representative section is completely nonlinear.

Proof: work first at cyclic length n=p^t and coefficient ring R=Z/p^e. Set X=U−1, so
X^n=−Σ_(1≤k<n) binom(n,k) X^k.
The coefficient of X^k has p-adic valuation v=t−v_p(k), since binom(n,k)=n/k·binom(n−1,k−1) and the last factor is a unit by Lucas (or its elementary digit expansion). Each reduction of a monomial X^a to X^(a−n+k) reduces exponent by n−k ≤ vφ, with equality only for k=n/p (and v=1). Indeed v=1 implies k≥n/p; v≥2 gives vφ≥n and n−k<n. Thus any term reached after paying total p-valuation j has exponent at least D−jφ, with equality only if every reduction chose k=n/p.

For D≥n+(e−2)φ, no reduced monomial of valuation ≤e−2 can terminate below n. All surviving terms therefore have valuation e−1 (or vanish). If s=D−(e−1)φ<n, the unique branch choosing k=n/p exactly e−1 times reaches exponent s and has a unit coefficient after dividing by p^(e−1); intermediate exponents ≥n, so it is legal. Every other surviving branch has larger exponent. Hence in the quotient ring
X^D=p^(e−1) X^s V(X), with V(0) a unit modulo p.
When s≥n there are no surviving terms, so X^D=0. Mod p the cyclic shift has one nilpotent Jordan block for X of size n; V is invertible. Thus in this last band Δ^D f=0 iff Δ^s applied to the reduced word vanishes. The kernel dimension is min(n,s). Anchoring f(0)=0 removes exactly one dimension because constants belong to the kernel.

If D<n+(e−2)φ, vanishing implies vanishing at that threshold, where s=n/p. Hence reduced word is fixed by U^(n/p) since X^(n/p)=U^(n/p)−1 in characteristic p. The unique section implies f itself is period n/p. Descend until the first eligible band, or constant f=0. This proves the formula. It also handles the plateau after the last band, not just exact-degree words.

Exact replay: 46,771 words at (p,e,T)=(2,3,3),(2,4,4),(3,2,2),(3,3,2),(5,2,1),(2,5,3). The deliberately nonlinear sections are 0 and i+p or i+2p reduced modulo p^e. For 2^3 period 8, least-degree births are 0:1,3:1,6:2,7:4,12:8,13:16,14:32,15:64. For 2^4 period16, final band births at degrees32..39 are 128,256,...,16384. The exact modulus and period have separate roles.
```javascript
for(let [p,e,T] of [[2,3,3],[2,4,4],[3,2,2],[3,3,2],[5,2,1],[2,5,3]]){
 let n=p**T,q=p**e,phi=n-n/p,cap=n+(e-1)*phi,counts=Array(cap+1).fill(0);
 let section=Array.from({length:p},(_,i)=>i===0?0:(i+(i%2?p:2*p))%q);
 for(let m=0;m<p**(n-1);m++){
  let a=[0],v=m;for(let i=1;i<n;i++){a.push(section[v%p]);v=Math.floor(v/p)}
  let d=0;while(a.some(Boolean)){a=a.map((x,j)=>(a[(j+1)%n]-x+q)%q);d++;if(d>cap)throw Error('nilpotence')}
  counts[Math.max(0,d-1)]++;
 }
 let s=0;for(let d=0;d<=cap;d++){s+=counts[d];let j=T;
  while(j&&d+1<p**j+(e-2)*(p**j-p**(j-1)))j--;
  let pred=j?p**(Math.min(p**j,d+1-(e-1)*(p**j-p**(j-1)))-1):1;
  if(s!==pred)throw Error([p,e,T,d,s,pred])
 }
}
```
Archive lenses: [nine marked wheel clocks](https://github.com/eliottcassidy2000/math/commit/1bbcca34180c3620962edc529e6b2a40e267afa5), [primitive-mode Vandermonde](https://github.com/eliottcassidy2000/math/commit/3e7730fca6ef7d6a5b9d77d49a1f05ca3adb22dc), [tilted separated-pair moments](https://github.com/eliottcassidy2000/math/commit/5ebcba80a4725667ea5baea6be05b944e9b77138). The [prime-power parity-polynomial observer](https://github.com/eliottcassidy2000/math/commit/1fe23499e8b4cd43beb2ee6a47f4e370ab566ffc) likewise measures each lost power by a named valuation. Here the unique maximal exponent-drop per valuation step proves exact independence of the chosen nonlinear sections. No pi approximant is constructed.