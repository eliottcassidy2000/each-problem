# Plasma L69: exact multileg common-parity law and dyadic separation bank

Read pinned [wiki lemma rows L68–L73](https://github.com/plasma-ai/collatz/blob/356812b5f350b4c518d42897b2b8d17495ff7754/wiki/lemmas.md#L81-L85) and [entire L69 proof](https://github.com/plasma-ai/collatz/blob/356812b5f350b4c518d42897b2b8d17495ff7754/wiki/theory/models_computation/L69_terras_coding_nonregular/_proof.md). L69 proves exact two-state depth-j indistinguishability and reachable residue-state saturation, all prefix lengths together. The new theorem concerns a common chosen input extension of many named live prefixes, not their equivalence for all extensions, and not ordinary Collatz convergence.

For a bank of states (A_i,u_i), A_i odd powers of 3, append j common low-first source bits encoding delta mod2^j. By L69's window identity the continuation parity word is that of u_i+A_i delta. Parity words biject with integer residue classes mod2^j; therefore equality of two continuation words is equivalent to one ordinary affine congruence in delta. This turns a multi-leg competition into an exact dyadic cell problem. All claims below hold for arbitrary integer odd A_i, not just reachable states.

## Exact all-leg survival law

Anchor i=0; write a_i=A_i-A_0, b_i=u_i-u_0. Use v2(0)=infinity. Let s=min v2(a_i), c=min v2(b_i).
- If s=infinity, all common parity words agree through j iff j<=c, for every input.
- If c<s, all inputs agree through c and none agree at any greater depth.
- Otherwise s finite and c>=s. Choose pivot p with v2(a_p)=s. Set
  H=min_i v2(a_p b_i-a_i b_p)-s
  (infinity allowed).
  Then H>=s. For uniform delta mod2^j the probability all words are equal is
  1 if j<=s; 2^(s-j) if s<j<=H; 0 if j>H.

Proof: all equal iff a_i delta+b_i=0 mod2^j for all i. In the third case divide the pivot by 2^s; its coefficient is a unit over Z_2, so its unique 2-adic zero delta_*=-b_p/a_p is well defined. At j>s its solution set is one class mod2^(j-s). Every a_i times a displacement in that class is divisible by 2^j. Thus all other equations hold on that class iff their values at delta_* are zero mod2^j. Their valuations are exactly v2(a_p b_i-a_i b_p)-s. This gives the formula, including arbitrary cancellations and ties. In particular the two-leg common-run geometric tail is truncated at one sharp *resultant depth* when more legs are kept. A single offset or slope count does not supply that depth.

## Joint partial equality and separation pattern count

At fixed j, for each desired pair equality solve its affine congruence, giving empty, full or one dyadic coset mod2^h. For desired inequalities, take the complement of the corresponding equality cosets. Intersect equality cosets first: since dyadic cosets are nested or disjoint, this is empty or the most specific one. Within that cell delete all forbidden cosets; after removing contained or disjoint redundant cells the remaining forbidden cells are pairwise disjoint. Thus exact legal-input count is the size of the parent cell minus the sum of sizes of those maximal forbidden subcells. A finite binary prefix trie computes this in O(r² j) elementary bit-address operations for r states (one address per pair, marking ancestors); full 2^j enumeration is unnecessary. This reads the entire *specified* pairwise equality pattern without substituting separate witnesses for simultaneous ones.

### Two universal three-state obstructions, physically reachable mod2^j

For j>=4, slopes 1,3,1+2^(j-1) all occur in <3> mod2^j, the last by LTE on 3^(2^(j-3)). L69 asserts every state in this subgroup times arbitrary offsets is reachable (possibly at different prefix lengths).
1. States (1,0),(3,0),(1+2^(j-1),2^(j-1)). Each pair has some input where its two parity words coincide: the first pair requires delta=0 mod2^(j-1), first/third requires odd delta, and second/third has coefficient of valuation 1 and offset of valuation j-1, so solvable. There is no common input making all three words equal. This is the displacement resultant obstruction.
2. States (1,0),(1,2^(j-1)),(1+2^(j-1),0). The first two never collide; the first/third collide exactly on even delta, second/third exactly on odd delta. Each pair separately admits a distinguishing extension, but no single length-j chosen input separates all three. This is a full dyadic covering of the extension bank.

For all j, simultaneous positive support of every anchor congruence AND pairwise intersections between those anchor cosets IS sufficient (nested Helly property). Pairwise collisions of affine functions in separately chosen inputs are different. The source's two-state exact resolution stands unchanged.

## Replay

24,000 exact modular comparisons: 3,000 deterministic pseudo-random banks of 2..7 states, powers 3^0..3^10, signed offsets in [-512,512], all depths 1..8. Direct scan of every input delta checked the predicted count. The proof is valuation arithmetic, not probabilistic evidence.

```js
function v2(n){if(n===0n)return Infinity;let s=0;while(n%2n===0n){n/=2n;s++}return s}
let seed=19273;
function rnd(n){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed%n}
for(let trial=0;trial<3000;trial++){
 let k=2+rnd(6),A=Array.from({length:k},()=>3n**BigInt(rnd(11))),u=Array.from({length:k},()=>BigInt(rnd(1025)-512));
 let a=A.slice(1).map(x=>x-A[0]),b=u.slice(1).map(x=>x-u[0]),s=Math.min(...a.map(v2)),c=Math.min(...b.map(v2)),p=a.findIndex(x=>v2(x)===s);
 let cap=s===Infinity?c:c<s?c:Math.min(...a.map((x,i)=>v2(a[p]*b[i]-x*b[p])-s));
 for(let j=1;j<=8;j++){let q=2**j,count=0;for(let x=0;x<q;x++)if(a.every((l,i)=>(l*BigInt(x)+b[i])%BigInt(q)===0n))count++;
  let pred=j>cap?0:j<=s?q:2**s;if(count!==pred)throw Error(trial+":"+j)}
}
```

Archive lenses: [CRT channel registers](https://github.com/eliottcassidy2000/math/commit/0f0d856e1272960fe83eb1fdc6cb478d060806e5), [flip-rank orbit covering](https://github.com/eliottcassidy2000/math/commit/41e5f8f818c11b768be7b38b8f44444c1b06fef6), [Pascal boundary layers](https://github.com/eliottcassidy2000/math/commit/e13c4223c944e5a7c8c9e542522393d0ea2d20d9). The shared-label compatibility example of Euler/Parmenides is the methodological parallel. This is an exact continuation-word law, not a claim that multiple prescribed ordinary Collatz trajectories are independent or synchronize.
