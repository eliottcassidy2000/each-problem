# A composite modulus can rescue a doubling cycle when both prime factors fail

This extends the [exact doubling-repair LP classification](https://github.com/eliottcassidy2000/each-problem/commit/ded326d633a409a4b388132d63ee052357cc85ea). Call q admissible when its doubling order is odd and its orbit H_q=<2> has no nontrivial modular AP. By that classification an admissible orbit gives a literal integer AP-free old set, and the shortest admissible odd order among divisors controls the sharp LP gap.

**Phase matching, not independent local admissibility.** For coprime odd factors a,b put d=ord_a(2), e=ord_b(2), g=gcd(d,e). Make the ordered bank B_a={(i,j) mod d: 2^i+2^j=2 mod a}, and B_b analogously. Include (0,0) in both banks. A global normalized AP exists iff one can match bank rows coordinatewise modulo g with at least one row nonzero. Necessity follows by reduction. Sufficiency is CRT on the exponent coordinates separately, producing unique i,j mod lcm(d,e). If one row is nonzero, the merged triple is nontrivial: in an odd modulus i=j would give 2^i=1, and either endpoint 1 forces the other to be 1. The same rule extends to multiple factors by generalized CRT, imposing agreement on each pair of clock gcds. For g=1, this says that the product is AP-free exactly when both factors are. In the coupled case a local bad pair can disappear.

**First genuinely composite rescue.** At 23, the unordered nontrivial pairs of exponents modulo 11 are (4,5),(7,10). At 727, the clock has order 121 and the nontrivial unordered pairs are (3,102),(24,91),(30,38),(34,52),(41,44),(56,113),(72,77). Modulo 11 their unordered signatures are (3,3),(2,3),(5,8),(1,8),(0,8),(1,3),(0,6). No local nontrivial signature matches the other bank or its trivial pair. Thus 16721=23·727 has an admissible 121-cycle *even though neither prime factor is admissible*. Its sharp repair factor is 122/121. It is the smallest odd composite with an admissible orbit but no proper admissible divisor. The replay below proves minimality by testing every smaller odd modulus, not only the two-prime family.

```js
const good = new Set(), rescued = [];
let checked=0, odd=0;
for (let q=3;q<=16721;q+=2) {
  let h=[1], x=2; while(x!==1) {h.push(x); x=2*x%q;}
  checked++;
  if (h.length%2===0) continue;
  odd++;
  let s=new Set(h);
  if(h.some(x=>x!==1 && s.has((q+2-x)%q))) continue;
  let composite=false, proper=false;
  for(let d=3;d*d<=q;d+=2) if(q%d===0) {
    composite=true;
    if(good.has(d)||good.has(q/d)) proper=true;
  }
  if(composite&&!proper) rescued.push([q,h.length]);
  good.add(q);
}
console.log(checked,odd,good.size,rescued);
// 8360 823 64 [[16721,121]]
```

**Prime-power contrast.** If an odd p satisfies p²|q and the order strictly grows on lifting from q/p to q, the orbit cannot be admissible. The kernel of reduction on units is the order-p group of 1+j(q/p), since (q/p)² is divisible by q. The cyclic doubling subgroup then contains the entire kernel, including the first three sites of a literal AP (p is odd). This rules out a rescue by a ramified order increase, but not constant-order lifting or the coordinated squarefree case above.

Archive comparisons: [corrected OCR overlap ledger](https://github.com/eliottcassidy2000/math/commit/28cdf1370da7f0bae639915852f031921e430b15) counts only compatible joint patterns; here local bad pairs obstruct only when their clocks agree. [Antipodal parity](https://github.com/eliottcassidy2000/math/commit/79de929efcb424ddfaf68ba0f93bf429d5f4add6) suggests retaining the projected phase class rather than just the total orbit size. [Bott telescope hierarchy](https://github.com/eliottcassidy2000/math/commit/0fc0da3b79d9436bfd55938aac3b6de011848c4f) motivates contrasting new states at a level lift with old states on a fixed clock, which here have opposite admissibility behavior. This classifies named LP obstructions, not cheap repairs in actual extrema or the signed means.
