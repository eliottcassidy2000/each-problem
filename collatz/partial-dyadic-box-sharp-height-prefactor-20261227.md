# Partial-dyadic-box correction to the sharp Collatz height prefactor
2026-12-27.

Let M(T), alpha, H and beta be as in the nonrepeating positive shortcut orbit height theorem: alpha=1/log_2 3, H=H_2(alpha), beta=1/H. Put q=(1-alpha)/alpha, c*=q/(1-q), D=1/sqrt(2*pi*alpha*(1-alpha)),
K*=D q^(1-c*)/[(1-q)^2 c*],
C0=(1/2)(1/(K* sqrt(H)))^beta = 0.11224229017...
The sharp abstract distinct-word shell constant K* with the crude full dyadic box gives liminf M(T)/(T^beta (log_2 T)^(beta/2))>=C0.

**Improvement.** For any such orbit,
liminf M(T)/(T^beta (log_2 T)^(beta/2)) >= (25/16) C0 = 0.17537858...
This is a stricter constant, not a claim of optimality. The point is that the upper half of the rounded dyadic state box need not actually be present.

Proof. As in the earlier entropy theorem it suffices to consider M(T)<=T^2. The mean weight of a w-bit parity window over the first T starts is alpha w+o(1) uniformly for w=O(log T), by the harmonic log correction and shifted marginal estimate. Let b=floor(log_2 M(T)), M=2^b(1+x), 0<=x<1. Use both the full precision b+1 and the partial precision b.

For general w with all selected words distinct, choose integer weight cutoff j0=floor(alpha w)+d, d=-1 or -2, so c=alpha w-j0>0. Then
(c-o(1)) T <= sum_selected (weight-j0)_+ <= S_w = sum_{i>=1} i binom(w,j0+i).
Uniformly in the fractional phase, the binomial ratio tends to q for each fixed i and is bounded by a geometric ratio <1. Stirling yields
S_w/c=(D q^(1-c)/[(1-q)^2 c]+o(1)) 2^(Hw)/sqrt(w).
Choose d so the smaller of the two coefficients is used. Here c is in either [1,2) or [2,3), with same fractional part. For f(c)=q^(1-c)/c, their crossing f(c)=f(c+1) occurs at c*=q/(1-q) in (1,2). By log-convexity, the maximum of min(f(c),f(c+1)) for c in [1,2] is at this crossing (the other endpoint value f(2) is no larger, since 2 lies between c* and c*+1). This gives the uniform K*.

At precision w=b+1, all actual states are below 2^(b+1), hence distinct words. It follows that
M >= (1+x) (C0-o(1)) T^beta (log_2 T)^(beta/2).
At precision w=b use the first 2^b positive integers as the base box; their b-prefixes are all distinct. The extra states lie in an interval of length E=x2^b above this box. Cover that interval by dyadic-length pieces 2^(b-s_j) with fixed nonnegative integer s_j (cover may extend slightly beyond its endpoint). In each such interval every parity prefix of length b-s_j occurs at most once, by the parity bijection for residues modulo 2^(b-s_j). The b-bit weight of its extension is at most shorter-prefix weight+s_j. Thus its additional positive charge at cutoff j0 is bounded by sum_{i>=1} i binom(b-s_j,j0-s_j+i). Relative to S_b this tends to alpha^s_j, uniformly in phase: termwise binomial ratio (j0+i) falling s_j / b falling s_j tends to alpha^s_j, is at most 1, and the same geometric domination gives the sum limit. Hence
T <= (1+sum_j alpha^s_j+o(1)) K* 2^(Hb)/sqrt(b),
and so
M >= [2(1+x)/(1+sum_j alpha^s_j)^beta] (C0-o(1)) T^beta (log_2 T)^(beta/2).
The conversion uses b>=log_2 T-O(1) trivially, and in fact b>=beta log_2 T-O(log log T) by the earlier entropy bound; thus sqrt(b)>=sqrt(beta log_2 T)(1-o(1)). All chosen coverings have a fixed finite number of pieces.

Combine the two bounds by the following finite cases:
* 0<=x<=1/8: one piece depth 3. Second multiplier >=2/(1+alpha^3)^beta.
* 1/8<x<=1/4: one depth 2. Multiplier >=(9/4)/(1+alpha^2)^beta.
* 1/4<x<=5/16: depths 2,4. Multiplier >=(5/2)/(1+alpha^2+alpha^4)^beta.
* 5/16<x<=1/2: one depth 1. Multiplier >=(21/8)/(1+alpha)^beta.
* 1/2<x<=9/16: depths 1,4. Multiplier >=3/(1+alpha+alpha^4)^beta.
* x>9/16: first (full precision) multiplier >=25/16.

Every displayed second multiplier exceeds 25/16. An exact rational verification uses alpha<631/1000, beta<53/50: raising the desired bound to power 50 reduces each to a positive integer comparison. Replay:
```js
const A=631n,B=1000n;
for(const [p,r,ds] of [[2n,1n,[3]],[9n,4n,[2]],[5n,2n,[2,4]],[21n,8n,[1]],[3n,1n,[1,4]]]){
 const den=B**4n;
 let z=den;
 for(const s of ds)z+=A**BigInt(s)*B**BigInt(4-s);
 if((16n*p)**50n*den**53n <= (25n*r)**50n*z**53n)throw Error('multiplier');
}
```
This gives the stated uniform improvement. A finer dyadic cover could improve the constant again; neither the abstract fractional-shell optimization nor this partial-box calculation supplies a physical orbit attaining it. The proof continues to use only distinctness, exact log drift, and the literal dyadic residue bijection, rather than assuming any stochastic parity behavior.