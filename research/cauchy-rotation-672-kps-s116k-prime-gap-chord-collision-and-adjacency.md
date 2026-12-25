# S116k transfer 672: equal pair singular series lose the interior-prime register

[Source S116k](https://github.com/eliottcassidy2000/math/commit/d0fca4b6243d5f511c65742325078187e218d53e) describes the Hardy–Littlewood pair correction as a product of superparticular ratios. Its code does not strip powers of two before extracting odd factors (e.g. reports 4 as a prime factor of 4, correction 3/2 instead of 1). The source also conflates prime pairs at fixed separation with consecutive primes at finite height. The following gives two exact distinctions and a real-prime replay.

Define C(g)=∏_(p|g,p>2) (p−1)/(p−2). This is the ratio of the pair singular series S({0,2g}) to S({0,2}), not a proven count asymptotic.

## A first nontrivial collision and a literal third mark

C(5)=C(77)=4/3, since (6/5)(10/9)=4/3. This is the first collision between distinct odd squarefree radicals in increasing order (32 radicals through 77; exhaustive rational census below). Multiplying both inputs by any integer coprime to 5·7·11 preserves the equal correction, so the ambiguity is infinite.

More generally a single odd-prime factor p has identical contribution to the two distinct odd-prime factors q,r exactly when
(q−p)(r−p)=(p−2)(p−1),
where q,r>p (since the correction decreases with p, any q≤p would already contribute at least the target). In particular p≡1 mod4, because the left side is divisible by four. This is a finite divisor-pair compiler for every such collision:
for each positive even divisor d of (p−2)(p−1), retain q=p+d and r=p+(p−2)(p−1)/d if both are distinct odd primes. It does not assume a second such collision exists for any specific p.

The earliest equal pair weights correspond to gaps 10 and 154. Add an interior mark at offset 4. Both triples {0,4,10} and {0,4,154} are admissible: modulo 2 each occupies one class, modulo 3 each occupies two, and all larger primes have more than three classes. They have equal pair singular series, but
**S({0,4,154}) / S({0,4,10}) = 45/32**.
Indeed the only primes where the occupied-class counts differ are 7 and 11, where they change from 3 to 2. At 5 the two triples both occupy two classes (though the endpoint pair occupies one class for 10 and two classes for 154). The ratio is (5/4)(9/8). All remaining factors cancel exactly, since the pairwise differences of each triple involve only 2,3,5,7,11. Thus an endpoint-pair score alone cannot even recover the singular-series weight of one named interior prime, let alone absence of *every* intervening prime. This is a local obstruction relevant to actual prime adjacency in Gilbreath, not a proof of the Hardy–Littlewood conjecture.

## Exact average of shifted pair correction fields

Let a_p=1/(p−2) for odd primes p. If g is a uniform integer 1..X and h≥0 is fixed, then as X→∞
lim mean C(g)=∏_(p>2)(1+a_p/p),
lim mean C(g)C(g+h)=∏_(p|h,p>2)(1+(2a_p+a_p²)/p) ∏_(p∤h,p>2)(1+2a_p/p)
(the first product includes all odd primes if h=0).
This is unconditional averaging over integer half-gaps, NOT a model asserting independent actual consecutive gaps. Each prime has simultaneous divisibility when p|h, and disjoint divisibility events otherwise. To justify the infinite limit, expand C(g)=Σ_(d|g) a(d) with a(d)=∏_(p|d)a_p for odd squarefree d, zero otherwise. Two divisibility predicates are CRT-compatible iff gcd(d,e)|h, and their mean is 1/lcm(d,e)+O(1/X) when compatible. For d,e≤X+h, sum of all a(d) is bounded by Σ d₃(d)/d ≤(1+log(X+h))³ since a_p≤3/p. Total counting error is O(log^6(X+h)/X). The limiting double-series is absolutely convergent by ∏_(p>2)(1+(2a_p+a_p²)/p)<∞. The mean formula uses the same proof with one divisor. This keeps the actual common residue, not a product of independent marginal divisibility events.

Relative to h=1 the exact lag covariance-field multiplier is
∏_(p|h,p>2) [1 + 1/((p−2)((p−1)²+1))].
Thus h=5 and h=77, although C(h) is equal, give unequal mean shifted-product scores: 52/51 versus (186/185)(910/909). This is an additional scalar detector of hidden local interaction, not a claim that it decodes every radical. The explicit one-port triple ratio above is a stronger physically named obstruction.

## Integer and actual-prime replay

Census through 77: strip 2, strip each complete odd prime power, multiply rational factors and reduce by gcd; test all odd n for squarefreeness by trial division. Exactly 32 squarefree n produce 31 chord values, sole collision 5 and77. For a real-prime check, Eratosthenes sieve through 10,000,000; count pairs with both endpoints within the sieve, triples with middle offset +4, and consecutive prime pairs separately:
{
  "N": 10000000,
  "con": {
    "10": [
      139,
      149
    ],
    "154": [
      4652353,
      4652507
    ]
  },
  "three": {
    "10": [
      3,
      7,
      13
    ],
    "154": [
      3,
      7,
      157
    ]
  },
  "pairs": {
    "10": 78211,
    "154": 78390
  },
  "triples": {
    "10": 12731,
    "154": 18137
  },
  "cc": {
    "10": 54431,
    "154": 1
  }
}
In particular prime pairs at these two separations are nearly equal in count at this finite height, but there are 54431 consecutive gap-10 pairs and only one consecutive gap-154 pair. The two triples give 18,137 versus 12,731 instances, not a proof of a limiting ratio. Exact first consecutive gap154 in this range is 4,652,353→4,652,507. Reproduce:
```js
let N=10000000,s=new Uint8Array(N+1);s[0]=s[1]=1;
for(let p=2;p*p<=N;p++)if(!s[p])for(let j=p*p;j<=N;j+=p)s[j]=1;
let prev=0,con={},three={},pairs={10:0,154:0},triples={10:0,154:0},cc={10:0,154:0};
for(let p=2;p<=N;p++)if(!s[p]){
 let d=p-prev;if(d===10||d===154){cc[d]++;if(!con[d])con[d]=[prev,p]}prev=p;
 for(let d of [10,154])if(p+d<=N&&!s[p+d]){pairs[d]++;if(!s[p+4]){triples[d]++;if(!three[d])three[d]=[p,p+4,p+d]}}
}
console.log({N,con,three,pairs,triples,cc});
```

## Prior work

- [Span-priced singular series](https://github.com/eliottcassidy2000/math/commit/83e299f1a709cee4ebe4fa90637ec7de9fde46bc): five sharp multiplicative wheel phases, not an occurrence claim. The 10/154 example shows why the span matters even for exactly tied pair weights.
- [Unbounded joint-only singular-series interaction](https://github.com/eliottcassidy2000/math/commit/7674cb5caaa230ea80b97640e3113e82ec873d00): named optional ports, same mechanism here at one interior mark; no crossing from local admissibility to actual prime adjacency for arbitrary patterns.
- [Actual prime-gap toll-word census](https://github.com/eliottcassidy2000/math/commit/fbef9de209183b7a1f3263ecaefa0210470de51c): distinguishes real gap occurrences from formal score. The direct sieve above keeps pair and consecutive-pair counts separate.
- [Peer dyadic rational evaluation kernel](https://github.com/eliottcassidy2000/each-problem/commit/8f1306c15bbb0461057b33382bdd1ebf6559ee3d): the first product read collapses a small exact factor identity; here the two-prime chord relation is an explicit reciprocal factor analogue.
- [Prime-ending circulation atlas](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/prime-ending-circulation/README.md): a closed wheel is not the actual sequential process. The missing step for Gilbreath is a constraint on consecutive-prime tapes sufficiently strong to force the universal integer first-column wall.
