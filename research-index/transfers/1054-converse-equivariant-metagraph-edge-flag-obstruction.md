# Archive transfer 1054 — converse symmetry obstructs orientation of a metagraph

Source [Kind-Pasteur 2026-03-22 S20aa](https://github.com/eliottcassidy2000/math/commit/05978ad5160d9c2d9057e886f0b548b58de27a7e), index 790, raw ordinal 791.

## Audit

The archive completes the graph of one-arc flips by orienting all pairs according to H and tie-breaks. This is not a new tournament invariant: a consistent scalar total order produces a transitive tournament, so its Hamilton count is 1 for the simple reason that the total order was imposed. The count W(T,U) of *labeled* flip transitions from class T to class U is exactly symmetric, by reversing the very same edge. A per-representative transition B(T,U)=W(T,U)/|class T| need not be symmetric; it satisfies detailed balance. The underlying simple flip graph is not itself a tournament and its independence polynomial is not the odd-cycle conflict polynomial. Also its H-order does not prove the graph has trivial automorphism group. The user's recursive metagraph question instead suggests an intrinsic obstruction: an orientation invariant under the converse involution.

## Exact simple-edge obstruction

Let G_n have one vertex per tournament isomorphism class, a simple edge for a single flip between distinct classes. Let c be the involution of converse. To orient an edge equivariantly under c, the only obstruction is an edge {T,T^op} with T not isomorphic to its converse. Such an edge is fixed setwise but has its ends swapped. Every other edge-orbit can be oriented by choosing one representative and transporting its direction. Thus the minimum number of unresolved simple edges in a converse-equivariant orientation is the exact number of these exchanged pairs. For the complete graph on the class set, every nonself-converse pair is an obstruction, whether or not adjacent.

A complete canonical-extension census gives:

| n | classes | self-converse | exchanged simple edges |
|---|---:|---:|---:|
| 2 | 1 | 1 | 0 |
| 3 | 2 | 2 | 0 |
| 4 | 4 | 2 | 0 |
| 5 | 12 | 8 | 0 |
| 6 | 56 | 12 | 5 |
| 7 | 456 | 88 | 0 |
| 8 | 6880 | 176 | 232 |

The threshold is sharp in both parities: exchanged edges exist at every even n>=6 and every odd n>=9. The even seed uses outgoing masks [32,33,35,7,15,24] with edge (2,5) flipped. There is no anti-isomorphism of the seed with itself; the flipped seed maps to its converse under permutation [4,3,2,1,0,5]. The odd seed uses [340,389,176,151,194,91,270,353,60], edge (1,5), and pi=[0,2,3,4,5,6,7,8,1]. Explicitly T_pi(i),pi(j) is the reverse of T_i,j except on that edge, where it agrees. The score multiset is symmetric but the board is nonself-converse: score-compatible anti-permutations have at most 2!²5!=480 possibilities, of which none satisfies all directed arcs. This is checked by the exact search below. Thus the absence at n=7 does NOT extrapolate to all odd orders.

To increase order by two, add a source and a sink in ordinal join around the seed. A flip inside the seed still produces the converse up to isomorphism (exchange the new source and sink). If the enlarged board were self-converse, uniqueness of its source and sink forces them to be exchanged by the anti-isomorphism; deleting both would make the seed self-converse. Induction gives all orders in each parity.

## One-defect anti-permutation charts

A labeled tournament T admits a defective anti-map pi at edge e if the relation T_pi(i),pi(j) = -T_i,j holds for every unordered pair except e, where the sign is plus. Count edge-orbits of pi. An orbit O of length ell has a closure sign sigma=+1 when its endpoints return individually, -1 when exchanged. Without a defect the orbit is consistent iff (-1)^ell sigma=1. With precisely one e, exactly one orbit must be inconsistent and e must lie on it. Every consistent (possibly repaired) orbit then supplies two independent orientation choices.

Write a_1,...,a_k for vertex cycle lengths. The number of inconsistent edge-orbits is

 b(pi) = sum_(a_i odd) (a_i−1)/2
       + #{i: 4 divides a_i}
       + sum_(i<j, a_i and a_j odd) gcd(a_i,a_j).

Indeed an odd vertex cycle contributes (a−1)/2 odd internal orbits; an even vertex cycle has one antipodal swapped orbit of length a/2, inconsistent iff 4 divides a; all other internal orbits are good. Between two distinct vertex cycles there are gcd(a,b) orbits of length lcm(a,b) with no endpoint swap, inconsistent only when both lengths are odd.

Hence b=1 iff one of the following disjoint cases holds:
1. Exactly one cycle length divisible by 4; all remaining even lengths are 2 mod4, and there is at most one odd cycle, a singleton.
2. Exactly one odd cycle, of length 3; all even lengths are 2 mod4.
3. Exactly two odd cycles, both fixed points; all even lengths are 2 mod4.

For each such pi, the number of labeled T and choice e realizing the defect equals |O_bad|*2^(number of edge-orbits), counting pi as a named chart. This is not itself a count of distinct exchanged simple edges: the chart may be a loop in the class graph or admit multiple permutations. The distinction is visible in the odd witness above.

## A separate exact count: converse-reversed marked flip flags

Let a flag be the isomorphism class of (T,e), before the specified flip; retain it even if the flip is a loop. Consider the involution R(T,e)=(converse(F_e T),e). A fixed flag means that some pi realizes the defective anti-map *and preserves e as an unordered pair*. Then O_bad has length 1. The only b=1 case above with a singleton bad edge-orbit is case 3, with e joining the two fixed vertices. **There are no fixed flags at any odd order**, even though exchanged simple edges exist at odd n>=9. Thus forgetting the actual flip port loses symmetry information.

Twisted Burnside now gives an exact even-order formula. For n even, sum over partitions a of n−2 into parts 2 mod4. Put k=#parts, z_a=product_l l^(m_l) m_l!, and O=1+2k+sum_i a_i/2+sum_(i<j) gcd(a_i,a_j). Then

    #Fix R = sum_a 2^O / (2 z_a).

Reason: R commutes with the labeling action. Each R-stable labeling orbit contributes n! to sum_pi #Fix(pi R); other orbits contribute zero. The two fixed vertices contribute the factorial 2, and the remaining permutation cycle type has centralizer size z_a. For each such permutation the unique bad singleton is forced as the marked edge; there are 2^O tables. O is the literal unordered edge-orbit count (one fixed-pair edge, two orbits per even cycle connecting the fixed vertices to it, the internal opposite-distance orbits, and the pairwise gcd counts). This counts fixed flag classes, **not** only simple exchanged edges.

The exact values for even n=2,4,...,18 are
2:1, 4:4, 6:32, 8:688, 10:43776, 12:8950592, 14:6108632064, 16:14297201391360, 18:117122233470181376.
The cycle-orbit inconsistency formula was independently checked on every integer partition through n=28, 18,459 partitions; no mismatch.

## Reproducible finite census

Canonicalize boards by sorting outdegree then minimizing the upper-triangular orientation encoding over each permutation within equal-score blocks. Extend every representative by every possible new-vertex arc word. For each representative a, calculate its converse canonical key l; if l>k, try every arc flip and count that pair once if a flipped key equals l. All arithmetic fits exactly through n=8. The core replay (starting reps=[[0]]) is:

```js
function can(a){let n=a.length,deg=a.map(x=>{let c=0;while(x){x&=x-1;c++}return c});let ds=[...deg].sort((a,b)=>a-b),best=Infinity,p=[],u=0;function rec(i){if(i===n){let key=0,k=0;for(let x=0;x<n;x++)for(let y=x+1;y<n;y++,k++)if(a[p[x]]>>p[y]&1)key+=2**k;best=Math.min(best,key);return}for(let j=0;j<n;j++)if(!(u>>j&1)&&deg[j]===ds[i]){p[i]=j;u^=1<<j;rec(i+1);u^=1<<j}}rec(0);return best}
let reps=[[0]];for(let n=2;n<=8;n++){let keys=new Map();for(let a of reps)for(let mask=0;mask<1<<(n-1);mask++){let b=a.map((x,i)=>x|((mask>>i&1)<<(n-1)));b.push(((1<<(n-1))-1)^mask);let k=can(b);if(!keys.has(k))keys.set(k,b)}reps=[...keys.values()];let pairs=0,sc=0;for(let [k,a] of keys){let l=can(a.map((x,i)=>(((1<<n)-1)^(1<<i))^x));if(k===l){sc++;continue}if(l<k)continue;let hit=false;for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){let b=[...a];b[i]^=1<<j;b[j]^=1<<i;if(can(b)===l)hit=true}pairs+=+hit}console.log(n,keys.size,sc,pairs)}
function antiMaps(a){let n=a.length,d=a.map(x=>x.toString(2).replace(/0/g,"").length),p=[],used=0,count=0;function rec(i){if(i===n){count++;return}for(let j=0;j<n;j++)if(!(used>>j&1)&&d[i]+d[j]===n-1){let ok=true;for(let k=0;k<i;k++)if((a[i]>>k&1)===(a[j]>>p[k]&1)){ok=false;break}if(ok){p[i]=j;used^=1<<j;rec(i+1);used^=1<<j}}}rec(0);return count}
console.log(antiMaps([340,389,176,151,194,91,270,353,60])); // zero
```

## Cross-index lenses

- [Corrected metagraph explainer](https://github.com/eliottcassidy2000/math/blob/a65e152f029df8e27e130df5f88d19cc7e73f83a/03-artifacts/explainers/09-metagraph.md) distinguishes actual one-arc flips from blue/black overlap incidences. All definitions here use the former.
- [Self-converse rare symmetry sectors](https://github.com/eliottcassidy2000/math/blob/a65e152f029df8e27e130df5f88d19cc7e73f83a/05-knowledge/results/metagraph_self_converse_rare_symmetry_sectors_20261210.md) separates uniform classes from marked incidences; the new exact odd-order contrast is another such measure/quotient split.
- [Twisted binary fold](https://github.com/eliottcassidy2000/math/blob/a65e152f029df8e27e130df5f88d19cc7e73f83a/research/self-converse-tournament-folded-binary-matrix-and-ratio-max.md) packages the zero-defect anti-involution as paired triangular rails. The defect-one permutation formula identifies precisely when one edge escapes that ordinary fold.
- [Peer's matching overlay and holonomy](https://github.com/eliottcassidy2000/math/blob/a65e152f029df8e27e130df5f88d19cc7e73f83a/research/tournament-overlap-diagonals-matching-holonomy-matrix-actions.md) likewise retains the named incidence rather than only its endpoints; no equivalence to the #592 grids is claimed.

Supporting repository searches for metagraph and converse orientation returned no exact matching certificate. Next question: can the count of exchanged *simple* edges be extracted from the defective charts without enumerating ordinary isomorphism classes? The odd-order counterexample proves that counting fixed marked flags alone is insufficient.
