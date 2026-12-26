# Pass 502 — a totally reciprocal-blind far core with near-half clearance

Historical source: [Death-star S58i](https://github.com/eliottcassidy2000/math/commit/cc8cbbff51d0e7512069f049f30ff6b5f63cd7b0). Its measured 3/29 minimum is a sample minimum, not a proved global infimum. The claimed 94.9% is relative to the specified bounded random sampling and denominator bank, not a density theorem. The floor notation should be d_k=min_w min(w mod k,(-w) mod k) (integer distance); then F=max_k d_k/k. This passage tests the proposed pigeonhole on k=13,...,26 and extends it to every reciprocal time, without asserting the desired uniform covering-core gap.

## Theorem (one even speed, fixed odd carrier)

Let A be any finite set of positive odd integers containing 1, with P=max A. Let L be even, L+P>P² and L>P. Set W=A ∪ {L}. Write M(W)=max_t min_w ||wt||, where ||.|| means distance to the nearest integer. Then
$
 M(W)=\frac{L}{2(L+P)},\qquad
 t=\frac12\pm\frac{1}{2(L+P)}\pmod 1
$
are the only maximizers (two reflected points).

Proof. At delta=1/[2(L+P)], write t=1/2±delta. Every odd w in A has distance 1/2-w delta, since w delta<1/2, while L has distance L delta<1/2. The minimum is L/[2(L+P)]. Conversely if a point achieves at least that value, the speed 1 demands t mod 1=1/2±delta with 0≤delta≤P/[2(L+P)]<1/(2P). Consequently the P term is 1/2-P delta, and the L term is at most L delta. Their upper envelope of the minimum has its unique peak at delta=1/[2(L+P)], proving both assertions. The reduced denominator is L+P (odd), with numerator (L+P±1)/2, coprime to that denominator. In particular the numerator cannot be bounded independently of L.

## Reciprocal and bounded-numerator witnesses

Let q be the first integer ≥2 dividing no speed. For k<q there is a zero term at every a/k; for k≥q the speed 1 bounds the clearance at 1/k by 1/k≤1/q. At k=q each nonzero residue has circular distance ≥1, including the speed 1. Thus the exact full reciprocal floor is F(W)=1/q. More generally for positive a≤B the entire numerator-bounded bank gives at most B/q. This includes k arbitrarily large, not just k≤60.

Fix A={1,17,19,23,29,31,37,41,43,47,53}, ten distinct primes and 1. For every K≥13 choose L divisible by lcm(1,...,K) and satisfying the hypotheses. This gives 12 primitive speeds, covers 2..12, has arbitrarily large spread, and has intersection ≤2 with any dilated {1,...,12}: for d=1 only the speed 1, and for d≥2 at most one prime from A and possibly L. In particular the Hamming distance (12−max overlap) is ≥10. The whole reciprocal floor is ≤1/(K+1) but M can approach 1/2. No fixed bounded-numerator bank even approximates M by a uniform positive multiplicative factor on the archive's far cores. One speed L defeats all scales in the proposed 13..26 pigeonhole. This does not give small M; quite the opposite. A valid proof of the covering-core gap must either bound the height/valuation of a repeated killer, or exploit non-reciprocal phases.

## Adjacent Mersenne ladder (exact)

Take K=2^r−1, r≥3. Choose L to be an odd multiple of lcm(1,...,K) large enough. Then L has exact 2-adic valuation r−1, so no speed is divisible by 2^r (all other speeds odd). Every smaller modulus divides L. Thus q=2^r, F=2^(−r), while M=L/[2(L+53)]. Illustrations K=7,15,31,63 and L=2940,360360,72201776446800,591133442051411133755680800 respectively. At K=15 the exact floor 1/16 coexists with M=180180/360413, attained at 180206/360413 and its reflection. The binary carry from a run of ones to a single one is the same numerical scale in the quantizer and dyadic archive, but not a shared proof of Collatz or the attention model.

## Replay

The following plain JavaScript exact integer check tests 225 small carrier choices and 131,308 pair-sum rational candidates. A maximum lies at a pair-sum time: between successive zeros and local peaks the distance functions are affine; at a positive local maximum either a single peak is active (self-pair) or an increasing and decreasing active tent meet. Reflection restricts t≤1/2. Small inputs keep every product below the exact integer range. The proof itself has no bound.

```js
function dist(a,q){let r=a%q;return Math.min(r,q-r)}
let cases=0, checks=0;
for(let P=3;P<=19;P+=2) for(let L=P*P+1;L<=P*P+50;L++){
 if(L%2)continue;
 let V=[1]; for(let x=3;x<P;x+=2)if((x+L)%3===0)V.push(x);
 V.push(P,L);let q=L+P,n=L/2,found=false;
 for(let i=0;i<V.length;i++)for(let j=i;j<V.length;j++){
  let d=V[i]+V[j];
  for(let a=0;a<=d/2;a++){
   let h=Math.min(...V.map(v=>dist(v*a,d)));checks++;
   if(h*q>n*d)throw Error("larger");
   if(h*q===n*d){if(a*q!==(q-1)/2*d)throw Error("nonunique");found=true;}
  }
 }
 if(!found)throw Error("miss");cases++;
}
console.log(cases,checks);
```

## Transfer and remaining obligation

The [marked common quotient atlas](https://github.com/eliottcassidy2000/abstract-structures/blob/main/abstract-concepts/collatz-signed-table-overlap-and-return-quotient-spectrum.md) distinguishes a literal transport from a quotient observer; here the denominator tests forget precisely the numerator that identifies the physical half-circle peak. The peer [prime-pair CRT capacity degeneracy](https://github.com/eliottcassidy2000/each-problem/commit/0508a0a8cdfd3c582c5a6e0e94da3fc64b1e9ded) charges repeated incidences at prime coordinates, not distinct moduli. The factor here is complementary: one divisible L destroys arbitrarily many moduli despite a fixed-size speed set. The next actual core test is a forced repeated-killer structural lemma when M is itself small, not a counting claim on arbitrary far cores. No unrestricted LRC or uniqueness theorem follows.
