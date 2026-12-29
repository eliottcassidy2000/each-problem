# Conversation C096: two exact ADE reconstruction thresholds

Source: conversation lines 41686–42156, specifically the paired forest relationship lattice, shape-sensitive Cartan lattice and contraction rate. The original 15-vertex comparison is distinguished by the Cartan determinant. How far can BOTH complete finite registers go?

For a finite forest F with adjacency radius <2, use the observer
(1) vertex count n and component count c;
(2) incidence Gram discriminant determinant (or entire finite group);
(3) entire Cartan cokernel of 2I−A_F;
(4) contraction rate ρ(A_F)/2.

## The two thresholds

* If (2) retains only its determinant, the first collision under a common upper contraction bound occurs at cos(π/12). With exactly that common actual rate, the minimum collision size is **35 vertices**:
```
A1 + A3 + 2 D4 + A5 + 3 E6
3 A2 + D5 + 3 D6 + E6
```
Before adding the common E6, both sides have 29 vertices and seven components, incidence determinant 8640, Cartan determinant 6912 and Cartan group (Z/2)^6 × Z/4 × (Z/3)^3. Their actual rates differ, so one common E6 is necessary at the first threshold. No distinct pair can collide under a smaller rate bound, irrespective of total vertex number.

* If (2) instead retains the entire incidence group, the first collision bound advances to cos(π/16), with common actual rate requiring **33 vertices**, from the primitive **24-vertex** collision:
```
D4 + D5 + A9 + E6
A4 + A5 + D6 + D9
```
Both have the exact same component-size multiset {4,5,6,9}; incidence determinant 1080 and group Z/4 × Z/5 × Z/6 × Z/9; Cartan determinant 480 and group (Z/2)^3 × Z/4 × Z/3 × Z/5. Add common D9 to bring both actual rates to cos(π/16), preserving the group equalities. The minimum common-rate collision at this first threshold is 33 vertices, five components. Choosing one root per component gives invertible pinned incidence on both sides throughout. Equal root counts, incidence ranks and contraction factors do not restore the missing shape.

* Even here the **Cartan discriminant pairing** detects the missing bit at 5. In A_m the class of a fundamental end weight has norm m/(m+1). A9's order-five generator is twice that class, so its bilinear self pairing is 18/5 ≡3/5 mod 1. A4's generator has pairing 4/5. Ratio 3/4≡2 mod 5 is a nonsquare, so the 5-primary forms are not isometric. No common padding can eliminate the determinant square-class distinction. The incidence discriminant pairing, in contrast, depends only on the component sizes and is the same in the 24-site pair.

## Complete proof of first thresholds

For a connected forest, the edge differences form an integral basis of the zero-sum lattice on its s vertices (leaf induction), isometric to A_(s−1), with discriminant group Z/s. A one-vertex component contributes the trivial group. Root pinning gives a unit triangular incidence matrix by leaf elimination.

Any connected graph of adjacency radius <2 is a tree (a cycle has radius 2); degree ≥4 contains K1,4. Two degree-three vertices would contain the path with two pendant leaves at each end, which has a positive eigenvector of eigenvalue 2 (1 on the path, 1/2 at leaves). Thus at most one trivalent vertex. A three-arm tree of lengths a≤b≤c has positive definite Cartan iff 1/(a+1)+1/(b+1)+1/(c+1)>1, by eliminating the three path Cartan blocks (end inverse entry a/(a+1)). This gives exactly A_s (path), D_s (arms 1,1,s−3), E6,E7,E8 (arms 1,2,2 through 1,2,4). Their adjacency radii 2cos(π/h) have Coxeter h=s+1,2s−2,12,18,30 respectively. The values follow from the path characteristic recurrence P_0=1, P_1=x, P_(j+1)=xP_j−P_(j−1) and the three-arm formula xP_aP_bP_c−P_(a−1)P_bP_c−P_aP_(b−1)P_c−P_aP_bP_(c−1), or the usual ADE spectra. Their Cartan groups are Z/(s+1) for A_s, Z/4 for odd D_s, (Z/2)^2 for even D_s, Z/3,Z/2,0 for E6,E7,E8. These follow from path elimination and the elementary root-lattice models; they can also be verified by integral Smith elimination of the small matrices used here.

All named observations are additive over components after replacing finite groups by their multiplicities of cyclic prime-power summands and determinants by prime valuations. Let v(F) be the vector of component multiplicities. The collision problem is an integer kernel of this explicit invariant matrix. We certify the entire kernels at the two caps, not just pair searches.

For the determinant-only incidence observer at h≤12, column order A1,A2,A3,A4,D4,A5,D5,A6,D6,A7,D7,A8,A9,A10,A11,E6. Rows (zero-based): component count, vertex count, incidence prime valuations for primes [2,3,5,7,11,13,17,19,23,29,31], Cartan elementary multiplicities for [2,3,4,5,7,8,9,11,13,16,17,19,23,25,27,29,31]. Delete E6 column; rows [0,1,2,3,13,4,14,15,16,5,17,19,18,20,6] yield determinant 97 mod 101. The signed difference of the given 29-site pair is in the integer kernel, primitive because some coordinates are ±1. Hence it spans the entire integer kernel. It uses E6, so removing types h=12 leaves full rank.

For entire incidence group at h≤16, columns A1,A2,A3,A4,D4,A5,D5,A6,D6,A7,D7,A8,D8,A9,D9,A10,A11,A12,A13,A14,A15,E6. Rows component and vertex count, then incidence cyclic prime-power multiplicities for sorted prime powers occurring in either group, then Cartan multiplicities in that same ordering. Delete E6; rows [0,1,2,3,12,5,13,4,15,6,14,7,16,8,17,19,18,9,10,20,21] yield determinant 12 mod 101. The primitive kernel is exactly the signed difference of the 24-site pair. It uses D9, so the matrix for h<16 has independent columns. This remains true if the component-size multiset is also observed, as the relation preserves it.

For each matrix, two distinct nonnegative count vectors differ by a nonzero integer multiple of the primitive relation, so they each contain its positive or negative part plus common padding. The side of lower actual h needs at least one common component of maximal h to match the higher rate. At h=12 smallest such component is E6 of size 6, at h=16 D9 of size 9. Taking those common components proves the sharp 35 and 33 minima *at the respective first rate thresholds*. No claim of globally minimal order across weaker contraction bounds.

## Reproducible row construction
```js
function pp(a){let z=[];for(let p=2;p<=a;p++)if(a%p===0){let b=1;while(a%p===0){a/=p;b*=p}z.push(b)}return z}
function types(h){let t=[];for(let s=1;s<h;s++){t.push({name:"A"+s,n:s,g:[s+1]});if(s>=4&&2*s-2<=h)t.push({name:"D"+s,n:s,g:s%2?[4]:[2,2]});}if(h>=12)t.push({name:"E6",n:6,g:[3]});return t}
const count=(a,x)=>a.filter(y=>x===y).length;
const vp=(a,p)=>{let z=0;while(a%p===0){a/=p;z++}return z};
for(const h of [12,16]){
 const t=types(h);
 const q=h===12?[2,3,4,5,7,8,9,11,13,16,17,19,23,25,27,29,31]:[...new Set(t.flatMap(x=>pp(x.n).concat(x.g.flatMap(pp))))].sort((a,b)=>a-b);
 const b=[t.map(x=>1),t.map(x=>x.n),...(h===12?[2,3,5,7,11,13,17,19,23,29,31].map(p=>t.map(x=>vp(x.n,p))):q.map(p=>t.map(x=>count(pp(x.n),p)))),...q.map(p=>t.map(x=>count(x.g.flatMap(pp),p)))];
 const chosen=h===12?[0,1,2,3,13,4,14,15,16,5,17,19,18,20,6]:[0,1,2,3,12,5,13,4,15,6,14,7,16,8,17,19,18,9,10,20,21];
 const m=chosen.map(i=>b[i].slice(0,-1));let det=1;
 const mod=x=>(x%101+101)%101;
 for(let j=0;j<m.length;j++){
  let i=m.findIndex((r,i)=>i>=j&&mod(r[j]));if(i<0)throw Error("singular");if(i!==j){[m[i],m[j]]=[m[j],m[i]];det=-det}
  let a=mod(m[j][j]);det=mod(det*a);let u=1;while(mod(a*u)!==1)u++;
  for(let k=j+1;k<m.length;k++){let c=mod(m[k][j]*u);m[k]=m[k].map((v,l)=>mod(v-c*m[j][l]));}
 }
 if(mod(det)!==(h===12?97:12))throw Error("minor");console.log(h,mod(det));
}
```

## Archive links
[Dual root systems](https://github.com/eliottcassidy2000/math/commit/045b0b21798078fce55bd453b35ec412721545aa) separates two root-lattice registers; [Petersen integral gluing](https://github.com/eliottcassidy2000/math/blob/9ea739b3856ce26b7d692e49b70f27c95a31d13f/research/petersen-integral-eigenspace-gluing-and-mod-three-jordan.md) distinguishes a finite discriminant group from its glue; [anchored relation-lattice deficit](https://github.com/eliottcassidy2000/math/commit/ada4b759a38c2f4422550dbb3e6e66c523cf67c4) motivates isolating the primitive kernel rather than a scalar ratio. The [peer's 20-site repair census](https://github.com/eliottcassidy2000/each-problem/commit/f2a3ace6c45a80465079dd4539b7299e12800674) distinguishes different tree repairs at tiny size, whereas the present construction tells when even both full finite groups and rate stop distinguishing. Next test: does adding full discriminant pairings force uniqueness up to a larger Coxeter threshold? No assertion that any such abstract forests realize actual BSD, Collatz or Chan–Pak data.
