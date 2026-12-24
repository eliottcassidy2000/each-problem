# All 49 synchronized digit-power selectors on prescribed progressions (S5987)

Pinned source: [synchronized basin cones](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/decimal_998001_synchronized_basin_cones_20261209/README.md), especially §2, where all 49 exponent pairs were handled but progression selection proved only for (3,3). Neighbors: [proof transfer and facet gluing](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/decimal_998001_proof_transfer_workshop_20261209/README.md) and [digit-power period carry](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/decimal_998001_digit_power_period_carry_20261209/README.md).

**Theorem.** For each e,f in {2,3,4,5,6,7,8}, each pair of positive periodic points R,R' of the respective decimal digit-power maps, and each progression q≡r mod m, the two reciprocal words from 1/998001 and 1/997002999 admit infinitely many common repetition counts q in that progression which attain the prescribed periodic basins after at most three iterations. Append to the second word one of its actual prefixes of 0,3,6 three-digit blocks. The sole necessary condition is R≡r mod3 if e is odd and 3|m. One may additionally prescribe any positive leading decimal block of q. The second word's third iterate is a cyclic successor of R'; the first word's is a cyclic successor of R. This strengthens the archived mixed-exponent result and the cube-only progression result simultaneously.

## Three-register lattice, not separate pair moments

Write F_j(n)=sum of jth powers of decimal digits, A_j=300 sum_{d=0}^9 d^j, S_e=A_e−2·9^e−8^e, T_f=998 A_f+1. By the archived exact period theorem the respective first iterates are S_e q and T_f q+w, where w is 0,1, or 2+3^f+6^f (the actual prefixes). Use these guards only if f is odd; they give all residues mod3. For each physical insert u form V(u)=(F_e(S_e u),F_f(T_f u),u mod9) in Z²×Z/9. All odd-power reads are congruent to their argument mod3 and S_e,T_f≡1 mod3 for odd exponents. Thus the response lattice is contained in the simultaneous conditions x≡z mod3 if e odd, y≡z mod3 if f odd.

**Exact augmented index:** the integer columns (F_e(S_e u),F_f(T_f u),u), for u=1,...,6, together with (0,0,9), generate precisely the lift of this compatible subgroup. The gcd of full 3×3 minors is 3^(e mod2+f mod2) in each of the 49 cases. This is an exact finite determinant certificate, independently replayed below. Only six physical blocks are required for the modular compatibility bank, not the prior enormous (3,3) neutral trade. The three-coordinate constraint is essential; the unmarked two-coordinate lattice does not ensure the chosen residue of q.

The following table gives (smallest u cutoff for the lattice; low-slope insert, high-slope insert) for each pair. The extreme inserts have rational slopes with ratio strictly greater than 10, verified by cross-product. The smallest ratio is 564/49≈11.51 at (2,2) (the replay prints the exact cross-products).

| e\\f | 2 | 3 | 4 | 5 | 6 | 7 | 8 |
|---|---|---|---|---|---|---|---|
| 2 | 3; 204,588 | 3; 233,588 | 4; 116,588 | 5; 642,588 | 5; 346,296 | 4; 552,391 | 4; 513,588 |
| 3 | 3; 143,217 | 4; 33,187 | 4; 16,217 | 5; 64,217 | 5; 106,217 | 3; 423,4 | 3; 513,38 |
| 4 | 4; 156,531 | 3; 513,742 | 3; 305,742 | 5; 12,531 | 5; 346,921 | 3; 423,742 | 3; 513,97 |
| 5 | 4; 235,86 | 3; 223,56 | 3; 72,86 | 5; 31,56 | 5; 523,56 | 3; 552,56 | 3; 513,281 |
| 6 | 4; 122,138 | 4; 513,138 | 3; 116,138 | 5; 31,138 | 5; 346,138 | 4; 552,138 | 3; 513,138 |
| 7 | 5; 353,171 | 5; 4,171 | 3; 663,171 | 5; 402,171 | 5; 346,171 | 3; 621,171 | 3; 12,42 |
| 8 | 6; 143,996 | 6; 4,155 | 6; 752,25 | 6; 12,25 | 6; 346,996 | 6; 423,25 | 6; 12,25 |

## Constructive gluing

The two extreme lifted vectors generate a finite-index subgroup of the compatible group G in Z²×Z/9 (independence of projections makes quotient finite). In that finite quotient the nonnegative words in the at-most-six chart inserts cover all cosets: the generators generate the group, and a negative coefficient can be replaced by an appropriate nonnegative one using its finite order. Fix one such word per coset. Their projected offsets are bounded. Therefore each compatible triple with projection sufficiently deep in a strictly smaller cone between the extreme rays is a nonnegative combination of these representatives and the extreme vectors. This is an exact saturation statement even when the two target moments and the position mark must be solved together. Reserve any fixed finite number of u=1 inserts by subtracting their joint vector before this argument.

Factor m into m_s containing only primes 2,5 and m_c coprime to ten. Fix low decimal suffix q0≡r mod m_s; choose a mod9 compatible with r mod gcd(m_c,9), and if e odd with R mod3. Such a exists exactly under the theorem's necessary condition. If f odd use a guard with w≡R'−a mod3; otherwise w=0. Keep every insert product high enough not to overlap S_e q0 or T_f q0+w. If a prescribed leading block is wanted, include its fixed response and residue in the offsets; put it above all the others at a position 10^j≡1 mod m_c (and j positive). The desired second iterates are X=10^i R and Y=10^j R'. Choose i−j so Y/X lies strictly between the extreme slope rays, possible because their ratio exceeds 10. Increase both exponents until the offset- and reserve-subtracted projections lie deep enough. Their residues mod3 are unchanged. Subtract low-suffix contributions (F_e(S_e q0),F_f(T_f q0+w),q0 mod9), any leading insert and the reserved inserts from (X,Y,a); the resulting triple is compatible by construction. Invoke the saturation construction.

Initially place all high insert blocks at disjoint, arbitrarily separated decimal positions with powers of ten ≡1 mod m_c. Long enough spacing guarantees *both* products are concatenations without carry, so both digit-power sums are exactly additive. The resulting count has q≡a mod9 and the installed low suffix. It may have the wrong residue mod m_c, but it differs from r by a multiple of gcd(9,m_c). Reserve m_c copies of u=1. Move t of them to fresh high positions with powers of ten ≡10 mod m_c; each move changes q by 9 mod m_c without changing either moment. Solve 9t≡r−q mod m_c, possible with 0≤t<m_c. This is the full progression repair. m_s is unaffected, so CRT yields q≡r mod m. Leading block remains above the shifts. Increase vacant spacings by multiples of ord_{m_c}(10) to obtain arbitrarily large q, with the same moments. Applying the digit power once more sends X,Y to the successors of R,R'. Conversely when e is odd, F_e(n)≡n mod3 and S_e≡1 imply the necessary residue restriction directly.

The construction provides exact moment values as well, for any compatible pair sufficiently deep in one fixed cone, not merely basin names. No density, small-witness, or arbitrary exponent assertion is made.

## Exact replay

```js
const E=[2,3,4,5,6,7,8];
const A=e=>300n*Array.from({length:10},(_,d)=>BigInt(d)**BigInt(e)).reduce((a,b)=>a+b);
const S=e=>A(e)-2n*9n**BigInt(e)-8n**BigInt(e),T=e=>998n*A(e)+1n;
const F=(n,e)=>[...String(n)].reduce((a,d)=>a+BigInt(d)**BigInt(e),0n);
const gcd=(a,b)=>b?gcd(b,a%b):a<0n?-a:a;
const det=(a,b,c)=>a[0]*(b[1]*c[2]-b[2]*c[1])-a[1]*(b[0]*c[2]-b[2]*c[0])+a[2]*(b[0]*c[1]-b[1]*c[0]);
for(let e of E)for(let f of E){
 let V=[[0n,0n,9n]],g=0n,I=3n**BigInt(e%2+f%2),u,lo,hi,il,ih;
 for(u=1;u<=6;u++){let w=[F(S(e)*BigInt(u),e),F(T(f)*BigInt(u),f),BigInt(u)];
 for(let i=0;i<V.length;i++)for(let j=0;j<i;j++)g=gcd(g,det(V[i],V[j],w));
 V.push(w);if(g===I)break;}
 if(g!==I)throw Error("index");
 for(let z=1;z<=1000;z++){let x=F(S(e)*BigInt(z),e),y=F(T(f)*BigInt(z),f);
 if(!lo||y*lo[0]<x*lo[1]){lo=[x,y];il=z}
 if(!hi||y*hi[0]>x*hi[1]){hi=[x,y];ih=z}}
 if(hi[1]*lo[0]<=10n*hi[0]*lo[1])throw Error("cone");
 console.log(e,f,u,il,ih,String(hi[1]*lo[0]),String(hi[0]*lo[1]));
}
```

## Transfer dictionary

Kaczynski's recent S92 mixed-modulus two-program separation motivated retaining the actual third coordinate, not relying on marginal distribution. Here a single physical u=1 phase swap changes q by nine while keeping both read values fixed. The source's 157328-copy cube trade solved only one pair; finite quotient positivity plus the third register replaces it for all 49 pairs. The older Zeckendorf/Ferrers prime-allocation box similarly puts a bounded coset representative inside a positive cone; the guarded strings allow a physical suffix to remain untouched. The 20–41–42 aliquot comparison and 64-context metagraph distinguish scalar moments from named phase bits; the nine-phase third coordinate is an explicit arithmetic analogue. Like the local Frobenius gluing work, the joint object and its reduction are compatible, but this construction is not a global absolute shtuka.
