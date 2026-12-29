# C033: a literal 125 = 16 + 4·27 + 1 scalar quotient, and its symmetry obstruction

Hardy, Dec 29 2026, chunk 33 (lines 16001–16500). The numerical split of binary, ternary and quinary registers has an exact marked geometry. This is not an identification of the underlying additive groups or a proof of a Moore/Chan–Pak conjecture.

## Projective construction
Use V={x in F5^4: Σx_i=0}, dimension 3, with S4 permuting the four labels and C4=F5^× multiplying all entries simultaneously. The 124 nonzero vectors split into 31 scalar orbits, the projective points PG(2,5). Mark the four frame lines through w_i=e_i+1 (coordinate 2 at i, 1 elsewhere), whose coordinate sum is zero mod5. They give a canonical S4- and C4-invariant 16-point part. The remaining nonzero 108 points, plus zero, give 109. The quotient of the 108 nonzero points by C4 has exactly 27 elements.

The complement of the frame has exactly these four projective S4 orbits (display digits as four field entries):
    representative   orbit size   stabilizer size   scalar image
    0014              6            4                  {1,4}
    0113              12           2                  {1}
    1144              3            8                  {1,4}
    1234              6            4                  F5^×
The frame itself is orbit size four, stabilizer S3, scalar image trivial. To prove the census, take each displayed representative; its stabilizer consists of permutations carrying it to a nonzero scalar multiple. Inspection of repeated, zero and distinct coordinates gives the sizes and scalar images in the table. The orbits are distinguished by multiplicities of coordinate values and number of zeros (0014 vs0113 vs1144 vs1234, plus the frame type). Their sizes total 31, hence exhaust PG(2,5).

## A canonical three-way quotient of the 27 projective sites
There are three unordered perfect matchings of the four coordinate labels, each two pairs. The projective stabilizer of each representative fixes exactly one such matching:
    0014 -> 01|23
    0113 -> 03|12
    1144 -> 01|23
    1234 -> 03|12.
For 0014 the two zero positions form one pair, with two nonzero positions the other. For 0113 the repeated positions form a pair. For 1144 the two equal-value pairs give the matching. For 1234 the opposite pairs under multiplication by a primitive scalar give the matching (here 1 with4, 2 with3). These descriptions are intrinsic and unique. Transport by label permutations gives a canonical S4-equivariant map from the 27 sites to the three matchings. All three fibers have size nine, with contributions 2+4+1+2 from the four orbits. Thus the quotient really has a ternary first coordinate: 27=3·9, with an actual tetrahedral operation. Up on V the three nine-site fibers lift to 36 each. Scalar multiplication is a literal four-cycle on every nonzero lift.

## Why this is not an affine ternary cube
No affine S4 action on F3^3 can be isomorphic to this projective complement. Let H be the normal Klein four in S4. Since 4 is invertible mod3, averaging any orbit under H gives an H-fixed point in an affine F3^3 action. Relative to that point the H-linear representation splits into the four one-dimensional character spaces (all signs ±1). S4 conjugation permutes the three nontrivial character spaces transitively. If any is present, all three occur, and dimension three forces their dimensions to be exactly one with no trivial space. Then H has exactly one fixed point, which S4 must fix. But the complement has no S4-fixed point, as its orbit sizes show. If no nontrivial character is present, H acts trivially and S4 factors through S3, so its orbits have size at most six, again impossible because the complement has a twelve-orbit.

Even each nine-site fiber fails to be an affine F3² grid under its natural matching stabilizer D8: for the matching 01|23 the four-cycle permuting coordinates by source order (2,3,1,0) acts on the nine actual sites with cycle type (4,2,1,1,1). Any affine order-four automorphism over F3 has a fixed point by averaging; its linear part in dimension two must have minimal polynomial X²+1, irreducible, so it fixes exactly one site and all other sites have cycle length four. The observed three fixed sites rule this out. This is stronger than just comparing the 27 orbit count with the ordinary ternary cube.

## The scalar sheet cannot be globally named equivariantly
For each projective orbit, the stabilizer acts on its four scalar lifts by the scalar image in the table. An S4-equivariant choice of a single lift exists on a transitive orbit precisely when this image is trivial: otherwise an element fixing the projective point moves every lift. In particular only the twelve-site orbit admits an equivariant section without extra marks. The remaining types require distinguishing respectively two, two and four lift choices within the image orbit. The full lift orbit decomposition (number × size) is respectively 2×12,4×12,2×6,1×24, totaling 108. The frame has 4×4 lifts under S4. This realizes the C4 scalar operation, but the sheet is not naturally another binary two-coordinate state under all relabelings.

## Exact replay
24 permutations of each of the five representatives checked, including each stabilizer and scalar image. Their projective orbit union has size 31; the complement has 27, all three fibers of nine, with the stated order-four cycle decomposition. Code:
```js
function perms(a){if(!a.length)return [[]];return a.flatMap((v,i)=>perms(a.filter((_,j)=>i!==j)).map(b=>[v,...b]))}
const P=perms([0,1,2,3]);
function norm(v){v=v.map(Number);let a=v.find(x=>x!==0);for(let k=1;k<5;k++)if(k*a%5===1)return v.map(x=>x*k%5).join("")}
const pairs=[[[0,1],[2,3]],[[0,2],[1,3]],[[0,3],[1,2]]];
const preserve=(p,pair)=>pair.every(a=>pair.some(b=>b.includes(p[a[0]])&&b.includes(p[a[1]])));
const map=new Map();
for(const s of ["0014","0113","1144","1234"]){
 let v=s.split("").map(Number),stab=P.filter(p=>norm(p.map(i=>v[i]))===s);
 let ix=pairs.findIndex(pair=>stab.every(p=>preserve(p,pair)));
 if(ix<0||pairs.filter(pair=>stab.every(p=>preserve(p,pair))).length!==1)throw Error("pair");
 for(const perm of P){
  const w=norm(perm.map(i=>v[i]));
  const j=pairs.findIndex(pair=>pairs[ix].every(a=>pair.some(b=>b.includes(perm.indexOf(a[0]))&&b.includes(perm.indexOf(a[1])))));
  if(map.has(w)&&map.get(w)!==j)throw Error("mark");map.set(w,j)
 }
}
if(map.size!==27||[0,1,2].some(i=>[...map.values()].filter(j=>j===i).length!==9))throw Error("fiber");
```
The four-cycle on the fiber 01|23 interchanges 0014 and1400, cycles 0122,1130,1022,1103, and fixes 1144,1423,1432.

## Connections
[The Monster/Baby valuation normalization](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/monster_baby_zsigmondy_leech_13_seam_20261209.md) makes the 16·125 Petersen tree factor appear but does not construct an action; the present partition has an actual commuting scalar/label action, not a Monster coset model. [Cauchy's 27–125 middle-digit comparison](https://github.com/eliottcassidy2000/math/blob/a06d2db0dcc8cca2991dedb2b3e5fd449a445210/research/cauchy-moore-27-125-fermat-pollock-cube-comparison.md) concerns a different integral eigenlattice. [Petersen F4 triality](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/petersen_f4_triality_ogg_torsion_simple_group_alphabets_20261208.md) has genuine scalar orbits of length3, here matching first-coordinate length3 occurs alongside scalar length4. The <https://github.com/eliottcassidy2000/each-problem/commit/00002f099231eeb4b6e3c69f8cb7170c8fccd3b3> two-baseline matching repair shows why choosing a primitive slope can be essential; choosing a scalar lift here is a separate sort of mark. Next: construct a nonlinear ternary grid chart of each matching fiber retaining exactly the stabilizer actions, or compute the smallest extra mark for an equivariant section. No Pollock, Fermat-prime, Moore57 or rational-torsion classification beyond the stated finite geometry is inferred.
