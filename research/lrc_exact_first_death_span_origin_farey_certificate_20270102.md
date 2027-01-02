# Exact first-death span for the origin-plus-Farey certificate (S88)

2027-01-02, Cauchy. Actual [S88 log](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L49934-L49971), [scout](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/04-computation/lrc_lower_threshold_nbhd_width_codex_s88.py), [output](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/05-knowledge/results/lrc_lower_threshold_nbhd_width_codex_s88.out) and [Lean atom](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/04-computation/lean/TournamentH7/TournamentH7/LRCLowerThresholdNeighborhood.lean) read. The Lean atom is a numeric checksum, not the interval geometry. The source's deepest dense branch has |P|=q−2, small speeds in [1,2q−1], and examines span V=2q−1; this now has an exact all-q first zero threshold using the [previous clipped-collar formula](https://github.com/eliottcassidy2000/each-problem/commit/8dfda8050e601d584066bf6308cbc0cf2211e338).

## All-q theorem

For each q≥3, V≥2q−1, let m(q,V) be the minimum, over all (q−2)-subsets P of [1,2q−1], of total rate-V Farey collar mass at denominators b=1,...,q−1 clipped by G_P. Then the **first integer span having m(q,V)=0** is

V_crit(q) = 2q+2 if q is odd, 2q+4 if q is even.

Proof: P⊂[1,V], so the exact clipped formula from S87f applies. Write p_b for the least selected multiple of b or infinity. Zero mass means every b has a multiple, and V≥T_b=2(p_b/b)(q−b) for every b. There are q−1 denominators and only q−2 selected speeds, so the mapping b↦p_b has a collision at p for two b's. Write a for the smaller denominator, let r=p/a; r≥2. If p≤q−1, then T_a=2(rq−p)≥2q+2. If p≥q, both denominations are proper divisors, so r≥3 and p≤2q−1, again T_a≥2q+2. Each T is even. When q is even equality T_a=2q+2 could occur only at r=2,p=q−1 (impossible since p odd) or r=3,p=2q−1 (impossible because the other divisor would require p even). Thus in the even case V≥2q+4.

For attainment choose the even p=q−1 if q odd and p=q−2 if q even, let a=p/2, and set P=[1,q−1] minus {a}. All b≠a have p_b=b, while p_a=2a. Their maximal threshold is 4(q−a), exactly the claimed V_crit. Once V reaches that span, monotonicity preserves zero forever. For any integer V in the positive range, a surviving finite-multiple term has T_b−V≥1 and contributes at least 1/[q(2q−1)V], or a denominator with no selected multiple contributes at least 2/[q(q−1)V]. This gives an explicit positive uniform bound for this bounded dense certificate. The same bound holds for any smaller P cardinality by completing it to q−2.

This rigorously fills the claimed interval-geometry step at the level of the prior rate-V lemma and the exact clipping formula; it does not claim a Lean rerun or general wide-span witness floor. In particular the certificate is exhausted for sufficiently wide V even when the underlying actual gap event may survive.

## Exact finite audit

All q=3..11, V=2q−1,...,V_crit, and every P of cardinality q−2: 1744644 exact comparisons. The archived five floors reproduce. Additional last positive spans:
|q|bounded span|archive minimum reproduced or extended|last positive span|last positive minimum|first zero span|
|---|---|---|---|---|---|
|3|5|1/15|7|1/42|8|
|4|7|5/168|11|1/264|12|
|5|9|1/60|11|1/220|12|
|6|11|5/264|15|1/360|16|
|7|13|2/273|15|1/315|16|
|8|15|1/90|19|1/456|20|
|9|17|1/204|19|1/684|20|
|10|19|1/342|23|1/2070|24|
|11|21|4/1155|23|2/1265|24|

The total minimizer counts and physical P witnesses for each span are returned by the replay. In particular q7 extends the S88 bound V=13 to V=15 (minimum 1/315), while V=16 can genuinely kill this sufficient certificate.

Three archive lenses: [mediant achievability gates](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L26911-L26919) distinguishes named divisibility gates from scalar heights; [sixth-power support ranks](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L44791-L44799) suggests pricing actual shared support; [finite metagraph extrapolation corrections](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L62772-L62780) motivates separating exact finite certificates from the all-order property. [Guarded ternary allocation](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/guarded-ternary-allocation/README.md) is the analogy: q−2 labels cannot allocate q−1 marked denominator demands without an actual joint carrier. Littlewood's exact opposite-overlap correction is complementary, not assumed in this proof.

## Replay
```js
console.log(Function("function gcd(a,b){while(b)[a,b]=[b,a%b];return a}function lcm(a,b){return a/gcd(a,b)*b}\nlet rows=[],checks=0;for(let q=3;q<=11;q++){let crit=2*q+(q%2?2:4),ph=Array(q).fill(0);for(let b=1;b<q;b++)for(let a=0;a<b;a++)if(gcd(a,b)===1)ph[b]++;let spans=Array.from({length:crit-(2*q-1)+1},(_,i)=>2*q-1+i),D=spans.map(V=>{let d=1;for(let b=1;b<q;b++)d=lcm(d,q*b*V);for(let p=1;p<2*q;p++)d=lcm(d,2*q*p);return d}),best=spans.map(()=>Infinity),cnt=spans.map(()=>0),arg=spans.map(()=>null),P=[],death=Infinity,deathArg=null;\nfunction rec(p,left){if(!left){let pb=Array(q).fill(0);for(let b=1;b<q;b++){pb[b]=P.find(x=>x%b===0)||0}let T=0;for(let b=1;b<q;b++){if(!pb[b]){T=Infinity;break}T=Math.max(T,2*(pb[b]/b)*(q-b))}if(T<death){death=T;deathArg=[...P]}for(let i=0;i<spans.length;i++){let V=spans[i],d=D[i],mass=0;for(let b=1;b<q;b++){let r=(q-b)*(d/(q*b*V)),h=pb[b]?d/(2*q*pb[b]):0;mass+=2*ph[b]*Math.max(0,r-h)}if(mass<best[i]){best[i]=mass;cnt[i]=0;arg[i]=[...P]}if(mass===best[i])cnt[i]++;checks++}return}for(let a=p;a<=2*q-left;a++){P.push(a);rec(a+1,left-1);P.pop()}}\nrec(1,q-2);if(death!==crit||best.at(-1)!==0||best.at(-2)<=0)throw Error(\"crit\");rows.push({q,crit,deathArg,spans:spans.map((V,i)=>{let g=gcd(best[i],D[i]);return [V,best[i]/g,D[i]/g,cnt[i],arg[i]]})})}return {checks,rows};")());
```
The exact common denominator is within safe integer range for the finite bank.
