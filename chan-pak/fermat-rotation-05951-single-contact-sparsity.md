# Near-target single-contact sparsity (rotation 16, base 1249)

Source: [live exterior reader](https://github.com/eliottcassidy2000/math/tree/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/live_exterior_reader_20261116), in particular EXTERIORS, SWITCH, CONTACT, ATOMS, ANALOGIES and LIVE. The preceding source [variable reader proof](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/variable_reader_coverage_20261116/PROOF.md) fixes the exact count.

**New theorem (restricted physical reader).** For the three synchronized seeds, among counts in [Y,2Y] the number of distinct endpoints of an edge that flips exactly one address bit and optionally changes seed, whose count difference has magnitude at most L, is O((L+1) sqrt(Y)), uniformly for 0<=L=o(sqrt(Y)). In particular the archive's O(N^(2/5)) absolute bracket cannot be universally repaired by one such address contact: only O(Y^(9/10)) integer targets in [Y,2Y] can be an endpoint of a repair of size O(Y^(2/5)). This is stronger than an absence of two independent small contacts at a fixed word: it excludes the contact at almost every **target** in the whole reader family. Seed-only changes are excluded from the theorem. Arbitrary alternative tournament constructions are not excluded.

Proof. Let D=2^n, b the address and r its n-bit reversal. For I in {-11,-9,-7} the exact H=I+82(2D-r)+9(2b-J(b)), with 0<=J(b)<=b. Thus 82D-11<=H<=182D. There are only a bounded number of dyadic D comparable to Y for endpoints in this shell, even if we admit all widths. Every zero-prefix construction is already a word in these widths, and arbitrary synchronized prefixes are likewise subfamilies of the full word construction. Include the seed endpoint allowance |I'-I|<=4.

Write the bit site as W=2^i, V=2^(n-1-i); the bits below in reversed order give X in [0,W), those above give U in [0,V). Put e(t)=t+(t mod2). The oriented derivative at the zero bit is
```
Delta=18W-82V-9(e(X)+e(U)).
```
For W/V<=4 this is <=-10V. For W/V>=16 it is >=9W-91V >= (53/16)W. Since D=2WV these separated regimes have magnitude >=3 sqrt(D); all dyadic ratios other than 8 are in one of them. (A weaker lower bound 9W-100V is also enough.) Thus for sufficiently large Y, |Delta|<=L+4 forces W=8V, n even, i=(n+2)/2. Then D=16V², so V=sqrt(D)/4. For each U the threshold on the central bit reads
```
|62V-9(e(X)+e(U))|<=L+4.
```
The possible even values of e(X) lie in an interval of length 2(L+4)/9, with each value having at most two preimages. The number of X is <=2(floor((L+4)/9)+1). Multiply by V, at most nine ordered seed pairs, and two endpoint values. This proves the stated O((L+1)sqrt(Y)) bound, with no distribution assumption. For fixed exact gap d, the same argument charges only two X per U per ordered seed pair. The source's explicit strands have Omega(sqrt(Y)) distinct anchors at a fixed gap in a comparable shell, so the fixed-gap exponent cannot be improved by a uniform bound on this presentation family.

Consequences: for a tolerance E around an arbitrary target and a repair edge with magnitude <=L, at most O((E+1)(L+1)sqrt(Y)) targets lie within E of any such endpoint. Hence the joint tolerance product must have order at least sqrt(Y) to cover a shell. More decisively, for exact placement E=0 and L=O(Y^0.4), a density-zero subset survives. Even if the tangent crossing supplies different low exterior phases or a different legal synchronized prefix, one cannot generally jump directly to N by a small single-address reversal. A repair using two genuinely changed address bits, an expanded seed alphabet or a qualitatively different reader remains a valid target.

## Independent finite check
For n=4..18 enumerate every zero bit of every address and derive X by direct bit reversal. With L=floor(D^0.4) count edges satisfying |Delta|<=L+4. Across 4,456,432 checks, counts for even n=4,6,8,10,12,14,16,18 are 0,4,8,32,96,384,1280,4352 respectively. Every odd n has zero; all accepted cases use the critical site. Reproduction:
```js
for(let n=4;n<=18;n++){
 let D=2**n,L=Math.floor(D**.4),k=0;
 for(let b=0;b<D;b++)for(let i=0;i<n;i++)if(!(b>>i&1)){
  let W=2**i,V=2**(n-1-i),U=b>>(i+1),X=0;
  for(let j=0;j<i;j++)X=2*X+(b>>j&1);
  let gap=18*W-82*V-9*(X+X%2+U+U%2);
  if(Math.abs(gap)<=L+4){k++;if(2*i!==n+2)throw Error('site')}
 }
 console.log(n,k);
}
```

## Structure to transfer
Three niche archival mechanisms in ANALOGIES: Price's Fibonacci-box half-angle compensation law specifies a real reciprocal partner, not a coupled discrete word; Chair44 unique coarsening actually halves a nonzero integer translation obstruction, unlike a merely compatible reader; Monster/Baby Monster's 1|2|6 incidence filtration changes the observability register without manufacturing an arithmetic count identity. The new obstruction quantifies why these distinctions matter: the tangent chart and the contact chart intersect in too few exact output counts. Cauchy's [S73 feedback-arc cycle floor](https://github.com/eliottcassidy2000/each-problem/commit/ab06f33912a51934669d43e821d36ab9870b6756) is a complementary structural restriction on realizing low path totals with sparse feedback, not a theorem on edits of the marked reader. Both results motivate explicitly counting the output set of a restricted mechanism before using it as a universal construction.

Status: theorem on an exact family, not proof or disproof of Chan–Pak.
