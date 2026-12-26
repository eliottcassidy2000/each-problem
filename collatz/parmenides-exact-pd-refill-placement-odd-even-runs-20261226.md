# Exact placement and ledger cost of pd refill runs

2026-12-26. In the L241 discounted-depth notation write D(x)=max_{k≥0}(3v₂(T^k x+1)−2k), and x is pd if D(x)=3v₂(x+1). A refill is a single odd shortcut joining consecutive pd sites; its odd cofactor multiplies by 3. This answers the placement question left by the [cofactor tariff](https://github.com/eliottcassidy2000/each-problem/commit/e69de18b0c30e6031ab93a492fa13e647c52b839) and complements the [critical-band birth test](https://github.com/eliottcassidy2000/each-problem/commit/00437b510c8906df565cbfb380092497930d9d86).

## Two exact cuts on actual runs

From x=2^v u−1 with v≥1 and u odd, the v odd steps end at h=3^v u−1 (even). Put y=h/2. Number the sites along the odd run 0≤k≤v, including h. The discounted future maximum at site k splits into its own value 3(v−k) and the best tail from y, discounted by 2(v+1−k). All intermediate sites up to h have a smaller value than the first term, by exactly five for each step. Thus the pd sites are precisely the prefix
```
0 ≤ k ≤ v−ceil((D(y)−2)/5).
```
A negative right end means the prefix is empty. The number of refill edges is max(0,v−ceil((D(y)−2)/5)). In particular no refill can occur *after* an odd fd site in the same run. The tail score measured from the **first even landing** matters, not the density of the whole run.

Likewise, let an even run consist of e successive halvings, ending at the next odd value a. The even sites at offsets 0≤k<e are pd exactly for k≤e−ceil(D(a)/2). This time the discounted local term is zero and the gap closes by two per step. Combining the two cuts gives the complete pd placement through an odd-even macro, from two downstream D values. The universal envelope (x+1)^3(27/32)^k bounds 2 to the power of every kth discounted score, so each D query stops at a certified finite horizon.

## Exact run cost and arbitrary refill clustering

For m refill steps starting at x, R=log₂ x+(5/8)v changes by
```
ΔR = −(5/8−log₂(3/2))m
     + log₂[(1−1/((3/2)^m(x+1)))/(1−1/(x+1))].
```
The correction is between zero and log₂(1+1/x), independent of m. This follows directly from T^m(x)+1=(3/2)^m(x+1) and v dropping by m. The result prices the whole refill block rather than adding worst-case corrections one by one.

There is no universal bound on the length of a refill clump, even wholly above 41. For any v≥1 choose an odd multiple e≥7 of 3^(v−1) and put u=(2^e+1)/3^v. This is a positive odd integer, since v₃(2^e+1)=1+v₃(e) by binomial lifting. The odd run ends at h=2^e. After h the orbit halves to 1, then cycles 1,2; hence D(h/2)=0 (the first 1 is reached after e−1 steps). The odd-prefix formula marks all v edges as refills, including the last one into h. It is then followed by e−2 single even pd hops before the last two steps to 1 (D(1)=3). Above a fixed floor, only a bounded number of the final even hops are cut off. So negative refills can occur in arbitrarily long uninterrupted blocks followed by arbitrarily long even cooling blocks on genuine positive orbits. This is not an example of aggregate funding: these are terminating orbits.

Even for fixed u and v→∞, the generic envelope D(y)≤3log₂(y+1) guarantees at least [1−(3/5)log₂3]v−O_u(1) initial refills on every such real orbit. The exact average along unknown infinite tails still does not follow. In particular the source of the complementary positive response must be analyzed across different macros, not by assuming a short alternating refill schedule.

## Replay and transfer

This integer replay tests 6,000 starts, all 17,993 odd-run sites (including the first even endpoint) and 12,000 even-run sites. It evaluates discounted maxima directly, using the universal stopping envelope; the formulas are a separate comparison.

```js
const replay=()=>{const val=z=>{let h=0;while(z%2n===0n){h++;z/=2n}return h};const f=z=>z%2n===0n?3n*z/2n:(z+1n)/2n;let M=new Map;function D(z){if(M.has(z))return M.get(z);let w=z,j=0,d=3*val(z),n=z**3n,q=1n;while(n>=q*(1n<<BigInt(d))){j++;w=f(w);n*=27n;q*=32n;d=Math.max(d,3*val(w)-2*j)}M.set(z,d);return d}
let runs=0,sites=0,evenRuns=0,evenSites=0;for(let x=1n;x<12000n;x+=2n){let z=x+1n,v=val(z),end=(3n**BigInt(v))*(z>>BigInt(v)),g=D((end+1n)/2n),b=v-Math.ceil((g-2)/5);
 for(let k=0;k<=v;k++){if((D(z)===3*val(z))!==(k<=b))throw "odd";sites++;z=f(z)}runs++;
 let a=end,e=0;while(a%2n===1n){e++;a=f(a)}const c=e-Math.ceil(D(a)/2);a=end;for(let k=0;k<e;k++){if((D(a)===0)!==(k<=c))throw "even";evenSites++;a=f(a)}evenRuns++;
}return {runs,sites,evenRuns,evenSites}};
console.log(replay());
```

Three archive transfers: [sharp smoothing cuts](https://github.com/eliottcassidy2000/math/commit/6084f3b0f7c77b1e89286fcffa84c32f995aa89d) suggest retaining which side of a threshold is observable; here the margins change monotonically inside a run. The [toothpick graph-gradient read](https://github.com/eliottcassidy2000/math/commit/85d1d3c9d759dd8044c7e1584ff7252b8d88a094) motivates telescoping the exact correction rather than charging it separately on every edge. The [induced knight staircase](https://github.com/eliottcassidy2000/math/commit/9fc108afe099fb6f0bd3f5e4c922895a8a6b60f0) distinguishes two literal boundary hits; here the odd and even runs have different threshold slopes, and replacing them by a pooled density would lose the placement.

No Collatz convergence result.
