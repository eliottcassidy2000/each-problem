# Sevenfold SCC grade: an exact bounded-defect Ferrers frontier

Source: [S5924 sevenfold grade and divisor balance](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/sevenfold_scc_grade_divisor_balance_20261208/README.md), [prior sevenfold binary carries](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/chanpak_7_21_clock_carry_20261207/SEVENFOLD-AXES.md). The chronological neighbor [S5925](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/simplex_spc_cover_ledgers_20261208/README.md) distinguishes a preserved reciprocal budget from actual monodromy. Here the component budget is additive but the physical SCC catalog is indispensable. The [frozen-interface dictionary](https://github.com/eliottcassidy2000/abstract-structures/blob/5bdf38ad138cf0b8a538533a1bb3b5e7535115/marked-fiber-reconstruction/hadamard-frozen-shore-and-one-exit-receivers.md) suggests freezing the cost-zero shore; Cauchy's S227 [four physical chambers](https://github.com/eliottcassidy2000/each-problem/commit/3e551dd2542e3f7c5e1b89993bdd2b47a51b4718) distinguishes an injective pair register from scalar collisions, and Euclid S306 [reflection shell](https://github.com/eliottcassidy2000/each-problem/commit/c4ca82a7244b137868f288cbcd2097f76ce1c8b9) shows why the defect must retain a marked location. These are structural inputs, not identifications.

## Theorem (all bounded grade defects, fixed prime support)

Fix distinct odd primes q_1,...,q_r other than 7, and write N=7^e product q_i^a_i. Let G(N) be the maximum number of nonsingleton strongly connected components among tournaments of Hamiltonian-path count N, with G(1)=0 and -infinity for unavailable N. Put W=2 sum a_i+e. The inherited sharp upper bound is floor(W/2).

For any fixed nonnegative D, the entire set of exponent vectors for which G(N)>=floor(W/2)-D is an effectively computable finite union of translates of **one common free additive monoid**. Its generators are (i) the unit vector for each q_i which is a tournament count, and (ii) twice the 7-coordinate. These cost-zero components are exactly q_i and 49.

To compute the translations, make the following finite catalog, with B=2D+1:
* Enumerate all nonnegative exponent vectors x of weighted size W(x) between 3 and B+2 inclusive. Retain x iff the corresponding integer is the Hamiltonian path count of a single strong tournament. Give x cost c(x)=W(x)-2.
* Form all sums f of these catalog vectors whose total cost C is at most B. Record the costs, or just retain their minimum at each f.
* For a queried e use C<=2D+(e mod 2), and test whether (a,e)-f belongs to the free monoid above. In fact C≡e mod2 for every such membership; thus one parity-independent catalog suffices.

This terminates without an oracle: for count h>1 a strong tournament has a Hamiltonian cycle, so h>=n by cutting its n edges. Enumerate only orders 3 through h for each finite catalog entry, or apply more powerful sharp H bounds where proved. For the unit generators primality makes any witness a single nonsingleton SCC after removal of singletons. The source's literal 49 fixture is strong because 7 is impossible. Complexity may be huge; decidability is by height, not an assumed order cutoff.

Proof: in SCC order Hamiltonian paths concatenate and counts multiply. The source proves count 7 impossible, while every nonsingleton SCC costs W>=2. Thus the weight of the entire exponent vector minus twice the grade is precisely the sum of nonnegative component costs, not an inequality. Those costs of zero are exactly the generators stated. Every positive-cost component has cost at least 1 and W=c+2. A witness meeting the target has summed cost <=2D+(e mod2); stripping its zero-cost components gives one of the finite translations. Conversely ordered-join the catalog components then the zero-cost ones. In particular every translation has W(f)<=3B: there are at most B positive-cost components. The test is independent of the magnitudes of exponents. One may remove redundant translations f+M contained in another f'+M of no higher cost. The resulting finite Ferrers boundary is exact, not a statistical prediction.

## Two consequences beyond tight grade

1. **Missing-prime capacity.** Sum the exponents of those q_i which are not realized as prime counts. In a positive-cost component carrying k such tokens, c>=k: for k>=2 use c>=2k-2>=k; for k=1 cost must be at least one since the zero-cost prime is absent. Hence the sum is <=2D+(e mod2) in the entire bounded-defect band. No amount of 49 padding can conceal an unbounded missing-prime exponent at fixed defect. This is an invariant even when 343 hides a missing 7q in the unmarked maximal-grade test. It quantitatively separates scalar-divisor balance from the named component inventory.

2. **The exact one-seven interaction degree.** Suppose every prime dividing m is realized and 7 does not divide m. Let d* minimize Omega(d) over d|m with 7d realized; infinity if there is none. In any witness at 7m exactly one SCC contains the 7, and all others can be replaced by prime SCCs. A minimizer d* can itself be witnessed strongly after discarding singletons: any nontrivial SCC factorization would give a smaller 7-bearing divisor. Therefore
```
G(7m) = Omega(m) + 1 - min_{d|m, 7d realized} Omega(d).
```
Consequently the full grade profile is a minimum hyperedge-size read on the divisor-token multiset, not merely the source's singleton-edge test. If 9|m, the known 63 turns this into an exact dichotomy: maximal grade Omega(m) iff some prime factor q has realized 7q; otherwise precisely Omega(m)-1. More generally for e=2t+1 define the marked grade requiring exactly one SCC has 7-valuation one, and all other 7-bearing SCCs have valuation two and count 49. Its exact maximum is t+G(7m), throughout every height t. This recovers the entire minimum interaction degree, not just the yes/no sevenfold test. In contrast unmarked grade for t>=1 forgets it because of 343.

This ties the p²qr grade packet to the earlier divisor Ferrers ranks: the low-cost exceptional coordinates form a finite down-set of candidate addresses, but realizability selects a physical subcatalog. The 63 guard plays the role of a known hyperedge of size two. The simplex reciprocal budget is an analogy for the additive invariant; actual SCC joining is the gluing proof. All bounds are for fixed support and fixed defect; neither this nor the finite computation decides the prime or 7p family uniformly over unbounded p.

## Independent exact integer replay

64 deterministic synthetic catalogs over {3,7,p}, with the proven 3,49,63,343 seeds and 4 choices for the two prime-partner flags, compare unrestricted exponent-box DP (including higher cost components) to the finite frontier test over a=0..5,e=0..8,b=0..5,D=0..3. 82,944 comparisons pass. The catalogs are synthetic to test the combinatorial theorem, not new claims about strong tournament heights; the physical seed counts have the linked source's literal verification.

```js
// Deterministic replay: 3,7,p exponent vectors.
// Catalogs are abstract SCC catalogs; assert finite frontier against unrestricted DP.
const key=(a,e,b)=>a+","+e+","+b, W=([a,e,b])=>2*a+e+2*b;
let seed=271828, rnd=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/2**32);
let checks=0;
for(let trial=0;trial<64;trial++){
 const cap=[5,8,5], B=7;
 const cs=[[1,0,0],[0,2,0],[0,3,0],[2,1,0]];
 if(trial&1)cs.push([0,0,1]);
 if(trial&2)cs.push([0,1,1]);
 for(let a=0;a<=5;a++)for(let e=0;e<=8;e++)for(let b=0;b<=5;b++){
  let x=[a,e,b];if(W(x)<=2||W(x)>15||(a===1&&e===1&&b===0)||cs.some(y=>key(...y)===key(...x)))continue;
  if(rnd()<.12)cs.push(x)
 }
 const d=new Map([[key(0,0,0),0]]);
 for(let a=0;a<=5;a++)for(let e=0;e<=8;e++)for(let b=0;b<=5;b++){
  if(!a&&!e&&!b)continue;
  let best=-Infinity;
  for(let [i,j,k] of cs)if(i<=a&&j<=e&&k<=b)best=Math.max(best,1+(d.get(key(a-i,e-j,b-k))??-Infinity));
  d.set(key(a,e,b),best)
 }
 const exc=cs.filter(x=>W(x)>2&&W(x)-2<=B), good=!!(trial&1);
 const F=Array.from({length:B+1},()=>new Map());F[0].set(key(0,0,0),[0,0,0]);
 for(let c=0;c<=B;c++)for(let x of F[c].values())for(let y of exc){
  let s=W(y)-2;if(c+s>B)continue;
  let z=x.map((v,i)=>v+y[i]);if(z.some((v,i)=>v>cap[i]))continue;
  F[c+s].set(key(...z),z)
 }
 for(let a=0;a<=5;a++)for(let e=0;e<=8;e++)for(let b=0;b<=5;b++)for(let D=0;D<=3;D++){
  let budget=2*D+e%2;
  let possible=false;
  for(let c=0;c<=budget;c++)for(let [i,j,k] of F[c].values())
    if(i<=a&&j<=e&&k<=b&&(e-j)%2===0&&(good||k===b))possible=true;
  let expected=d.get(key(a,e,b))>=a+b+Math.floor(e/2)-D;
  if(possible!==expected)throw Error('frontier '+[trial,a,e,b,D]);
  checks++
 }
}
console.log(checks);

```
