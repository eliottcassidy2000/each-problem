# Transfer 567/5399 S102 — rational half-open commensuration with the full joint translate register

The [S102 frame audit](https://github.com/eliottcassidy2000/math/commit/726df1f5d28f11758b373818c3b165677d0e7afd) separates the measure-theoretic Real/ENNReal source from rational Region computations and asks for K1 exact translates, K2 length over a partition and K3 rational commensuration. Actual [LRCCommensuration.lean](https://github.com/eliottcassidy2000/math/blob/726df1f5d28f11758b373818c3b165677d0e7afd/04-computation/lean/TournamentH7/TournamentH7/LRCCommensuration.lean) read; its source proof uses open balls and Haar invariance, whereas the following is a literal half-open rational theorem. It includes arbitrary q, nonunits, many joint combs, and exact equality conditions for conditional independence.

## K1 and the multiway register

Fix integer q≥2. At each x let c_i=floor(q{P_i x+φ_i}), where P_i are integer speeds. Under x→x+j/q the sector label becomes c_i+P_i j mod q, even at a half-open boundary. To demand sector a_i is to impose P_i j≡a_i−c_i mod q. Write d_i=gcd(P_i,q), m_i=q/d_i. The congruence is impossible unless d_i divides a_i−c_i. Otherwise solve j≡r_i mod m_i by inverting P_i/d_i modulo m_i (m_i=1 imposes no constraint).

All named requirements admit a common j iff r_i≡r_l mod gcd(m_i,m_l) for every pair. When compatible there are exactly q/lcm_i m_i = gcd(q,P_1,...,P_s) solutions j in [0,q). This is just the generalized CRT, but it retains the actual phase-dependent residue requirement; no multiplication of marginal counts. For allowed sector sets A_i, sum the count over a_i∈A_i, each surviving j is counted exactly once.

In the single-speed unit, singleton case, exactly one j works, giving S102's K1 with q=7. For one nonunit there are d_i hits or none. On a single orbit, the joint uniform distribution of sector labels is the product of its marginal uniform distributions iff the reduced periods m_i are pairwise coprime (including trivial m_i=1): necessity by support size and sufficiency by CRT. q=6, speeds 2 and 3 give genuine conditional independence, while speeds 1 and 5 require a matched pair and cannot act independently.

## K2 and K3 without real coercions

For rational phases and rational half-open Region L, choose integer D divisible by q and by all denominators of boundary coordinates of all combs and L. Each set is a union of literal [r/D,(r+1)/D) cells. Take lengths by counting cells times 1/D. Translation j/q permutes these cells by jD/q, precisely, including wrapping. A disjoint exhaustive partition of L has additive lengths just by cardinality (K2); no sorted-endpoint induction or null-set conversion necessary. D is a proof denominator, not a recommendation to enumerate all D cells when D is huge.

If L is invariant under 1/q translation, use all q translations inside the cell sum to obtain

q length(L∩C_1∩...∩C_s) = integral_L N(x) dx,

where N(x) is the exact compatible-translate count above. The right side is a finite rational sum over a common endpoint refinement and N is computed by integer CRT. When one speed is a unit and its sector is a singleton, N=1, giving length(L∩C)=length(L)/q, S102's K3. For q composite the same conclusion does not follow solely from q∤P; the correct condition is gcd(P,q)=1. When q divides all other speeds, their sector tests may be absorbed in L before applying the identity. Literal half-open labels are important for the pointwise register, although endpoints do not change rational total length.

## Replay

```js
const mod=(a,m)=>((a%m)+m)%m;
const gcd=(a,b)=>b?gcd(b,a%b):a;
const inv=(a,m)=>{for(let j=0;j<m;j++)if(mod(a*j,m)===1%m)return j;throw Error("inv")};
let checks=0;
for(let q=2;q<=14;q++)for(let P=1;P<=14;P++)for(let Q=1;Q<=14;Q++)
for(let b=0;b<q;b++)for(let c=0;c<q;c++){
 let d=gcd(q,P),e=gcd(q,Q),m=q/d,n=q/e,pred=0;
 if(b%d===0&&c%e===0){
  let r=mod(b/d*inv(P/d,m),m),s=mod(c/e*inv(Q/e,n),n);
  if(mod(r-s,gcd(m,n))===0)pred=q/(m*n/gcd(m,n));
 }
 let actual=0;
 for(let j=0;j<q;j++)if(mod(P*j,q)===b&&mod(Q*j,q)===c)actual++;
 if(pred!==actual)throw Error("bad");checks++;
}
if(checks!==198744)throw Error("count");
```

All 198,744 named pair checks pass. The proof already supplies arbitrary finite family count. It is an elementary rational commensuration proof and does not assert newly verified Lean code or the remaining LRC modules.

## Archive bridges

- [Composite cubic CRT seam](https://github.com/eliottcassidy2000/math/commit/f5f09f2a359f011b8ccb52f383bb95050dffc5d8): coprime projections organize exact local labels, while shared bits are carried through the seam.
- [Two-shift ramp compatibility](https://github.com/eliottcassidy2000/math/commit/f996cf91f2cc0ca9f4e3c6b84f2a200fe5a78a31): the common local phase is the joint witness, not separately optimized residues.
- [Entire marked central conjugacy fiber](https://github.com/eliottcassidy2000/math/commit/8186b42ce45bc4d067a8f949906022b706465ae5): the translate action has a precise stabilizer rather than an assumption that all translates are distinct. Our central stabilizer is the simultaneous kernel of the cyclic characters.
- Ramanujan's kinetic signed covariance retains named pair differences before averaging, and Cauchy's [lag wall support](https://github.com/eliottcassidy2000/each-problem/commit/e0fd85c5d0ccadb9b98b2bb45672db9216d62090) identifies cliques by a common congruence. The new CRT register computes each finite orbit's joint pattern even when the marginal counts alone agree.
