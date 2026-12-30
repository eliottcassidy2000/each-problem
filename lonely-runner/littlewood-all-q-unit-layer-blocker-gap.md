# Sharp unit-layer blocker gap and collective pinch compatibility

2026-12-30. Extends the named antipodal-grid and small-pair pinch arguments at the fourteen-runner threshold. This is a stopping certificate for a specified rational grid: it does not prove that all continuous times can be blocked or that every bank has a lonely time.

## 1. All-order arithmetic gap

For q>1 let U(q) be the unit group and set
```
C(q) = #{1≤j<q/14 : gcd(j,q)=1},   F(q)=2C(q)/φ(q).
```
Then, over **all q>1**,
```
F(q) ≤ 1/3, equality iff q=18;
F(q) ≤ 1/4 for q≠18, equality iff q∈{15,16,20,24,30}.
```
For q≤14 the fraction is zero.

Proof: inclusion-exclusion gives the exact count
```
C(q)=Σ_{d|q} μ(d) floor((q−1)/(14d)).
```
The difference between each floor and q/(14d) is in [−1,0). Positive Möbius terms never increase the sum; each of the 2^(ω(q)−1) negative terms contributes at most one to the error, and the d=1 positive term makes the inequality strict. Thus
```
C(q)<φ(q)/14 + 2^(ω(q)−1).
```
If φ(q)/2^ω≥28/3, this gives C(q)<φ(q)/8, or F(q)<1/4. The remaining possibilities are finite using the multiplicative identity
```
φ(q)/2^ω(q)=∏_{p^a||q} p^(a−1)(p−1)/2.
```
Only the factor for p=2 can be less than one, and it is always at least 1/2. Therefore in an exceptional q every odd prime p satisfies (p−1)/2<56/3, so p≤37. Enumerate these primes and their possible powers; after the p=2 branch, each new prime or increase in exponent multiplies the displayed ratio by at least one, so a branch reaching 28/3 can be discarded permanently. There are exactly 98 exceptional q>1, the largest 630. Exact unit counts on this small factor-complete bank give the displayed gap: only q18 exceeds 1/4, at 2/6=1/3; precisely the five listed q equal 1/4. The code below verifies the entire finite exception bank, rather than assuming an arbitrary q cutoff. (The weaker 1/3-only threshold φ/2^ω≥21/4 leaves just 47 exceptions, largest330.)

## 2. Named pinch layers and local shields

Take a pair of positive speeds a,b with D=a+b, g=gcd(a,b), s=D/g, and 2≤s≤14. At times t=m/D, the two phases are opposite modulo one, and with A=a/g coprime to s they both have clearance≥1/14 iff s does not divide m. For each d|D, the named layer m=(D/d)u, u∈U(d), is therefore pair-safe iff d does not divide g. The top d=D layer is always pair-safe.

A blocker c is a **global shield** if D divides c; exclude such blockers in the following collective analysis. It may nevertheless be a **local shield** on a proper layer d, meaning d divides c, in which case all points in that layer are blocked. Otherwise put q=d/gcd(c,d)>1. The blocker image on U(d) is c' u modulo q, where c'=c/gcd(c,d) is a unit modulo q. The natural projection U(d)→U(q) is surjective with equal-size fibres, by prime-power CRT. A strict blocker hit occurs precisely at the image residues ±j for the integers counted by C(q). Thus the fraction of that named layer blocked by c is exactly F(q), independently of its unit multiplier, though the actual subset depends on that multiplier.

A layer with no local shield requires at least three blockers. Three suffice only when 18 divides d, all three reduced orders are q=18, and their inverse antipodal pairs partition U(18) (three distinct pairs). If 18 does not divide d, or no q18 blockers are used on the layer, at least four are required.

For equality at four without q18, all four reduced orders belong to E={15,16,20,24,30}, and the four forbidden subsets must be disjoint. For each such q, C(q)=1 and φ(q)=8, so its forbidden subset is the inverse image of one antipodal unit pair in U(q). Two such subsets at moduli q_i,q_j intersect iff their selected unit residues agree up to sign modulo gcd(q_i,q_j), by CRT.

This gives the exact top-layer compatibility classification for four blockers without q18. Combine orders15 and30 into class A, because U(30)→U(15) is an isomorphism. Let B=20, C=16, E'=24. Distinct classes can be disjoint only A–B (common modulus5 or10, with two antipodal unit classes) or C–E' (common modulus8, also with two classes). All other cross common moduli have one antipodal unit class, so intersection is unavoidable. A four-subset partition is therefore either within one class (all four distinct fine pairs), or a 2+2 partition across A/B or C/E': each group selects both fine pairs lying above its chosen coarse antipodal class, the other group above the other coarse class. This is a necessary and sufficient partition condition for the named unit layer.

## 3. Collective lower bound across the entire pair-safe grid

Without a global shield, three blockers cannot cover the whole grid. Indeed, top-layer coverage by three forces all three orders q_D=18 and gcd(c,D)=h=D/18. The layers d=D/2 and d=D/3 then have reduced orders9 and6 respectively for each of those blockers, since gcd(c,d)=gcd(h,d). These orders give zero blocked fraction. At least one of those layers is pair-safe: d=D/p divides g=D/s exactly when s divides p, and s≥2 cannot divide both2 and3. Hence at least four non-global-shield blockers are necessary (indeed for D≤14 coverage is impossible because the top layer has zero blocker fraction).

### Exact small D count, 15≤D≤28

Every proper divisor q of D is at most14. Thus top-layer coverage requires unit blockers (q_D=D); C(D)=1, and each covers precisely one unit antipodal pair. Exactly φ(D)/2 such blockers are necessary and sufficient for the top layer, and none hits a nonunit pair-safe time.

For each prime p|D except p=s when s is prime, m=p is pair-safe. Only a proper order q=p can hit it: all proper orders≤14 hit iff q divides m, and order1 is excluded by the global-shield guard. Thus an extra blocker with q_D=p is required for each such p. Conversely one of each, e.g. c=D/p, covers all nonunit pair-safe m: any such m has some prime divisor of gcd(m,D); if the only prime divisor were s with s prime, the time would not be pair-safe. Hence the exact minimum is
```
φ(D)/2 + ω(D) − 1[s is prime].
```
The constructed blockers can be made distinct positive speeds by adding D-multiples to representatives; their orders differ from the pair's order s when needed. Unit order D also differs from s≤14<D.

In particular:
* D=15, s=3 or5: four unit-pair blockers and one proper-layer shield, total **five**. The proper pair-safe layer needing a shield is d=3 or5 respectively.
* D=18, s=2 or3: three unit-pair blockers and one proper-layer shield, total **four**. For s=2, layer6 needs the shield; for s=3, layer9 does. The s=2 algebraic case corresponds to equal pair speeds and is excluded if the original pair is required distinct.
* D=18, s=6 or9: three unit-pair blockers plus both proper-layer shields (d=6 and9), total **five**. A single blocker cannot shield both without being a global shield, since lcm(6,9)=18.

These small-pinch values are for covering the entire pair-safe rational grid, not for proving a global obstruction in continuous time.

## 4. Complete arithmetic replay

```js
const P=[2,3,5,7,11,13,17,19,23,29,31,37];
const gcd=(a,b)=>b?gcd(b,a%b):a;
const rows=[];
function rec(i,q,phi,w){
  if(i===P.length){
    if(q>1&&3*phi<28*2**w) rows.push({q,phi,w});
    return;
  }
  rec(i+1,q,phi,w);
  const p=P[i];
  for(let Q=q*p,F=phi*(p-1);3*F<28*2**(w+1);Q*=p,F*=p)
    rec(i+1,Q,F,w+1);
}
rec(0,1,1,0);
rows.sort((a,b)=>a.q-b.q);
let eq4=[],above4=[];
for(const {q,phi,w} of rows){
  let C=0;
  for(let j=1;14*j<q;j++)if(gcd(j,q)===1)C++;
  if(6*C>phi)throw Error("one-third bound");
  if(6*C===phi&&q!==18)throw Error("unexpected one-third equality");
  if(8*C===phi)eq4.push(q);
  if(8*C>phi)above4.push([q,C,phi]);
}
if(rows.length!==98||rows.at(-1).q!==630||
   JSON.stringify(eq4)!=="[15,16,20,24,30]"||
   JSON.stringify(above4)!=="[[18,1,6]]")
  throw Error("exception enumeration");
console.log({exceptions:rows.length,max:rows.at(-1).q,eq4,above4});
```

All arithmetic in the exception replay is exact integer arithmetic; the largest exceptional modulus is 630. The factor-recursion proof, not a finite empirical scan of q, is what establishes the all-order gap.