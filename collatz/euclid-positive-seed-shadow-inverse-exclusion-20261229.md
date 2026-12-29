# The positive seed shadow: all-scale Collatz reverse-height exclusion, and its exact ternary receipt tariff

Corpus pass 107/127, chunk49 (lines 17114–17576). We keep the underlying integer paths, not only a parity-word histogram. New results: exact one-odd-jump universality classification, and a reverse exclusion extending strictly beyond the retained ternary depth. No Collatz convergence claim.

## 1. Separate the known sufficient-set theorem from the sharper one-jump question

The source's universal progression 27+81·2^59 t is a special case of Kenneth Monks's established arithmetic-progression sufficiency theorem ([2006 primary paper](https://monks.scranton.edu/content/pubs/SufficiencyRev4.pdf)). However the explicit one-odd-jump receipt after the 59th shortcut is a stronger marked statement, and has an exact boundary.

Fix b≥1 and modulus M≥1. Let z=b+Mt,t≥0; require z odd when taking one accelerated odd jump U(z)=(3z+1)/2^{v₂(3z+1)}. For **every** positive odd y with 3∤y, there is such z with U(z)=y iff
[
\boxed{M=2^u3^v,\quad 2^u\mid (3b+1).}
]
Allow u,v≥0 and an empty 2-adic requirement when u=0.

Proof. A one-jump predecessor has z=(2^a y−1)/3,a≥1; equivalently 2^a y≡3b+1 mod 3M. If M has any odd prime q≠3, one can choose positive odd 3-units y divisible by q and others prime to q. They cannot both satisfy the fixed right-hand side mod q. If v₂(3b+1)=w<u, the congruence forces a=w, and the condition mod3 then fails for one of the two nonzero y residues (if w=0, a≥1 already fails). Otherwise choose a≥max(1,u) solving the one discrete log mod3^{v+1}; the primitive generator 2 has period 2·3^v there. Add a large multiple of that period to ensure z≥b. This supplies a genuine legal odd predecessor, not a formal residue solution.

For a parity cylinder of shortcut length L with h odd inputs, n=n₀+2^L·3^v t, the landing z=b+3^{h+v}t automatically meets the criterion. Thus every such marked dyadic/ternary cylinder has this explicit one-odd-jump universal-tail property. It does not extend in one jump to arbitrary extra primes even though Monks's multi-step sufficiency does.

For the source's 27 cylinder the landing b=23 and M=3^41, so the receipt exponent is one class mod 2·3^41, determined by 2^a y≡70 mod3^42. This explains how little a universal start's density says about its actual descent.

## 2. A universal exclusion of every smaller odd ancestor, not just a list of words

Let I_a(y)=(2^a y−1)/3, a≥1, when it is a positive odd integer. An inverse path of r odd steps is an iterated legal I_a. If y≡1 mod3^r, any such inverse word is also legal starting at 1: after j steps its difference from the corresponding seed state is divisible by 3^(r−j), and every integral inverse of a positive odd argument is positive and odd. The lift is exact:
[
I_{a_r}\cdots I_{a_1}(y)=z+ (2^A/3^r)(y−1),\quad A=\sum a_j,\quad z=I_{a_r}\cdots I_{a_1}(1)\ge1.
]
The inverse intercept is strictly negative, so 2^A/3^r>z≥1 for r≥1. Therefore NO smaller positive odd ancestor of y>1 can reach y in at most r accelerated odd jumps. This excludes all words, including arbitrary unbounded halving exponents. Pure even predecessors are larger as well. This property describes a starting state's incoming paths; no claim about fresh rivals joining at different points of a future ascent.

## 3. Exact first r-step slope from actual receipts of the seed 1

For each positive odd z that reaches 1, let ℓ(z) be its first-hit odd-jump count and a(z) the total halving valuation along those jumps (ℓ=a=0 at 1). There is a unique forward odd orbit, and after first hitting 1 the accelerated fixed point uses precisely a=2 at every jump. Hence the minimum total inverse exponent at depth r is
[
A_r=2r+\min_{z:\ell(z)≤r}\{a(z)−2\ell(z)\}.
]
This equality is over actual ancestors of 1, not all natural numbers. It uses no Collatz assumption. Put R_r=2^{A_r}/3^r. Since R_r>z for every nonempty receipt, a finite verified scan z<B certifies this minimum **exactly whenever its best candidate R_r<B**. Otherwise it still proves R_r≥B. This is the useful global exclusion: unvisited large ancestors cannot steal a smaller slope.

Moreover R_r→∞ unconditionally. For any fixed B, the candidate z<B that really reaches 1 has a finite ℓ(z); after that point repetitions multiply its slope by (4/3) per step. The number of such z is finite, and unvisited z≥B have slope>B already. Equivalently, if first-hit receipts for z<B are explicitly certified through their maxima, one can calculate a finite threshold for R_r≥B. No assumption that every z converges is needed for the qualitative claim.

Here are exact finite results for all 50,000 odd z<100,000 (all reach 1 in the replay), and the lower coefficient if cutoff prevents exactness. The minimizing receipts literally bring back 31 and 27:
|r|minimum exponent A_r if exact|witness|certified excluded odd depth|
|---:|---:|---:|---:|
|20|40|1|34|
|27|51|111|41|
|40|69|31|49|
|50|88|27|64|
|59|104|1215|76|
|70|123|871|90|
|100|173|6171|124|
|120|206|35655|147|
|129|221|77031|157|
|130|at least R_r≥100000|—|158|

The scan gives exact minimizing exponent at 125 of the depths 1…150, and a proved lower bound R_r≥100,000 at the others. At depth 129 the first-hit 77031 has total valuation221 and ℓ=129; at 130 all slopes exceed or equal100,000. These are not record first drop times; they concern total receipts from the actual seed.

## 4. Extra exclusion beyond the ternary precision

In a further s inverse steps, whether or not the seed shadow remains legal, positivity gives
[
I_a(x)+1\ge (2/3)(x+1).
]
If the known lower slope at the first r steps is L_r=Q_r/3^r≤R_r with integer Q_r, then every r+s-step ancestor satisfies
[
x+1\ge (2/3)^s(2+L_r(y−1)).
]
For odd y>1 with y≡1 mod3^r, y−1≥2·3^r. Thus **every** smaller positive odd ancestor is excluded through depth r+s whenever
[
\boxed{2^s Q_r−3^{r+s}\ge3^s−2^s.}
]
The inequality for s implies all shorter extensions by the monotonic bound. The table uses this exact integer condition, taking Q_r=2^{A_r} if exact, else B3^r. As R_r→∞, the number of certifiable extra steps tends to infinity as r grows. The extra exclusion is a quantitative consequence of actual finite seed receipts, not the mere r-digit legality constraint.

## 5. Simultaneous outward delay and inward exclusion

For any k,r, the CRT mark n≡−1 mod2^k, n≡1 mod3^r describes a nonempty progression of odd positive starts. They have k strictly increasing shortcut odd steps, yet the preceding theorem excludes ALL smaller odd ancestors through r+s. These are independent inward/outward tests.

Example k=r=59: the first positive simultaneous address is
7877183814696886449751205328257180333319913471.
Its first 59 shortcuts rise strictly, and no smaller positive odd ancestor can reach it in at most 76 accelerated odd steps. For r=130 and k=59, the integer-bank proof excludes through 158 odd steps. There is no upper bound on k in either class. The explicit starts lie in distinct CRT classes from the 27 sequence and do not assert that a long ascent never drops.

## 6. Replay

The following expression computes all first-hit receipt counts with BigInt, derives exact minima where the finite height fence warrants them, and otherwise uses the justified lower slope. It computes the entire 1…150 table, not a bounded inverse alphabet. Use console.log on the expression result.
```js
(()=>{
 const B=100000,cache=new Map([[1n,[0,0]]]),R=150;
 const best=Array.from({length:R+1},()=>({e:Infinity,n:null}));best[0]={e:0,n:1};
 function receipt(x){let trail=[];while(!cache.has(x)){let y=3n*x+1n,k=0;while(y%2n===0n){y/=2n;k++}trail.push([x,k]);x=y;if(trail.length>100000)throw Error("limit")}
 let [r,a]=cache.get(x);for(let i=trail.length-1;i>=0;i--){r++;a+=trail[i][1];cache.set(trail[i][0],[r,a])}return [r,a]}
 for(let n=1;n<B;n+=2){let [r,a]=receipt(BigInt(n));if(r<=R&&a-2*r<best[r].e)best[r]={e:a-2*r,n}}
 let cur={e:0,n:1},rows=[];
 for(let r=1;r<=R;r++){if(best[r].e<cur.e)cur=best[r];let L=2*r+cur.e,num=2n**BigInt(L),den=3n**BigInt(r);
 let exact=num<BigInt(B)*den,lo=exact?num:BigInt(B)*den;
 let s=0;while(lo*2n**BigInt(s+1)-den*3n**BigInt(s+1)>=3n**BigInt(s+1)-2n**BigInt(s+1))s++;
 rows.push({r,L,n:cur.n,exact,s,depth:r+s,ratio:Number(num)/Number(den)})}
 return {B,cache:cache.size,rows};
})()
```

## 7. Archive connections and remaining obstacle

* [27 as a record and inverse address](https://github.com/eliottcassidy2000/math/blob/main/05-knowledge/results/micro_macro_descent_atlas_20261205/COLLATZ-27-RECORD-BASIS-AND-OFF-DIAGONAL-POWERS.md): its 59-step first drop and 41 odd steps to 1 make distinctly different observers; the source's 37 odd steps to the first drop are not ℓ(27). The new height fence uses the complete receipt, retaining the sign of the inverse intercept.
* [27's delay entropy](https://github.com/eliottcassidy2000/math/blob/main/05-knowledge/results/collatz27_delay_entropy_20261129/README.md): the coefficient test is about forward descent; the inverse result uses positive legality at a seed and excludes every competing smaller ancestor locally, not just high-entropy histories.
* [Pythagorean projective power carrier](https://github.com/eliottcassidy2000/math/blob/main/05-knowledge/results/ports_owners_f1_20261025/f1_bridge.md): (2,1) cubed gives (63,16,65); mixed 2/3 exponent coordinates must be kept before reading the actual integer height. This is a literal algebraic connection, not numerical evidence of descent.
* Fermat's [complete halving alphabet and unique endpoint histories](https://github.com/eliottcassidy2000/each-problem/commit/ddefb59acd8ee76e626f7e62a6a0089cf8ff4a11) counts a bounded alphabet. The seed-shadow argument instead allows every exponent, and finite height limits the possible seed ancestors exactly.

The next test is a fresh-rival version **at an actual shared spill after a long forward ascent**, for which the reference seed must remain a positive integer along the prescribed word. This theorem does not rule out shorter rivals at subsequent orbit vertices, does not certify unbounded forward descent, and does not solve Collatz.
