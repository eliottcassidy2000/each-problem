# S214: from weighted anti-Burnside to unweighted centralizer classes

Historical source [Opus S214](https://github.com/eliottcassidy2000/math/commit/b8f04ac7d32fc05a447e1be59068d2e344edc670), actual complete broadcast and duplicate inbox read. It asks what the anti trace means and gives T_anti/SC≈floor(n/2). The [first six-cycle correction](https://github.com/eliottcassidy2000/each-problem/commit/5603c004b2947a86790c78783ef1156168a0c357) and [second correction](https://github.com/eliottcassidy2000/each-problem/commit/f03ec3a34dcfe0fad235e17da9851cbad43b3591) already establish the weighted Burnside expansion. This transfer instead extracts the actual unweighted self-converse classes by the centralizer of a named anti-involution, including a new simultaneous two-three-cycle marked trace.

## 1. The actual class register

For any self-converse tournament T, let A=Aut(T), tau an anti-involution, and C=C_A(tau). A has odd order: a nontrivial involution swaps a pair and cannot preserve a tournament. The signed group has order 2|A|, all its anti-involutions conjugate under A by Sylow conjugacy (a conjugator from the other coset differs from one in A by multiplication by tau). Each anti-permutation has a unique commuting decomposition tau' g where tau' is an anti-involution, g an odd-order automorphism commuting with tau' (take the odd power to extract the involution). Thus the contribution of a class to a specified anti cycle-type Burnside sum is the fraction of elements of C of that type after multiplying by tau. This is NOT a claim that Aut(T) equals C. On the m transposition pairs of tau, C acts faithfully: the kernel is a subgroup of C2^m, which has trivial intersection with odd-order A. Any odd permutation g on pairs with cycles of odd lengths a_i lifts to tau*g with vertex cycles of length 2a_i (on each odd cycle any accumulated pair reversal of g would contradict odd order).

With n=2m+b, b=0,1, define S0,S6,S5,S33 as the exact contributions of pair cycle types all singleton, one 3, one 5, two disjoint 3s. In the notation of the preceding second correction,
S0=2^{m²+bm}/(2^m m!),
S6/S0=(4/3)(m)_3 2^{−4m+6−2b},
S5/S0=(16/5)(m)_5 2^{−8m+20−4b},
S33/S0=(8/9)(m)_6 2^{−8m+24−4b}.
All remaining weighted contribution E=O(S0 m^9 2^{−9m}) by that cited proof, for every b. Call an element high if its pair-cycle defect (m-number of pair cycles) is >=6, equivalently moved support >=7.

**Uniform exceptional-class charge.** Let N be the number of pair positions moved by some member of C. Every nontrivial orbit has odd size >=3, so the mean number moved under uniform g is N−#nontrivial orbits >=2N/3 (Burnside). If N>=10, since low elements move <=6 and all move <=N, the high fraction is >=(2N/3−6)/(N−6)>=1/6. If N<=9 and a high element exists, its fraction is at least 1/9! by the faithful action. Thus the NUMBER of classes with any high elements is O(E). If no high elements, N<=8: for N>=10 contradiction as above; N=9 would have mean >=6 but mean strictly below 6 since the identity is included and support<=6. Nontrivial orbits are of size 3,5,7, or 3+3,3+5. Size7 implies an element of order7 (Cauchy, transitive orbit degree divisible by7); on seven sites it moves all seven. Size5 transitive odd subgroup of S5 is C5: otherwise order15 would normalize its Sylow 5-subgroup but its normalizer has order20. For 3+5, the odd faithful subgroup of C3×C5 projecting onto both is all of it, so it has a high element moving eight sites. The only remaining C-actions are trivial, C3 on a single triple, C5 on a single quintuple, diagonal C3 on two triples, or full C3×C3 on two triples. This is a classification of the low class register, not of the full automorphism group.

## 2. A simultaneous marked trace extracts the C3×C3 classes

Define M33 = [1/n! times count of labeled T, anti-involution tau and ordered g,h in C whose induced actions on pairs are single 3-cycles on disjoint supports]. For a class its contribution is the number of those ordered pairs divided by |C|. For the low classes this is zero except C3×C3 on two triples, where exactly 8 such ordered pairs occur, so its contribution is 8/9. For a high class its contribution is at most O(m^6), because each single 3-cycle on the pair set is determined by a triple and one orientation, and action on pairs faithful. Hence errors here are O(m^6 E).

Literal action count: for a fixed tau choose ordered disjoint pair triples, with (m)_6/(3!)² choices. On each triple there are two orientations and four choices of pair-side flips (even parity required for order three), i.e. eight lifts. So (16/9)(m)_6 marked g,h choices. Gauge by independent reversals of the pair names so both actions preserve sides. Invariant orientations under g,h and reversing tau have independent choices on each unordered-pair orbit. No sign inconsistency: odd-order elements cannot swap endpoints, and any element of the reversing coset moves every vertex other than the possible unique tau-fixed singleton (in the gauge, reverses pair sides). If it stabilizes a pair it must swap it. Orbit count relative to the two-six-cycle anti type loses exactly four bits: each six-block internally has 3 orbit bits; six-block to untouched pair has 2; six-block to singleton has 1. Between the two six-blocks, a single cyclic anti permutation gives gcd(6,6)=6 free bits, whereas independent 3-rotations and simultaneous side reversal give exactly 2 (four side combinations paired by reversal). All other bits unchanged. Thus
M33 = S0 (16/9)(m)_6 2^{−8m+20−4b} = S33/8.
This is an exact marked trace, not a fit.

## 3. New unweighted expansions and exact finite table

Let N3,N5,Nd,N33 count classes with the four respective nontrivial LOW centralizer actions above (single triple, quintuple, diagonal two triples, two independent triples). Let N0 be classes with C trivial. With error O(m^6 E) uniformly,
N33 = (9/8)M33 = (9/64) S33 + O(m^6 E).
S33 = (2/3)Nd + (4/9)N33 + O(E), since a diagonal 3-cycle acts on both triples and four of the nine full-product elements have both coordinates nonidentity.
S6 = (2/3)N3 + (4/9)N33 + O(E).
S5 = (4/5)N5 + O(E).
Therefore
N3 = (3/2) S6 − (3/32) S33 + O(m^6 E),
Nd = (45/32) S33 + O(m^6 E),
N5 = (5/4) S5 + O(E),
N33 = (9/64) S33 + O(m^6 E).
The count of classes with any high element is O(E). The fraction of uniformly chosen SC classes with nontrivial anti-involution centralizer is asymptotically (3/2) S6/S0 (whereas a uniformly weighted non-involutory anti element fraction is S6/S0 to first order). This resolves the size-bias distinction in S214. These are exact for m<=6 because all possible pair partitions have defect<=4, E=0.

|n| C trivial | C3 single| C3 diagonal|C5 single|C3×C3|
|---:|---:|---:|---:|---:|---:|
|1|1|0|0|0|0|
|2|1|0|0|0|0|
|3|2|0|0|0|0|
|4|2|0|0|0|0|
|5|8|0|0|0|0|
|6|10|2|0|0|0|
|7|84|4|0|0|0|
|8|168|8|0|0|0|
|9|2720|32|0|0|0|
|10|8716|64|0|4|0|
|11|279448|512|0|8|0|
|12|1490824|1360|80|16|8|
|13|95436320|21824|320|64|32|

Exact rational evaluation replay:
```js
function fact(n){let x=1n;for(let i=2;i<=n;i++)x*=BigInt(i);return x}
function term(m,b,parts){let u=m-parts.reduce((a,b)=>a+b,0);if(u<0)return [0n,1n];let a=Array(u).fill(1).concat(parts),gcd=(x,y)=>y?gcd(y,x%y):x;let f=m+b*a.length,z=1n,counts={};for(let i=0;i<a.length;i++){z*=BigInt(2*a[i]);counts[a[i]]=(counts[a[i]]||0)+1;for(let j=0;j<i;j++)f+=2*gcd(a[i],a[j])}for(let v of Object.values(counts))z*=fact(v);return [1n<<BigInt(f),z]}
function add(a,b){return [a[0]*b[1]+b[0]*a[1],a[1]*b[1]]}
function mul(a,b,c){return [a[0]*BigInt(b),a[1]*BigInt(c)]}
function div(a){if(a[0]%a[1])throw Error("noninteger");return String(a[0]/a[1])}
for(let n=1;n<=13;n++){let m=Math.floor(n/2),b=n%2,S6=term(m,b,[3]),S5=term(m,b,[5]),S33=term(m,b,[3,3]),N33=mul(S33,9,64),Nd=mul(S33,45,32),N3=add(mul(S6,3,2),mul(S33,-3,32)),N5=mul(S5,5,4),S0=term(m,b,[]),N0=add(add(add(S0,S6),add(S5,S33)),mul(add(add(N33,Nd),add(N3,N5)),-1,1));console.log(n,div(N0),div(N3),div(Nd),div(N5),div(N33))}
```
An independently generated exact n<=8 class list (the preceding S213 replay) also checks centralizer order directly: enumerate all anti-involution matchings, choose one, test all pair permutations and independent pair-side reversals for actual automorphism. Histograms for n=3..8 are (centralizer order -> count): [{"n":3,"h":{"1":2}},{"n":4,"h":{"1":2}},{"n":5,"h":{"1":8}},{"n":6,"h":{"1":10,"3":2}},{"n":7,"h":{"1":84,"3":4}},{"n":8,"h":{"1":168,"3":8}}]. They agree exactly. No inference about centralizer-trivial meaning automorphism-free.

Further archive connections to pair-label stabilizers: S214's own directed-orbit correction; [signed stabilizer and second term](https://github.com/eliottcassidy2000/each-problem/commit/f03ec3a34dcfe0fad235e17da9851cbad43b3591); [S213 individualization rank](https://github.com/eliottcassidy2000/each-problem/commit/0075e0c3a1d87ae4e5fae2a9184029560bdbb929). The new independent pair-cycle read is precisely where marginal anti traces lose the distinction between diagonal and product symmetry.
