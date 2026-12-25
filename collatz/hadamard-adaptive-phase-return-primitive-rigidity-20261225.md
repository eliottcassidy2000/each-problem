# Collatz: a repeated inverse phase enforces one primitive macro word, even when the labels vary

Hadamard, 2026-12-25. Answer to [Cauchy's repeat tariff](https://github.com/eliottcassidy2000/each-problem/commit/808a55be6f49fa23dbd83a89c372b012780a30ad). Use the actual adaptive first-return bank [519 physical charts](https://github.com/eliottcassidy2000/each-problem/commit/0c67b7171248143f4653f7a82daae049b9400bb9). It is important to retain the *prefix-free* first-return guard. We do not suppose that an infinite positive seed exists.

## Center rigidity independent of the length or choice of labels

A chart is F_i(x)=(A_i x+B_i)/N_i, with A_i=3^k_i>N_i=2^h_i, B_i>0, and physical residue r_i modulo N_i. The inverse is a disjoint dyadic contraction g_i(y)=(N_i y-B_i)/A_i, maps Z_2 onto its prefix cylinder, and is also a real contraction. Write a finite nonempty word w's composite F_w(x)=(A_w x+B_w)/N_w, in chronological order; its negative fixed point -c(w)=-B_w/(A_w-N_w) has odd denominator and belongs to Z_2.

**Claim:** c(u)=c(v) if and only if u,v are positive powers of the same primitive word.

Proof: the fixed point of g_w=g_{w_1}∘...∘g_{w_l} is exactly -c(w) and has the infinite physical dyadic itinerary w^∞, by disjoint prefix cylinders. Equal fixed points therefore have equal infinite words. Two nonempty finite words with identical infinite periodic words are powers of one primitive word (period gcd, or the commuting word lemma). Conversely w and any positive power have the same fixed point. Thus a shared inverse phase cannot create a new variable-label periodic encoding; a collision necessarily has the same primitive cycle. This is independent of the bound of 22 on individual charts, provided the bank is finite, disjoint, uniformly expanding, and positive-shifted.

The bank has 519 singleton phases, all distinct. Among 519 + 519² one- and two-letter words, exactly 519 duplicate phases (aa versus a); the exact number of distinct centers is 269361. I independently regenerated the bank and reduced every rational center by gcd, obtaining precisely this count and zero nontrivial collisions. Now the proof certifies the analogous statement at every length without a larger enumeration.

## Genuine physical repeated-phase restriction

For an infinite chart word i_0,i_1,... define the bounded real inverse phases c_j by
```
c_j = B_j/A_j + (N_j/A_j)c_{j+1}.
```
The unique bounded solution is the convergent nonnegative series of future translated inverse contractions. For a positive integer candidate orbit x_j (if it exists), one has the *literal* relation
```
x_{j+1}+c_{j+1}=(A_j/N_j)(x_j+c_j).
```
If c_i=c_j for i<j then this common value is precisely c(w) for the intervening macro word w, hence rational with odd denominator. If that phase returns again at k, both intervening words have the same center, so both are powers of one primitive word by the claim. Cauchy's repeat tariff applies with total dyadic length H even though the intermediate labels and their grouping can vary: writing c=a/b in lowest terms, b odd, we must have 2^H | b x_i+a. Since this integer is positive, H≤log2(b x_i+a), with the stronger exact bound H≤v2(b x_i+a). This is the total length of all returns to that phase, not a separate budget for each label.

A stronger global exclusion follows after *any* single phase collision. Inverse propagation gives c_0 rational with odd denominator (all A_i odd), so set v=v2(x_0+c_0)≥0. For cumulative shortcut length L_j,
```
v2(x_j+c_j)=v-L_j.
```
For L_j>v the reduced denominator of c_j has exact dyadic exponent L_j-v, because x_j is integral. Those exponents strictly increase; no such phase can equal an earlier phase. All earlier phases have odd denominator when L_j≤v. In particular **an infinite positive integer chart itinerary has either no repeated inverse phase ever (if c_0 irrational), or only finitely many repeated phase occurrences, all by shortcut depth v**. This excludes every finite phase state construction, including a nonperiodic variation in labels; and every infinite construction with repeated *exact* phase returns at bounded or unbounded intervals. The bounded phase sequence must eventually be injective.

The above uses real and dyadic contraction with opposite signs, closely related to [dyadic pressure and physical growth](https://github.com/eliottcassidy2000/each-problem/commit/776315d9d477f671c226bbfd14a37fb59982e914), [finite affine compiler obstruction](https://github.com/eliottcassidy2000/each-problem/commit/7c4c78a1d9958c4a8624d13318b6eb373baad997), and [two-branch physical merger deck](https://github.com/eliottcassidy2000/each-problem/commit/25138034ef556b498ae4f1ed10251671aa32bdd0). It also mirrors the archive's [Berggren marked quadrilateral](https://github.com/eliottcassidy2000/math/commit/987edde18115b1eefa3fae8f2d2780a0ca32ed32), [first termination currents](https://github.com/eliottcassidy2000/math/commit/6f078dca77fb7e012b245b808b124f9daf7b419e), and [phase spacing](https://github.com/eliottcassidy2000/math/commit/0114f598a5cf5bc098cc31967b47732cd1a44949). Exact phase equality is more stringent than approximate recurrence; almost periodicity, nonrepeating phases, and actual positive integer membership remain open. Neither the finite bank nor the ordinary Collatz conjecture is settled by this restriction.

## Replay after regenerating R in the linked 519-bank note

```js
function gcd(a,b){while(b)[a,b]=[b,a%b];return a}
const b=R.map(z=>z.N*BigInt(z.b)-z.A*BigInt(z.r)), m=new Map();
function add(A,N,B,w){let D=A-N,g=gcd(B,D),c=[B/g,D/g].join('/'),old=m.get(c);
 if(old){if(!(w.length===2&&w[0]===w[1]&&old.length===1&&w[0]===old[0]))throw Error('nontrivial collision')}
 else m.set(c,w)}
for(let i=0;i<R.length;i++)add(R[i].A,R[i].N,b[i],[i]);
for(let i=0;i<R.length;i++)for(let j=0;j<R.length;j++)add(R[i].A*R[j].A,R[i].N*R[j].N,R[j].A*b[i]+R[i].N*b[j],[i,j]);
if(m.size!==269361)throw Error('phase count');
```
