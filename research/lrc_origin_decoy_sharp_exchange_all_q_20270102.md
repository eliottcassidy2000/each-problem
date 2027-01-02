# All-order sharp origin-decoy exchange and exact no-origin minimizers (S89)

2027-01-02, Cauchy. Actual [S89 log](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L49888-L49909), [divisor-depth scout](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/04-computation/lrc_origin_decoy_depth_ledger_codex_s89.py), and [stored output](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/05-knowledge/results/lrc_origin_decoy_depth_ledger_codex_s89.out) read. This source predates our [general S87f clipping formula](https://github.com/eliottcassidy2000/each-problem/commit/8dfda8050e601d584066bf6308cbc0cf2211e338) in the bounded V=2q−1 case; credit the actual source for the proper-divisor ledger. The new result settles its sampled origin-decoy preference for all q and provides the exact minimizers without 1.

Let V=2q−1, q≥3, and R(P) the full clipped origin-plus-proper rate-V Farey mass, as in S89. The exact contribution of b is φ(b) max(0,2(q−b)/(qbV)−1/(q p_b)), p_b the smallest chosen multiple or infinity.

## Sharp exchange

For every nonempty P⊂[2,V], put m=min P and P'=(P minus {m})∪{1}. Then

R(P)−R(P') ≥ 1/(2qV),

with equality attainable for every q and every cardinality 1≤|P|≤q−2. In particular EVERY global fixed-cardinality minimizer contains 1, with no extrapolation assumption.

Proof: the origin contribution goes from 2(q−1)/(qV)−1/(qm)>0 to zero. A proper denominator can lose only if b|m, and then the increase in its contribution is at most φ(b)/(qm), also at most its full collar length. The sum of φ(b) for all proper divisors b≥2 of m, including b=m, is m−1. Subtracting the crude increase from the origin saving gives −1/(qV); we now recover the missing slack.

If m<q, the b=m term is bounded by its whole collar 2φ(m)(q−m)/(mqV), less than φ(m)/(qm) by φ(m)(2m−1)/(mqV). Thus net gain is at least [φ(m)(2m−1)−m]/(mqV)≥(m−1)/(mqV)≥1/(2qV). If m≥q, denominator m is absent from the proper bank, so the net gain is at least φ(m)/(qm)−1/(qV)≥1/(qV), since φ(m)≥2 and m≤V. Equality at the stated sharp tariff is obtained when P={2} plus any needed number of distinct odd speeds >2: only b=2 changes, from killed to full collar. This proves the claim.

The same sharp gap is the archive's empirical nondivisor separation margin. For b∤p, the nearest center distance is ≥1/(bp), hence after subtracting δ_b and hole radius 1/(2qp) the margin is at least (1/b−1/(2q))/p−(1/b−1/q)/V ≥1/(2qV). Equality at b=2,p=V (odd), a=1 and nearest j/p. This identifies the same physical exchange tariff and geometric separation without assuming arithmetic coincidence.

## Exact no-1 branch

In the deepest dense branch |P|=q−2, omitting 1 forces origin mass at least

(2q−3)/(2q(2q−1)).

Attainment P={2,...,q−1} kills all proper denominators, and p_min=2. More precisely the unique *form* of minimizers is: for every b=2,...,floor(q/2), choose b; for every b>q/2 up to q−1, choose exactly one of b or 2b. These requirements involve pairwise disjoint choices. To see completeness, a selected speed p kills the b-collar iff it is a multiple and 2(p/b)(q−b)≤2q−1. For b≤q/2 only p=b qualifies. For b>q/2, p=b or2b qualify. If p≥3b qualifies, the inequality would imply b≥(4q+1)/6 and hence p≥(4q+1)/2>2q−1, impossible. Therefore each selected speed kills at most one proper denominator. To attain the minimum, every proper denominator must be killed and min P=2; exactly q−2 labels exhaust the disjoint choices. At q=3 choose 2 rather than 4 to retain min P=2; for q≥4, 2 is already forced. The number of no-1 optimizers is exactly 2^(q−1−floor(q/2)) for q≥4 and 1 at q=3.

This does not give the exact with-1 minimum at every q, nor general LRC. It proves the origin-decoy observation and the no-1 branch without enumeration.

## Exact audit

893258 exchange comparisons for every nonempty |P|≤q−2 through q=9 and all deepest banks q=10..12. Independently enumerate the with-1 branch at deepest size. Finite values:
|q|minimum gain|with-1 minimum|without-1 minimum|with / without optimizer counts|
|---|---|---|---|---|
|3|1/30|1/15|1/10|1/1 |
|4|1/56|5/168|5/56|1/2 |
|5|1/90|1/60|7/90|2/4 |
|6|1/132|5/264|3/44|2/4 |
|7|1/182|2/273|11/182|4/8 |
|8|1/240|1/90|13/240|4/8 |
|9|1/306|1/204|5/102|8/16 |
|10|1/380|1/342|17/380|4/16 |
|11|1/462|4/1155|19/462|16/32 |
|12|1/552|13/2484|7/184|16/32 |

The source's q=3..10 scan reproduces; q11 and q12 extend it. The sharp gain holds even for other cardinalities. The simultaneous separation is a literal convexity/divisor argument, not independence.

Three archive lenses: [cap universe nesting](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L31221-L31229) keeps actual supports; [cocycle obstruction atlas](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L47031-L47039) retains named exchange edges; [matching-complex/tournament code](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L65123-L65131) gives an analogy for independent slots with actual disjoint carriers. [Adaptive pivot charging](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/adaptive-pivot-charging/README.md) motivates charging only the removed minimum multiple.

## Replay
```js
console.log(Function("function gcd(a,b){while(b)[a,b]=[b,a%b];return a}function lcm(a,b){return a/gcd(a,b)*b}let checks=0,rows=[];for(let q=3;q<=12;q++){let V=2*q-1,D=1,ph=[];for(let b=1;b<q;b++){D=lcm(D,q*b*V);ph[b]=0;for(let a=0;a<b;a++)if(gcd(a,b)===1)ph[b]++}for(let p=1;p<=V;p++)D=lcm(D,2*q*p);function val(P){let n=0;for(let b=1;b<q;b++){let p=P.find(a=>a%b===0)||0;n+=2*ph[b]*Math.max(0,(q-b)*(D/(q*b*V))-(p?D/(2*q*p):0))}return n}\nlet minimum=Infinity,witness=null,deep=[Infinity,Infinity],cnt=[0,0],P=[];\nfunction test(){let m=P[0],f=val(P),g=val([1,...P.slice(1)]),gain=f-g;if(gain<D/(2*q*V))throw Error(JSON.stringify({q,P,gain,D}));if(gain<minimum){minimum=gain;witness=[...P]}if(P.length===q-2){for(let [i,x] of [[1,f]]){if(x<deep[i]){deep[i]=x;cnt[i]=0}if(x===deep[i])cnt[i]++}}checks++}\nfunction rec(p,left){if(!left){test();return}for(let a=p;a<=V-left+1;a++){P.push(a);rec(a+1,left-1);P.pop()}}\nif(q<=9){for(let k=1;k<=q-2;k++)rec(2,k)}else rec(2,q-2); P=[1];function recWith(p,left){if(!left){let x=val(P);if(x<deep[0]){deep[0]=x;cnt[0]=0}if(x===deep[0])cnt[0]++;return}for(let a=p;a<=V-left+1;a++){P.push(a);recWith(a+1,left-1);P.pop()}}recWith(2,q-3);\nlet gg=gcd(minimum,D);rows.push({q,D,minGain:minimum/gg+\"/\"+D/gg,witness,deep:deep.map(x=>{let g=gcd(x,D);return x/g+\"/\"+D/g}),cnt})}return{checks,rows};")());
```
