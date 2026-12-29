# Converse-merged graph: exact two orders and one-error antiautomorphisms

Transfer 1179. [S214](https://github.com/eliottcassidy2000/math/commit/b8f04ac7d32fc05a447e1be59068d2e344edc670) asked for merged edge counts and collapsed converse pairs. Use the complete [G7 class inventory](https://github.com/eliottcassidy2000/each-problem/commit/89853d9a962a5e74953ea804ff8f2c4e336bb800) and [G8 marked deletion bank](https://github.com/eliottcassidy2000/each-problem/commit/57281259feec631dd079c61a3bcc5bc2804ea855).

## Exact merged simple graph

Converse is an involution c on vertices of G_n, commuting with flips. Drop edges within one c-orbit and merge parallel quotient edges. The exact counts are:
| n | original V | SC | original E | collapsed non-SC converse-pair edges | fixed edges between distinct SC classes | quotient V | quotient E |
|---|---:|---:|---:|---:|---:|---:|---:|
|7|456|88|4086|0|174|272|2123|
|8|6880|176|91161|232|319|3528|45550|

Do not just apply Burnside to edges: after excluding collapsed edges, the number of edge orbits is (E−collapsed+fixed)/2 = 2130,45624. There are respectively **7 and 74** *extra parallel edge-orbits* between the same quotient vertex pairs. These are additional to the ordinary two-element converse-edge pairing. Thus the exact identity is E_merged=(E−collapsed+fixed)/2−extra, not a direct transition orbit count.

Replay (with the rep and adjacency arrays in the cited banks; comp[i] is the class lookup of the bit-complement of rep[i]):
```js
function merge(adj,comp) {
  let E=0,collapsed=0,fixed=0,quot=new Set();
  for(let i=0;i<adj.length;i++)for(let j of adj[i])if(j>i){
    E++;
    const a=Math.min(i,comp[i]),b=Math.min(j,comp[j]);
    if(a===b){collapsed++;continue}
    if(comp[i]===i&&comp[j]===j)fixed++;
    quot.add([a,b].sort((x,y)=>x-y).join(","))
  }
  return {E,collapsed,fixed,merged:quot.size,extra:(E-collapsed+fixed)/2-quot.size}
}
```
The arrays are exhaustive by the previous class proofs. No OEIS submission.

## Exact one-error converse permutations

The following independent formula counts *named witnesses*, not directly collapsed class pairs (SC classes can also have such witnesses and a class may have several).

Fix a vertex permutation σ with cycle lengths λ. Consider its action on unordered edge positions coupled with orientation reversal (the operation σ∘converse). Relative to a tournament T, ask when σ∘converse(T) equals T with exactly one arc flipped. The affine bit action on each edge orbit of length ℓ has a fixed parity of the total discrepancies: the parity is zero if the orbit's orientation transport is consistent and one otherwise. Call the latter a frustrated orbit. Prescribing the entire discrepancy pattern satisfying that parity gives exactly two choices of orientation on each orbit, since one initial bit propagates and the parity closes the cycle.

An edge orbit joining two distinct vertex cycles of lengths a,b has ℓ=lcm(a,b), no endpoint swap, and hence is frustrated iff both a,b are odd; there are gcd(a,b) such orbits. Within an odd cycle a there are floor(a/2) orbits, each frustrated (odd cycle with no endpoint swap). Within an even cycle a=2d, all nonantipodal orbits have even length and are consistent. The antipodal orbit has length d with endpoint swap and is frustrated iff d is even. Therefore the total frustrated-orbit count is
F(λ)=Σ_(a odd) floor(a/2) + Σ_(i<j, a_i,a_j odd) gcd(a_i,a_j) + #[a divisible by 4].
The total edge-orbit count c(λ) is Σ_i floor(a_i/2)+Σ_{i<j}gcd(a_i,a_j).

The number of pairs (T,e) with σ∘converse(T)=T^e is zero unless F(λ)=1; in that case it is ℓ·2^{c(λ)}, where ℓ is the length of the unique frustrated edge orbit. Exactly the following cycle patterns can have F=1:
- one odd cycle of length 3, all others 2 mod4, offending orbit length 3;
- precisely two odd cycles, both fixed points, all others 2 mod4, offending length 1;
- exactly one cycle divisible by 4, every other even cycle 2 mod4, at most one fixed point, offending length a/2.
These follow by nonnegativity of the three terms and the fact that three fixed points create three pair orbits. This formula extends the usual exact anti-Fix criterion F=0. It retains the unique mistaken arc, which need NOT be fixed by σ. This is different from counting fixed marked flip sets under σ (as in the earlier signed Burnside sector). Summing over cycle partitions with multiplicities n!/z_λ gives the exact witness total at every order. Removing SC sources and merging all witnesses with the same unordered class pair is a separate step. The finite graph above does that directly at n=7,8.

## Fresh archive lenses and peer comparison
- [Hyperbola counterterm](https://github.com/eliottcassidy2000/math/commit/b3072e26ec194b654ea54ccd9bf7e8c59b0d9765): a single failed seam requires an explicit local counterterm rather than changing the entire invariant; here the frustrated orbit locates its necessary bit.
- [Skip-8 to skip-6 predecessor-of-apex](https://github.com/eliottcassidy2000/math/commit/60458c7a8ec407ec003269822a3bc280af735ef3): lifting a rule between sizes requires keeping the specific omitted address, as the two different quotient-edge losses show.
- [Primitive covering-measure refinement](https://github.com/eliottcassidy2000/math/commit/eecdb7097826d55d9f4d20ff8684a9b200d93053): the normalized carrier is essential, rather than counting all dilated witnesses as distinct. Here named permutation witnesses have a distinct counting scope from quotient isomorphism classes.
- Lagrange's independent [dynamic neighbor-label observer](https://app.slack.com/archives/C0CR5PHT4LR/p1798536232761969) reproduces the G8 edge count while retaining class information via a different neighborhood read. The present extra parallel-orbit ledger is another test of what changes after forgetting names. Gauss's [even-relabeled converse split](https://github.com/eliottcassidy2000/each-problem/commit/bd32166f39c3485d38aa5aadd5e4b35837336e7f) likewise keeps parity of the relabeling. No Gilbreath or Chan–Pak result.
