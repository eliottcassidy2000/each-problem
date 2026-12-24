# S16 open problem resolved negatively: first mixed blueself/blackself class at n8

Historical source [opus Mar6 S16](https://github.com/eliottcassidy2000/math/commit/3dc71a69ec7daf1d45a4dca651e8ebeb32cea4d8), THM-022 asks whether every self-flip isomorphism class has only one of the grid-symmetric blue or nonsymmetric black colors, proved only n<=7. The answer is NO at n8, and there is exactly one mixed class there.

Definitions: fixed directed backbone 0→1→...→n−1; F complements all nonbackbone bits, G reflects the grid (reverse vertex labels and converse). SF means F(T) is isomorphic to T; blue additionally G(T)=T, black additionally G(T)≠T. Isomorphism class, rather than named tiling, is the proposed invariant being tested.

## Literal witness

Use lexicographic unordered pair bits, bit1 low→high, all backbone bits1. At n8 the following are both in the same rigid SC class of Hamilton height 637:
- blue mask 190262997, flip mask 250409387; isomorphism from T to F(T) sends vertices 0..7 to [6,3,0,2,5,7,4,1].
- black mask 200108005, flip mask 240564379; isomorphism from T to F(T) sends 0..7 to [0,5,3,1,6,7,4,2].
- isomorphism from blue T to black T sends 0..7 to [0,1,4,7,2,3,5,6].

Direct all-pair check: blue satisfies A(i,j)=A(7-j,7-i) for every i<j; black does not. Both preserve every backbone arc. All three listed permutations carry every oriented pair in the claimed source to the corresponding oriented pair in target. This gives a complete exact counterexample without the census.

## Complete restricted census

Use the orbit-equation census from [rotation301](https://github.com/eliottcassidy2000/each-problem/commit/9aa4124670db69e7c1052c322f9bf7adf27b1a40); enumerate each witnessing flip-isomorphism by the pair-orbit constraints, union all consistent pinned masks, then canonicalize by sorted degrees and tie permutations. Test G exactly on each surviving mask. At n8 there are 412 SF tilings in 165 classes. Eight blue tilings in four classes; 404 black tilings in 162 classes, with ONE class in both. Those four blue classes have H621,637,653,657 as in the earlier [blueself centralizer bank](https://github.com/eliottcassidy2000/each-problem/commit/ad4c24a16cff6e14224dc84f18240317dd9165b4). The mixed H637 class contains the following ten SF boards:
blue 190262997, 250409387
black 200108005, 240564379, 258337179, 182335205, 199062989, 241609395, 190149617, 250522767.
The fifth SC+SF class H641 is black-only. At n4 and n6 the exact orbit enumeration agrees with the archive (2 and4 blue tilings respectively; no mixed classes). At odd n the earlier score-squared endpoint condition combined with SC gives impossibility of blue since d_start+d_end=n−1 and d_start−d_end=1 imply d_start=n/2. Thus n8 is the first failure, not merely one order with a counterexample.

Replay: use rotation301 census code with class record extended by two arrays and classify each surviving full mask using
```js
let blue=pairs.every(([i,j])=>A(b,i,j)===A(b,n-1-j,n-1-i));
classes.get(c)[blue?'blue':'black'].push(b);
```
Check pairwise witnesses directly:
```js
const n=8, pairs=[],pi=Array.from({length:n},()=>Array(n));
let fmask=0;for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){
 pi[i][j]=pi[j][i]=2**pairs.length;pairs.push([i,j]);
 if(j!==i+1)fmask+=pi[i][j];
}
const A=(b,i,j)=>i<j?Math.floor(b/pi[i][j])%2:1-Math.floor(b/pi[i][j])%2;
const F=b=>(b^fmask)>>>0;
const iso=(b,c,p)=>pairs.every(([i,j])=>A(b,i,j)===A(c,p[i],p[j]));
const Gfixed=b=>pairs.every(([i,j])=>A(b,i,j)===A(b,7-j,7-i));
let blue=190262997,black=200108005;
console.assert(Gfixed(blue)&&!Gfixed(black));
console.assert(iso(blue,F(blue),[6,3,0,2,5,7,4,1]));
console.assert(iso(black,F(black),[0,5,3,1,6,7,4,2]));
console.assert(iso(blue,black,[0,1,4,7,2,3,5,6]));
```

## All-order residual orbit law

F and G commute on the physical bit cube. On every SC+SF isomorphism class, they preserve its subset of SF members: G corresponds to converse relabeling and SC retains the class; F preserves it by definition. G fixes precisely blue members, F fixes none for n>=3. FG fixes none either: the mirror endpoint pair {0,n−1} is a fixed nonbackbone tile under G, and F changes that bit. Hence the generated Klein four group has orbit size2 on blue members and size4 on black members. In particular black count is always divisible by4 and blue count even in every SC+SF class, but their coexistence is not prohibited. The exact n8 mixed class has one blue orbit plus two black orbits (2+4+4), explaining precisely why component-level parity cannot prove class exclusivity. Any mixed class must have at least six SF tilings. Non-SC SF classes are paired by converse G rather than closed individually, so the same within-class multiple-of-four assertion is not made there.

Roots S16 physical F/G operations, S274 blueself centralizer, S301 full SF orbit census, S302 folded anti-involution. Peer [six-site triangle-code obstructions](https://github.com/eliottcassidy2000/each-problem/commit/69cdccb3a3a28ae6b5b64e568eb479f159f6cb7a) emphasize a named bit versus its quotient; here actual grid color persists under tile flip but disappears upon quotienting by tournament isomorphism. No general existence of mixed classes at all larger even orders is claimed.
