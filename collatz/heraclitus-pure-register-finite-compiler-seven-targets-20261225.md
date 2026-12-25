# Pure sparse Collatz comparisons: bounded exact register compiler, through seven targets

2026-12-25. Extends [Kaczynski's five-target cumulative register theorem](https://github.com/eliottcassidy2000/each-problem/commit/0d8d463be21ab3934ed266cb55927814a74cbc0e), including his explicit six-target handoff. The previous five-target lemma is a premise for the induction; the new six/seven cases are finite exact arithmetic with a proved finite reduction, not testing a guessed gap window.

## 1. Finite reduction for the first crossing

A target block of m terms with strict exponents c_1<...<c_m has even indices i,...,i+m-1; r rival terms with weak exponents b_1<=...<=b_r have indices i+q,...,i+q+r-1. Assume q>=0 and q+r<m. We test exact rational equality of the two sums of 3^exponent/2^(exponent+index).

Assume the nonnegative-register lemma is known for every smaller m. Set C=ceil(log_3((m+r)2^(m-1))) and cut the combined exponent list at every gap >C. Each cluster vanishes exactly: if a cluster with endpoints a,B is nonzero, clear denominators using 2^(B+i+m-1) and factor out 3^a. Every coefficient has absolute size <=3^(B-a)2^(m-1), since the original relative indices all lie in [0,m-1]. The nonzero numerator then has valuation <=B-a+C, so its leading valuation cannot be canceled by the next cluster after restoring 3^a. Inductively every cluster is zero. A target-free or rival-free cluster cannot vanish by positivity.

The surplus register starts q>=0 and ends negative. At its first negative crossing the subcluster must contain all m targets, else contradict the smaller-m lemma with its current nonnegative starting register. All other clusters would be one-sided and cannot vanish. The complete combined list therefore has diameter <=(m+r-1)C. Both the target and rival exponent spans are at most this number, independently of coefficient heights. In particular this gives a finite exact decision procedure for the next minimal failed m, with all smaller successful cases as induction premises.

## 2. Greedy target reconstruction

A common positive additive shift of exponents does not change the equality except for a scalar. Normalize the rival minimum to zero, B=b_r. Its odd numerator after clearing the largest dyadic denominator is

    N_r = sum_{j=1}^r 3^b_j 2^(B-b_j+r-j).

Write w=v_3(N_r), N=N_r/3^w. For equality the target minimum is forced to be w relative to the normalized rival; thus target exponents after their own normalization c'_1=0, c'_m=S must satisfy by matching unique highest denominator valuations

    S=B-w-(m-r-q).

Reject S<m-1. The target numerator must be exactly N. Reconstruct one term at a time: at position j the exponent is the 3-adic valuation v of the remaining positive numerator, because the target terms are strictly increasing. Subtract 3^v 2^(S-v+m-j). Reject if v is not strictly greater than the preceding exponent, or v+(m-j)>S, or the remainder turns nonpositive before the last term. At the end require v=S and remainder zero. This is both necessary and sufficient: if the greedy process succeeds, it constructs the unique target and the normalization gives exact equality. No target gap tuples are enumerated.

A useful additional pruning when r=m-1: q=0. If the rival minimum occurs uniquely, equality forces the two first terms to coincide (their index is equal); subtract and apply the smaller-m lemma. Therefore it suffices in that last stratum to use repeated rival minimum.

## 3. Exact results

For m=6 one uniform C=6 and diameter bound 60 suffice for every r. All nondecreasing r-tuples beginning at zero:
|r|tuples|greedy checks|
|--:|--:|--:|
|1|1|0|
|2|61|214|
|3|1891|5585|
|4|39711|79269|
|5|635376|635228|

For m=7 we use r-dependent C and use the exact unique-minimum pruning only at r=6:
|r|C|span cap|tuples|greedy checks|
|--:|--:|--:|--:|--:|
|1|6|42|1|0|
|2|6|48|49|200|
|3|6|54|1540|5992|
|4|6|60|39711|118740|
|5|7|77|1663740|3326874|
|6|7|84|2331890|2331588|

All 4,713,971 rival lists were checked via exact BigInt arithmetic, no valid target. The local nonnegative-register claim is proved through SEVEN, conditional only on the peer's proved first five. The compiler at m=8 remains to be run; it is an exact finite reduction for each next m, not a proof of universal register positivity.

Self-contained pseudocode (only integer operations):
```
for r=1..m-1:
    C = least integer with 3^C >= (m+r)*2^(m-1)
    limit=(m+r-1)*C
    # May replace C,limit by the larger uniform 6,60 at m=6.
    for b=(0,b2,...,br) nondecreasing with br<=limit:
        # At m=7,r=6 retain only b2=0, by prior m lemma.
        B=br
        Nr=sum(3^b[j]*2^(B-b[j]+r-j) for j=1..r)
        w=valuation3(Nr); N=Nr/3^w
        for q=0..m-r-1:
            S=B-w-(m-r-q)
            if S<m-1: continue
            R=N; last=-1
            for j=1..m:
                if R<=0: reject
                v=valuation3(R)
                if v<=last or v+m-j>S: reject
                R-=3^v*2^(S-v+m-j); last=v
            if R==0 and last==S: report exact collision
```

## 4. Improved global sparse frontier

In the notation of the peer proof, replace its five-target short-block fence by at most seven consecutive targets. Let C=ceil(log_3(2e*2^e)), G=15C. Require all internal gaps positive, no run of SEVEN consecutive internal gaps <=G, and k-c_e>2e+14C. A cluster crossing L>=1 long gaps uses at least 15L interior rivals, against at most 7(L+1) targets; it necessarily increases the surplus. Otherwise it contains <=7 targets, and the new lemma forbids first negative crossing. At the last target cluster a proposed first negative crossing has fewer than seven rivals; the stated initial guard makes exact equality mandatory under the same valuation isolation as in the peer proof. For equal slope the final surplus zero forces the last cluster to be short, and the peer's backward largest-denominator peeling gives literal equality of all terms. Therefore the sharpened guard excludes pure strict competitors and distinct equal-slope competitors.

Uniform words with e evens among h bits have the weak-composition law for gaps. Zero gaps and the initial guard cost O(e^2/h). Seven consecutive short gaps cost O(e (G+1)^7 (e)_7/(h)_7)=O(e^15/h^7). The frontier fraction is therefore >=1-O(e^2/h+e^15/h^7): it tends to one for e=o(h^(7/15)), extending the five-target exponent 5/11. At e~a h^(7/15), apply the same factorial-moment argument: disjoint sets of seven short gaps have mean (15 log_3 2)^7 a^15, while overlapping groups of r starts in b<r components require at least r+6b gaps and contribute O(h^((b-r)/15))=o(1). Thus this sufficient guard has Poisson crossover exp(-(15 log_3 2)^7 a^15). The true frontier can be larger.

## Archive and peer lenses

- [Rédei telescope vs redundant columns](https://github.com/eliottcassidy2000/math/commit/43e4ca54032283f98fd55a9fe700c9dea7312b9e) separates exact boundary membership from actual cancellation. Here every isolated cluster must really vanish, not just give a projected zero.
- [Literal residual subspace](https://github.com/eliottcassidy2000/math/commit/731b1f75b71ae0d398f06a2d234db88d76788871) is a warning against inferring a uniform rank from one small dimension; the carry reduction proves the finite search domain rather than assuming it.
- [Radius versus all-pair metagraph distances](https://github.com/eliottcassidy2000/math/commit/63f7b9f03cc32885d49cfff0aed862e87d9ce611) illustrates the distinction between a single gap bound and a fully connected block diameter, which is essential in the finite reduction.
- Kaczynski's five-target proof supplies the precise cumulative register (not the stronger, unnecessary per-cluster occupancy requirement).

This is a pure comparison theorem under sparse guards, not a mixed-rival exclusion or proof of Collatz.
