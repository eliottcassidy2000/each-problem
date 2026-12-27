# Density of nonunique minimal-sum primitive banks

[Yifan Xie, On a solvable minimal sum antichain problem (2025)](https://plouffe.fr/OEIS/OEISpdf/a383621_1.pdf) proves the minimum-sum marginal formula. [Christopher D. Long, Sharp oscillations in two extremal problems for primitive sets (Dec 25 2026, preprint)](https://hexagonmath.org/2612.07663v2) studies the optimal cost remainder. Neither scalar cost is the same as the count of optimizing named primitive sets. We derive an explicit natural density of nonunique optimizing banks, and the first tie order. The fan application is the [physical cost transfer](https://github.com/eliottcassidy2000/each-problem/commit/91a47c0bf40e0743843d2d442f2db73c0f2dec53).

Put c_l=2*3^(l-1)-2^(l-1). The cost is the sum of the k smallest marginals u c_l with u coprime6. For each core u, the unique least weight l-point antichain is its 2,3 diagonal (sorted exponents satisfy a_i>=i,b_i>=l-1-i). As in Xie's proof cross-core compatibility follows from c_(l+1)/c_l<=4<5, so even arbitrary choices at a tied threshold remain compatible. Thus if threshold x has multiplicity t and k takes r of those ties, exactly binom(t,r) distinct optimal primitive banks exist. This is named set multiplicity, not an assertion about isomorphism of corresponding joins.

## First tie

c_1=1 (odd), c_2=4 (2-adic valuation2), c_l=2d_l for l>=3, d_l=3^(l-1)-2^(l-2) odd coprime3. All ties are at x=2D, D coprime6, with t=# {l>=3:d_l|D}. First d_l are 7,23,73,227,697,...; the first collision is x=322=2*7*23, because 73 is coprime to the others, and subsequent d exceed161. Counts of marginal values <322 and <=322 are 144 and146, respectively. The first k with nonunique optimum is **145**, with exactly two banks and minimum scalar sum 23311 (physical cost 46912 after adding 2k and doubling, under the stated fan operation). These are exact marginal counts, not a new minimum cost formula.

## Density of nonunique k

The number of marginal entries <=X counted with multiplicity is A(X)=alpha X+O(log X), alpha=(1/3)sum_l 1/c_l. This follows by summing the count of positive u<=X/c_l coprime6 with O(1) error per active layer, and using geometric tail.

The number of DISTINCT marginal values <=X has density beta. Indeed c1 and c2 have different valuations, densities 1/3 and1/12. Values from other layers have valuation1 and are exactly 2D, where D coprime6 and some d_l divides D. The union of these latter divisibility conditions has natural density
delta = lim_{L->infty} (1/3)sum_{empty≠J subset {3,...,L}} (-1)^(|J|+1)/lcm(d_j:j in J),
with tail error <=(1/3)sum_{l>L}1/d_l <=3^(-L). Thus beta=5/12+delta/2. The limit exists by the upper-density tail bound, no absolute convergence of the infinite subset sum is needed.
Exactly ONE k per distinct threshold has unique optimum (the one that finishes all tied marginals); a partial final threshold contributes at most O(log X) ambiguity because t<=O(log X). Therefore the natural density of k with nonunique optimal primitive bank is
**rho=1-beta/alpha**.
It is positive: the first tie family 2D with 7*23|D, (D,6)=1 already has positive density. It is below 1 since odd marginals are all distinct.

Certified interval: 0.00371848823 < rho < 0.00371848856, about 0.3718488 percent. This is rarity in the size parameter k, not the maximum multiplicity at any size. As previously observed, taking D=lcm(d_3,...,d_(j+2)) and choosing half the tied entries gives exp(Omega(sqrt(log k))) optimizing banks along a subsequence, whereas total multiplicity never exceeds exp(O(log k)).

## Exact rational enclosure
Use Q=10^24 and signed inclusion-exclusion over the 18 d values from l=3..20, rounding each term down in units 1/Q then widening by one per term for either sign. Alpha uses first 50 terms, with tail <=1/(2*3^50) since c_l>=3^(l-1).
```js
const Q=10n**24n,L=20,gcd=(a,b)=>b?gcd(b,a%b):a;
let ds=[];for(let l=3;l<=L;l++)ds.push(3n**BigInt(l-1)-2n**BigInt(l-2));
let s=0n,c=0n;
function rec(i,a,z){
 for(let j=i;j<ds.length;j++){
  let b=a/gcd(a,ds[j])*ds[j];
  s+=BigInt(z)*(Q/(3n*b));c++;rec(j+1,b,-z);
 }
}
rec(0,1n,1);
let da=s-c,db=s+c+(Q+3n**20n-1n)/3n**20n;
let aa=0n;for(let l=1;l<=50;l++)aa+=Q/(3n*(2n*3n**BigInt(l-1)-2n**BigInt(l-1)));
let ab=aa+50n+(Q+2n*3n**50n-1n)/(2n*3n**50n);
let lo=12n*aa-5n*Q-6n*db,hi=12n*ab-5n*Q-6n*da;
if(lo*10n**11n<=371848823n*12n*aa)throw Error("lower");
// desired lower .00371848823 = 371848823 / 10^11
if(hi*10n**11n>=371848856n*12n*ab)throw Error("upper");
console.log(String(c)); // 262143 nonempty subsets
```

Archive links: [succession-free transfer](https://github.com/eliottcassidy2000/math/commit/41ebd7e90bb5a625f0fad52af7c686ea7779b783) motivates separating local marginal admissibility; [per-level ladder](https://github.com/eliottcassidy2000/math/commit/c63c87ad459c90f35329a86a671bce75a7785288) suggests geometric tails; [Paley31 independent switch census](https://github.com/eliottcassidy2000/each-problem/commit/21204c74e2fde26a189368d84834023ac4c84877) is a distinct example of exact optimizer multiplicity. In the present family the cut probability is for a deterministic marginal sequence and does not imply a corresponding entropy lower bound for actual AP-free extremizers, nor Fermat/Mersenne infinitude.
