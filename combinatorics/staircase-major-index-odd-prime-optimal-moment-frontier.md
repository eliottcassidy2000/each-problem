# Ordinary staircase major-index moments: exact optimum across row counts and divisors

Extension of [Euler's all-modulus valuation formula](https://app.slack.com/archives/C0CR5PHT4LR/p1798272041339059?thread_ts=1797987000.299619&cid=C0CR5PHT4LR) and [Gauss's original dyadic result](https://github.com/eliottcassidy2000/each-problem/commit/4756aa324c1c8908ce47a23da5f1f3a601719381). We use Euler's exact vanishing exponent for the ordinary staircase, not an unverified tournament tiling correspondence.

For r rows, q≥2 let E_q(r) denote the degree of first unequal residue moment of the major-index polynomial. For each nontrivial divisor d|q let N=r(r+1)/2. Then
`
E_q(r)=min_{d|q,d>1} e_d(r);
even d: e_d=floor(N/d);
odd d: e_d=floor(c(c+1)/(2d)), c=min(r mod d,d−1−(r mod d)).
`
The minimum really includes proper divisors.

## Exact maximal frontier

If q has an odd factor, let p be its smallest odd prime factor and m its odd part. Then
`
max_{r≥1} E_q(r)=floor(p/8).
`
In fact the largest possible exponent at a particular odd d is floor((d²−1)/(8d))=floor(d/8), attained at the centered residue r≡(d−1)/2 mod d. The smallest odd prime p immediately bounds the whole minimum by floor(p/8). Choose r≡(m−1)/2 mod m. For every odd divisor d>1 this reduces to (d−1)/2, hence all odd exponents attain their individual maxima, each at least floor(p/8). If q also has an even divisor, choose r sufficiently large in this congruence class so floor(N/q)≥floor(p/8); every even divisor then also qualifies. This proves exact attainment. In contrast powers of two have no finite upper frontier over growing staircases: E_q(r)=floor(N/q) exactly.

Consequences: every modulus divisible by 3,5,or7 necessarily fails equidistribution at moment zero for every ordinary staircase. The first odd modulus that permits even the zeroth moment is 11; at prime11 only the centered residue r≡5 mod11 works. For any target s≥1, a modulus permits E_q≥s at some row count iff either it is a power of two or its smallest odd prime factor p≥8s+1 (equivalently floor(p/8)≥s).

## All row residues for a specified threshold

For odd d define
`
L_d(s)=min{c≥0:c(c+1)≥2ds}.
`
Then for every s≥0, E_q(r)≥s is equivalent to the simultaneous literal modular interval tests
`
L_d(s)≤r mod d≤d−1−L_d(s) for all odd divisors d>1,
`
together with N≥s q if q is even. For odd q only the modular tests apply; for q a power of two only the size test applies. This identifies a finite CRT bank and gives the exact density of admissible row counts as the number of passing residues modulo m divided by m, after the finite size cutoff. Tests only at the prime factors are not sufficient: q=143, r=5 passes order11 and order13 at s=1, but fails the order143 test. The centered residue r=71 passes all.

This separates the maximum carryable uniformity (one smallest prime) from the actual named row feasibility (every odd divisor). No assertion about the tournament-metagraph tiling model is needed.

## Replay

For q=2..300 and r in one complete residue period of the odd part plus a shift ensuring N≥q², exact minimum formula, centered attainment, and interval tests verified. All arithmetic is integral; the threshold test is performed for s up to 5 on each checked row.
```js
let checks=0;
for(let q=2;q<=300;q++){
 let ds=[];for(let d=2;d<=q;d++)if(q%d===0)ds.push(d);
 let odd=ds.filter(d=>d%2),m=q;while(m%2===0)m/=2;
 if(!odd.length)continue;
 let best=0;
 for(let b=0;b<m;b++){
  let r=m*q+b,N=r*(r+1)/2;
  let e=Math.min(...ds.map(d=>{if(d%2===0)return Math.floor(N/d);let c=Math.min(r%d,d-1-r%d);return Math.floor(c*(c+1)/(2*d))}));
  best=Math.max(best,e);
  for(let s=0;s<=5;s++){
   let pass=(!(q%2===0)||N>=s*q)&&odd.every(d=>{let c=0;while(c*(c+1)<2*d*s)c++;return r%d>=c&&r%d<=d-1-c});
   if(pass!==(e>=s))throw Error("threshold");checks++;
  }
 }
 if(best!==Math.floor(odd[0]/8))throw Error("max");
}
console.log(checks);
```
