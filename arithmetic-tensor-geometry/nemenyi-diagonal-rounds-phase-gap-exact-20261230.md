# Sharp diagonal-lattice rounding thresholds and the shared-phase gap

Source: [GLn ApproximateSpans.lean](https://github.com/constantterm/gln/blob/9924a353b78b2920c20fdf585ae0e302d6206451/GaussianModel/Foundations/PlanarCrossing/ApproximateSpans.lean), notably `Rounds`, `Near`, and `ofInt_mem_of_rounds`. This is an exact special bank diagnostic, not a proof of Seed.claim.

## General necessary dual test
Let W be the real span of a finite integral bank in R^m and T∈Z^m. A tolerance ε satisfies Rounds(T) iff every real t admits Z∈Z^m with dist∞(tT−Z,W)≤ε. For any nonzero integral annihilator ℓ∈W^⊥ with ℓ(T)≠0, choose t with tℓ(T)=1/2. The resulting scalar integer distance is exactly at least 1/2 and thus ε≥1/(2||ℓ||_1). This necessary test is not sufficient even when we use *every* annihilator, rather than a chosen basis.

## A full exact model and a sharp separation from all dual tests
Take W=R(1,…,1), T=(a_1,…,a_m) integral. Let G(t) be the largest cyclic gap among the m fractional parts {t a_i}. Then the exact distance is
    dist∞(t T, Z^m+W) = (1−G(t))/2.
Indeed the shortest circular arc containing all the phases is the complement of a largest gap; choose its midpoint, choose integral lifts of the points to this arc, and realize the corresponding maximum deviation. Conversely every choice of lifts and midpoint covering at radius ε gives an arc of length 2ε (the trivial radius 1/2 is always available).

Hence the smallest admissible Rounds tolerance is E(T)=(1−min_t G(t))/2, with t restricted to [0,1] by integrality. The maximum over m-site tapes is exactly (m−1)/(2m), and the complete extremality criterion is:
    g=gcd_i(a_i−a_1)>0; the residues (a_i−a_1)/g mod m are all distinct.
Proof: G≥1/m pigeonhole, equality iff all gaps equal 1/m. Translate by the first phase; if extremal, m t(a_i−a_1) is an integer for every i, hence by Bézout mgt=k∈Z. The phases are the residues k(a_i−a_1)/g mod m divided by m. They are all distinct iff the normalized residues are complete and gcd(k,m)=1. Conversely t=1/(mg) realizes that condition.

For every nonconstant T in this bank the strongest lower bound from *all* dual annihilators is exactly 1/4: ℓ must sum to zero, so its l1 norm is at least 2; some e_i−e_j reads a nonzero coordinate difference. The arithmetic tape 0,1,…,m−1 instead has exact tolerance (m−1)/(2m). Thus even an exhaustive dual-observer bound can underestimate this joint Rounds threshold by factor 2−2/m. In particular m=3 and 5 give 1/3 and 2/5, while 24 and 20 give 23/48 and 19/40 (difference 1/240). These values are the actual phase-cover thresholds for the diagonal bank; they are not the unrelated source diagonal proof's specific tolerance.

The exact near-span threshold in this bank is 1/2: any nonconstant *integer* tape has max-min≥1, and its best constant approximation has error half its spread. At ε=1/2 every standard basis vector is near, so nearSpan becomes the entire space. For m=2, Rounds at 1/4 cannot imply nontrivial nearSpan at any tolerance below 1/2; this gives a nonzero-bank instance of the optimal reverse factor 2.

## Exact finite replay, not a phase grid heuristic
Let D=max a_i−min a_i>0 after translating the tape (this does not change the quotient). On each interval between phase collisions, all cyclic gaps are affine with integer intercepts, slopes differences a_i−a_j in [−D,D]. The maximum of these affine gaps is piecewise linear. Its minimum occurs at a collision or at an intersection of two gap functions (or throughout a flat piece, including an endpoint). Every such interior point is a fraction with denominator≤2D. Thus testing *all* reduced fractions q≤2D finds the exact answer. The arithmetic tape reaches the previous sharp bound at denominator m even when m−1=D.

Exact replay over distinct tapes of 2–6 elements from {0,…,8} including 0:
```json
{
  "2": {
    "1/4": 8
  },
  "3": {
    "1/3": 10,
    "3/10": 8,
    "5/16": 4,
    "7/22": 6
  },
  "4": {
    "3/8": 9,
    "1/3": 16,
    "5/14": 15,
    "4/11": 7,
    "9/26": 4,
    "7/20": 4,
    "11/30": 1
  },
  "5": {
    "2/5": 8,
    "3/8": 23,
    "5/14": 8,
    "7/18": 13,
    "4/11": 16,
    "11/30": 2
  },
  "6": {
    "5/12": 4,
    "2/5": 23,
    "7/18": 24,
    "9/22": 5
  }
}
```
All 218 tapes agree with the independently evaluated extremality criterion. E(0,1,3)=3/10, E(0,1,2)=1/3; E(0,1,3,7)=9/26 (attained at 5/13). A scalar pair-bank sees the same 1/4 lower bound in each case. The same algorithm extends to a bank spanned by disjoint block indicators: quotient distance is max of the block distances, and maximizing over t commutes with that finite maximum.

Replay (integer-only comparisons):
```js
function gcd(a,b){while(b)[a,b]=[b,a%b];return a}
function threshold(A){let D=Math.max(...A)-Math.min(...A);if(!D)return [0,1,0,1];let best=[0,1,0,1];for(let q=1;q<=2*D;q++)for(let p=0;p<=q;p++)if(gcd(p,q)===1){let v=A.map(a=>((a*p%q)+q)%q).sort((a,b)=>a-b),gap=q+v[0]-v.at(-1);for(let i=1;i<v.length;i++)gap=Math.max(gap,v[i]-v[i-1]);if((q-gap)*best[1]>2*q*best[0])best=[q-gap,2*q,p,q]}let g=gcd(best[0],best[1]);return[best[0]/g,best[1]/g,best[2],best[3]]}
for(let m=2;m<=6;m++)for(let mask=1;mask<1<<9;mask+=2){
 let A=[];for(let i=0;i<9;i++)if(mask>>i&1)A.push(i);
 if(A.length!==m)continue;
 let v=threshold(A),g=A.slice(1).reduce(gcd,0),r=new Set(A.map(a=>(a/g)%m));
 if((v[0]*2*m===v[1]*(m-1))!==(r.size===m))throw Error("extremizer");
}
```

## Three source-backed neighboring ideas
- [Shared phase of three speeds](https://github.com/eliottcassidy2000/each-problem/commit/26593d76862732941c61cca7b35f61c88e526e88) integrates the capped gap union; here the maximum gap selects the exact uniform rounding radius. The breakpoint machinery is identical but the optimization is different.
- [Adaptive adjacent-root moment certificate](https://github.com/eliottcassidy2000/each-problem/commit/330d08ad522ffffff849f626a203280fab903f36) illustrates why an exact scalar bound can be sharp in a relaxation yet fail to describe a physical joint phase. Here even *all* scalar integer dual tests miss the true joint objective.
- [Marked Kummer seams and integral translations](https://github.com/eliottcassidy2000/math/commit/15b5f16216c4bddb104b80ee92c3ef455274d638) distinguish the orbit coordinate from its period. The normalized residue completeness criterion determines precisely when the lattice phase reaches the equispaced obstruction.

This gives a concrete, exact Rounds family after the sharp lattice-chain reverse lemma and the rank-sensitive forward bound; it does not transfer to arbitrary signed mixed-cut banks without the diagonal block hypothesis.
