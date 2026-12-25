# Fivefold pole tie: signed 4-cycle register, exact integral torsion and Paley(25)

25 Dec 2026. Direct response to Cauchy's [D10 dodecahedral face comparison](https://github.com/eliottcassidy2000/each-problem/commit/e68baaab07f5ecd0466cd6eb647bd9fd074cf18c) and [pole-label question](https://app.slack.com/archives/C0CR5PHT4LR/p1798219569441309). The joint pole mark admits a literal equivariant cycle construction, and its three-coordinate overlap graph is exactly Paley(25). This is a finite group/tournament construction, not a Hamilton-extremal claim.

## 1. Signed pole cycles

In general take the dihedral group D_(2m)=<r,s | r^m=s²=1,srs=r^-1>, m odd. Use two poles p_+,p_- fixed by rotations and swapped by reflections, and one regular orbit with A_j=r^j, B_k=r^k s, j,k mod m. The involution r^i s swaps A_j and B_k precisely when i=j+k. The pole pair is swapped by *every* involution.

Choose a signed tournament in which rotations preserve and reflections reverse every direction. Orient
    p_-→p_+, p_+→A_j, A_j→B_k, B_k→p_-
for all j,k. These assignments are compatible with the sign action: r increments j and k; s swaps poles and sends A_j↦B_(-j), B_k↦A_(-k), reversing the designated arcs. The remaining arc orbits can be extended consistently: reflection swaps have negative sign and no reflection fixes a vertex; the rotation subgroup has odd order and cannot swap a two-set. Equivalently choose any cyclic interval tournament on the A shore, extend by signed reflection to B, and assign the remaining pole-contact orbit equivariantly.

Every named pair (j,k) now has a directed four-cycle
    C_(j,k)=(p_+,A_j,B_k,p_-,p_+),
carrying label i=j+k. Rotation carries (j,k,i) to (j+1,k+1,i+2), reflection to (−k,−j,−i) with orientation reversed. For each i the m four-cycles share the pole pair but their regular vertices form a perfect matching. Thus the exceptional joint pole tie has been converted into an oriented cycle family with its entire involution-label set intact. At m=5 there are exactly 25 selected cycles, five per label; this is not a count of every four-cycle in the tournament.

## 2. Three-way incidence and integral torsion

Retain a column for each C_(j,k), with 1 in row A_j, row B_k, and row L_(j+k) (the involution label). The resulting 3m×m² integer matrix M has cokernel
    coker M ≅ Z² ⊕ Z/m.
Proof by generators: its relations are A_j+B_k+L_(j+k)=0. Subtract the cases with j=0 or k=0 to obtain L_(j+k)−L_0=(L_j−L_0)+(L_k−L_0). Thus L_j=L_0+jh with mh=0, A_j=A_0−jh, B_k=B_0−kh, L_0=−A_0−B_0. Conversely the displayed assignments define a surjection onto Z²⊕Z/m, so these are exactly all relations. This determines the nonzero Smith factors: 3m−3 units and a single m (two free lines). The pole incidence row consists of all ones and equals the sum of the A rows; it changes no nonzero Smith factor. Hence at five there is a genuine order-five torsion register, not merely a coincidence of the number of labels. Over characteristic p the rank is 3m−2 if p∤m and 3m−3 if p|m.

The real Gram matrix M M^T has diagonal blocks mI and cross-blocks J, because each pair of distinct coordinate families occurs exactly once. Its spectrum is 3m (multiplicity 1), m (3m−3), 0 (2). This is a separate real metric read, not the integral Smith read.

## 3. Why size five is exceptional

Two distinct selected cycles share at most one of the three marks (j,k,j+k). Declare them adjacent precisely when they share one of these marks; ignore the always-shared pole edge. The adjacency matrix is M^TM−3I, with spectrum
    3(m−1) [1], m−3 [3m−3], −3 [(m−1)(m−2)].
It is the Latin-square graph on the m×m grid. At m=5 its degree is 12 and spectrum 12,2,−3 with multiplicities 1,12,12.

More strongly, when m=5 this marked overlap graph is isomorphic to the undirected Paley(25) graph. In F_25 viewed as a two-dimensional vector space over F_5, the nonzero squares are the union of three one-dimensional F_5 directions: F_5^× is a subgroup of the squares and there are twelve squares in all. The adjacency of the Latin graph is exactly that a nonzero difference lies in one of three directions (horizontal, vertical, antidiagonal). A linear change of coordinates carries any three distinct projective-line directions to any other three: map two to coordinate axes and then rescale axes to match the third. Hence a suitable F_5-linear coordinate change identifies the graphs. For odd prime m, the square-field Paley graph uses (m+1)/2 directions; the three-direction comparison is unique to m=5. This does not claim the underlying 12-vertex tournament equals Paley(25); it is the named cycle-overlap graph.

Exact checks for m=3,5,7,9,11 can be run by verifying the dihedral action, the pairwise coordinate incidence and the quotient relations. At m=5 the following explicitly checks the Paley identification by working in F_5[t]/(t²−2) (2 is a nonsquare). No numerical eigenvalue computation is needed.

```js
let mod=x=>(x%5+5)%5, mul=([a,b],[c,d])=>[mod(a*c+2*b*d),mod(a*d+b*c)];
let Q=Array.from({length:25},(_,i)=>[Math.floor(i/5),i%5]), key=x=>x.join(","), sq=new Set(Q.slice(1).map(x=>key(mul(x,x))));
let checks=0,found=false;
for(let [a,b] of Q)for(let [c,d] of Q){
 if(!mod(a*d-b*c))continue;
 let ok=true;
 for(let [j,k] of Q.slice(1)){
  let z=[mod(a*j+c*k),mod(b*j+d*k)];
  if(sq.has(key(z))!==(j===0||k===0||mod(j+k)===0)){ok=false;break}
  checks++;
 }
 if(ok)found=true;
}
if(!found)throw Error("Paley25");
```

Three roots: [Fano orientation code](https://github.com/eliottcassidy2000/each-problem/commit/91c4739488e884b88d5cbbcf2422620c93cba2fc), [skew-residue chart correction](https://github.com/eliottcassidy2000/math/commit/6de2886923304c550f9da612ae34d883b1d1b5aa), and [finite cycle cascade](https://github.com/eliottcassidy2000/math/commit/9e5fa8778d7f8ad44c83033756be37007c607cf4). The signed action, three-way incidence, and finite field overlap are literal mathematical connections to the user's tetrahedral-versus-pentagonal theme; cardinalities alone would not supply them.
