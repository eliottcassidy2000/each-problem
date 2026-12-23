# Consecutive signed powers: the last-letter double fiber splits at the endpoint bit, not the real phase

Follow [Lagrange's exact consecutive-power word-pair fibers](https://github.com/eliottcassidy2000/math/blob/246ed08ffe655c852d67911bcf47022dbbcf0f88/research/lagrange-plasma-consecutive-power-macro-pair-fibers.md) and the [signed real phase price](https://github.com/eliottcassidy2000/each-problem/commit/03fdd727fe2c8a0b91e1deeea0057fda5a5ce5e5). Use a≡5 mod8, k even, x=a^k on plus, y=a^(k+1) on minus. Let L≥1,Q=8^L. Lagrange's literal finite prefix criterion counts modulo Q and admits the two final complementary-letter possibilities on a double base. The real ceiling chart requires the final macro endpoint odd. This is one extra *common precision bit*, not a new probabilistic hypothesis.

## Exact closed-endpoint census

For every fixed paired L-block word, both endpoint-odd conditions specify unique odd initial residues x,y modulo 2Q by the shortcut parity bijection, so their base a=y/x mod2Q is unique and a≡5 mod8. Conversely the even-power image of such a is the full residue class 1 mod8, so x identifies exactly one even exponent class modulo order_(2Q)(a)=Q/2. Thus every paired word yields an actual closed chart at a unique lifted base and exponent. At the first block plus=101, minus=110; the remaining L−1 pairs are arbitrary. There are 4^(L−1) paired words.

If two words gave the same lifted base a mod2Q, their reduction mod Q would be a double pair by Lagrange's result. They can differ only in the last complementary letters. Their plus initial residue difference Δx has exact valuation 3L−2, by the last carry change ±2·8^(L−1) and odd denominator 9^L; adding a multiple of Q cannot change this. With offset D=(a−1)x, v₂(a−1)=2 implies v₂(ΔD)=3L. Hence the two offsets differ by exactly Q modulo 2Q. But the two final complementary words have identical difference history z=1−s_+−s_−. This history determines a unique *closed* D class modulo 2Q by the previous ceiling chart. Contradiction. Thus the closed word-to-base map is injective.

**Consequences:** exactly 4^(L−1) lifted base classes modulo 2·8^L admit closed paired words, every such base has exactly one even exponent class modulo 2^(3L−1), and no double ambiguity remains. A single modular base class with one pair has one of its two lifts admitted. A modular double class has both lifts admitted but each selects a different last complementary pair. Equivalently a→a+Q fixes the even power mod2Q and flips the odd power's last bit, so D swaps its two lifts. An exponent lift by the old period Q/4 flips both endpoint parities; exactly one is odd–odd when D has the correct lift.

## L=2 double base a≡45 mod64

Enumerating k mod32 gives:
|a mod128|word (+,−)|k mod32 closing both endpoints|D mod128|
|--:|--|--:|--:|
|45|101 110, 110 101|10|12|
|109|101 101, 110 110|6|12|

The rejected alternatives k=6,22 for a=45 and k=10,26 for a=109 have D=76 mod128 and one endpoint odd, one even. The alternate lift of each accepted exponent by16 has both endpoints even. In both modular pairs every macro is complementary, z=(0,0), so C=0: the *real phase cannot separate the two* if one ignores the last parity bit. Once the actual base lift is retained, exactly one pair remains. This answers the requested double-class comparison and shows which observable does the work.

For any double pair, z is identical, not just C mod a denominator. Extend this to the distribution of real overlap on closed base classes: first macro is forced complementary z_0=0; each later word pair gives z=±1 once or z=0 twice. The closed chart is bijective with word pairs. Therefore among uniform admitted lifted base classes the overlap fraction has precisely the distribution (1−|C_(L−1)|)_+ from [our previous signed phase price](https://github.com/eliottcassidy2000/each-problem/commit/03fdd727fe2c8a0b91e1deeea0057fda5a5ce5e5). In particular its mean is ≤min(1,604·2^(−ceil((L−1)/6))). This is a real-phase average on closed base classes, not an ordinary fixed-base impossibility.

## Exact checks

Enumerate a mod 2Q in class 5 mod8 and even k mod Q/2 for L=1..4, compare both literal shortcut words and actual final parity. Supported base counts 1,4,16,64; max admissible exponent count 1 in every case; all these short closed charts retain positive real overlap (the first phase wall is later).
```js
for(let L=1;L<=4;L++){let Q=8**L,M=2*Q,period=Q/2,support=0,max=0,real=0;for(let a=5;a<M;a+=8){let x=1,count=0;function word(v,s){let W=[];for(let i=0;i<L;i++){let w="";for(let j=0;j<3;j++){let p=((v%2)+2)%2;w+=p;v=p?(3*v+s)/2:v/2;}if(w!=="110"&&w!=="101")return null;W.push(w==="110"?0:1)}return v%2===1?W:null}for(let k=0;k<period;k++){let y=x*a%M;if(k%2===0){let u=word(x,1),v=word(y,-1);if(u&&v){count++;let c=0,q=1;for(let i=0;i<L;i++){c=9*c+q*(1-u[i]-v[i]);q*=8}if(Math.abs(c)<q)real++}}x=y}if(count)support++;max=Math.max(max,count)}if(support!==4**(L-1)||max!==1)throw Error("fail");console.log(L,support,max,real)}
```

Archive roots: [binary square matrix scored-band endpoint decoder](https://github.com/eliottcassidy2000/each-problem/commit/07e33a738c21427db6e2f53d184dcd2a0e84611c) has one literal boundary register carrying information no aggregate score restores; [marked missing-pair energy](https://github.com/eliottcassidy2000/each-problem/commit/1ff07f573ec7b83fe27416d49ecf10eb1a486599) distinguishes lost labels from an actual conditional support endpoint; [Lagrange's signed first-meeting intercept](https://github.com/eliottcassidy2000/math/blob/fa8dca2f961613ffec05f4b28769006e5f6cb951/research/lagrange-collatz-signed-common-exit-exact-first-meeting.md) keeps a final boundary before declaring shared integer contact. This extension gives an exact parity refinement, not an infinite exponent or Collatz convergence result.
