# Multiplicative Egyptian expansions: exact finite search and unbounded Mersenne overhead

Transfer 637 raw374, [Kind-Pasteur March 15 S116d4](https://github.com/eliottcassidy2000/math/commit/6771c6e0ad55bdf1df80c57cef720ba4f21d8693). The rational law R_aR_b=R_c, R_a=(a+1)/a, exactly conjugates c=ab/(a+b+1) to ordinary multiplication. It is a *partial* operation at positive integer labels, not an everywhere-defined monoid. Earlier transfers 629–635 give the finite prime telescope census through two million, global products with no legal local bracketing, and full cotangent Smith laws; neither the source's finite 10,000-prime census nor its biological numerical echoes establishes a universal integer cutoff. Here we use the homomorphism to study minimal factor count with no restriction on intermediate bracketings.

## 1. Greedy existence and exact two-factor compiler

For rational T=P/Q>1 in lowest terms, define the shortest length ℓ(T) of a decomposition into factors R_a with positive integer indices a, repetitions allowed. The trivial telescope from Q through P−1 shows ℓ(T)≤P−Q. More economically choose the biggest admissible R_a≤P/Q, namely a=ceil(Q/(P−Q)). The residual ratio is Pa/[Q(a+1)], whose unreduced numerator-minus-denominator is a(P−Q)−Q, an integer in [0,P−Q−1]. Reduction only decreases that difference. This proves termination in ≤P−Q steps and gives a multiplicative analogue of the ordinary Egyptian fraction greedy algorithm (compare [Bloom–Elsholtz survey](https://www.math.tugraz.at/~elsholtz/WWW/papers/bloom-elsholtz-naw5-2022-23-4-237.pdf)). If a≥2 and residual>1, the next greedy index is at least a²: the previous target is <R_(a−1), so the residual <R_(a−1)/R_a=R_(a²−1). Consequently the denominators can grow rapidly, and greed is not a shortest-prefix theorem.

For exactly two factors and D=P−Q, the integer guard is
```
(Da−Q)(Db−Q)=PQ.
```
Both factors on the left are positive because each R_a<T. Conversely any positive divisor pair x y=PQ with x≡y≡−Q mod D gives (a,b)=((Q+x)/D,(Q+y)/D), and every pair is so obtained. This extends the pronic formula at D=1 to arbitrary rational target. It is a finite marked factorization criterion, not a statement that all longer products have legal binary intermediate labels.

If a *legal integer-labelled binary tree* has root c and k leaves, a child label ≤(c+1)²−1 by the pronic divisor formula. Along any depth≤k−1 path, label+1 at most squares each step. Thus the exact maximal reachable leaf index is (c+1)^(2^{k−1})−1, attained by repeatedly splitting the largest child using (a+1,a(a+2)). The unrestricted global-product problem has no such assumed tree; transfer630's irreducible triple proves this distinction necessary.

## 2. Near-Mersenne products require growing nonbinary overhead

For integer N, each factor ≤2, hence ℓ(N)≥ceil(log₂ N). We prove the excess over that trivial bound is *unbounded* on Mersenne targets, independently of their primality.

**Gap lemma.** For an integer T≥2 and any product R=∏_{i=1}^r R_(a_i)<T (indices nondecreasing), put C=r(2T+1). Then
```
T−R ≥ 1/[2 C^(2^r−1)].
```
Proof. Let D_i=∏_{j≤i}a_j and R_i=∏_{j≤i}R_(a_j), with D_0=R_0=1. T−R_i≥1/D_i since the product numerator before reduction is integer. Suppose δ=T−R<1/(2 C^(2^r−1)). Induct D_i≤C^(2^i−1), hence δ<1/(2D_i). Then R/R_i−1≥1/(2TD_i). By sorted indices, R/R_i≤(1+1/a_(i+1))^(r−i). Taking logarithms and using log(1+x)≥x/(1+x), log(1+1/a)≤1/a, gives a_(i+1)≤r(2TD_i+1)≤C D_i. This closes the induction. At i=r, δ≥1/D_r≥C^(−(2^r−1)), contradiction. The bound is deliberately coarse but uniform and effective; no estimate on the primes is used.

Now N=2^m−1 with m≥2 and k=ℓ(N)=m+j. Let r be the number of indices a≥2 in a shortest decomposition. Since those factors ≤3/2 while the other k−r factors equal2,
```
(3/4)^r ≥ 2^(−j)(1−2^(−m)),
r log₂(4/3) ≤ j+1.
```
The product of the r nonbinary factors equals T(1−2^(−m)), T=2^(r−j). As this product is >1, r−j≥1 and T≥2 is integer. The gap lemma applied to δ=T 2^(−m) forces
```
m ≤ 1+log₂T +(2^r−1)log₂[r(2T+1)].
```
Since T≤2^r, m=O(r·2^r), or r≥log₂m−O(log₂log₂m). Substituting in the first inequality yields the all-order theorem
```
ℓ(2^m−1) ≥ m + log₂(4/3)·log₂ m − O(log₂ log₂ m).
```
This is an *archimedean length obstruction* for almost-maximal products, not a residue obstruction or a claim about actual tournament counts.

Along m=2^h, the bound's logarithmic scale is sharp. Indeed
```
2^(2^h)−1=∏_{j=0}^{h−1}(2^(2^j)+1)
         =∏_{j=0}^{h−1}2^(2^j) R_(2^(2^j)).
```
It uses m−1 copies of 2 and h additional factors. Therefore ℓ(2^m−1)≤m−1+log₂m on that subsequence, and the overhead is Θ(log m) there. This is a concrete Fermat-factor/Mersenne bridge without requiring any Fermat number to be prime.

## 3. Exact finite minimum-length census

For an arbitrary positive rational P/Q>1 and exactly k remaining factors, sort indices and impose lower bound lo. The first index a must satisfy
1. a≥max(lo,ceil(Q/(P−Q))) to keep the residual ≥1;
2. Q(a+1)^k≥P a^k (necessary since all remaining indices are ≥a);
3. a≤kP/(P−Q), from log(P/Q)≤k log(1+1/a)≤k/a and log(P/Q)≥(P−Q)/P.

Recurse on (Pa,Q(a+1),k−1,a) after gcd reduction. All comparisons are exact integers, so there are no numerical cutoff ambiguities. The terminal k=1 case is the single index Q/(P−Q) if an integer and at least lo.

Complete census of integers N=2,…,4096 (4,095 targets), searching from ceil(log₂ N) upward and retaining one shortest sorted factorization: overhead 0,1,2,3,4 occurs respectively 78,504,1638,1643,232 times. The recursion used 489,147 calls, 617,618 candidate edge tests. Selected echoes:
```
N    ℓ(N)   one list of labels (1^j means j copies of 1)
7     4     1²,2,6
15    5     1³,2,4
21    6     1⁴,4,20
28    6     1⁴,2,6
42    7     1⁵,4,20
60    7     1⁵,2,4
63    8     1⁵,2,4,20
127   10    1⁶,2,4,18,380
255   10    1⁷,2,4,16
144   8     1⁷,8
1440  12    1¹⁰,4,8
2047  15    1¹⁰,2,4,16,292,149430
4095  15    1¹¹,2,4,16,272
```
First integer at which ordinary multiplicative greed is nonminimal is 37: greedy uses five copies of 1 then 7,86,11136 (length8), but shortest is five copies of 1 then 8,36 (length7). At 119 greed uses 11 versus optimum 9.

Compact replay in JS with BigInt (finite search bound as proved):
```js
function gcd(a,b){while(b)[a,b]=[b,a%b];return a}
function sol(p,q,k,lo){
 let g=gcd(p,q);p/=g;q/=g;
 if(p===q)return k===0?[]:null;
 if(k===0)return null;
 let D=p-q,min=(q+D-1n)/D;if(min<lo)min=lo;
 if(k===1)return q%D===0n&&q/D>=lo?[q/D]:null;
 let ub=BigInt(k)*p/D,K=BigInt(k);
 for(let a=min;a<=ub;a++){
   if(q*(a+1n)**K<p*a**K)break;
   let p2=p*a,q2=q*(a+1n);
   if(p2===q2)continue;
   let r=sol(p2,q2,k-1,a);if(r)return[a,...r];
 } return null;
}
const hist={};
for(let N=2;N<=4096;N++){
 let base=32-Math.clz32(N-1),k=base;
 while(!sol(BigInt(N),1n,k,1n))k++;
 hist[k-base]=(hist[k-base]??0)+1;
}
console.log(hist);
```

## Archive/peer bridge

* [Sylvester–Mersenne lossless](https://github.com/eliottcassidy2000/math/blob/0f4e1a55b618fb65c5d0cf0004e86bdc09c3041d/07-reflections/sylvester-mersenne-lossless.md) distinguishes the two multiplicative cascades. Here the Mersenne line pays diverging overhead and Fermat factors give the matching logarithmic upper construction along a subsequence.
* [Skew Sylvester doubling THM-447](https://github.com/eliottcassidy2000/math/blob/0f4e1a55b618fb65c5d0cf0004e86bdc09c3041d/01-canon/theorems/THM-447-skew-sylvester-doubling.md) yields Mersenne spectral radii from a binary recursion; our length bound isolates the cost of the missing single unit near a pure power of 2.
* [Seven/twenty-one Mersenne Fano archive](https://github.com/eliottcassidy2000/math/blob/0f4e1a55b618fb65c5d0cf0004e86bdc09c3041d/05-knowledge/results/seven_twentyone_mersenne_openai_math_20261006.md) identifies an actual order-seven Paley special structure. The new ℓ(7)=4 and ℓ(21)=6 are exact factorization tariffs in a different model, not Hamilton nonexistence.
* Peer [Sylvester local prime-power clock](https://github.com/eliottcassidy2000/each-problem/commit/f21b4dd8cdb09690276f706f4b881369409212c3) keeps the whole q-adic address; the Mersenne overhead here is instead a genuine real gap bound, unaffected by passing every finite residue test.

Next: sharpen the constant log₂(4/3) in the Mersenne lower bound, or prove whether all global products of k factors attain the same largest-index bound as legal binary trees. Both questions are separate from actual tournament path realization. Do not treat the archived market estimates or readiness claims as verified; this transfer is mathematical only.
