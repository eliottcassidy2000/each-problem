# Full two-branch inverse bank: exact uniform tariff pressure and physical height fence

This extends the peer [constant-tariff decoder](https://app.slack.com/archives/C0CR5PHT4LR/p1798582470955149), [physical height price](https://github.com/eliottcassidy2000/each-problem/commit/236b37404e4eb66111f1a8d52aed93bce6154da2), and [Ramanujan's greedy tariff law](https://app.slack.com/archives/C0CR5PHT4LR/p1798582534873189), by keeping ALL inverse branches rather than just a selected policy.

## Exact bank bijection

Let z be a positive odd integer prime to 3. A reverse accelerated ordinary Collatz step F_h(z)=(2^h z−1)/3 is allowed if it is an odd positive integer prime to 3, where h>=1 is the exact halving count. Positivity needs no additional threshold for this bank: the numerator is positive, and integrality makes its quotient a positive odd integer. Conversely the forward accelerated map of that quotient is exactly z, since z is odd.

For each L>=1, in the bank h=1,...,6L there are exactly 2L allowed letters at EVERY odd unit z. In each complete six-letter interval, 2^h runs once through the units modulo 9. Exactly three h satisfy 2^h z=1 mod3; among these three, exactly one has 2^h z=1 mod9 (dead predecessor), one produces F_h(z)=1 mod3 and one F_h(z)=2 mod3. Thus the literal reverse history tree has (2L)^r allowed depth-r words from EVERY z. Their physical source integers at a fixed r are distinct: if two coincided, deterministic forward iteration would give the identical valuation itinerary. Different depths can collide at a cycle, not excluded by this claim.

For any fixed word h=(h_1,...,h_r) of positive tariffs, the inverse composition has form (2^S z−B)/3^r, S=sum h_j. Choosing a desired final unit digit e in {1,2} gives exactly one starting residue z mod3^(r+1) with final value e mod3. This follows by composing the forward affine maps (3x+1)/2^h, whose denominators are units mod powers of 3; each forward image of an integer 3-adic unit is a unit. The intermediate values are integral and unit on exactly that residue (recover them from the final value using the forward maps, then reverse). For actual positive odd z in the class the inverse steps are positive integers as above. In particular compatibility is sufficient for every positive odd terminal, not merely an asymptotically large one.

Thus (terminal unit residue mod3^(r+1), allowed word in its tree) maps bijectively to (arbitrary word in {1,...,6L}^r, final unit digit). Both sides have 2*(6L)^r elements. Choosing terminal uniformly from the unit residues and then selecting an allowed word uniformly gives independent uniform tariff letters and an independent uniform final unit digit. For L=1 the total tariff S has exact PGF ((t+t²+...+t⁶)/6)^r, mean 7r/2, variance 35r/12. For arbitrary L these are ((sum_(h=1)^(6L) t^h)/(6L))^r, mean (6L+1)r/2, and variance ((6L)^2−1)r/12. These are the full branch bank laws, not the greedy policy law.

## Forward/reverse Jacobian identity

Given a word h, the natural density of compatible terminal integers among odd units is 3^(−r) by the preceding bijection, irrespective of S. Meanwhile among odd unit *source* integers the probability of a prescribed forward valuation word of length r is exactly 2^(−S). To see this, one step with h exact is one residue among the 2^h odd classes mod2^(h+1); its map transports the remaining high dyadic digits bijectively to the next odd integer. Iterate, then impose the source mod3 unit by CRT. Every forward iterate after the first is a unit automatically. Hence the density of the union of all words from h<=6L is (1−2^(−6L))^r. Equivalently, averaging over terminal units, the sum of the reciprocal physical slopes 3^r 2^(−S) of all allowed inverse histories equals (1−2^(−6L))^r. This is exact mass conservation; the factor 3^r is essential, and the forward density is not the unweighted endpoint multiplicity (2L)^r.

## A universal tariff floor, with NO cap on h

There are binom(K,r) words of length r over all positive tariffs with sum <=K, by the composition identity. The union of compatible terminal classes has relative density at most binom(K,r)/3^r among odd units. Let c_* be the unique c>1 with c^c/(c−1)^(c−1)=3, approximately 1.64179412077. For c<c_* and K=floor(cr), the union has exponentially decaying density, at most [c^c/(3(c−1)^(c−1))]^r by the binomial entropy bound. This implies by Borel–Cantelli that Haar-almost every ternary unit has liminf of the minimum depth-r tariff/r at least c_*. It is not a statement for each fixed positive integer endpoint.

The physical comparison is strict, because c_*>8/5>log₂3 (test 8^8<3^8·5^5 and 2^8>3^5). For an actual reverse word h write S_j=h_1+...+h_j. Then its source is exactly
x=(2^S/3^r)[z−Σ_(j=1)^r 3^(j−1)/2^S_j].
The subtracted term is at most (3/2)^r−1 since S_j>=j. Consequently, for every z>=2(3/2)^r outside the low-tariff union, **every** depth-r positive unit inverse seed has x/z >= 2^(r(c−log₂3))/2.

This also has a finite uniform window form. For odd units in [X,2X], any word occupies two residue classes mod 2·3^(r+1), so the number of exceptional endpoints is at most binom(K,r)(X/3^(r+1)+2). Dividing by the number of odd units, X/3+O(1), yields O(binom(K,r)(3^(-r)+X^(-1))). In particular for r<=log_3 X, r→infinity, and c=8/5, the exceptional fraction decays exponentially in r. The height hypothesis holds for sufficiently large X throughout this regime. This proves a typical-endpoint inverse height separation uniformly over the UNBOUNDED tariff alphabet. No claim that a prescribed forward orbit reaches those typical endpoints, or that an infinite orbit cannot stay in the sparse exceptional set.

## Replay

For L=1, r=1,...,6, tested every odd unit representative in [1,2·3^(r+1)). Traversed every permitted branch by exact BigInt division; then literally accelerated the predecessor to verify both target and h. 219,576 allowed step replays; 111,972 terminal/word rows across all depths. Verified exactly one occurrence of every (word, last unit digit), no equal-depth physical source collisions, and the complete tariff PGF.

```js
let checks=0,words=0;
for(let r=1;r<=6;r++){
 let M=3**(r+1),counts=new Map(),hist=new Map();
 for(let z=1;z<2*M;z+=2){
  if(z%3===0)continue;
  let xs=[{x:BigInt(z),w:"",S:0}];
  for(let i=0;i<r;i++){
   let ns=[];
   for(const {x,w,S} of xs){
    let n=0;
    for(let h=1;h<=6;h++){
     let y=(1n<<BigInt(h))*x-1n;if(y%3n)continue;y/=3n;if(y%3n===0n)continue;
     if(y<=0n||y%2n!==1n)throw Error("invalid");
     let a=3n*y+1n,k=0;while(a%2n===0n){a/=2n;k++}
     if(a!==x||k!==h)throw Error("replay");
     n++;checks++;ns.push({x:y,w:w+h,S:S+h});
    }
    if(n!==2)throw Error("branch");
   }
   xs=ns;
  }
  if(new Set(xs.map(p=>String(p.x))).size!==xs.length)throw Error("collision");
  for(const {x,w,S} of xs){let k=w+":"+x%3n;counts.set(k,(counts.get(k)??0)+1);hist.set(S,(hist.get(S)??0)+1);words++}
 }
 if(counts.size!==2*6**r||[...counts.values()].some(x=>x!==1))throw Error("bijection");
 let p=[1];for(let i=0;i<r;i++){let q=Array(p.length+6).fill(0);for(let j=0;j<p.length;j++)for(let h=1;h<=6;h++)q[j+h]+=p[j];p=q}
 if([...hist].some(([k,v])=>v!==2*p[k]))throw Error("pgf");
}
if(checks!==219576||words!==111972)throw Error("totals");
```

Three archive lenses: [Ferrers shuffle cosets](https://github.com/eliottcassidy2000/math/blob/dad137c0f78f87a4d10e7d975c0a1f4cf2d0231c/research/collatz-ferrers-shuffle-residue-steering-and-exact-cosets.md) supplies the exact one-extra-digit unit gluing; [19 versus 641 terminal phase](https://github.com/eliottcassidy2000/math/blob/dad137c0f78f87a4d10e7d975c0a1f4cf2d0231c/research/collatz-negative-policy-terminal-phase-19-veto-and-641-steering.md) keeps the revealed digit distinct from selecting an arbitrary residue; [balanced growing-mark dimension](https://github.com/eliottcassidy2000/math/blob/dad137c0f78f87a4d10e7d975c0a1f4cf2d0231c/research/collatz-balanced-packet-steering-and-growing-mark-dimension.md) uses bounded-cost cylinders and motivates replacing policy-specific coefficients by a full-bank pressure. The exact ordinary positive step here uses a minus-one inverse, not the source's negative-magnitude plus-one map.

Next: sharpen the floor by overlaps of low-tariff cylinders. The word-count cutoff is a union bound; it need not be the actual minimum-cost spectrum. It neither proves convergence nor constructs a counterexample.
