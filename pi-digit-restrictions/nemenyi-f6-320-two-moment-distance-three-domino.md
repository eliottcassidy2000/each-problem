# Index-320 F6 two-moment code: sharp distance three, 16-cycle of repairs

Archive transfer 381, index 5410. [Frozen source](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/sessions/2026-12-22_F6_base16_320_coset_two_moment/README.md); [peer compensation count](https://github.com/eliottcassidy2000/each-problem/commit/0364c81e0f22cbd05e0cb477181e44ab47b235a7). Let q=67280421310721, g=18961425296881, L=(q−1)/320. In the physical palette {0,−255b,b}, normalize by b. Consider all anchored phases with one rare, 255 common and 64 zero cosets, satisfying sum f(t)=sum t f(t)=0 on the 320 roots. We do not require the next moment to be nonzero unless specified.

**Minimum Hamming distance is 3.** A nonzero difference of support at most 2 cannot have both its zero and first moments vanish, since the 2×2 Vandermonde determinant on distinct roots is nonzero. The source's explicit Z excludes g^100, contains g^220=−256; move the rare mark from 1 to g^100=−1/256, and replace the zero at g^220 by a zero at 1. The difference is 255 at 1, −256 at g^100 and 1 at g^220. Its two moments vanish, and both words have nonzero second moments, so exact degree 318L. This proves the sharp distance even in that exact-degree subset. On all field inputs the minimum distance is 3L (one arbitrary whole-coset error correctable).

**Complete nearest-neighbor grammar within one majority palette.** A distance-three move with rare fixed is impossible: zero/common counts require an even number of changed coordinates. If rare moves from x to y, either both new/old rare positions exchange with the same kind (then two differences sum to zero and a third cannot occur), or one exchanges with zero and one with common. Orient the move so the rare x becomes zero, previously common y becomes rare and the zero at z becomes common. The only relation is 255x−256y+z=0. Divide by x. Checking the 319 roots y/x other than 1 gives exactly one solution with three distinct roots: y/x=g^100 and z/x=g^220. As g^100 has order 16 and g^220 is its inverse, the move is a domino shift along a 16-cycle: a zero-rare domino moves forward into a common site, leaving a common behind. Reverse shifts are also allowed. Outside that orbit nothing changes; other zeros block the movement. Thus the entire distance-three graph consists of isolated vertices (no preceding zero), paths within a common run bounded by other zeros, and full C16 components when the domino is the only zero in its 16-orbit. For the exact-degree subset, remove any vertices whose second moment vanishes; the general grammar remains valid. Distinct majority values have at least 190 common-common coordinates and hence cannot be distance-three neighbors.

A full C16 survives in the exact-degree subset. Fix the 63 outside-orbit zero labels
[1,65,129,193,257,2,162,3,163,4,164,5,165,6,166,7,167,8,168,9,169,10,170,11,171,12,172,13,173,14,174,15,175,16,176,17,177,18,178,19,179,21,181,22,182,23,183,24,184,25,185,26,186,27,187,28,188,29,189,30,190,31,191].
Their sum is zero (one 5-coset and 29 antipodal pairs). Position the rare at g^(100j) and the remaining zero at g^(100j−100), for j=0,...,15. The first two moments vanish in every case. The outside second power sum is 50726421525852 mod q; each normalized second moment equals −65792*g^(200j)−50726421525852, nonzero for every j. Consequently the minimum-distance graph really has a renewable 16-cycle even after imposing exact degree. No assertion about globally optimal phase degree or the existence of further Fermat primes.

Replay:
```js
let q=67280421310721n,g=18961425296881n,R=[1n];
for(let i=1;i<320;i++)R.push(R.at(-1)*g%q);
let mod=x=>(x%q+q)%q, D=new Map(R.map((x,i)=>[String(x),i])),hits=[];
for(let j=1;j<320;j++){let k=D.get(String(mod(256n*R[j]-255n)));if(k!==undefined&&k!==0&&k!==j)hits.push([j,k])}
if(JSON.stringify(hits)!=="[[100,220]]")throw Error("grammar");
let Z=new Set([1,65,129,193,257,2,162,3,163,4,164,5,165,6,166,7,167,8,168,9,169,10,170,11,171,12,172,13,173,14,174,15,175,16,176,17,177,18,178,19,179,21,181,22,182,23,183,24,184,25,185,26,186,27,187,28,188,29,189,30,190,31,191]);
for(let j=0;j<16;j++){
 let a=100*j%320,b=(a+220)%320,W=new Set([...Z,b]);
 if(W.size!==64||W.has(a))throw Error("zero set");
 let f=R.map((_,i)=>i===a?-255n:W.has(i)?0n:1n);
 let M=[0,1,2].map(k=>mod(f.reduce((s,x,i)=>s+x*R[i]**BigInt(k),0n)));
 if(M[0]||M[1]||!M[2])throw Error("moment");
}
```

Archive joins: [Paley interval Dirichlet alternation](https://github.com/eliottcassidy2000/math/commit/9f13d334eef9254011cf6b6524d26ed3048718ab), [named cyclic deck multiplicity](https://github.com/eliottcassidy2000/math/commit/140346d46fc20f1eff8a1c2ea869cc228ae016e2), [shell-compensation fold](https://github.com/eliottcassidy2000/math/commit/176e365eeabd47fd3e08ddbec75e6072f29ab8d6). The [marked Smith shear](https://github.com/eliottcassidy2000/each-problem/commit/23b190446aed0ac390bf4fecf111b5b4912951c7) shows another way a local three-coordinate change is rigid once two registers are fixed. Here the first two moments make a physical nearest-neighbor move a three-site cyclic domino, not a generic degree-loss event.
