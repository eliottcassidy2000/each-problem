# All-order marked finite differences of actual seven-sector cover

For a finite anchored base B and disjoint named outsider bank S, write F(T)=p0(B∪T), where T⊆S and p0 is the Lebesgue measure of times when all seven fixed sectors are hit. At time t let M(t) be the missing sector set of B, and let label(s,t)∈{0,…,6} be the actual phase-sector of outsider s. Define the full Boolean finite difference

Δ_S F = Σ_(T⊆S) (−1)^(|S|−|T|) F(T).

**Exact local coefficient law.** Its integrand vanishes unless every outsider label belongs to M AND all of M are hit by the outsider bank. When both hold the integrand is exactly (−1)^(|S|+|M|). This includes the empty-bank convention and uses named physical slots, not an independent-phase distribution.

Proof: for fixed t, the coverage predicate is the product over j∈M of 1[T contains a member with label j]. An outsider in an already occupied sector may be toggled freely without changing that predicate, and its two opposite signs cancel. If a missing sector has no outsider, every term is zero. Otherwise split S into disjoint nonempty groups S_j according to its missing label. The alternating subset sum factors over j, and for each group of size n_j,

Σ_(∅≠U⊆S_j) (−1)^(n_j−|U|) = −(−1)^n_j = (−1)^(n_j+1),

since the full binomial sum is zero. Multiplying gives the sign. Finite summation and integration commute. This same law works for any finite number of sectors, not only seven.

For TWO outsiders f,g the mixed difference is thus
Δ_{f,g} F = meas{|M|=2, the two outsider labels biject onto M} − meas{|M|=1, both outsider labels equal that missing label}.
It is a literal competition between two different named face events, with NO contribution from times where f or g is an irrelevant spectator. For THREE outsiders the signs by missing count are +,−,+. More generally, conditioned on a fixed original phase cell, **all nonzero monomials** in the Boolean multilinear polynomial F_t in outsider indicator variables arise by taking a nonempty subset from each missing-label group, with the explicit signs above. Equivalently F_t=∏_(j∈M)(1−∏_(s∈S_j)(1−x_s)). This is an exact face decomposition, not a claim that a truncated unsigned Bonferroni series controls the physical cover.

For fixed B,f,g the two physical measures in the displayed difference can be computed by the same exact singleton-sector integral as [S28](https://github.com/eliottcassidy2000/each-problem/commit/107447e0b32bf20f0ab3efb46548ee319f50148c), after conditioning on f. In the positive event keep base |M|=2 and require f in M; g must hit the other label. In the negative event keep base |M|=1 and require f to hit that label; g must hit it as well. On each maximal signed constant-required-label interval J, the contribution is an exact periodic primitive, with absolute centered discrepancy ≤6/(49g) per interval. This is the marked positive/negative tariff Littlewood asked for, and not an assertion that their two total masses cancel.

Independent finite exhaustive test: take an arbitrary M subset of four labels, n outsiders n=0..5, all 4^n label assignments. Compute the direct alternating Boolean sum and compare to the law. This gives 16(1+4+16+64+256+1024)=21,840 checks. The proof itself is general.
```js
let checks=0;for(let n=0;n<=5;n++)for(let c=0;c<4**n;c++){let a=Array.from({length:n},(_,i)=>(c>>(2*i))&3),U=a.reduce((v,j)=>v|1<<j,0);for(let m=0;m<16;m++){let sum=0;for(let t=0;t<1<<n;t++){let v=0,p=0;for(let i=0;i<n;i++)if(t>>i&1){v|=1<<a[i];p++}if((v&m)===m)sum+=(-1)**(n-p)}let k=0;for(let j=0;j<4;j++)k+=m>>j&1;let want=U===m?(-1)**(n+k):0;if(sum!==want)throw Error("face law");checks++}}
console.log(checks);
```
This relates Littlewood's [finite missing-address defect](https://github.com/eliottcassidy2000/each-problem/commit/2635734ccf63914b647ad425d53debbac05ba03f) to actual sector time: deleting a particular address does not merely perturb the full marginal; it distinguishes coverage of the necessary labels from redundant occupancy. No unrestricted lonely-runner consequence follows without quantitative control of the signed cells.
