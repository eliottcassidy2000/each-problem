# Forty-four powered Proth primes force new period axes in the five Sierpiński candidates

**Unconditional finite-cover obstructions, not original positive-exponent primes.** This work constructs and independently verifies 44 actual primes of the form Q=k^r·2^n+1, with k one of the five remaining smaller multipliers (21181,22699,24737,55459,67607) and r an odd prime. They are not primes of the original form k·2^n+1. The method proves new mandatory prime factors of every finite cover period, a private-guard transfer, and much larger rigorous finite-cover period lower bounds.

In particular,

    59 | L for every finite prime cover of 21181,
    29 | L for every finite prime cover of 24737,
    31 | L for every finite prime cover of 55459.

These are one actual prime divisor of each semiprime coefficient. The earlier signed-order choice lists did not force these axes: all 56 choices for 21181 omit 59, all 24 choices for 24737 omit 29, and 264 of 408 choices for 55459 omit 31.

## 1. Symbolic power-index transfer

Let B be any finite set of odd primes covering k·2^m+1 for all positive m, allowing even a divisor equal to the term, and put L=lcm_{p∈B} ord_p(2). Let r be an odd prime and suppose Q=k^r·2^n+1 is prime.

If r∤L, choose a positive integer m satisfying rm≡n mod L. Some p∈B divides k·2^m+1. Raising k·2^m≡-1 to the odd power r gives p|Q. Thus p=Q, so Q∈B and d=ord_Q(2) divides L. Consequently the exact necessary disjunction is

    r | L  OR  d | L.

Moreover m is a **private root for Q relative to the covering bank**: any other covering prime at m would also divide Q, impossible. It does not assert that k·2^m+1 has no other prime divisor outside B.

This transports the [private-root CRT-digit lemma](https://github.com/eliottcassidy2000/math/blob/34fd58028e7c907ebe1fc9dd787577b288a86572/research/sierpinski_signed_prime_crt_digit_cover_lower_bound_20261213.md) to powered prime witnesses without needing the original term to be prime. If d=∏ℓ^a and r∤L, make one probe for every alternate value of each of the a lowest ℓ-adic digits of the private root in Z/L, retaining all other CRT coordinates and digits. Each probe leaves Q's class. A different guard covering two probes must also cover the root: for different axes its congruence is satisfied at zero displacement in every coordinate; for the same axis two distinct single-digit displacements force its modulus to be too shallow to distinguish the root. Thus all probes require separate guards, giving

    |B| ≥ 1 + Σ_{ℓ^a || d} a(ℓ−1).

In particular the conditional cost if the index 71 is missing for 22699 is at least 1,614,176 distinct covering primes, one of which is a 3,646-bit prime Q. The index 43 absent for 67607 gives at least 2,910,019 guards including a 3,651-bit Q. These are conditional tariffs, not substitutes for the previous unconditional guard counts. For any missing index Q itself must belong to the cover.

### Why the exact order has a power-index tariff

The following applies to any positive odd r. If Q=k^r·2^n+1 is prime, then gcd(r,n)=1: a common divisor >1 is odd and makes Q a sum of equal odd powers, with a nontrivial factorization. Put g=gcd(r,Q−1). Raising k^r·2^n≡-1 mod Q to (Q−1)/g gives

    2^(n(Q−1)/g) ≡ 1 mod Q.

Here g is odd, so (Q−1)/g is even, and r(Q−1)/g is a multiple of Q−1. Since gcd(n,g)=1 and d|Q−1, we conclude

    ord_Q(2) | (Q−1)/g.

In particular, for a squarefree k and r=p an odd prime factor of k, the p-adic order height is at most r−1; it is not r. Our three targeted own-factor primes attain exactly that maximal allowable height:

| k | r | n | exact ord_Q(2) |
|---:|---:|---:|---|
|21181=59·359|59|15148|2^15144·59^58·359^59|
|24737=29·853|29|1859|2^1856·29^28·853^29|
|55459=31·1789|31|20266|2^20265·31^30·1789^31|

Since r divides the displayed order in each case, either branch of the necessary disjunction forces r|L. These are the unconditional new axes claimed above. In addition a cover avoiding any other witness index must have enormous dyadic height and large powers of the coefficient's own prime factors in its period.

## 2. Exact 44-prime witness and order ledger

Each row certifies prime Q=k^r·2^n+1 and exact order d=2^v·k^r/c. The final column c records the odd order correction (normally 1). The computation uses the Proth condition 3^((Q−1)/2)≡−1 mod Q with k^r<2^n. If this holds, every prime divisor of Q has an element of multiplicative order with 2-adic valuation n, so is at least 2^n+1>√Q; hence Q is prime. Exact order is separately checked by modular powering at d and at d/p for each prime divisor p of d. All 44 were independently rerun with these direct modular tests, following the separate original search and order-extraction runs.

| k | r | n | v | c |
|---:|---:|---:|---:|---:|
|21181|3|524|523|1|
|21181|11|7228|7224|1|
|21181|13|2516|2511|1|
|21181|29|1828|1824|1|
|21181|31|4124|4123|1|
|21181|47|964|962|1|
|21181|59|15148|15144|59|
|21181|73|1196|1194|1|
|21181|79|1412|1411|1|
|21181|83|3364|3363|1|
|21181|97|1988|1987|1|
|22699|3|1010|1008|1|
|22699|5|1454|1449|1|
|22699|11|434|433|1|
|22699|29|758|754|1|
|22699|31|3730|3725|1|
|22699|67|1786|1784|1|
|22699|71|2618|2617|1|
|24737|3|61|58|1|
|24737|5|107|104|1|
|24737|11|7637|7636|1|
|24737|13|283|282|1|
|24737|17|1127|1120|1|
|24737|23|809|807|1|
|24737|29|1859|1856|29|
|24737|31|1033|1030|1|
|24737|41|1703|1702|1|
|24737|43|709|704|1|
|24737|83|1973|1972|1|
|55459|3|742|741|1|
|55459|5|194|191|1|
|55459|23|1274|1273|1|
|55459|29|1322|1320|1|
|55459|31|20266|20265|31|
|55459|37|586|583|1|
|55459|47|2006|2004|1|
|55459|59|2534|2533|1|
|55459|61|1666|1662|1|
|55459|73|1318|1317|1|
|55459|79|3970|3969|31|
|67607|3|521|519|1|
|67607|17|1899|1898|1|
|67607|23|493|490|1|
|67607|43|2961|2960|1|

The panel indices and their products are:

| k | number | witnessed prime indices R_k | product of R_k | unconditional new axis |
|---:|---:|---|---:|---|
|21181|11|3,11,13,29,31,47,59,73,79,83,97|49655416789174911|59|
|22699|7|3,5,11,29,31,67,71|705629595|none in panel|
|24737|11|3,5,11,13,17,23,29,31,41,43,83|110330135188845|29|
|55459|11|3,5,23,29,31,37,47,59,61,73,79|11194640899157985|31|
|67607|4|3,17,23,43|50439|none in panel|

All odd parts reach the maximum permitted by the power-index tariff, except the row (55459,79,3970), which has an additional factor31 drop. The three large own-factor searches proved their specific primes; no assertion is made that they are the first positive primes of the powered forms.

## 3. Stronger complete finite-period lower bounds

Use three independent previous constraints:

1. The [pinned signed-order menu proof](https://github.com/eliottcassidy2000/math/blob/2ee8db5170d084cfca1331b311eed027f2cc505d/research/littlewood_sierpinski_signed_cover_period_obstructions_20261213.md) gives a finite family of LCM values s, **one of which must divide L**, not merely a numerical minimum guaranteed to divide L.
2. The [21,181 deep-order proof](https://github.com/eliottcassidy2000/math/blob/34fd58028e7c907ebe1fc9dd787577b288a86572/research/ramanujan_sierpinski_21181_deep_order_density_obstruction_20261213.md), [our three other deep-order proofs](https://github.com/eliottcassidy2000/each-problem/commit/46951e7a684fd346739890f49020f6e43d1fd1ea), and [the certified negative prime for 67,607](https://github.com/eliottcassidy2000/math/blob/34fd58028e7c907ebe1fc9dd787577b288a86572/research/sierpinski_67607_forced_negative_prime_two_large_order_factors_20261213.md) give the following mandatory divisors D:
   * 21181: 28·9587737³.
   * 22699: 2·83·283·1429².
   * 24737: 2⁴·3²·541³.
   * 55459: 2·17·2113³.
   * 67607: 3·1913·3472967·13067773.
3. [Hardy's augmented smooth-order test](https://github.com/eliottcassidy2000/math/blob/34fd58028e7c907ebe1fc9dd787577b288a86572/research/hardy_sierpinski_joint_period_support_obstruction_20261213.md) and the augmented 67,607 support test cited above give one further prime divisor of L outside the entire signed-choice support and D-support, greater than the relevant cutoff (one million except 457278 for 24737). Every new index r and every prime factor of a new exact powered-prime order is below those cutoffs. The new outside prime is therefore independent of both new branches as well.

For each multiplier, compute

    M_k = min_s lcm(s, D, ∏_{r∈R_k}r).

If every witnessed index divides L, this is a necessary lower bound on the portion of L supported by the known factors. If instead any witnessed r absent from L is chosen, we can exclude r already forced by D, and its exact compulsory order d from this ledger is **larger than M_k**, in every case. Therefore an all-index solution gives the exact numerical minimum over the menu and powered-prime disjunction constraints.

The independent outside prime from item 3 multiplies the bound in both branches. This gives the stronger rigorously scoped numerical period bounds:

| k | M_k | independent prime at least | full necessary L at least |
|---:|---:|---:|---:|
|21181|68730064019305875550019224347652344345249134760|1000003|68730270209497933467645874405325387302282170507404280|
|22699|203075262475067670930|1000003|203075871700855096133012790|
|24737|7723852388383588202126169360|457279|3531955496307658829480052598771440|
|55459|917068267403826194391124497095880|1000003|917071018608628405869707670469371287640|
|67607|127519043588815098998581440|1000003|127519426145945865443878435744320|

This optimization is not a multiplication of old numerical LCM minima: it minimizes the actual choice states from the original signed certificate after adjoining the new divisibility constraints. For the missing-index branch, the product with the outside-prime factor remains valid because d has only 2 and prime factors of k.

## 4. Exact standalone extension of the prior signed certificate

First run the JavaScript block from the pinned [signed-order menu proof](https://github.com/eliottcassidy2000/math/blob/2ee8db5170d084cfca1331b311eed027f2cc505d/research/littlewood_sierpinski_signed_cover_period_obstructions_20261213.md) for its recursive prime certificates and menu data. The following block may be appended to that code. The witness verification itself is standalone, and the final section uses the existing named variables data, order, lcm from that pinned code.

```js
// [k,r,n,v,c] as in the table; exhaustive positive-witness checks.
const pwRecords=[[21181,3,524,523,1],[21181,11,7228,7224,1],[21181,13,2516,2511,1],[21181,29,1828,1824,1],[21181,31,4124,4123,1],[21181,47,964,962,1],[21181,59,15148,15144,59],[21181,73,1196,1194,1],[21181,79,1412,1411,1],[21181,83,3364,3363,1],[21181,97,1988,1987,1],[22699,3,1010,1008,1],[22699,5,1454,1449,1],[22699,11,434,433,1],[22699,29,758,754,1],[22699,31,3730,3725,1],[22699,67,1786,1784,1],[22699,71,2618,2617,1],[24737,3,61,58,1],[24737,5,107,104,1],[24737,11,7637,7636,1],[24737,13,283,282,1],[24737,17,1127,1120,1],[24737,23,809,807,1],[24737,29,1859,1856,29],[24737,31,1033,1030,1],[24737,41,1703,1702,1],[24737,43,709,704,1],[24737,83,1973,1972,1],[55459,3,742,741,1],[55459,5,194,191,1],[55459,23,1274,1273,1],[55459,29,1322,1320,1],[55459,31,20266,20265,31],[55459,37,586,583,1],[55459,47,2006,2004,1],[55459,59,2534,2533,1],[55459,61,1666,1662,1],[55459,73,1318,1317,1],[55459,79,3970,3969,31],[67607,3,521,519,1],[67607,17,1899,1898,1],[67607,23,493,490,1],[67607,43,2961,2960,1]];
const pfK={21181:[59,359],22699:[22699],24737:[29,853],
 55459:[31,1789],67607:[67607]};
function pwMod(a,b,p){let x=1n;for(;b;b>>=1n,a=a*a%p)if(b&1n)x=x*a%p;return x}
function pwGcd(a,b){while(b)[a,b]=[b,a%b];return a}
const pwLcm=(a,b)=>a/pwGcd(a,b)*b;
function pwPrimeSmall(n){for(let d=2;d*d<=n;d++)if(n%d===0)return false;return n>1}
const pwOrders=[];
for(let [k,r,n,v,c] of pwRecords){
 if(!pwPrimeSmall(r)||n%r===0||pfK[k].some(p=>!pwPrimeSmall(p))||
    pfK[k].reduce((a,b)=>a*b,1)!==k)throw Error("seed");
 const A=BigInt(k)**BigInt(r),Q=(A<<BigInt(n))+1n;
 if(A>=(1n<<BigInt(n))||A%BigInt(c)||pwMod(3n,(Q-1n)/2n,Q)!==Q-1n)
  throw Error("Proth");
 const d=(A/BigInt(c))<<BigInt(v),g=pwGcd(BigInt(r),Q-1n);
 if((Q-1n)%d||((Q-1n)/g)%d||pwMod(2n,d,Q)!==1n||
  [2n,...pfK[k].map(BigInt)].filter(p=>d%p===0n).some(p=>pwMod(2n,d/p,Q)===1n))
  throw Error("exact order");
 pwOrders.push({k,r,n,v,c,d});
}
const pwMandatory=pwOrders.filter(o=>o.d%BigInt(o.r)===0n)
 .map(o=>o.k+":"+o.r).sort();
if(pwMandatory.join()!=="21181:59,24737:29,55459:31")throw Error("forced axes");
const pwBase={
 21181:28n*9587737n**3n,22699:2n*83n*283n*1429n**2n,
 24737:2n**4n*3n**2n*541n**3n,55459:2n*17n*2113n**3n,
 67607:3n*1913n*3472967n*13067773n
};
const pwOutside={21181:1000003n,22699:1000003n,24737:457279n,
 55459:1000003n,67607:1000003n};
const pwExpected={"21181":"68730270209497933467645874405325387302282170507404280","22699":"203075871700855096133012790","24737":"3531955496307658829480052598771440","55459":"917071018608628405869707670469371287640","67607":"127519426145945865443878435744320"};
// This section reuses the independently certified signed menus:
for(const [k,_old,J,C,F] of data){
 if(!(k in pwBase))continue;
 let states=new Set([pwBase[k]]);
 for(const j of J){
  let os=[...new Set(F[j])].map(order),next=new Set();
  for(const s of states)for(const o of os)next.add(pwLcm(s,o));
  states=next;
 }
 const rr=pwOrders.filter(o=>o.k===k),prod=rr.reduce((a,o)=>a*BigInt(o.r),1n);
 const M=[...states].map(s=>pwLcm(s,prod)).reduce((a,b)=>a<b?a:b);
 if(rr.some(o=>pwBase[k]%BigInt(o.r)!==0n&&o.d<=M))
  throw Error("missing-index branch too small");
 // Every new index and every factor of the exact powered order is
 // below the previous support cutoff, so the outside prime is independent.
 if(rr.some(o=>BigInt(o.r)>=pwOutside[k])||
    pfK[k].some(p=>BigInt(p)>=pwOutside[k]))throw Error("independence");
 if(String(M*pwOutside[k])!==pwExpected[k])throw Error("period lower bound");
 console.log(k,rr.length,String(M),String(M*pwOutside[k]));
}
```

The base-D and outside-prime claims are the linked earlier exact proofs, not recomputed in this short extension. The 67,607 base uses the published certified negative signed prime of Helm, Moore and Samidoost as in that earlier proof.

## 5. Relation to the remaining unrestricted question

Filaseta–Finch–Kozek's [paper on powers of Sierpiński numbers](https://people.math.sc.edu/filaseta/papers/SierpinskiEtCoPapNew.pdf) constructs numbers whose first finitely many positive powers are all Sierpiński, and discusses the historical covering conjecture, including Izotov's algebraic-factorization alternatives. The present transfer isolates a precise reverse obstruction: if for a fixed k there are infinitely many odd prime r with at least one proved prime k^r·2^n+1, then k cannot admit any finite prime cover. Indeed a finite period has finitely many prime factors, so infinitely many distinct Q would be forced into its finite bank. Our 44-prime panel is a finite beginning, not a proof of infinitude.

Thus one explicit conditional route to the original five is: establish infinitely many powered-prime indices for each, and establish the **restricted** covering implication that every squarefree Sierpiński multiplier has a finite prime cover. Neither premise is proved here. The known algebraic-factorization loophole for perfect powers does not apply directly to these five squarefree coefficients: on every exponent progression n=s+dt, the polynomial k·2^s X^d+1 has reciprocal X^d+k·2^s, Eisenstein at any odd prime dividing k. This only rules out such a polynomial factorization method; it does not guarantee a prime value at X=2^t.

The exact order penalty and private-root transfer preserve the named arithmetic mark, as in the [signed prime-power refinement](https://github.com/eliottcassidy2000/each-problem/commit/a9c4ddc31fca3f78e5c5f6efa40f35a384eee911) and [actual prime-witness window nerve](https://github.com/eliottcassidy2000/each-problem/commit/39db4935e8c116c384d64f5472191ea8be12319a). They give a new obstruction extracted from literal prime witnesses of related powers rather than only an avoidance sieve.

No original multiplier is eliminated: unrestricted minimality of 78,557 still requires the five positive-exponent prime witnesses (or another unconditional argument).
