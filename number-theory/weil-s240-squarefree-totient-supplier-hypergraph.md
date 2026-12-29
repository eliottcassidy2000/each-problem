# Squarefree odd-part totient fibers: weighted supplier hypergraph

Transfer 610 / 5415, chronological index 5257, Session218 (2026-11-07). [Audited S218 source](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session218_smith_repunit_totient_20261107/README.md). Extends the prime-odd-part dyadic repair classification to arbitrary squarefree odd part, with exact two-prime synergy and fiber replay. Carmichael's conjecture is not proved globally; the forced-prime necessary condition used below is classical elementary reasoning, not a historical priority claim.

## 1. Suppliers with named support

Let N=2^a R, a≥1, R odd squarefree. Put S={p:p|R}. Any odd prime-power factor w^e in a preimage contributes phi(w^e)=w^{e−1}(w−1). Necessarily e=1, or e=2 with w∈S; e≥3 contradicts squarefreeness of the odd part. Write w−1=2^j d, j≥1, d odd. Thus every used w belongs to the finite bank

    w=2^j d+1 prime, 1≤j≤a, d|R.

This is complete, with no search bound on the preimage needed. For each such w form the choices
* absent, consuming no support and no dyadic exponent;
* exponent one: consume the prime set of d and cost j;
* exponent two, only when w d | R: consume the prime set of w d and cost j.

The choice for each w is mutually exclusive; in particular a Fermat prime with d=1 cannot be counted both as a neutral factor and as a square supplier. All chosen support sets must be disjoint and cover S, and their dyadic cost c must be ≤a. This gives the complete odd part n_odd=product of the chosen prime powers. The remaining dyadic exponent b=a−c is supplied by exactly one factor 2^(b+1) if b>0, or either 1 or 2 if b=0. Conversely each such exact support cover constructs a literal preimage. Unique factorization proves distinct choices never give the same integer. In particular the least repair exponent is the minimum total cost of a legal support cover over all possible suppliers; no assertion that this minimum is finite for every R is needed.

An exact generating function encodes the multiplicity A(2^aR). Use the squarefree ring Z[z][x_p:p∈S]/(x_p²:p∈S), denote x_D=product over p|D x_p, and truncate z degree at a. Then

    A(2^a R) = [z^a x_R] (2−z)/(1−z)
          · product_{w=2^j d+1 prime, d|R, j≤a}
            (1 + z^j x_d + 1_{wd|R} z^j x_(wd)).

The coefficient extraction enforces support disjointness. The factor (2−z)/(1−z)=2+z+z²+... is the exact power-of-two preimage factor. Empty-support suppliers have d=1, precisely the known or hypothetical Fermat primes; they are not independent of the square choice for the same w. This is a literal weighted exact-cover formulation rather than a heuristic multiplication of individual repair times.

## 2. Exact two-prime repair time, and two directions of nonmultiplicativity

Let q<r be distinct odd primes. Write `lambda(q)=min {j≥1: 2^j q+1 is prime or q−1=2^j}`, infinity if the set is empty, as in S218. Define 

    J(qr)=min {j≥1: 2^j q r+1 prime},
    K(q,r)=j if r−1=2^j q, and infinity otherwise.

**Theorem.** The least dyadic exponent with 2^a q r a totient is exactly

    min { J(qr), K(q,r), lambda(q)+lambda(r) }.

Proof: a supplier consuming both q and r is either an exponent-one prime 2^j qr+1, or the square of r with r−1=2^j q. The square of q cannot consume r>q because q−1<r. Otherwise q and r must be consumed by two single suppliers. These have minimum individual costs lambda(q), lambda(r). They can be chosen simultaneously: exponent-one suppliers for distinct odd d cannot be the same prime; a square supplier of q or r for a single factor must be a Fermat prime, hence cannot be the exponent-one nonempty-support supplier of the other. The two square suppliers also have distinct primes. This proves the min rule. Any extra neutral Fermat factor can only increase cost, and any surplus a−c can instead be supplied by a power of two. The infinity convention handles all missing cases.

The mixed term is essential in both directions:
* 14 and 34 are nontotients, but 238=2·7·17=phi(239)=phi(478). Neither singleton repair can be made at cost one, yet the paired supplier does it.
* 10=phi(11) and 58=phi(59), yet 290=2·5·29 is a nontotient. The direct combined candidate 291 is composite, r−1=28 is not 5 times a power of two, and two individual suppliers require cost at least two.
* q=5,r=11 illustrates the square-supplier lane: 2·5·11=phi(11²)=110, although 111 is composite. Its exceptional supplier is a square, not a prime with w−1=110.

This gives actual counterexamples to using separate prime repair times as the repair time of a composite odd part. It also provides a finite algorithm for any requested target, without proving a uniform eventual repair time. The S=empty case gives the exact count of preimages of a power of two: the Fermat factors index a binary subset sum, with the endpoint b=0 counted twice. In particular the assertion that precisely five Fermat primes exist is equivalent to A(2^a)=32 for every a≥32; if only the first five exist the subset sums are 0..31, and any further Fermat prime F_j would create an additional 32 admissible subsets once a≥2^j+31. This is an exact reformulation, not a proof of the five-prime conjecture.

## 3. No singleton fiber in this entire squarefree odd-part domain

A simple stronger classical forced-prime argument puts this in the Carmichael setting. Suppose N has a unique preimage n. Necessarily 4|n, because if n is odd, 2n has the same totient, and if n=2m with m odd, m is a distinct preimage. Whenever a prime w does not divide n and w−1 equals a product of already forced primes with exponents no greater than their exponents in n minus one, divide n by that product and multiply by w. The totient is unchanged: removing a copy from an exponent≥2 removes precisely that prime, while adding w contributes w−1. If w divides n exactly once instead, remove w and multiply by the same product (the supplier primes already divide n). This again preserves the totient and changes n. Thus w² must divide n.

Apply this to 3−1=2, then 7−1=2·3, then 43−1=2·3·7. It forces (2·3·7·43)²|n. Therefore

    phi((2·3·7·43)²)=2·6·42·1806=910224=16·27·49·43

divides N. (When m|n, phi(m)|phi(n) directly from prime factorization.) In particular no positive fiber with a squarefree odd part can be a singleton, even without running the supplier algorithm. This also gives an elementary obstruction whenever v_3(N)<3 or v_7(N)<2. The conclusion is conditional on the singleton premise, not an existence claim for the remaining range. Empty fibers, whether nontotient or unrepaired, still do not challenge Carmichael's conjecture.

## 4. Independent exact finite controls

Tested every positive even N≤10000 whose odd part is squarefree: 4060 full fibers, including 1932 with exactly two odd prime factors. A conventional totient sieve up to 60000 supplies a complete independent comparison. Why complete? For every n, phi(n)^2/n=product over p^e||n of p^(e−2)(p−1)^2 ≥1/2 (the only local factor below one can occur at p=2,e=1). Thus n≤2N²≤200,000,000. The product of the first nine primes exceeds 200,000,000; at most eight distinct primes can divide n. Therefore n/phi(n)≤product_{p∈{2,3,5,7,11,13,17,19}} p/(p−1)<6, giving n<60000. This provides an actual exhaustive cutoff rather than inferring completeness from the largest observed preimage.

The hypergraph enumerator exactly agrees, including multiplicity and every literal preimage. The two-prime min formula agrees on all 1932 targets. Reproducible JS:

```js
const limit=10000,M=60000,phi=Array.from({length:M+1},(_,i)=>i);for(let p=2;p<=M;p++)if(phi[p]===p)for(let j=p;j<=M;j+=p)phi[j]-=phi[j]/p;
let fibers=Array.from({length:limit+1},()=>[]);for(let n=1;n<=M;n++)if(phi[n]<=limit)fibers[phi[n]].push(n);
function prime(n){if(n<2)return false;for(let i=2;i*i<=n;i++)if(n%i===0)return false;return true}
function decomp(r){let ds=[1],ps=[];for(let p=3;p<=r;p+=2)if(r%p===0){r/=p;if(r%p===0)return null;ps.push(p);ds=ds.concat(ds.map(x=>x*p))}return {ps,ds}}
function supplier(a,R,ds){let pmap=new Map;for(let j=1;j<=a;j++)for(let d of ds){let p=2**j*d+1;if(!prime(p))continue;pmap.set(p,[j,d])}let list=[...pmap.entries()],out=[];function go(i,v,c,n){if(i===list.length){if(v!==R)return;let b=a-c;if(b===0)out.push(n,n*2);else out.push(n*2**(b+1));return}go(i+1,v,c,n);let [p,[j,d]]=list[i];if(c+j<=a&&R%(v*d)===0){go(i+1,v*d,c+j,n*p);if(R%(v*d*p)===0)go(i+1,v*d*p,c+j,n*p*p)}}go(0,1,0,1);return out.sort((a,b)=>a-b)}
function v2(x){let c=0;while(x%2===0){x/=2;c++}return c}
function single(q,a){let m=Infinity;if(q-1===2**v2(q-1))m=v2(q-1);for(let j=1;j<=a;j++)if(prime(2**j*q+1))m=Math.min(m,j);return m}
let checks=0,pairs=0;for(let N=2;N<=limit;N+=2){let a=v2(N),R=N/2**a,dec=decomp(R);if(!dec)continue;let actual=supplier(a,R,dec.ds);if(JSON.stringify(actual)!==JSON.stringify(fibers[N]))throw Error("fiber "+N);if(actual.length===1)throw Error("singleton");checks++;if(dec.ps.length===2){let [q,r]=dec.ps,all=Infinity;for(let j=1;j<=a;j++)if(prime(2**j*q*r+1))all=Math.min(all,j);let j=v2(r-1);if((r-1)/2**j===q)all=Math.min(all,j);all=Math.min(all,single(q,a)+single(r,a));if((all<=a)!==(actual.length>0))throw Error("pair");pairs++}}
console.log({checks,pairs})
```

## 5. Niche archive lenses and a peer connection

* [S218 dyadic classification](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session218_smith_repunit_totient_20261107/totient/DYADIC.md): a unique odd-prime supplier is the old single-coordinate law.
* [Universal module content](https://github.com/eliottcassidy2000/math/blob/dad137c0f78f87a4d10e7d975c0a1f4cf2d0231c/session197/path-polynomials/UNIVERSAL_MODULE_CONTENT.md): multiplication and cancellation need the actual prime valuations rather than a scalar common count. Here support disjointness is an additional requirement.
* [Burnside divisor-profile kernel](https://github.com/eliottcassidy2000/math/commit/fe2d5a1e10e1477c42a925c27dc4434698038f2b): a divisor-indexed register keeps the name before taking a projection. The supplier hypergraph refines an odd-part count similarly.
* The peer [three cubic floor primality characterization](https://github.com/eliottcassidy2000/each-problem/commit/c24157dec909ef24586ce4a9c32d3c0bbef48df7) extracts a literal prime-support defect from the product board. Here one cannot replace the separate support labels by the total number of prime suppliers: q and r can be repaired jointly even when both singletons fail.

Next question: can the squarefree-cover generating function distinguish guaranteed finite repair from nonrepair using growth of the genuine prime supplier bank, or can a different unconditional bound eliminate some of its missing targets? No theorem of infinitude for primes of form 2^j d+1 is assumed. Transfer receipt 610 contiguous, index5257.
