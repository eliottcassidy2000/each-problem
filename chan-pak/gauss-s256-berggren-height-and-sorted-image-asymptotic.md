# S256: Exact logarithmic-square growth of primitive-spinor address supply and sorted image
2026-12-24. Sources [S256](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session256_chan_pak_triples_20261111/SYNTHESIS.md), [Berggren graph lift](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session256_chan_pak_triples_20261111/spinor/PROOF.md). The source gives a physical morphism tree and a sorted positive version, both restricted, with exact inverse tests. Here both have logarithmic-square supply, and the sorted graph count has a complete collision classification.

## Morphic height bound
The inherited seed OI uses substitutions
A: O→OI,I→I; B: O→OI,I→OIO; C: O→O,I→OOI.
Its base word w of length m has x=m−n odd O's and y=n I's, gcd(x,y)=1. Every reachable word starts O, has at least one I, and its trailing O-run has length at most one: A sends both letters to words ending I, B ends OI or OIO, and C preserves a trailing O-run. Induction proves the assertion from the seed.

The source's formula for H(w) includes the contribution 2^(i−j−1) of any O at j followed by I at i; choose j=1 and i the last I. Thus H≥2^(m−3). Also H≤2^m because every Hamilton path is determined by its uniquely chosen subset of spine vertices before the apex. Therefore
    m−3 ≤ log₂ H ≤ m.
This is an actual integer output-height bound for the entire morphic grammar, not its residue surrogate. In particular any H target has a complete source search over primitive spinors with m≤floor(log₂ H)+3. Using the inherited unique/comprehensive primitive Berggren address tree, the number of addresses with count ≤X is
    (2/π²)(log₂ X)^2 + O(log X log log X).
Proof of the arithmetic count: the triangle x,y≥1,x+y≤R with x odd contains R²/4+O(R) lattice points. Apply Möbius inversion for coprime x,y; the common divisor must be odd, hence the main factor Σ_(d odd) μ(d)/d²=8/π². The O(R/d) errors sum to O(R log R), and the tail of the main term beyond R has size O(R). The height sandwich at R=floor(log₂ X) and R+3 gives the asserted morphic address asymptotic. This bounds distinct morphic values from above, not from below: the source's A/C collision families remain real.

## Sorted lift has exactly the exchange ambiguity
For a sorted spinor, H_s=2+(2^x−1)(2^y−1), x,y positive, coprime, x odd. Its positive integer value determines the unordered pair {x,y} uniquely.

Put z=H_s−2. If min(x,y)=1 then z=2^j−1 where j=max(x,y), which uniquely gives the unordered pair (including z=1). If x,y≥2 then z≡1 mod4 and z≥9; it cannot be a Mersenne number (all Mersenne numbers >1 are 3 mod4). Moreover (1−2^(−x))(1−2^(−y))>1/2, so
    m=x+y=floor(log₂ z)+1,
    2^x+2^y=2^m+1−z.
The binary expansion on the right gives the two exponents exactly; they cannot be equal because x,y≥2 are coprime. Conversely exchanging the inputs preserves the count. Every unordered coprime positive pair has at least one odd component, so it appears in the sorted primitive image. Both orders appear precisely when both components are odd (one distinct order if x=y=1).

This resolves *all* sorted-spinor collisions without factoring z or trying large exponent lists. The numerical inverse is even executable by integer bit operations and an ordinary gcd check, and it explicitly retains which orders are allowed by x odd. For z not Mersenne, read m from its bit length, compute T=2^m+1−z, require precisely two set bits at exponents ≥2, coprime exponents summing to m; a failure proves nonmembership.

Also 2^(m−2)≤z<2^m, so the number of DISTINCT sorted outputs up to X is
    (3/(2π²))(log₂ X)^2+O(log X log log X).
Indeed unordered coprime positive pairs of sum ≤R have main term half of (6/π²)(R²/2), by ordinary Möbius inversion; the lone equal pair changes O(1). Shifting R by at most a constant changes O(R) points. The source's modulo3 obstruction is consistent with this much stronger sparsity: the sorted image has zero density in every congruence class of positive density. The unsorted addresses also have zero density, even though they recover a missing residue class. Neither result excludes any integer from the entire tournament spectrum.

## Exact controls
For each R, compare sorted outputs (BigInt) from primitive ordered spinors with #unordered primitive pairs:
```js
function gcd(a,b){while(b)[a,b]=[b,a%b];return a}
for(let M of [10,25,50,100,200]){
 let set=new Set(),sum=0,ord=0;
 for(let x=1;x<M;x++)for(let y=1;x+y<=M;y++)if(gcd(x,y)===1&&(x&1)){
  ord++;set.add((2n+((1n<<BigInt(x))-1n)*((1n<<BigInt(y))-1n)).toString())
 }
 for(let x=1;x<M;x++)for(let y=x;x+y<=M;y++)if(gcd(x,y)===1)sum++;
 if(set.size!==sum)throw Error("sorted alias");console.log(M,ord,sum)
}
```
Results (R,ordered,distinct): (10,22,16), (25,131,100), (50,518,387), (100,2040,1522), (200,8156,6116), agreeing exactly with unordered pair counts.

Three lateral sources: [S170 tournament moment-angle complexes](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/00-navigation/S170.md) retain marked cells rather than unidentified quotient sheets; [S162 MRB/square-sum transfer](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/00-navigation/S162.md) uses actual gap-supported witnesses; [S264 sorting module trade](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/00-navigation/S264.md) distinguishes legitimate reordering from preserving a full interface. Peer [Fermat's fixed-H converse-density asymptotic](https://github.com/eliottcassidy2000/each-problem/commit/99509513972e5c2cd256065b6027d5a066b8ee24) separates actual graph-class counts from padded addresses. Here the same care is needed to distinguish primitive addresses from distinct realized counts; the sorted case admits exact exchange recovery while the unsorted case does not. No all-target or height-efficient general Chan–Pak proof.
