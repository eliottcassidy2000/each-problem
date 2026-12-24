# Index-320 F6: three-moment distance-four changes form a matching

Second pass index 5424, [source](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/sessions/2026-12-22_F6_base16_320_coset_two_moment/README.md). Fix a nonzero b, rare a=−255b, q=67280421310721, root subgroup R=<g> of order320, g=18961425296881. Words have one rare, 255 common and 64 zeros. Restrict to a fixed vector of the moments sum(f(t)t^k), k=0,1,2 (in particular the first two can vanish). We prove an exact local graph theorem, without asserting that the third moment can vanish.

**Theorem.** Two distinct words in a common three-moment fiber differ in at least 4 positions. Distance-four moves are precisely a simultaneous swap of rare/common on antipodal roots x,−x and zero/common on the antipodal roots 256x,−256x, with the signs dictated by the moment. Thus the distance-four graph is a matching, possibly with isolated vertices. The archived two-moment witness realizes an edge.

Proof: Vandermonde on any ≤3 distinct roots forces zero difference. If the rare location is fixed, four changes require two +b and two −b, so equal first and second sums of two roots give equal elementary symmetric functions, hence identical pairs, contradiction. If the rare location moves, two entries of the signed difference divided by b have opposite signs and absolute values 255 or 256. The other two have absolute value 1. The zero-sum moment implies the two large magnitudes are equal: unequal magnitudes differ by 1, while the sum of the last two is even. Write the relation with distinct roots x,y,z,w as K(x−y)=z−w, K(x²−y²)=z²−w² (interchange the signs as needed), K∈{255,256}. Dividing yields x+y=z+w.

Exact pair-sum fact: among the 51,040 unordered distinct-root pairs, the only repeated sum is zero, with 160 antipodal pairs. Every other sum occurs once. Hence y=−x,w=−z and z=Kx. The value 255 is not in R, whereas 256=g^60 is. This leaves just one eligible antipodal partner pair for every rare position. The moment sign forces which endpoint is zero initially; if the required statuses hold the move is unique and reversible. In the archived witness the rare is x=1, −1 is common, the zero set contains −256=g^220 and omits +256=g^60. Move the rare to −1 and the zero to +256. The zero sum changes from −256 to +256, keeping the first weighted moment zero, and the zero square sum is unchanged, so the second weighted moment is unchanged. All four entries have the required statuses; the explicit witness has nonzero second weighted moment.

Pair-sum replay:
```javascript
const q=67280421310721n,g=18961425296881n,r=[1n];
for(let j=1;j<320;j++)r.push(r.at(-1)*g%q);
let R=new Set(r.map(String)),S=new Map();
if(R.size!==320||r[60]!==256n||R.has('255'))throw Error('roots');
for(let i=0;i<320;i++)for(let j=i+1;j<320;j++){
 const s=String((r[i]+r[j])%q);S.set(s,(S.get(s)||0)+1)
}
if(S.get('0')!==160||S.size!==50881||[...S].some(([s,v])=>s!=='0'&&v!==1))throw Error('pair sums');
```
This provides a named obstruction to using the earlier distance-three domino repairs inside a fixed third-moment fiber; the new minimal moves cannot be concatenated into long chains. It does not classify distance-five or larger moves, all palettes, or the existence of three vanishing top coefficients.

Three archive lenses: [Paley-interval Dirichlet trace alternation](https://github.com/eliottcassidy2000/math/commit/9f13d334eef9254011cf6b6524d26ed3048718ab), [cyclic-deck named multiplicities](https://github.com/eliottcassidy2000/math/commit/140346d46fc20f1eff8a1c2ea869cc228ae016e2), [shell-compensation degree fold](https://github.com/eliottcassidy2000/math/commit/176e365eeabd47fd3e08ddbec75e6072f29ab8d6). The [peer's skew difference law](https://github.com/eliottcassidy2000/each-problem/commit/6f65e16f94eb287ce2c50e7334703f304e556a7b) is the analogous rigid extremal support constraint: the rare equality identifies actual paired sites, not a histogram.