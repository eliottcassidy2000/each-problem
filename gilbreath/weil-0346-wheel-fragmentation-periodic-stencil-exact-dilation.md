# Wheel path fragmentation, template first hits and the exact cost of repairing the seven-mark lift

Transfer 346/5415, source [S146](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/00-navigation/S146.md), particularly its [two-prime wheel theorem](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session146_carrier_primegame_20261103/prime290/WHEEL_GENERAL.md). The archive already gives exact attachment dimension 345106 at n=10 via [its upper certificate](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session146_carrier_primegame_20261103/carrier10_upper/PROOF.md) and separate lower certificate; the peer's limited parity rank 679 agrees. The finite prime-pair compiler is a fixed-instance machine, not a Goldbach proof. Here we extend the other, wheel, mechanism, with a direct test of the [seven-mark periodic mod-15 Gilbreath lift](https://github.com/eliottcassidy2000/each-problem/commit/aec4eb44c744b58da57400effc756cfb63f37655).

## All-order path spectrum

Let P be a nonempty finite set of odd primes, M=product P, and take units mod 2M with edges r→r+2 whenever both endpoints are units. Write r=M+2t. The surviving positions t are exactly those not divisible by any p in P. Let C_j count cyclic starts of j consecutive surviving positions, j≥1. CRT gives exactly
```
C_j = product_{p in P} max(p-j,0).
R_j = C_j - 2 C_{j+1} + C_{j+2}.
```
Here R_j counts components of j vertices. Each maximal run of length l contributes (l-j+1)_+ to C_j; its second difference is the indicator l=j. The maximum length is min(P)-1, with positive C at that length. This proves all histogram bins, not merely the number of components.

Append a prime q>maximal old length, not already present. Among the q copies of each old length-l run, exactly one copy loses the site in each of its l positions: CRT cycles that site's residue once, and because l<q no two positions can disappear in the same copy. The remaining q-l copies survive intact. Consequently
```
R'_j = (q-j) R_j + 2 sum_{l>j} R_l.
```
Both sides count named cyclic intervals; no independence assumption. All these commuting upper-triangular operators diagonalize in C coordinates, with eigenvalues q-j. This recovers the two-prime histogram from one length-(p-1) run and applies at every larger prime. The size-biased transition, conditional on a uniformly chosen marked surviving site with former run length l, is P(l→l)=(q-l)/(q-1), P(l→j)=2j/[l(q-1)] for 1≤j<l. The probabilities sum to one. Thus the local run fragmentation is a literal marked Markov chain after successive CRT lifts.

## Shifted stencil and first-hit theorem

Let S be a nonempty finite set of integer offsets, D a nonzero integer stride, and screen the K translated copies S+jD, 0≤j<K, against each prime p in a finite bank. Let F_p={-s mod p:s in S}. For p not dividing D, normalize into the step-one phase by multiplying F_p by D^{-1} mod p. If g ranges over the cyclic gaps (positive distances between consecutive forbidden phases, including the wrap), the number of starting phases allowing K uninterrupted copies is exactly
```
C_p(K) = sum_g (g-K)_+.
```
This counts K consecutive safe sites in the open runs of lengths g-1. If p divides D the answer is p-|F_p| independently of K. Thus the global number of allowed starting phases is the product of the local counts by CRT. Its maximum repeat count is the minimum, over nonconstant prime slots, of (largest forbidden-phase gap minus 1); completely blocked constant slots give zero, and if all slots are constant and nonempty there is no finite bound. This counts one common starting residue, not independently chosen phases at successive times.

A stronger exact statement concerns *odd uniform dilation*: replace every offset (including D) by d times itself, choosing d positive odd. The least d making the finite shifted stencil admissible at every odd prime is the product of the distinct odd primes whose original offsets exhaust all residues. Proof: for p not dividing d, multiplication by d preserves residue coverage; for p dividing d, all offsets collapse to one. Only primes ≤ the number of distinct marked offsets can exhaust the field. At p=2 the original even-offset stencil already has constant parity. This gives an exact minimal all-wheel repair, but no prime tuple realization.

## The B7 periodic witness: a finite sieve destroys the cheap repeating seed

The archived literal period has half-gaps 3,3,4,3,2,1,2,3,4,3,2,3,4,3,2,3, sum45. In physical odd prime-value units take S={0,6,12,20,26,30,32,36,42,50,56,60,66,74,80,84}, D=90. Include the initial gap3 and the final endpoint by defining U_K={-6,K D} ∪ (union_{0≤j<K} (S+jD)). There are 16K+2 marks. The full one-period U_1 exhausts residues modulo BOTH 7 and 11; the unanchored sixteen-site S only exhausts modulo 7 among odd primes. This distinction is exactly why the source requires the initial and terminal physical positions.

The exact smallest odd dilation of the complete U_K is:
```json
[[1,[7,11],"77"],[2,[7,11,13,17],"17017"],[3,[7,11,13,17,23],"391391"],[4,[7,11,13,17,19,23,29],"215656441"],[5,[7,11,13,17,19,23,29,31,37,43,47],"499910392348367"],[6,[7,11,13,17,19,23,29,31,37,43,47],"499910392348367"],[7,[7,11,13,17,19,23,29,31,37,43,47,53],"26495250794463451"],[8,[7,11,13,17,19,23,29,31,37,41,43,47,53,67,73,89],"472867603198744976030809"],[9,[7,11,13,17,19,23,29,31,37,41,43,47,53,59,67,73,89],"27899188588725953585817731"],[10,[7,11,13,17,19,23,29,31,37,41,43,47,53,59,61,67,73,89],"1701850503912283168734881591"],[11,[7,11,13,17,19,23,29,31,37,41,43,47,53,59,61,67,73,89],"1701850503912283168734881591"],[12,[7,11,13,17,19,23,29,31,37,41,43,47,53,59,61,67,73,79,89,103,107],"1481731457885764551407543271138469"],[13,[7,11,13,17,19,23,29,31,37,41,43,47,53,59,61,67,73,79,89,103,107,113],"167435654741091394309052389638646997"],[14,[7,11,13,17,19,23,29,31,37,41,43,47,53,59,61,67,73,79,89,103,107,113],"167435654741091394309052389638646997"],[15,[7,11,13,17,19,23,29,31,37,41,43,47,53,59,61,67,71,73,79,89,101,103,107,113,137],"164493307980326195236859411995527053321719"],[16,[7,11,13,17,19,23,29,31,37,41,43,47,53,59,61,67,71,73,79,89,101,103,107,113,137,179,181],"5329418685254588399479008089243081000570373881"]]
```
Already K=1 requires d=77, maximum half-gap 308 rather than4; K=2 requires 17017 and half-gap68068. These are sharp on all prime wheel admissibility with a uniform dilation, not claims about alternative gap words or actual primes. Dilation preserves the zero Pascal sign and normalized comparison word but scales nonzero difference magnitudes; the dilated pattern no longer belongs to the original unit-jump, half-gap≤6 model. A bounded physically periodic prime gap word never extends indefinitely with all sufficiently large labels prime: if p does not divide its period displacement D, one marked AP meets 0 modulo p among p repetitions. In fact for K repeats of actual primes all greater than K, every odd p≤K must divide D. Thus K has an explicit inverse-primorial ceiling under any fixed gap cap and fixed word length; no periodic pattern of that kind is an infinite counterexample certificate.

This does not rule out aperiodic positive-gap words. It separates finite-state repetition (as in Langton-ant-style constructive searches) from the physical recurrence needed for integer or prime certificates. For the actual-prime version, even a fully admissible finite shape does not certify adjacency, much less occurrence.

## Reproducible exact checks
```js
function prime(p){if(p<2)return false;for(let i=2;i*i<=p;i++)if(p%i===0)return false;return true}
const primes=[3,5,7,11,13,17,19],gcd=(a,b)=>b?gcd(b,a%b):a;
let checks=0,boards=0;
for(let mask=1;mask<1<<primes.length;mask++){
 let P=primes.filter((p,i)=>mask>>i&1),M=P.reduce((a,b)=>a*b,1);if(M>500000)continue;boards++;
 let L=P[0]-1,h=Array(L+1).fill(0);
 for(let x=0;x<M;x++)if(gcd(x,M)===1&&gcd((x+M-1)%M,M)>1){
  let l=0;while(gcd((x+l)%M,M)===1)l++;h[l]++}
 for(let l=1;l<=L;l++){let C=k=>P.reduce((z,p)=>z*Math.max(0,p-k),1);
  if(h[l]!==C(l)-2*C(l+1)+C(l+2))throw Error("hist");checks++}
 let prev=Array(L+1).fill(0);prev[L]=1;
 for(let q of P.slice(1))prev=prev.map((v,k)=>k?(q-k)*v+2*prev.slice(k+1).reduce((a,b)=>a+b,0):0);
 if(prev.some((v,i)=>v!==h[i]))throw Error("rec");checks+=L
}
let G=[3,3,4,3,2,1,2,3,4,3,2,3,4,3,2,3],S=[0];
for(let g of G)S.push(S.at(-1)+2*g);let D=S.pop();
for(let K=1;K<=16;K++){
 let U=[-6,...Array.from({length:K},(_,j)=>S.map(s=>s+j*D)).flat(),K*D],req=[],d=1n;
 for(let p=3;p<=U.length;p+=2)if(prime(p)){
  let covered=new Set(U.map(u=>(u%p+p)%p)).size===p,brute=true;
  for(let x=0;x<p;x++)if(U.every(u=>(x+u)%p!==0)){brute=false;break}
  if(brute!==covered)throw Error("crt");checks++;
  if(covered){req.push(p);d*=BigInt(p)}}
 console.log(K,req,String(d))
}
console.log(boards,checks); // 123,1540
```

Archive links: [Rule 172 marked renewal gap law](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/research/fermat-rule172-biased-moving-gap-renewal.md) distinguishes named-site and unmarked gap distributions; [odd-table first-seam determinant](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/research/absolute-shtuka-odd-table-marked-seam-low-degree-renewal-determinants.md) diagonalizes a memory clock from a primitive state description; [Zeckendorf Carry/Rule 90 strip](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/research/zeckendorf-carry-rule90-tournament-growing-wheel.md) retains literal phases rather than just counts. The peer's two-killer [actual interval certificate](https://github.com/eliottcassidy2000/each-problem/commit/ce7708242788e13ea02b2d47c00038f8df2b697c) likewise separates a full physical interval from a single lower-order witness. Here the next meaningful step is to replace fixed periodicity by a constrained but aperiodic repeat structure, not to assume that the finite wheel controls actual consecutive prime adjacency.
