# The factor-nine join sieve has an exact half-order barrier

Extends [Gauss's synchronous join bank through time 20](https://github.com/eliottcassidy2000/each-problem/commit/5b2df6899b0d86a77c95d0d407d52f4972452a71) for the adjacent birth-diagonal pair M−1,3M−1 with M≡1 mod4. Its first two shortcut iterates are (k,9k+2) for M=1+4k.

## Exact extension to time 26

The table below counts distinct certified uniform affine join residues mod 2^t in the two eligible cosets M≡1,5 mod8. Every such residue certifies an actual equal shortcut iterate for the entire positive cylinder. Depth-first recursion preserves the same exact affine split, stores no giant bank, and stops at equality.

| shortcut time t | coset 1 | coset 5 | joined fraction of all eligible |
|---|---:|---:|---:|
| 20 | 16490 | 13687 | 0.115116119 |
| 21 | 34079 | 28720 | 0.119779587 |
| 22 | 70265 | 60011 | 0.124240875 |
| 23 | 144605 | 124930 | 0.128524303 |
| 24 | 297107 | 259229 | 0.132640839 |
| 25 | 609505 | 536437 | 0.136606932 |
| 26 | 1248667 | 1107426 | 0.140434086 |

29,109,457 recursive nodes, exact IEEE integers (slopes and constants <2^53 throughout). The time-20 row independently agrees with Gauss. All earlier levels match the published table. At t=26, 7,139,941 and 7,281,182 residues respectively remain uncertified.

## Universal analytic lower bound on the survivors

For any uniform binary cylinder in k, keep both integer affine coefficients and intercepts under the simultaneous shortcut map. At each digit split k=2u+j, j∈{0,1}, both coefficients before the split are odd powers of 3 (initially 1 and 9); hence the parity of each new affine value is toggled by j. Define d to be the exponent of 3 in the second slope minus the exponent in the first slope, initially 2. A simultaneous odd step or simultaneous even step leaves d unchanged. If their parities disagree, the next uniform digit j makes d change by +1 or −1 with equal probability. The decision whether the parities disagree is determined by the current intercept parities **before** sampling that digit.

This makes the embedded process at disagreement times an ordinary simple symmetric random walk started at 2, up to killing/termination; unused independent fair signs can be appended. By t shortcut steps there have been at most t−3 disagreement steps in either fixed M≡1 or 5 mod8 coset: the first two shortcut steps are the reduction above, and the next step has equal parity (k and 9k+2). An affine join necessarily has equal slopes, hence d=0. Thus if the embedded walk stays strictly positive for its first n=t−3 steps, no affine join is possible by t. This coupling is independent of the random stopping dates of disagreements, since each disagreement is decided before the next bit.

Reflection at the first hit of zero gives
 P(2+S_j>0 for all 0≤j≤n) = P(−2<S_n≤2)
 = 2^(−n)[binom(n,floor(n/2))+binom(n,floor(n/2)+1)].
For example at even n the two values are S_n=0,2 and at odd n they are −1,1. Binomial coefficients outside the usual range are zero. Consequently **the survivor count in each eligible coset is at least that sum of two binomial coefficients**, among its 2^n residues. The surviving fraction is asymptotic from below to 2√(2/(π n)). This is the same half-order first-hit scale as the critical 7/4 tariff, here from an exact embedded slope difference rather than pretended independent Collatz trajectories.

Since multiplication by 9 rotates each coset transitively, the same survivor fraction lower bound holds on any complete cycle of eligible diagonals of any fixed odd q-ray. In a dyadic 6-free q-shell [2^s,2^(s+1)), for any fixed diagonal d, and t≤s−2, each residue modulo 2^t is visited by exactly 2^(s−t) candidate q's before the exclusion of multiples of 3. At least half the visits survive that exclusion. Multiplication by 3^d is a permutation of the binary residue bank. Thus even in this physical finite shell the unresolved **uniform-cylinder** fraction conditional on eligibility is bounded below by a fixed positive constant times 1/√t. In particular using t=O(s) and only uniform synchronous affine equality certificates cannot deliver the desired O(s^(−1−ε)) unresolved shell fraction from [Gauss's forward cutoff](https://github.com/eliottcassidy2000/each-problem/commit/ec8d7872f26b11129857becbb9dcf2ca3c9a1392). This does not say these unresolved cylinders are actual failing joins; more detailed integer-dependent joins, asynchronous or semantic equality, and all other physical selection information are still available. The upper count of candidates, not a global Collatz claim, is the scope of the obstruction.

## Replay

```js
const H=26, counts=Array.from({length:H+1},()=>[0,0]);
let nodes=0, leaves=[0,0];
function visit(t,r,a,b,c,d){
 nodes++;
 const i=r%8===5?1:0;
 if(a===c&&b===d){counts[t][i]++;return}
 if(t===H){leaves[i]++;return}
 for(let j=0;j<=1;j++){
   const B=a*j+b,D=c*j+d;
   visit(t+1,r+j*2**t,B%2?3*a:a,B%2?(3*B+1)/2:B/2,
          D%2?3*c:c,D%2?(3*D+1)/2:D/2);
 }
}
visit(2,1,1,0,9,2);
let totals=[0,0];
for(let t=3;t<=H;t++){
 for(let i=0;i<2;i++)totals[i]=2*totals[i]+counts[t][i];
 if(t>=20)console.log(t,totals.slice());
}
if(nodes!==29109457||leaves[0]!==7139941||leaves[1]!==7281182)throw Error('replay');
```

Three historical lenses: [actual first-hit joins](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/research/collatz-two-table-rails-no-triple-first-hit-and-arbitrarily-long-joins.md), [marked primitive width](https://github.com/eliottcassidy2000/math/blob/89bb1b598e59e5371f20614fb6ab222f2e5ee012/research/collatz-marked-gap-chain-exact-primitive-width.md), [minimum algebraic credit](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/research/convo-collatz-minimal-credit-algebraic-tail.md). The embedded walk depends on a marked XOR of the two parity reads, not on their unmarked individual frequencies.
