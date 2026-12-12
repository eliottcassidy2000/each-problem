# The Petersen charts have a K3,3 overlap register

Start from the [six Petersen charts on the ten balanced binary splits](https://github.com/eliottcassidy2000/math/commit/74c920b2f1801d693a867241c47e8cacf561946). For each edge of the ambient K10, label it by the unordered pair of chart marks containing it. At a split A|B the nine incident edges have the nine distinct labels {a,b} with a∈A and b∈B. Thus the local label graph at **every** vertex of the merged chart is K3,3, on the six physical route marks. The K10 has Petersen charts and K3,3 local overlap labels at the same time; these track different adjacency relations.

Proof: choose a∈A as marked chart. A neighbor in that Petersen chart is a triple containing a whose companion pair lies in B. Its omitted point b of B is exactly the second chart mark: on taking complements, the complementary triples meet at b. Conversely each (a,b) constructs a unique neighbor. This also recovers the three-edge matching shared by any two charts.

## Exact decoding from pair-of-chart totals

Assign a weight x_v to each of the ten balanced splits (e.g. a multiplicity across local return instances). For each of the fifteen pairs of marks ab, record y_ab as the sum of weights of splits separating a,b. This is the natural sum at the endpoints of the three edges in the shared chart matching; each of the six vertices incident to that matching is counted once. In contrast one-mark total weights cannot separate splits: every split belongs to every chart.

Let M be the 10×15 cut incidence matrix, so y=Mᵀx. Distinct 3+3 splits have refinement cell sizes 1,2,2,1 up to ordering. They share 1·1+2·2=5 cut edges; each cut has size 9. Consequently MMᵀ=4I+5J. With T=Σ_v x_v, exact reconstruction is

    T=(Σ_ab y_ab)/9,
    x_v=(Σ_(ab separated by v) y_ab − 5T)/4.

In particular centered differences have squared norm multiplied by exactly four. This is a tight-frame decoding on centered weights, not merely an injectivity or generic-rank argument.

The characteristic behavior makes the choice of register matter. For odd primes other than 3, the Gram matrix is invertible (eigenvalues 4 and 54). In characteristic 3 its only possible kernel is the constant vector, which actually vanishes under Mᵀ because each edge occurs in six splits. Keeping T restores full rank there because 10=1 mod 3. In characteristic 2 every row is the binary cut vector of its triple. The rows span the full five-dimensional cut space of K6: differences of triple cuts sharing two marks yield every duad cut, spanning the four-dimensional even-side subspace, and one odd-side cut supplies the fifth. Thus the fifteen totals lose exactly five directions modulo two. The orthogonal projection is an integer/rational statement and cannot simply be read mod two.

This decodes histograms of the local balanced traps, not the positions of those traps across the affine-polar host. It provides a cross-chart register with an exact small-prime defect to combine with the global transport equations.

## The missing precision is exactly one digit in each bad direction

The integral Smith factors of M are 1,1,1,1,1,2,2,2,2,6. In particular reading the next binary digit repairs all five missing directions; none needs a third digit. The ternary direction likewise needs just one extra trit.

Here is an exact small certificate. For a vector x modulo 4 with Mᵀx=0, the Gram equality gives 5T=0 mod 4, so T=0; exact enumeration gives 32 kernel elements, all accounted for already by the five factors divisible by 2. Thus no factor is divisible by 4. For a vector modulo 9, the same Gram equality forces x constant modulo 9 since 4 is a unit. A constant vector c maps to 6c in every coordinate, so precisely three constants vanish. Thus no factor is divisible by 9. Other primes are excluded by the Gram determinant.
```js
const S=[], E=[];
for(let i=1;i<6;i++)for(let j=i+1;j<6;j++)S.push([0,i,j]);
for(let i=0;i<6;i++)for(let j=i+1;j<6;j++)E.push([i,j]);
const M=S.map(s=>E.map(([i,j])=>+(s.includes(i)!==s.includes(j))));
const y=Array(15).fill(0);
function k(i){
 if(i===10)return +y.every(a=>a%4===0);
 let n=0;
 for(let b=0;b<4;b++){
  n+=k(i+1);
  for(let j=0;j<15;j++)y[j]+=M[i][j];
 }
 for(let j=0;j<15;j++)y[j]-=4*M[i][j];
 return n;
}
if(k(0)!==32)throw Error("mod-4 certificate");
```
The Smith normalization is independent of the marks. Hence even though a single raw parity chart forgets five modes, the same fifteen overlap totals read modulo 4 recover all ten original bits (assuming each split's weight is binary). More generally they recover any weight vector modulo 2 by comparing integral lifts of the reports modulo 4.