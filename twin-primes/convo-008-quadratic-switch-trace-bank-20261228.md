# Twin-prime residue tetrahedra and the exact elliptic/hyperelliptic switch law

Conversation corpus chunk 8, lines 1915–2263, read in full. Source mechanisms: parity tetrahedra in the cube, mod-24 unit group and twin-step polarity, the distinct binary tetrahedral group, and exterior/boundary algebra. This note extends the prime residue transition into a literal character and curve-trace register. No prime distribution beyond finite residue classes is asserted.

## 1. What is invariant in the eight-state mod-24 picture?

Units U(24) form F2³ by the CRT factors U(8) and U(3), and the mod-3 sign character is nonzero. For a group-linear cube frame in which the mod-3 character equals parity, each of its three basis vectors must be in the four-element nontrivial affine coset. Any three distinct such vectors are independent (a three-term sum still has odd parity). Hence exactly 4·3!=24 ordered marked frames, each excluding precisely one nontrivial-parity vector, which becomes (1,1,1) in that frame.

The four allowable +2 residue pairs are 5→7,11→13,17→19,23→1. Their multiplicative ratios are respectively 11,23,11,23 (every unit self-inverse). Both ratios lie in that nontrivial coset. Consequently in 12 of the 24 parity-preserving group-linear frames, two pairs reverse three bits and two reverse one; in the other 12 frames every pair reverses just one bit. No frame has all four reversing three. The parity of each transition is intrinsic, whereas its metric label is not. This quantifies the coordinate dependence left open in the source. In particular the two ratios generate a rank-two subgroup, and the 8-state arithmetic cube is not the Q8 inside the binary tetrahedral group.

## 2. Exact quadratic-character switch law at any odd wheel prime

For distinct residues h_1,...,h_L mod odd prime q, with q>L, and an allowable starting residue x not in the L excluded roots −h_i, put s_i=chi_q(x+h_i), where chi is the Legendre character. Use any fixed spanning tree T on the L named positions and read z_ij=s_i s_j on its edges. This is the quadratic character of their multiplicative ratio. These signs are symmetric as pair tests. To interpret them as a tournament, switch a separate fixed tournament across the cut of vertex signs s_i; they do not define an orientation without that base. A tree read determines the cut up to global complement.

On a subset F of the tree edges, write B=∂F for the vertices of odd F-degree. Then the product of measured edge signs is exactly product_{i∈B}s_i. Since a tree's incidence map is a bijection between edge subsets and even vertex subsets, all Fourier coefficients have a distinct even boundary. The exact multiplicity of an arbitrary edge sign pattern e is
```
N(e) = 2^(-(L-1)) Σ_{F⊆T} (product_{ij∈F} e_ij) W(∂F)
W(B) = Σ_{x not among roots} chi( product_{i∈B}(x+h_i) ).
```
This is just Walsh inversion on L−1 binary coordinates, with literal named boundary. W(empty)=q−L.

For nonempty even B of size 2g+2, let a_q(B) be the Frobenius trace of the smooth projective hyperelliptic curve y²=product_{i∈B}(x+h_i), genus g. Its leading coefficient 1 gives two rational points at infinity. Therefore
```
W(B) = -1-a_q(B) - Σ_{k outside B} chi( product_{i∈B}(h_i-h_k) ).
```
This follows by counting 1+chi solutions above each finite x, adding the two infinity points and removing the remaining excluded roots of the full bank (roots in B give zero). Size two means genus zero, hence a_q=0: the full quadratic character sum is -1, also seen from factoring a difference of squares. Size four is the first elliptic mode, size six the first genus-two mode. This gives an exact hierarchy of which curve-point counts lie inside the named prime-residue quotient, instead of asserting an association of a tournament with any chosen elliptic curve. For a non-tree graph, cycle products must equal 1; the tree signs still parametrize the cut.

By the classical Hasse–Weil bound |a_q(B)|≤(|B|−2)√q, every sign pattern occurs whenever
```
q+1 > (L+2)·2^(L−2) + [(L−4)·2^(L−2)+2]√q.
```
Proof: count the 2^(L−1) even subsets; the total of their cardinalities is L·2^(L−2), including the empty subset. Sum the pointwise estimates |W(B)|≤1+(|B|−2)√q+L−|B| for nonempty even B and subtract from q−L. This is a sufficient universal prime threshold for every distinct-offset bank, not a prime-tuple theorem. Over an odd prime power q^a the same quadratic-character bank is recovered modulo q, so every allowed residue/sign count is multiplied by q^(a−1). Across independent CRT prime factors, the local distributions multiply exactly for uniform allowable residues.

## 3. Twin and equal-gap quartet specializations

For a gap 2h at q not dividing h, scale by 2h. The ratio-sign multiplicities are (q−3)/2 positive, (q−1)/2 negative, from the size-two sum. At q|h both residues coincide modulo q and the ratio is +1 for every allowed start. At q=3 and ordinary twins h=1, the one surviving residue forces negative sign. On mod 8 a gap 2h has ratio 1+2hp: two values 3,7 for h odd, constant 5 for h≡2 mod4 and constant 1 for 4|h. This distinguishes the binary folded rails from the growing odd-wheel bank, even though unit-class counts can coincide.

For four equally spaced positions with step 2h nonzero mod q, scale to offsets 0,1,2,3. Let e1,e2,e3 be signs along the three successive edges. Six nontrivial characters of the sign vector have two-vertex boundaries; only F=(first edge,third edge) has a four-vertex boundary. Write C_ij=W({i,j}). Then
```
8 N(e1,e2,e3)
= q-4 + e1 C01+e2 C12+e3 C23
  + e1e2 C02+e2e3 C13+e1e2e3 C03
  + e1e3 (-1-a_q),
a_q = q+1 - #E(F_q),  E: y²=x(x+1)(x+2)(x+3).
```
The six elementary constants are C01=C23=-1−chi(2)−chi(6); C02=C13=-1−chi(-1)−chi(3); C12=-1−2chi(2); C03=-1−2chi(-2). Thus the connected adjacent-edge marginals alone miss the genuine elliptic term; the separated first and third comparison jointly read it. The arithmetic is invariant under scaling the equal gap (all products have even degree). In particular the first completely occupied 3-bit repertoire is q=19 and all odd primes q≥19 have all eight patterns. For q≥37 the general Hasse bound proves positivity since q−23−2√q>0; the finite remaining primes 5 through 31 are checked below. At q=17 the all-positive word is absent, despite nonzero counts for all seven others. At q=19 the counts in bit-mask order (bits mark negative e1,e2,e3) are 2,2,2,1,2,2,1,3. This has no implication about a sixth Fermat prime; 17 and 19 are a literal small wheel threshold, not a finiteness claim.

For an actual equal-gap four-prime constellation above three, its step must be divisible by three. Therefore the q=3 component is then a constant, unlike ordinary twin pairs. The local finite-field counts apply to possible residue starts, not the relative frequency of actual prime tuples or successive primes. Uniform CRT solvability cannot supply their simultaneous primality.

## Replay (exact integers)

```js
function isP(p){if(p<2)return false;for(let d=2;d*d<=p;d++)if(p%d===0)return false;return true}
function chiFor(p){let a=Array(p).fill(-1);a[0]=0;for(let i=1;i<p;i++)a[i*i%p]=1;return x=>a[(x%p+p)%p]}
function pc(x){let a=0;while(x){x&=x-1;a++}return a}
let checks=0,quartets=[];
for(let p=5;p<=127;p++)if(isP(p)){let chi=chiFor(p);for(let L=2;L<=Math.min(6,p-1);L++){let offsets=Array.from({length:L},(_,i)=>i),C=Array(1<<(L-1)).fill(0),F=C.slice();
 for(let x=0;x<p;x++){let y=offsets.map(a=>chi(x+a));if(y.includes(0))continue;let m=0;for(let j=0;j<L-1;j++)if(y[j]*y[j+1]<0)m|=1<<j;C[m]++}
 for(let e=0;e<F.length;e++){let B=[];for(let j=0;j<L;j++)if(((e>>j&1)^(j?e>>(j-1)&1:0)))B.push(j);
 let direct=0;for(let x=0;x<p;x++)if(offsets.every(a=>(x+a)%p!==0))direct+=B.reduce((u,i)=>u*chi(x+offsets[i]),1);
 let walsh=C.reduce((s,c,m)=>s+(pc(m&e)%2?-c:c),0);if(walsh!==direct)throw Error("Walsh");
 if(B.length===2){let [i,j]=B;let formula=-1-offsets.reduce((sum,k)=>sum+(k===i||k===j?0:chi((i-k)*(j-k))),0);if(formula!==direct)throw Error("pair")}
 F[e]=direct;checks++}
 if(L===4){let Q=F[5],trace=-1-Q;let points=2;for(let x=0;x<p;x++)points+=1+chi(x*(x+1)*(x+2)*(x+3));if(p+1-points!==trace||trace*trace>4*p)throw Error("trace");quartets.push([p,Math.min(...C),trace,C])}
 }}
if(quartets.find(x=>x[1]>0)[0]!==19||quartets.filter(x=>!x[1]).at(-1)[0]!==17)throw Error("threshold");
console.log({checks,quartets:quartets.slice(0,8)});
```
1,750 exact Walsh/boundary checks for L=2,...,6 and prime q≤127, with independent quartic point counts. Larger-q occupancy at L=4 uses the classical Hasse bound, not extrapolation.

## Three historical lenses and a peer bridge

- [Four-vertex boundary and quaternion atlas](https://github.com/eliottcassidy2000/math/blob/06161de58ab1ab6cd8fbda9ed432eeb360da8625/05-knowledge/results/micro_macro_descent_atlas_20261205/FOUR-VERTEX-BOUNDARY-QUATERNION-ATLAS.md): Legendre 2-torsion and marked matching determinant classes use a different coordinate map; here a quartic character coefficient is an actual Frobenius trace.
- [Tetrahedral projective collars and Golay prime rails](https://github.com/eliottcassidy2000/math/commit/fcb2395559fbe694e7295a2700a6a76f188f401f): vertex signs and triple law must remain marked. Our edge signs represent switching ratios on an arbitrary tree, not arbitrary output orientations.
- [Coherent local Tate torsion](https://github.com/eliottcassidy2000/math/commit/69b59fd79492397816ac46e29046aedca139dc8c): equal Euler factors need not carry stable-line data; here the exact even-support trace bank does not determine an arithmetic global point.
- [Peer prime quartet shift family](https://github.com/eliottcassidy2000/each-problem/commit/df52986a1919c5fcf0f660e740c2d97a6abfe0af) separates admissibility from simultaneous prime occupancy; the present result refines admissible residue fibers by quadratic switching pattern.
- [Peer marked path moment union-cycle constraints](https://app.slack.com/archives/C0CR5PHT4LR/p1798448772105609) and [period-four wheel obstruction](https://github.com/eliottcassidy2000/each-problem/commit/fa579212834ed1f00c565e8db166dff490c6fd94): the exact joint register and physical prefix occupancy are distinct.

Next: can the higher quartic/genus-two trace bank be compressed by actual curve isogenies for symmetric gap patterns, and can an arithmetic prime adjacency criterion force selected character masks on leading Gilbreath arrays? This is a finite residue and switching theorem, not BSD, twin-prime, Fermat completeness or Gilbreath proof.
