# Three-register tetrahedral ring gluing, and an 88-class collision

Extend [recursive tetrahedral orientation tree counting](https://github.com/eliottcassidy2000/each-problem/commit/bb92d3b4ac05f44a695e7938358f89dcbd373cae). This is an exact finite discrete orientation model; it makes no claim about chemical energies or all molecular conformations.

**Theorem.** A homogeneous unicyclic tetrahedral ring has a finite three-number register sufficient for its total decorated orbit classes and mirror-fixed classes at *all* lengths n≥3. Two local sites with identical rooted totals and mirror-fixed totals can nevertheless give different numbers of mirror-fixed ring classes: explicit real tree attachments give 88 total classes on both 3-rings, with 16 versus 0 mirror-fixed. The extra joint reflection read is essential.

## 1. Local alphabet with two ordered cycle ports

Fix the two ring ports in clockwise/counterclockwise order. Each site has two further rooted colored tree branches. Use the original orientation rule: an odd permutation of the four slots reverses the site's orientation mark. Let X be the site alphabet after quotienting by branch permutations, not yet by swapping the two ring ports. Let s be the involution swapping those ring ports (just reverses the parent orientation), and m the local mirror (reverses the parent orientation and mirrors each branch). These commute. Retain
```
A=|X|, P=|Fix(s)|, F=|Fix(m)|, J=|Fix(sm)|.
```
For general multiplicities of the off-ring branches, let B be the product of the multiset counts and C the product of the distinct-selection counts, as in the cited rooted recursion. Let U be the product of mirror-stable multiset counts, and V the signed product of distinct mirror-stable choices with sign (-1) per exchanged mirror pair. Then A=B+C,P=B-C,F=U-V,J=U+V. This follows directly: repeated decorations absorb a parity flip; distinct stable decorations receive an orientation factor determined by the mirror-pair permutation.

For the actual tetrahedron with two off-ring branches:
- Same underlying type with a total and f mirror-fixed branch classes: A=a² and P=F=a, J=f².
- Distinct underlying types with totals a,b and f,g mirror-fixed: A=2ab, P=F=0, J=2fg.

Thus P=F for these two-branch sites, and the **three** scalars (A,F,J) suffice. The rooted two-number register loses J.

## 2. Full dihedral gluing

Decorate a cycle of length n≥3, all sites with the same underlying branches, by X^n. The dihedral group acts by cyclic shifts, and by a reflection of the indices together with s on every site (the ordered ring ports swap). Global mirror applies m to every site and commutes with this action. Because the cycle is the unique graph cycle, all graph isomorphisms descend to its dihedral group, with internal branch permutations already quotiented.

For k=0,...,n−1 write d=gcd(n,k), l=n/d; let f_k=1 for odd n, and f_k=2 if n is even and k even, 0 otherwise. It is the number of fixed vertices of reflection i→k−i, and (n−f_k)/2 is its number of pairs.

The total number B_n of dihedral classes, and the number C_n fixed by global mirror, are exactly
```
2n B_n = Σ_k [ A^d + P^f_k A^((n−f_k)/2) ],
2n C_n = Σ_k [ (l odd ? F : A)^d + J^f_k A^((n−f_k)/2) ].
```
Use 0^0=1. Rotations cycle the symbols without a local twist. A mirror-rotation requires a symbol fixed by m^l, hence F for odd l and A otherwise. In a reflected pair the second symbol is forced by the first since s²=(sm)²=1; a fixed site demands s or sm respectively. This proves the fixed counts. Ordinary Burnside gives B_n. For C_n, average the twisted counts |Fix(mg)| over all group elements g: on each invariant ordinary orbit there are exactly |G| such fixed-point pairs (g,x), whereas on a noninvariant orbit there are none. The formula is thus valid even for nonfree actions with stabilizers.

For nonhomogeneous but fixed underlying periodic site-type template, the same orbit-by-orbit argument applies to its dihedral stabilizer; multiply the corresponding A_i,F_i or P_i,J_i per permutation cycle before averaging. It suffices that the canonical alphabets for each underlying type are identified consistently. This is a finite marked gluing law; it does not extend automatically to arbitrary graphs with several intersecting cycles.

For n=3 in the tetrahedral two-branch setting:
```
6 B_3=A³+2A+3FA,
6 C_3=F³+2F+3JA.
```
Since A>0, the third mark J can be recovered exactly from the triangular ring and the rooted register. Hence it is not merely a redundant fourth count from the general formula.

## 3. Actual oriented-tree attachments realizing the collision

Use colored leaves (one class, mirror fixed), and a rooted 3-child site with three distinct leaf colors (two decorated classes exchanged by mirror). Call the latter branch type L; variants with different colors make distinct underlying types having identical (2,0) data. A root with two copies of L and a distinct leaf has totals (4,2) by the cited rooted recursion. Call it branch type K.

Take two independent homogeneous ring templates:
- I: distinct attachments K and a leaf. Local (A,F,J)=(8,0,4).
- II: two different underlying versions of L. Local (A,F,J)=(8,0,0).

In both cases the local total is 8 and no local alphabet symbol is fixed by the global mirror; the port swap also fixes none. Their joint twists differ. In template I the two mirrored branches in K can be independently stable, yielding J=4; in II neither branch can be fixed, giving J=0. The actual ring has:
```
n       total both   mirror-fixed I     mirror-fixed II
3          88              16                  0
4         538              58                 26
5        3280             128                  0
6       22028             428                172
```
The 3-ring consequently has 36 versus 44 nonfixed mirror pairs, despite all rooted totals and all ordinary ring totals coinciding. The difference for every odd n is 2·8^((n−1)/2); for even n it is 4·8^((n−2)/2). This explicitly shows how putting the same local trivalent branch register on a cyclic tetrahedron changes which information must be carried.

## 4. Why the local register is stronger than just a character

The counts (A,P,F,J) are the permutation character of the Klein four action generated by s,m. Arbitrary Klein four sets with the same four counts need not be equivalent: a regular 4-element orbit plus two common fixed points and a union of three 2-element orbits (one for each distinct order-two stabilizer) have identical character (6,2,2,2) but respectively 2 and 0 simultaneously fixed points. Simple ring cycle factors cannot distinguish them.

For actual two-branch tetrahedral alphabets, however, the joint fixed count is recoverable: distinct branch types give P=0 and thus no common fixed point; identical types give exactly f=sqrt(J) common fixed points (the repeated child itself must be mirror-fixed). Knowing this count along with the three nonidentity fixed counts determines the number of every stabilizer orbit type by subtraction. Thus the three-register compression even determines the complete local Klein action up to equivalence in the actual two-branch model. More complicated port groups may require additional marks; treating their character as a full isomorphism invariant would be wrong.

## 5. Exact independent replay

Encode the two 8-symbol site alphabets by an integer i in [0,8).
Template I: i=2a+b, a in [0,4), b a parent bit. Mirror fixes branch a=0,1 and exchanges 2,3, and flips b.
Template II: i has two branch bits and the parent bit; mirror flips all three. In both cases s flips the parent bit only.

```js
const alph=[
 {name:"I",A:8,s:i=>i^1,m:i=>{let a=i>>1,b=(i&1)^1;return 2*(a<2?a:a^1)+b}},
 {name:"II",A:8,s:i=>i^1,m:i=>i^7}
];
function gcd(a,b){while(b)[a,b]=[b,a%b];return a}
function formula(a,n){
 const fix=f=>Array.from({length:a.A},(_,i)=>i).filter(i=>f(i)===i).length;
 let A=a.A,P=fix(a.s),F=fix(a.m),J=fix(i=>a.s(a.m(i))),tot=0,mir=0;
 for(let k=0;k<n;k++){
  let d=gcd(n,k),l=n/d,f=n%2?1:k%2?0:2;
  tot+=A**d+P**f*A**((n-f)/2);
  mir+=(l%2?F:A)**d+J**f*A**((n-f)/2);
 }
 return [tot/(2*n),mir/(2*n)]
}
function brute(a,n){
 let B=0,F=0,N=a.A**n;
 const marked=new Uint8Array(N),enc=v=>v.reduce((r,z)=>r*a.A+z,0);
 for(let i=0;i<N;i++){if(marked[i])continue;let v=[],j=i;
  for(let k=0;k<n;k++){v.push(j%a.A);j=Math.floor(j/a.A)}v.reverse();
  let O=new Set();for(let k=0;k<n;k++){
    O.add(enc(Array.from({length:n},(_,h)=>v[(h+k)%n])));
    O.add(enc(Array.from({length:n},(_,h)=>a.s(v[(k-h+n)%n]))));
  }
  for(let w of O)marked[w]=1;B++;if(O.has(enc(v.map(a.m))))F++;
 }
 return [B,F]
}
for(let a of alph)for(let n=3;n<=6;n++)
 if(String(formula(a,n))!==String(brute(a,n)))throw Error("ring");
```
All 8 direct comparisons, covering 599,040 labeled symbol arrays, passed.

Archive lenses: [coarse flip-graph channel capacity](https://github.com/eliottcassidy2000/math/commit/7c09a0c14139985b3d498ed3739a483b483e32c6) motivates retaining the physical fiber; [signed Paley reflection](https://github.com/eliottcassidy2000/math/commit/835660e09143bb4acfbc1508ba3dc95e39dff002) distinguishes plain reflection from a sign-twisted one; [metagraph invariant adjacency](https://github.com/eliottcassidy2000/math/commit/42bb46635330c2340d72cf7c815b5e9fe3387fc0) asks exactly which class totals survive moves. These are source-backed motivations, not claims that the ring is a tournament. The [all-level Weyl marker](https://github.com/eliottcassidy2000/each-problem/commit/6b3e80819eacb31d9b7718f71cdce94de2308507) is a parallel example where named joint symmetry survives composition.
