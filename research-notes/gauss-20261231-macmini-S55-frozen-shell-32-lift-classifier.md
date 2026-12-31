# The frozen doubling shell: exact Q50 fiber classifier

[S55](https://github.com/eliottcassidy2000/math/commit/a30ff22e73ebd638ea749b3566ce99f40c30aa25) proposed a fixed denominator Q50 cutoff. The later [KPS S11 refutation](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/05-knowledge/results/lrc14_q50_refutation_kps_S11.md) gives an actual counterexample and identifies pinned versus free moduli. We accept that refutation; the new result classifies the extension fibers and gives an exact count for the exceptional dyadic modulus 32.

## General frozen-shell lemma

Let B>=2, L=lcm(1,...,B), and fix a named integer speed vector modulo L. Any q<=2B not dividing L is itself a prime power p^e in (B,2B]. Indeed some prime power factor exceeds B and a distinct factor >=2 would make q>2B. These new powers occur at distinct primes, one new power at each such prime. All other q<=2B are already frozen. Thus the distribution of primitive-numerator witnesses at the newly available denominators is a product of INDEPENDENT finite digit extension fibers (if one chooses uniform residues modulo lcm(1,...,2B) above the base); no independence of physical phase variables is used.

If a frozen modulus already has a witness, all extensions do. Otherwise some extension has no witness <=2B iff every new prime-power digit fiber admits a unit-numerator blocker bank. Every new prime p>B can be blocked by making one speed zero mod p. Every new composite prime power can be blocked in this trivial way if a base speed is zero mod its previous power. For B=25, the only new composite powers are 27,32,49. If the base covers 7 and 9, then 27 and49 can be blocked. The remaining issue is exactly the mod16->32 fiber. In particular the historical F1 base contains 16, so its free power blockers all exist by making one designated speed zero at each new power. This is a direct algebraic explanation of the source's free slots, not a second global counterexample claim.

## Exact dyadic fiber count

General q=2^a with a>=4, m=q/2, threshold 2<hq<=3. Fix the vector modulo m. Each coordinate has two possible top bits. For a reduced (unit) numerator modulo q the only bad residues are 0,+/-1,+/-2 (zero is always bad). Count numerator classes up to sign. The residue classes are counted with their actual labels, not modulo a global chart relabel.

- A base velocity 0 mod m has one extension 0 mod q (kills everything), and one extension m (inert). Write z for the count of such coordinates.
- Each odd base velocity determines a folded unit inverse j in U(m)/{+/-1}. Its two extensions kill exactly one of the two numerator classes above j; each choice occurs once. Write o_j for their counts.
- Each velocity b=2 mod4 determines g=[(b/2)^(-1)] in U(m/2)/{+/-1}. Its two extensions choose one of the two classes j,k above g in U(m)/{+/-1}, killing both top numerator classes above the chosen class. Write e_g for their counts.
- Every other coordinate is inert for unit numerator tests.

The assertions follow by multiplying an odd inverse after adding the half-modulus: (c+q/2)^(-1)=c^(-1)+q/2 modulo q for odd c, and the same identity holds at m. The two inverse choices cannot become equal under sign, since that would force 2c^(-1)=q/2 modulo q, impossible for q>=8. The two quotient projections each have fibers of size two for q>=16.

Without a zero extension, a necessary and sufficient condition for killing all unit numerator classes is **every group g has e_g at least the number of its child classes j,k with o<2**. Each gcd2 velocity can kill one whole child class. The remaining child class must kill its two top leaves using at least two odd velocities. This is both necessary and sufficient by literal assignment.

The EXACT probability of no unit q witness under independent uniform top bits has a closed two-level product. Let P_j=0 for o_j=0, and P_j=1-2^(1-o_j) otherwise (both top leaves receive an odd blocker). Put
    F_g=P_j P_k if e_g=0;
    F_g=1-2^(1-e_g)+2^(-e_g)(P_j+P_k) if e_g>=1.
Indeed the gcd2 choices either hit both child classes or all go to the same one. Independence between groups is exact because each physical velocity belongs to a single group. The full probability is
    1-2^(-z) + 2^(-z) product_g F_g.
This includes inert top bits. For the S11 F1 vector {1,3,4,7,10,11,13,16,17,19,23,36}, exactly 2240 of 4096 mod32 extension vectors block unit witnesses (35/64). Source F1 already has no fixed q<=50|L witness; the q32 piece of this obstruction is now exactly priced. For B25 and bases covering 7,9 with no fixed witness, the criterion above (or z>0) is NECESSARY AND SUFFICIENT for existence of a residue extension with no unit witness at any denominator<=50. Non-reduced rationals reduce to a denominator already included.

If additionally the base residue vector is primitive modulo L, choose the new prime extensions to have one zero coordinate and another nonzero. At composite new powers primitivity modulo the previous power is preserved. Thus the full extension residue chart is primitive modulo D=lcm(1,...,50). There are primitive positive representatives arbitrarily high: more generally choose any desired positive primitive integral slope vector a=(a_i), and representatives b_i of the chart (shift one by D to ensure some a_i b_j-a_j b_i is nonzero). Put v_i=D a_i T+b_i. Any common prime divisor must divide the fixed nonzero determinant a_i b_j-a_j b_i. For p|D no common divisor is possible; at each other prime among its finite divisors, at most one residue of T makes all v_i divisible by p because some a_i is nonzero mod p. Avoid those residues by CRT and take T arbitrarily large. Ratios tend to the prescribed slope ratios. This proves geometrical realizability of the residue fiber at any asymptotic primitive slope, but does not assert every additional strict profile predicate is preserved near its boundaries.

## Exact replay (dyadic extension counts)
```js
function fold(x,q){x=(x%q+q)%q;return Math.min(x,q-x)}
function inv(x,q){for(let a=1;a<q;a++)if(x*a%q===1)return a;throw Error("not unit")}
function pred(B,q){
 const m=q/2,n=B.length;let z=0,O=Array(m/2).fill(0),E=Array(m/4).fill(0),inert=0;
 for(let b of B){if(b===0)z++;else if(b%2)O[fold(inv(b,m),m)]++;else if(b%4===2)E[fold(inv(b/2,m/2),m/2)]++;else inert++}
 let P=1n;
 for(let g=1;g<m/4;g+=2){let j=g,k=m/2-g, a=O[j],b=O[k],e=E[g];let A=a===0?0n:2n**BigInt(a)-2n,B=b===0?0n:2n**BigInt(b)-2n;
 if(e===0)P*=A*B;else P*=(2n**BigInt(e)-2n)*2n**BigInt(a+b)+A*2n**BigInt(b)+B*2n**BigInt(a)}
 return (2n**BigInt(z)-1n)*2n**BigInt(n-z)+P*2n**BigInt(inert)
}
let seed=1;function rand(m){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return (seed>>>8)%m}
let charts=0,checks=0;for(let q of [16,32,64])for(let t=0;t<300;t++){let n=1+rand(10),B=Array.from({length:n},()=>rand(q/2)),actual=0n;for(let mask=0;mask<2**n;mask++){let V=B.map((b,i)=>b+(mask>>i&1)*q/2);let good=false;for(let a=1;2*a<q;a+=2)if(V.every(v=>fold(v*a,q)>=3)){good=true;break}if(!good)actual++;checks++}
 if(pred(B,q)!==actual)throw Error([q,B,String(actual),String(pred(B,q))]);charts++}
console.log({charts,checks,F1:String(pred([1,3,4,7,10,11,13,16,17,19,23,36].map(v=>v%16),32))})
```
900 charts, 178256 literal top-bit extension comparisons at q=16,32,64 (threshold in the stated band, not a fixed h across all q). F1 count 2240. Proof is exact for every a>=4. No unrestricted LRC or new Q50 refutation priority claimed.

Three archive lenses: [prime determinant order / relative gluing](https://github.com/eliottcassidy2000/math/commit/58bd143224ce0b6775f90081dc01476b27f8619f) retains literal congruence fibers; [boundary subspace vs structural conclusion](https://github.com/eliottcassidy2000/math/commit/731b1f75b71ae0d398f06a2d234db88d76788871) warns against confusing a small local register with global phase control; [Lucas transfer resonance](https://github.com/eliottcassidy2000/math/commit/1e9ddd9d69d408570f70cb350a41615e231bf5f3) motivates splitting the dyadic quotient tree rather than counting all numerator rows. Hardy's local squareclass decoder and Euclid's simultaneous localization similarly use independent prime fibers, though their unit-distance coloring problem is different.
