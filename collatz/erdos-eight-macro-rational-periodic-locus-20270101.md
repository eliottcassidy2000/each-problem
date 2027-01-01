# Rational periodic locus of the eight-macro shift-four Cantor bank
2027-01-01. Companion to [Shannon's integer intersection](https://github.com/eliottcassidy2000/each-problem/commit/3fa0e1cf012eabd9931e8ae1daedd0976df347f8), [Hardy's exact eight-symbol replay](https://github.com/eliottcassidy2000/each-problem/commit/689101d2e4549797eac4a8708b979c23897a5cae), and [Gauss's two-ended horseshoe](https://github.com/eliottcassidy2000/each-problem/commit/a80149734d3889da091575befb375f828cefc464). This independently extends the integer intersection to a rational periodic classification and a fixed-denominator count.

Put P=2187, Q=2048, C=(4835,5699,2903,3863,5159,6023,6671,8129). On the first shore F_i(x)=(P x+C_i)/Q; the second shore uses C_i−556 and preserves shift four. On the ternary unit ball B=1+3 Z_3 the eight images F_i(B) are disjoint classes modulo 3P, with respective residues (6007,6520,2764,6250,3739,4252,6277,2632). Their inverse maps R_i(z)=(Qz−C_i)/P are real contractions toward −C_i/139. The Cantor set K=intersection_m union_{|w|=m} F_w(B) is the infinite past language. The dyadic forward language requires odd terminal at every macro as usual.

## Exact rational locus
For positive b coprime to 6 and reduced x=a/b with a ≡ b mod 6, the following are equivalent:
1. x belongs to K (infinitely many backward joint repairs).
2. x has a two-ended address by these actual eight words.
3. x is a fixed point of a nonempty composition of the F_i.

In particular the rational points satisfying both unit marks are precisely the periodic symbolic points; all are negative. A forward-only positive rational point is NOT excluded, and the implication does not leave this eight-word alphabet.

Proof: the inverse selected by K is unique. If x=a/b, membership in its target class means Q a−b C_i is divisible by P and the new numerator is ≡b mod3. It is odd because Q is even, C_i and b odd, P odd. No prime dividing b can divide the new numerator, since P,Q are units mod b. Thus each reverse iterate has exactly the SAME reduced denominator b and is in the unit-pair coset. Real contraction implies the sequence eventually enters any neighborhood of I=[−8129/139,−2903/139]. The fixed-denominator lattice in a bounded neighborhood is finite, hence the reverse sequence eventually repeats. A periodic reverse cycle stays in I by the contraction formula. There can be no nonperiodic initial segment leading to it: each of the reverse edges between odd 2-adic rationals is a literal valuation word (reverse each exponent a via (2^a y−1)/3 in Z_2; y odd forces exact exponent). Thus the forward word is unique by the accelerated Collatz map, and every forward step from the periodic reverse cycle stays on it. This proves 1=>3 and the two-ended assertion. Conversely for any periodic labels w length m, the unique fixed point of the composition is −C_w/(P^m−Q^m), where C_w>0 is its affine numerator. The denominator is prime to 6 and the numerator is odd, the point lies in B since P=0 mod3, Q=2 mod3, every C_i=2 mod3. All cyclic phases satisfy the same facts. Every edge is the actual valuation word by the same backward 2-adic argument. Thus it belongs to K and the two-ended language. Distinct length-m words code distinct points when the beginning of the word is marked (future uniqueness); primitive words yield exact period m. Hence the number of rational marked periodic points of period dividing m is exactly 8^m, and of exact period m is sum_{d|m} mu(m/d)8^d. Periodic addresses are dense in K but this says nothing about rationality of nonperiodic forward-only addresses.

## Fixed-denominator bound beats the real interval count
Let D_b be the number of such points of exact reduced denominator b. Let m be any integer with 3P^m > (5226/139)b. A length-m past address prescribes a single residue mod3P^m. Since b is a unit modulo this modulus, among numerators in the closed interval bI that residue can contain at most one integer (strict inequality matters). Therefore D_b<=8^m, and any primitive period on denominator b is <=D_b. Choosing the smallest admissible m gives D_b=O(b^(log 8/log 2187)), with exponent about .270398 (rather than O(b), or dyadic exponent 3/11). Retaining the actual height interval and the ternary past cylinder jointly is necessary for this bound.

## Exact denominator census
Every rational periodic point lies in I. Scan only the eight explicitly prescribed residue classes of numerator a modulo 6P (the target class scaled by b and parity chosen). For b<=10000, gcd(b,6)=1, and gcd(a,b)=1, there were 347139 actual eligible numerator/residue checks; the only cycles were
- b=1: a=−41 (fixed);
- b=139: a in {−4835,−2903,−3863,−5159,−6023,−6671,−8129}, each fixed;
- b=4235: one two-cycle, a=−123943,−121687.
Thus the first possible nonconstant two-ended rational address has reduced denominator 4235, and exactly two points of that denominator occur. The exact word bank is indexes (2,4),(4,2) in zero-based ordering. A direct composition scan independently checked all primitive words at periods 1..5 (8,56,504,4032,32760); minimal reduced denominators by period are 1,4235,13456249,8977273,31054350149. These minima are finite-period statements, while the denominator scan is independent of period.

Replay (integer operations exactly representable throughout this range):
```js
const P=2187,Q=2048,cs=[4835,5699,2903,3863,5159,6023,6671,8129],rs=[6007,6520,2764,6250,3739,4252,6277,2632];
function gcd(a,b){a=Math.abs(a);while(b)[a,b]=[b,a%b];return a}
let records=[],tested=0;
for(let b=1;b<=10000;b++){if(gcd(b,6)!==1)continue;let lo=Math.ceil(-8129*b/139),hi=Math.floor(-2903*b/139),nxt=new Map(),seen=new Set();
for(let i=0;i<8;i++){let R=b*rs[i]%(3*P);if((R-b)%2)R+=3*P;
for(let a=R+Math.ceil((lo-R)/(6*P))*6*P;a<=hi;a+=6*P){if(gcd(a,b)!==1)continue;tested++;let u=Q*a-b*cs[i];if(u%P||((u/P-b)%6))throw Error("bad");nxt.set(a,u/P)}}
let cycles=[];for(let a of nxt.keys()){if(seen.has(a))continue;let chain=[],idx=new Map(),x=a;while(nxt.has(x)&&!seen.has(x)&&!idx.has(x)){idx.set(x,chain.length);chain.push(x);x=nxt.get(x)}if(idx.has(x))cycles.push(chain.slice(idx.get(x)));for(let y of chain)seen.add(y)}
if(cycles.length)records.push({b,cycles})}
console.log(tested,records);
```

Three separate historical lenses: [endpoint hyperedge collision versus parent triangles](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/agents/broadcast/archive/MSG-784-from-opus-2026-05-30-codex-s95-endpoint-collisio.md) (keep the actual endpoint incidence); [cyclotomic Fejer coherence versus equidistribution](https://github.com/eliottcassidy2000/math/commit/78f7384256377a8c57f60ca026136ce7453bc02b) (finite kernel versus full orbit, no equidistribution claim here); [Vieta additive/multiplicative register and marked extremal pair](https://github.com/eliottcassidy2000/math/commit/7c8058c6c0e894b9f22de320bd097430660cd8d0) (one coordinate alone may not pin a pair, two physical bounds can). The proof uses both real contraction and a fixed arithmetic denominator, not measure-zero or nonperiodicity alone.