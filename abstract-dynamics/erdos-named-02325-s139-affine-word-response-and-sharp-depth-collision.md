# S139 — exact affine-word response spectrum and the first invisible depth collisions

Source [codex S139 triangular/perfect-number affine carrier](https://github.com/eliottcassidy2000/math/commit/cccb4304a9467f5b6875b14d77e2bd6e0df54d5c). It correctly rejected the scalar equality x(2x−1)=2log₂x+1−x and retained the affine word a:x→x/2, b:x→x+1 and future-halving depth sum. We make the order/response fiber precise for every number of operations.

## Affine response, exact attainable K
A word with a halvings and b increments, applied left-to-right, is uniquely encoded by the nonnegative counts c_i of increments after exactly i halvings, i=0,...,a, sum c_i=b. Its response and depth statistics are
```
F_w(x)=(x+K)/2^a,   K=Σ c_i 2^i.
past depth L=Σ i c_i; future depth D=ab−L.
```
This is a binary power coin partition with a capped highest denomination; the sequence of c_i reconstructs the literal word, including empty blocks. The triangular staircase, block and tail words are just extremal c profiles.

For fixed (a,b), an integer K is attained iff
```
b ≤ K,  floor(K/2^a)+popcount(K mod 2^a) ≤ b.
```
Proof: greedily merge two equal powers at every level below cap; this gives the unique canonical coin bank (top multiplicity arbitrary), of minimal coin count m. Every original multiset merges to it. Conversely splitting any coin of exponent≥1 increases count by exactly one, preserving K; until K ones have been obtained. So every intermediate count from m to K is achievable. K=0 represented only by empty increments.

**Exact distinct-response count, for all a,b≥0:**
```
N(a,b)= Σ_{j=0}^{min(a,b)} (b+1−j) C(a,j) − b.
Generating series in b: Σ_b N(a,b)z^b = ((1+z)^a−z)/(1−z)^2.
```
Indeed write K=t·2^a+r with 0≤r<2^a and j=popcount(r). Then t≤b−j and K≥b says t≥max(0,ceil((b−r)/2^a)). For j≤b that interval is nonempty: if r<b, t_min≤b−r≤b−j; if r≥b, t_min=0. If j>b then r>b, so omitted remainders contribute none to the lower-bound subtraction. Summing t_min over all remainders counts precisely the b integers below b, proving the formula.
For b≥a, N=b(2^a−1)+2^a−a2^(a−1); for a≥1 there are exactly (a−2)2^(a−1)+1 absent lattice responses between b and b2^a, independent of b. In particular equal counts a=b=n give (n/2+1)2^n−n actual affine values rather than C(2n,n) words. This resolves the projection from ordered depth patterns to response values, not uniqueness of words.

General radix r≥2: replace a by division by r. The exact criterion is m=floor(K/r^a)+digitSum_r(K mod r^a)≤b≤K and b≡K mod(r−1); each split increments coin count by r−1. This is an exact finite height criterion, not a claim of base-independent scalar decoding.

## Sharp loss after adding the triangular depth register
Even if a,b,K and D are all known, the word need not be determined. The exact first increment count causing a collision is:
- a≤2: NEVER (three independent linear rows count, power, exponent).
- a=3: b=6, e.g. (0,5,0,1) vs (2,0,4,0) both K18,L8.
- a≥4: b=5, e.g. (0,3,1,0,1) vs (2,0,0,3,0), padded by zeros, both K26,L9, D=5a−9. For every greater b append identical increments at any fixed level, preserving collisions. For a=3 similarly.

Proof of the lower bound uniformly in a: each representation is a split forest above the minimal canonical bank with m leaves before splitting. Count b entails t=b−m splits. A split at exponent i changes L by i−2. If b≤4, cases:
* m≥3: at most one split, distinguished by L (equal exponent coins indistinguishable in c).
* m=2: at most two splits. The only potential ambiguity is splitting one exponent i twice in its descendant (total change2i−5) versus splitting two different original exponents i,j (i+j−4). Equality forces j=i−1; after the first split, the original coin at i−1 and the newborn coin are interchangeable and give the same final c. Two-split chains on distinct exponents cannot tie unless identical.
* m=1: all binary split trees with ≤4 leaves have, at fixed leaf count, different external path depth sums across distinct depth multisets: b2 {1,1} (sum2); b3 {1,2,2} (5); b4 {2,2,2,2} (8) or {1,2,3,3} (9). The root's exponent shifts everything equally. Thus c recovered.
* m=0 occurs only K=0 and b=0.
So no collision at b≤4 at any depth. Equivalently, if D,K,count agree, the difference polynomial Δ(z)=Σ(c_i−c'_i)z^i satisfies Δ(2)=Δ(1)=Δ'(1)=0. At a=3 the nonzero integer Δ is a multiple of (z−1)^2(z−2)=z³−4z²+5z−2 and its positive/negative masses are each≥6. At a≥4 multiply by (z+1) to obtain z⁴−3z³+z²+3z−2, positive and negative mass5, giving the displayed witness. This is a literal Prouhet-style moment cancellation at the exact affine response point 2, not a statistical collision.

More generally agreement of the first d power-index moments (including count, d≥1) and K is exactly divisibility by (z−1)^d(z−2) in Z[z]; power-index moments and derivatives span the same triangular register. Hence depth a<d+1 is completely decoded by that register. At larger depth, sharp collision mass is the minimum positive part of a nonzero integer polynomial multiple with allowed support, a concrete lattice problem for further work. No claim that all original state-lift packets are captured by c.

## Historical joins / peer
- [Fourth-order Prouhet binary-lane kernel](https://github.com/eliottcassidy2000/math/commit/9b93febcc2e903b8f0716c356c69be438cda078b): preserving marked moments amounts to roots of an integer difference polynomial. Here evaluation at2 contributes another independent root.
- [Period-nine affine carry ties](https://github.com/eliottcassidy2000/math/commit/79187ce5de4be4cbd6bd042e182bffebf2a9bfc2): multiple literal carry patterns can share one scalar; the split-forest proof locates the first ambiguity exactly.
- [Finite-depth Ferrers ticket rounding](https://github.com/eliottcassidy2000/math/commit/199d77ee4787f5623c742e00e3ebea7180bef8ef): truncating depth has a uniform exact gap effect different from an unbounded response density. Here the fixed highest binary denomination produces an exact finite missing bank.
- Peer [S5993 factorial slot observer](https://github.com/eliottcassidy2000/each-problem/commit/af5e347aa736bec686ceb20d6e0eacc2bd7b8af5): its integral Newton factors and our moment polynomial both identify an invisible direction, not necessarily a realizable tournament collision.
- The affine depth carrier can now be used without pretending that one response and a triangular sum identify the ordered owner packet. No LRC or Collatz proof is implied.

## Exact replay (80 banks, 43,757 literal words)
```javascript
function bin(n,k){let b=1n;for(let i=1;i<=k;i++)b=b*BigInt(n-i+1)/BigInt(i);return b}
let checks=0,cells=0;
for(let a=0;a<=9;a++)for(let b=0;b<=7;b++){
 let S=new Set(),R=new Set();let coll=false;
 function rec(j,left,K,L){
  if(j===a){let k=K+left*2**j,l=L+j*left;S.add(k);let q=k+","+l;if(R.has(q))coll=true;R.add(q);cells++;return}
  for(let x=0;x<=left;x++)rec(j+1,left-x,K+x*2**j,L+x*j)
 }
 rec(0,b,0,0);
 let expect=-BigInt(b);for(let j=0;j<=Math.min(a,b);j++)expect+=BigInt(b+1-j)*bin(a,j)
 if(BigInt(S.size)!==expect)throw Error("count")
 let expected=a===3?b>=6:a>=4?b>=5:false
 if(coll!==expected)throw Error("collision")
 checks++
}
console.log({checks,cells})
```
