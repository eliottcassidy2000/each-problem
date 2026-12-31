# S624 transfer 2027: complete tick-depth inversion and the exact length Smith defect

Actual source: [S624 channel-ledger checkpoint](https://github.com/eliottcassidy2000/math/commit/6a3cf7b07b33cc7bbba2d97375b2cd574f42c641), source script `04-computation/lrc_unit_distance_channel_ledger_s624.py`, HYP-2197, output, and reflection read. Its finite tick predicate at odd C=2n−1 kills witness j when vj≡0,±1 mod C. The AP/Vstar/doubled-AP experiment gives identical depth charts at C27. We identify EXACTLY what that entire chart encodes, and the one lost integral coordinate when row length is not supplied.

## 1. The complete inverse (fixed length)

Let C≥5 odd, any finite row of speeds (residue multiset, including residue zero), length m. For each nonzero j mod C let D_j count speeds killing j. Let u=φ(C)/2. Define unit antipodal class counts a_[v], and gcd-shell counts x_g for each divisor 1<g≤C, with x_C=z the number of zero residues.

For unit j, D_j=z+a_[j^(-1)]. For nonunit j with d=gcd(j,C)>1, put q=C/d (proper divisor q>1). Then D_j=Σ_{q|g}x_g, since ±1 are impossible and zero is equivalent to q|v. Consequently:
- Unit mask depends exactly on its antipodal class; nonunit mask depends exactly on gcd(v,C). The latter is independent of the phase within that shell.
- For two equal depth arrays, write Δz for their zero-count difference. Descending divisor inversion gives Δx_g=μ(C/g)Δz for every proper g>1, and Δa_[v]=−Δz for each unit class.
- Equal row lengths force 0=−(u+μ(C))Δz. Here Σ_{q|C}μ(q)=0 and u≥2, so u+μ(C)>0.

Thus at fixed length, full coordinatewise depth equality is EQUIVALENT to equality of the complete kill-mask multiset, after forgetting unit sign and nonunit gcd-shell internal labels. In particular the equal-depth rows have identical future survival behavior after adjoining ANY further bank of speeds, and their kill-mask incidence matrices agree after permuting existing speed columns. All multi-deletion profiles modulo such relabeling are determined; named physical speed lifts still are not. This is stronger than a mere unmarked depth histogram. C=3 is exceptional: every residue kills both witnesses, so only length is visible and the zero and unit mask coincide.

## 2. Integer Smith tariff and collision law

Compress depth rows to u unit antipodal witnesses and one witness for each proper divisor q>1; compress speed columns to u unit classes, one class for each proper nonunit gcd g>1, and C for zero. Permute unit rows by inversion. Delete the zero column; the matrix A is block diagonal, unit identity and divisor-zeta matrix [q|g] ordered by divisibility, triangular with diagonal1. Hence A is unimodular.

The deleted zero column is all ones; the full rectangular depth matrix is surjective over Z with one primitive kernel vector
```
K_C + SUM_(1<g<C, g|C) μ(C/g) K_g − SUM_(unit antipodal a) K_a = 0.
```
Here K denotes a literal compressed column. Appending the length row of ones gives a square matrix. Replace its zero-speed column by this kernel combination and eliminate the other length entries using the depth rows. Result is diag(I,−(u+μ(C))). Its Smith factors are all 1 except final **u+μ(C)**. In particular C15, C23, C27 have final factors 5,10,9 respectively. This is an actual integral index, analogous to the direction-saturation register on the Moser carrier, not a geometric equivalence.

Given compressed depth D, compute y=A^(-1)D. An integer solution with length m exists iff
```
m ≡ sum(y) mod (u+μ(C)).
```
Then z=(sum(y)−m)/(u+μ(C)); reconstruct all other coordinates from the kernel vector. The compressed solution is unique, and is realizable by a physical residue multiset iff every count including z is nonnegative; internal sign and shell labels need not be unique. For indistinguishable rows of unequal lengths, the positive minimum length gap is u+μ(C), realized by the positive and negative parts of that primitive kernel relation. At C27, a single zero-speed residue has exactly the same depth as the ten-speed bank containing one representative of each of its nine unit antipodal classes and one speed of gcd9. All nonzero row restrictions must be kept separate: if z is forbidden, the depth map alone is already unimodular, without length.

## 3. AP/Vstar exact classification and redundancy

The AP row 1,...,(C−1)/2 contains exactly one of each nonzero antipodal class. Unit witnesses have depth 1. A nonunit j of order q=C/d has depth (d−1)/2, since the AP contains exactly that many multiples of q. Therefore AP-depth-equivalent rows of the same length have z=0, one of every unit antipodal class, and exactly h_g=φ(C/g)/2 speeds of gcd g for each proper g>1.

For unordered antipodal-class multisets the number of distinct rows is
`PRODUCT_(proper g>1) binom(2 h_g−1,h_g)`.
For raw distinct residue subsets the number is
`2^u PRODUCT_(proper g>1) binom(2 h_g,h_g)`.
Repeated residues or different integer lifts are separate physical choices, not additional finite depth types.

In the archived Vstar row the replaced speed is v=(C−3)/2, replaced by 2v=C−3. Since C odd, gcd(v,C)=gcd(2v,C)=gcd(3,C).
- If 3|C, v and 2v are nonunit in the same gcd-shell. Their masks are literally equal, so the entire depth array (not just orbit histogram) equals AP. Doubling AP also preserves depth, as multiplication by 2 permutes unit antipodal classes and every gcd shell.
- If 3∤C and C≥5, both are units in distinct antipodal classes (2≠±1 mod C). The two old inverse witnesses go from depth1 to0 and the two new inverse witnesses from depth1 to2; all else unchanged. Thus there are exactly two survivors. Actual distinct-speed Vstar is valid for C≥7; C5 produces repeated speed2, a residue multiset only.

For any orbit of <2,−1>, gcd is constant. The AP release mass is its size and the redundancy price (source definition, release mass × mean depth) is size × 1 on units and size × (d−1)/2 on nonunits. This explains all C15/21/27 source numbers and shows these prices add to the total number of kill incidences. The actual orbit may split a gcd shell if <2,−1> is not the entire unit group modulo the reduced modulus; the argument does not equate orbit count with divisor count.

## 4. Actual checks and boundary

Exact direct enumeration of every antipodal multiset of length (C−1)/2 for odd C=3,5,...,19 (66,196 rows) compared the depth vector against the literal sorted kill masks. No discrepancy. For C15 the number of antipodal AP-equivalent rows is 3. Independent enumeration of 42,686 rows across C5,7,9,11,15,21,27 and a separate divisor-Smith proof reproduced the classification. Direct relation checked in 9,490 compressed witness rows for all odd C≤301. Verification uses only integer residues:
```js
const gcd=(a,b)=>b?gcd(b,a%b):a;
function mu(n){let s=1;for(let p=2;p*p<=n;p++)if(n%p===0){n/=p;s=-s;if(n%p===0)return 0}return n>1?-s:s}
for(let C=3;C<=301;C+=2){
 let U=Array.from({length:(C-1)/2},(_,i)=>i+1).filter(v=>gcd(v,C)===1);
 let G=Array.from({length:C-2},(_,i)=>i+2).filter(g=>C%g===0);
 let rows=[...U,...G.map(q=>C/q)],cols=[...U,...G,C],rel=[...U.map(()=>-1),...G.map(g=>mu(C/g)),1];
 for(const j of rows)if(cols.reduce((s,v,i)=>s+rel[i]*([0,1,C-1].includes(v*j%C)?1:0),0)!==0)throw Error("depth");
 if(-rel.reduce((s,x)=>s+x,0)!==U.length+mu(C))throw Error("length");
}
```
The same finite depth array does not encode continuous times or distinguish arbitrary physical lifts. In particular it does not solve Lonely Runner. The [earlier exact AP/Vstar safe-set split](https://github.com/eliottcassidy2000/each-problem/commit/6f48440133cd085b260aa4650d470b822b70810f) remains a genuinely different observer.

Three archival lenses: [half-unit inversion chain divisor board](https://github.com/eliottcassidy2000/math/commit/44df9aa1b7fc386b4c1c3da96cb894def8d11d93), [calibrated Paley 27 Smith marks](https://github.com/eliottcassidy2000/math/commit/2b495e4ac3e6a5cadaea6284e6f083b64473b09d), [named residue versus trace-only minimization](https://github.com/eliottcassidy2000/math/commit/06ae8c4a904533803590bd781e0cf10ee53d16f3). Compare Gauss's [nonzero-only blockade](https://github.com/eliottcassidy2000/each-problem/commit/32c7bf6d8e1db32c1b041ed44c02f57004959ec6): the finite observer distinguishes zero-speed residues, and exclusion of the zero column is exactly the condition making the remaining depth chart unimodular. It cannot replace the actual continuous lift analysis.
