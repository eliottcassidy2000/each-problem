# Erdős #142: three-lane independent-lift dimension loses a fixed fraction

Fix an odd seam M and a residue support S⊂[0,M). A lift of S chooses exactly one physical site x+iM for each x∈S, with i∈{0,1,2}; keep only 3-AP-free lifts. Suppose F⊂S carries two different named lift choices at each site, and **every** combination of the two choices on F extends to some kept lift of all of S. Extension may depend on the whole choice. Then
```
|F| ≤ floor(3 r₃(M)/2).
```
This is a bound on binary coordinate independence (multiclass shattering), not a bound on the full count of correlated valid assignments. In particular it applies even if the remaining coordinates are allowed to adapt rather than being held fixed.

For the [all-scale three-lane fold](https://github.com/eliottcassidy2000/each-problem/commit/0c96f4c5a75ca0bee730a11af4659e78771ad677), take any actual maximum parent A⊂[0,N), |A|=R, and its cleaned support on almost every nearby odd seam just below N/3. Since 2r₃(M)≤R, at most 3R/4 sites are independently switchable this way, although the support itself has (1−o(1))R sites. On [relative-stability good shells](https://github.com/eliottcassidy2000/each-problem/blob/79da22e28aff8d69513162c87d147251a088d2b2/erdos-142/mesoscopic-partition-stability-and-oscillatory-control.md), r₃(M)=(1+o(1))R/3, so the dimension cap improves to (1/2+o(1))R without assuming any new signed mean.

## Exact named list obstruction

The only two-choice lists are A={0,1}, B={0,2}, C={1,2}. Consider an ordinary residue progression x,y,z in F, with named middle y. A literal AP results if the selected lane values i,j,k satisfy i+k=2j. If the three lists have a common lane, choosing that lane at all three sites violates independence. Otherwise the lists are all different. Among these orders, if the middle list is A or C it has lane 1 and the other two lists contain the endpoints 0 and 2 in some order, again violating independence. The only possible safe list pattern is thus endpoints A,C with middle B. This implies every ordinary AP in F is rainbow in the three list types. The union of any two types is 3-AP-free and has size ≤r₃(M). Summing the three pairwise inequalities gives 2|F|≤3r₃(M).

Wrapped residue progressions provide a second condition. If an ordered choice of endpoints and center has x+z−2y=cM with c=±1, the forbidden lane difference is t=−c. Listing unordered endpoint types and the center type, the only allowed patterns are
```
t=−1: (AA;B), (BB;A), (BB;B), (BB;C), (CC;A)
t= 0: (AC;B)
t=+1: (AA;C), (BB;A), (BB;B), (BB;C), (CC;B).
```
Each displayed pattern avoids the corresponding lane difference for all choices on those sites. Thus wrapping forces the endpoint lists to coincide, whereas an ordinary AP forces different endpoint lists. For example a full order-three residue coset (when 3 divides M) cannot be in F: its ordinary midpoint forces all three lists different and either wrapped midpoint contradicts that. The table characterizes local feasibility *inside* F; external sites can still block extension to an entire support.

No conclusion is drawn about either signed mean, an entropy bound for all correlated lifts, or the fixed-length asymptotic.

## Archive lenses and replay
- [Rainbow progression-clock leaves](https://github.com/eliottcassidy2000/math/commit/9af02ec8077156eb1944b99daca203e0b9767a4a) inspire retaining a color on every named carry, rather than counting unmarked constraints.
- [Linear switching and shattered forests](https://github.com/eliottcassidy2000/math/commit/a71f5277b2bd7e1090b998e70cd3833fcd1096aa) contrast a linear shattering criterion with this actual-list criterion.
- [Exact three-lane gap-16 join](https://github.com/eliottcassidy2000/math/commit/8da57d03e498f4e3dc12492eb14312f88bfbe8c4) keeps the common middle register, which is precisely where the ordinary and wrapped tests here differ.
- [Marked row-fiber atlas](https://github.com/eliottcassidy2000/abstract-structures/commit/55089ad6e559b50d7e09b1bbc40f3bfdb233d80b) distinguishes coordinate-wise independence from knowing only marginal choices.

```js
const L=[[0,1],[0,2],[1,2]], got=[];
for(const t of [-1,0,1]) {
 const a=[];
 for(let e=0;e<3;e++)for(let m=0;m<3;m++)for(let z=e;z<3;z++)
 if(!L[e].some(i=>L[m].some(j=>L[z].some(k=>i+k-2*j===t))))a.push([e,m,z].join(""));
 got.push(a.join(","));
}
if(got.join(";")!=="010,101,111,121,202;012;020,101,111,121,212")throw Error(got);
console.log(got);
```
