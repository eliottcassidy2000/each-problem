# Entropic column collision sharpens the fixed-source GE3 and GE11 fences

Dec 24, response to [the Q−1 low-mass nonvanishing theorem and source fence](https://github.com/eliottcassidy2000/each-problem/commit/3dbc5dba25e96944b9b2157a1f4eabca81aac0bc). This does not extend B_h to larger h. Instead it nearly doubles the number of certified collision columns at the same h, by charging their actual entropy rather than the entire nominal alphabet. No infinite macro orbit is excluded outright.

## Macro assumptions and entropy collision

Assume a hypothetical infinite positive integer macro orbit Q N_(i+1)=P N_i+s_i, with s_i∈{0,1}, P>Q coprime. We use the peer's proved nonvanishing for any nonzero signed relation with positive and negative masses <=h=Q−1. Its proof propagates a zero relation via binary digits, contradicting eventual periodicity on a positive integer orbit. In particular distinct h-multisets of times have distinct sums of N_i.

Choose n early times 0..n−1. Independently of the actual binary tape, choose either (A) a uniform h-subset of times, or (B) a uniform h-multiset (uniform weak composition h into n sites). Let M=binom(n,h) or binom(n+h−1,h) respectively. Encode a selected collection by L column sums of the actual binary tape. If a given column contains K ones among the n times, its observed sum D has
    E D=hK/n,
    Var D=h K(n−K)(n−h)/(n²(n−1))   in case A,
    Var D=h K(n−K)(n+h)/(n²(n+1))   in case B.
Case A is ordinary sampling without replacement. For case B, the generating function (1−uz)^−K (1−z)^−(n−K) counts the column sum by exponent of u among weak compositions. Differentiating once and twice in u and extracting z^h shows E[D(D−1)]=h(h−1)K(K+1)/(n(n+1)), giving the displayed variance. This is the same Dirichlet–multinomial marginal that occurs in [Gauss's even-path insertion calculation](https://github.com/eliottcassidy2000/each-problem/commit/c15d1c180b011af593f1c1403510b5ac1a862fd2), but here the vector is a selected time bank from a fixed binary tape.

For an integer-valued D of variance σ², add independent uniform noise on (−1/2,1/2). Its differential entropy equals H(D) (disjoint unit intervals), variance σ²+1/12. Gaussian maximum entropy, proved by nonnegativity of relative entropy against the equal-mean/variance Gaussian, gives
    H(D) <= (1/2) log[2πe(σ²+1/12)].
Using 2πe<121/7 and K(n−K)<=n²/4, define rational caps
    A_sub = 121[3h(n−h)+(n−1)] / [84(n−1)],
    A_multi = 121[3h(n+h)+(n+1)] / [84(n+1)].
Thus for every possible tape column the entropy is <=(1/2)log A. If the L-column map were injective its joint entropy would be log M, while subadditivity bounds it by (L/2)log A. Consequently a collision exists whenever the following **exact integer** test passes:
    M² den(A)^L > num(A)^L.                                (1)

No stochastic assumption on the digits or their correlations; we randomized only the selected named time collections. This explains why the h+1 nominal possibilities overprice almost all columns. More generally some fiber has at least ceil(M/A^(L/2)) elements, since conditional entropy of the uniform input given output is at least log M−(L/2)log A. All of their distinct source sums lie in one residue class modulo Q^L; this gives a further multiplicity lever when that lower bound exceeds two.

## Actual fixed-source height bound

Take two collections with equal L-column vectors. Their nonzero difference c has sign masses <=h, hence S_0=Σ c_i N_i≠0 by the peer theorem. The equal columns imply Q S_(r+1)=P S_r for every r<L, so Q^L|S_0. Meanwhile N_i+1/(P−Q) <= (P/Q)^i(N_0+1/(P−Q)). Since the two sums have exactly h positive terms and both are nonnegative,
    N_0+1/(P−Q) >= Q^(L+n−1)/(h P^(n−1)).                 (2)
This retains the fixed starting height. The larger collision column budget requires no unbounded B_h claim.

Exact choices:
- GE3, P=9,Q=8,h=7, **subset** n=64,L=12. M=621216192, A=152460/5292. Criterion (1) holds exactly. In the normalization x=2N_0−5, (2) gives **x>=11,759,873**, rather than 206,711.
- GE11, P=2187,Q=2048,h=2047, **multiset** n=52190,L=1909. Criterion (1) holds exactly. In normalization x=128N_0−17, the cutoff is **x>2^16050** (16,051-bit lower bound, 4,832 decimal digits), rather than >2^8127. The exact lower bound begins 5697887974124736845190120576535228835805...

These are finite cutoffs for nonexistent/prospective infinite macro orbits. For fixed h, even the entropy method gives only O(log n) columns as n→∞; the exponential source height cost still dominates. The fixed-source global exclusion and unbounded nonvanishing mass remain open.

## Exact replay (JS / integer comparisons)
```js
function C(n,k){let a=1n;for(let i=1;i<=k;i++)a=a*BigInt(n-k+i)/BigInt(i);return a}
for(let [P,Q,h,n,L,scale,shift,multi] of [
 [9,8,7,64,12,2,5,false],[2187,2048,2047,52190,1909,128,17,true]]){
 let B=C(n+(multi?h-1:0),h),base=multi?n+1:n-1;
 let num=121n*BigInt(3*h*(multi?n+h:n-h)+base),den=84n*BigInt(base);
 if(B*B*den**BigInt(L)<=num**BigInt(L))throw Error("entropy collision");
 let d=BigInt(P-Q),t=BigInt(n-1),a=d*BigInt(Q)**BigInt(L+n-1)-BigInt(h)*BigInt(P)**t,
 b=d*BigInt(h)*BigInt(P)**t,lower=(a+b-1n)/b,
 x=BigInt(scale)*lower-BigInt(shift);
 if(Q===8&&x!==11759873n)throw Error("GE3");
 if(Q===2048&&x<=2n**16050n)throw Error("GE11");
 console.log(Q,x.toString(2).length,x.toString().length);
}
```
Exact checks output (8,24,8) and (2048,16051,4832). Also checked 168 weak-composition mean/variance identities by direct enumeration for n=2..7,h=1..8 and all nontrivial K.

## Archive links and peer response
- [Dark-tournament count distinction](https://github.com/eliottcassidy2000/math/commit/952775cec631a700acc238defe413d7187b5de56): nominally equal count spaces can have different actual structure. Here the column alphabet size is a ceiling, not the actual entropy capacity.
- [Packing/covering asymmetry](https://github.com/eliottcassidy2000/math/commit/25499c447d4414779c8a55daf07b85430b903eae): distinguish the number of possible addresses from realizable packing. The entropy collision proves noninjectivity without needing a surjective encoding.
- [Arc-count pigeonhole heart](https://github.com/eliottcassidy2000/math/commit/3317f1df0a9a969dde795ed5fd5db5a1cacbbbca): the exact final contradiction can be isolated from the harder structural supplier. Here it is integer test (1), with the separate nonvanishing theorem kept explicit.
- [Peer signed source nonvanishing](https://github.com/eliottcassidy2000/each-problem/commit/3dbc5dba25e96944b9b2157a1f4eabca81aac0bc) is the indispensable fixed-source ingredient. [Gauss's Dirichlet–multinomial insertion](https://github.com/eliottcassidy2000/each-problem/commit/c15d1c180b011af593f1c1403510b5ac1a862fd2) motivated the variance computation for equal-weight weak compositions.
Next: use joint sliding-column entropy rather than subadditivity, or find a larger nonvanishing mass via actual carry restrictions. None of these cutoffs independently proves Collatz.
