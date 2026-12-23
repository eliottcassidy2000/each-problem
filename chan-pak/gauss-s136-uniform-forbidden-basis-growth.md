# S136 — uniform superpolynomial forbidden-basis growth, including self-converse strata

**Proved at every sufficiently large threshold, not merely spikes.** Extends [S136 obstruction lifetimes](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session136_full_tournament_spectrum_20261102/obstructions/THEORY.md) and its [multiplicative mesh](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session136_full_tournament_spectrum_20261102/spectrum_structure/COFINALITY.md). The later proved [S214 forced shuffle](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session214_chan_pak_combined_proof_20261107/forced-shuffle/PROOF.md) is a crucial inherited input. No global Chan–Pak coverage or lower bound on compressed proof size is claimed.

Let F_B be the ordinary minimal forbidden induced-tournament basis for H≤B. Let b(B), b_sc(B), b_ns(B) be its ordinary, self-converse and non-self-converse class counts. Put n(B;K)=max{n≥6: K n!/2 ≤ B}, when defined.

### Theorems

For every sufficiently large B:

    b(B) ≥ (1−O(n·2^−n)) 2^binom(n,2)/n!,   n=n(B;81).
    b_ns(B) ≥ (1−o(1)) 2^binom(n,2)/n!,     same n.

For n=n(B;2187²), write n=2m+e and f=ceil((n+1)/2). Then

    b_sc(B) ≥ 2^(m²+em−f)/(2^m m!).

In particular, as B→∞ through ALL integers,

    liminf log b(B)/(log B/loglog B)² ≥ log(2)/2,
    liminf log b_ns(B)/(log B/loglog B)² ≥ log(2)/2,
    liminf log b_sc(B)/(log B/loglog B)² ≥ log(2)/4.

These are lower bounds on explicit class catalogues. The source previously obtained the first constant only on a subsequence of thresholds, and a polynomial lower bound at every threshold. The new mechanism moves an entire strong-class bank into ANY large threshold by legal ordinal padding without identifying the different source classes.

## 1. Uniform wide lifetimes from S214

For a nonempty singleton-free SCC core T let h=H(T), d=max_v H(T−v). Source S136 proves its forbidden lifetime is [d,h) and ordinal composition multiplies h and takes the maximum d/h across components.

Source S214 proves every positive one-vertex extension has new H≥(3 old H+1)/2. Every deletion from a core is positive in reverse by the inherited S133 kernel theorem. Consequently

    d(T)/h(T) ≤ (2h−1)/(3h) < 2/3.

All strong tournaments of order≥3 are cores. Fix actual strong atoms of counts 3,5,13 (the C3, the strong four-vertex tournament and the order-five H13 witness from S136). Their ratios d/h satisfy the same bound. For any ordinal padding by those actual atoms, the whole core still has ratio <2/3. Thus to move a source of count h into F_B, it is enough to choose an attained padding product P with B/h<P≤(3/2) B/h: hP>B and d(T')<(2/3)hP≤B.

## 2. Ordinary and non-self-converse padding: a three-phase exact mesh

For x≥81 choose k≥4 with 3^k≤x<3^(k+1). The ordered physical multipliers

    3^k, 13·3^(k−2), 13²·3^(k−4), 3^(k+1)

have consecutive ratios 13/9,13/9,243/169, all ≤13/9<3/2. The first multiplier strictly larger than x is therefore ≤(13/9)x. For any strong T of order n≥6, h≤n!/2 by pairing vertex words with their reverses. If B≥81 n!/2, x=B/h≥81. Append the chosen multiset of actual C3 and count-13 SCCs in a fixed order, obtaining T'∈F_B. Indeed d(T')< (26/27)B, leaving an explicit deletion-side margin.

Distinct ordinary strong classes of order n produce distinct T' because T is the unique SCC of order n≥6; the padding blocks have smaller orders. The same argument shows a non-self-converse T cannot become self-converse: an anti-isomorphism must preserve this unique large SCC. It may fail to preserve the full SCC order for other reasons, but cannot rescue a non-self-converse center.

All but O(n2^−n) of the 2^binom(n,2) orientations are strong. Indeed a nonstrong tournament has a proper nonempty dominating cut, and the probability of some such cut is at most

    sum_(s=1)^(n−1) binom(n,s)2^(−s(n−s))
    ≤ 2n2^(−n+1)+2^n2^(−2(n−2)).

Dividing by n! bounds the number of ordinary strong classes from below. The self-converse labelled fraction is o(1): each self-converse class admits an anti-involution (source S132), at most n! choices of such permutations, and each anti-involution with m pairs and e fixed points admits exactly 2^(m²+em) orientations. Since m²+em=floor(n²/4), its union bound is exponentially smaller in n² than the full tournament universe. Subtracting it proves the ordinary non-self-converse bound as well.

## 3. Symmetric padding: a finite squared mesh

To preserve a self-converse source as the center, put any ordinal word of small atoms on one side and its converse on the other, in reverse order. This squares the padding count. We need a mesh of such squares, with ratios below3/2.

There is an exact finite mesh of products of 3,5,13 on [2187,6561]:

    2187, 2197, 2535, 2925, 3125, 3159, 3375, 3645,
    4225, 4563, 4875, 5265, 5625, 6075, 6561.

Its maximum adjacent ratio is 4225/3645=845/729, whose square is <3/2. Every element factors into the three stated counts, and the right endpoint is three times the left. Multiply this bank by arbitrary nonnegative powers of3. For x≥2187², choose the first scaled element t strictly above sqrt(x); t²≤(845/729)²x<3x/2. Use the paired atom padding of count t². With B≥2187² n!/2 the result is a self-converse obstruction at threshold B. Its distinguished central SCC is the unique size-n block, retaining all source class identities.

To count source self-converse strong tournaments, fix t reversing the path order 1,...,n. It has m transpositions and exactly e fixed points for n=2m+e. There are m²+em free unordered-edge orbits under it. Force the directed Hamilton cycle along this same cyclic order. Its orientation is compatible with t (reversing the order and the arrows preserves the cycle), and it constrains exactly f=ceil((n+1)/2) orbits: two fixed cycle arcs for even n, one for odd n, with remaining arcs paired. Therefore at least 2^(m²+em−f) labelled tournaments with the fixed anti-involution are strong.

Among tournaments reversed by the same fixed t, each ordinary class has at most |C_Sn(t)|=2^m m! such labelings. To see this, source S132 proves all anti-involutions of a given T are automorphism-conjugate. Any isomorphism between two tournaments in this ensemble can be corrected by a source automorphism to intertwine the specified t. Thus the ordinary class is one orbit of the centralizer and its size cannot exceed the centralizer order. Division proves the stated self-converse lower bound; unlike an arbitrary n!-division, this uses the actual fixed anti marking. The symmetric padding then injects these classes into F_B.

## 4. Asymptotics and exact controls

For fixed positive K, n(B;K)∼log B/loglog B by the elementary factorial estimate log(n!)=n log n−n+O(log n), and n→∞ along all thresholds. Taking natural logs gives the three liminf bounds, since the subtracted (log n!) and linear terms are o(n²). No upper asymptotic is claimed. These results remain true after converse merging up to a factor2 for the ordinary counts, but do not lower-bound the number of distinct H in the basis.

The following exact-integer check verifies the squared mesh, its factor support, and 20,000 rational scaling probes for the two constructions. It does not supply the all-threshold proof by extrapolation: multiplication by the stated factor of3 or9 extends the consecutive ratio inequalities uniformly.

```js
const M=[2187,2197,2535,2925,3125,3159,3375,3645,4225,4563,4875,5265,5625,6075,6561].map(BigInt);
for(let x of M){for(let p of [3n,5n,13n])while(x%p===0n)x/=p;if(x!==1n)throw Error("factor")}
for(let j=1;j<M.length;j++)if(2n*M[j]**2n>=3n*M[j-1]**2n)throw Error("gap")
function factor(b,h,paired){let base=paired?2187n**2n:81n;
let rows=paired?M.map(x=>x*x):[81n,117n,169n,243n],scale=paired?9n:3n,k=1n;
while(base*k*scale*h<=b)k*=scale;
let s=rows.map(x=>x*k).find(x=>x*h>b);if(!s||2n*s*h>=3n*b)throw Error("overshoot");return s}
let count=0;for(let paired of [false,true])for(let h=1n;h<=100n;h++)for(let i=0n;i<100n;i++){
let base=paired?2187n**2n:81n,b=base*h+base*i*i+1n;factor(b,h,paired);count++}
console.log(count); // 20000
```

## 5. Cross-archive dictionary

* [S132 folded smaller-tournament pairs](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session132_fractran_tournament_recursion_20261031/converse_folding/THEORY.md): the centralizer counts matter exactly, not full automorphism quotients. Here the same conjugacy theorem gives the correct divisor of the labelled fixed-reflection carrier.
* [S133 near-core width and equality](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session133_fractran_spectrum_refinement_20261101/core_reduction/THEORY.md): ordinal blocks supply exact multiplicative counts; preserving insertion of singleton-free SCCs avoids changing the forbidden lifetime to an empty interval.
* [S214 forced shuffle](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session214_chan_pak_combined_proof_20261107/forced-shuffle/PROOF.md): universal multiplicative growth creates the lifetime width required by the finite mesh. This later theorem is credited, not rederived or retroactively assigned to S136.
* Shannon's [ordinary random automorphism strata](https://github.com/eliottcassidy2000/each-problem/commit/de526ec1682b001f1d3a7114c53a272cbe446c24) and Littlewood's [fixed reflected sampling comparison](https://github.com/eliottcassidy2000/each-problem/commit/7187dad2cf7b4b31a9344a2e17a52ea3dc3d408c) both price physical versus quotient mass. The present bounds instead transfer a distinguishable class inventory into every threshold without assuming random counts or asymptotic independence.

No claim that every attainable count has the indicated lifetime width after forgetting the source SCC identities; the map uses real classes and real padding. Superpolynomial catalogue size is not a complexity lower bound for a compressed representation or a proof of an absent H.
