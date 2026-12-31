# S645: smooth divisor-defect rays, explicit exception count, and an odd-perfect equivalence

Status: unconditional structural theorem, independently reviewed; uses Evertse–Schlickewei–Schmidt's established nondegenerate unit-equation theorem. No effective height bound for the finite exceptions is asserted. The odd-perfect statement below is an exact equivalence, not a resolution.

## Archive and existing work

Read the [S645](https://github.com/eliottcassidy2000/math/commit/c310115144b41fb18824eafb1bf69e9925a516e2) HYP-2221, reflection, source and finite output, which organize aliquot fixed points, cycles and bounded defects. Our earlier [S334 two-prime smooth-transition theorem](https://github.com/eliottcassidy2000/each-problem/commit/42945d03db93f1b20574f442fd8330bf7f5ee70c) used a nondegenerate five-term unit equation for {2,3}. [Gauss fixed-support bounded-defect theorem](https://github.com/eliottcassidy2000/each-problem/commit/edb5c91c087ec297e37f4de026729636bc95829f) already gives effective enumeration of bounded absolute defects σ(n)−2n. We extend to arbitrary finite supports, arbitrary positive integer divisor moments, arbitrary rational shifts, and smooth (potentially unbounded) nonzero defects. We also isolate every possible infinite ray and bound the number of remaining exceptions.

## Theorem

Fix finite sets S,T of rational primes, integer k≥1, rational c. Let σ_k(n)=∑_{d|n}d^k and
    D(n)=σ_k(n)−c n^k.
Call a nonzero rational a signed T-unit if its numerator and denominator have no prime outside T (sign arbitrary). Then the S-smooth positive integers n with D(n) a signed T-unit form a finite set of exceptions together with finitely many rays
    n=M p^a, a=1,2,..., p∈S, gcd(M,p)=1, M S-smooth,
where, exactly,
    c = [σ_k(M)/M^k]·p^k/(p^k−1),     −σ_k(M)/(p^k−1) is a signed T-unit.
On such a ray D(n)=−σ_k(M)/(p^k−1) is literally constant. The exceptional-set cardinality is bounded uniformly in c,k and the prime values by the following crude expression, writing s=|S|, h=|S∪T|, L=2^s+1:
    2^s L^L exp{ L(6L)^(3L)(Lh+1) }.
This bounds the number, not the height, of exceptional solutions.

## Proof: partition and marked exponent compiler

Fix the exact nonempty input prime support P⊆S, write n=∏_{p∈P}p^{a_p} with a_p≥1, and put x_I=∏_{p∈I}p^{−ka_p} for I⊆P. Divide the equation by n^k and expand the product:
    r=D(n)/n^k= ∏_{p∈P}[(p^k−p^{−ka_p})/(p^k−1)]−c
      = ∑_{I⊆P} c_I x_I.
All coefficients of nonempty I are fixed and nonzero; the constant coefficient (I=∅) may be zero, in which case omit that term. The left r is a signed (S∪T)-unit, nonzero by hypothesis; the x_I are positive S-units. In the equation ∑ c_I x_I−r=0, partition the at most L terms into inclusion-minimal nonempty vanishing subsums. Such a partition always exists, by recursively removing a minimal vanishing set. Every block contains at least two terms and at least one monomial; choose a monomial reference x_J in each block.

In each block divide through by its reference and coefficient. Its remaining ratios form a nondegenerate linear unit equation with fixed rational coefficients. By [Evertse–Schlickewei–Schmidt, Linear equations in variables which lie in a multiplicative group, Annals 155 (2002), Theorem 1.1](https://annals.math.princeton.edu/2002/155-3/p04) ([full paper](https://arxiv.org/abs/math/0409604)), for d ratios in a group of rank R, the number of nondegenerate solutions is at most exp((6d)^(3d)(R+1)). Here d≤L−1 and the coordinatewise signed unit group has rank at most Lh. Consequently there are finitely many partition-and-ratio data, at most L^L partitions and exp[L(6L)^(3L)(Lh+1)] possible tuples of ratio data for each.

Fix such data and an actual solution. Mark an input exponent a_p as fixed if either:
1. two monomials in any one block differ on membership of p; then the p-adic valuation of their ratio is ±k a_p, determining it; or
2. p∉T and the monomial reference x_J of the block containing r does not involve p; then v_p(r/x_J)=−k a_p determines it.

If all exponents are marked, the data determine at most one n. If some p is unmarked, increase a_p by one, keeping every other exponent unchanged. Within each block all monomials agree on whether they contain p (otherwise p would have been marked in rule 1); hence all scale by the same factor (p^{−k} or 1). In the r-block define r' by the same scaling. Every block remains identically zero. Let i=1 if that block contains p in its monomial reference and i=0 otherwise. Then
    D'= D·p^{k(1−i)}.
It remains a signed T-unit: if i=0, unmarkedness forces p∈T by rule 2; if i=1, it is unchanged.

Now retain M=n/p^{a_p} and view the actual shift as a one-variable expression:
    D(Mp^a)=A p^{ka}−B,
    A=σ_k(M)p^k/(p^k−1)−cM^k,
    B=σ_k(M)/(p^k−1)>0.
If i=0 then D(a+1)=p^k D(a), contradicting B>0 (subtract to get (p^k−1)B=0). If i=1 then D(a+1)=D(a), forcing A=0. The latter is exactly the stated ray and D=-B on every exponent a≥1. Thus every solution off a ray has all exponents fixed by its partition-and-ratio data. Counting over at most 2^s supports gives the displayed bound (including the possible isolated n=1).

It remains to show there are finitely many rays, and the ray list itself can be obtained effectively. For each p, the required cofactor satisfies σ_k(M)/M^k=c(1−p^{−k}). Fix its exact support Q⊆S\{p}. The left side ∏_{q∈Q}∑_{j=0}^{a_q}q^{−kj} is strictly increasing in each free exponent. Hence a fixed target is attained only on an antichain of positive integer exponent vectors, finite by Dickson's lemma. For an explicit terminating recursion, at any node take the rational product with every free factor replaced by its limiting geometric sum q^k/(q^k−1). If this limit is ≤ target (and any exponent free), no actual finite vector reaches the target. If the limit is >target, compute K such that setting all free exponents to K exceeds the target; then any solution has one free exponent <K, so branch over that finite bank and recurse. At a leaf check equality and the T-unit condition for B. Empty support is checked directly; nonpositive targets impossible. This is effective for ray cofactors, not for the finite general unit-equation exceptions. QED.

## Consequences and a precise open-problem equivalence

- For integer c and a ray, cM^k(p^k−1)=σ_k(M)p^k implies p^k divides c, because p∤M and p∤p^k−1. A ray necessarily has positive c. With c=1 there are no rays: every fixed S,T admits only finitely many S-smooth→T-smooth transitions of the proper kth-divisor sum. In particular a positive ordinary aliquot orbit trapped within fixed prime support must eventually be periodic, or it terminates at zero if positivity is dropped; otherwise it leaves the support. There are only finitely many within-support cycles.
- With c=2,k=1 the only ray is p=2 and M=1 because its required abundancy is 1. Thus on fixed S,T even unbounded smooth nonzero ordinary near-perfect defects occur only finitely often outside powers of two. This is distinct from Gauss's bounded-defect effective search.
- With k≥2 and integer c, no ray is possible: p^k|c and c>0 give σ_k(M)/M^k=c(1−p^{−k})≥p^k−1≥3, whereas this abundancy is ≤ζ(k)<2. Thus every such shifted smooth divisor moment has finitely many solutions on fixed supports.
- **Odd-perfect equivalence.** An odd perfect number exists iff there is SOME fixed finite set S with infinitely many S-smooth integers n satisfying nonzero |σ(n)−4n| also S-smooth. For c=4,k=1 any infinite family on fixed support forces a ray, p=2, M odd with σ(M)/M=2. Conversely such M gives n=M2^a and σ(n)−4n=−σ(M)=−2M for every a≥1, so S=support(2M) works. This equivalence turns an odd-perfect existence question into the existence of an infinite fixed-support smooth-defect rail. It does not establish either side. For another illustration, c=3 and p=3 permit M=28,496,... even perfect cofactors coprime to three, with D=−M.

## Four-prime check: elementary one-prime classification and exact bounded mixed replay

For S=T={2,3,5,7}, on the ordinary aliquot ray n=p^a, s(n)=(p^a−1)/(p−1). If s(n) S-smooth then p^a−1 is S-smooth because p−1 is. For each odd q∈S, q≠p, let d=ord_q(p). If d|a, LTE gives v_q(p^a−1)=v_q(p^d−1)+v_q(a), since q∤d; otherwise the valuation is zero. For q=2,p odd use v_2(p^a−1)≤v_2(p−1)+v_2(p+1)+v_2(a). Thus p^a−1 ≤ C_p a, with C_p=105,280,168,1200 for p=2,3,5,7 respectively. The ratio (p^a−1)/a is increasing in a, so cutoff a≤10,6,4,4. Stripping the four allowed primes gives exact allowed lists:
    p=2: 1,2,3,4,6
    p=3: 1,2,4
    p=5: 1,2
    p=7: 1,2,4.
This complete one-prime census was independently checked.

For mixed inputs, enumerate the full S-smooth integer bank up to 10^30 by recursive prime-power expansion with BigInt, multiplying the exact geometric divisor sum at each position. Among 462691 positive n>1 there are 60 smooth positive successors; the largest input is 49392000→157464000. The only cycles in this bounded graph are fixed points 6 and 28. All 60 had already appeared below 10^12 (14671 inputs). This is *not* a proof that those 60 exhaust the complete finite graph, since the exception COUNT bound does not bound height.

```js
const P=[2n,3n,5n,7n],X=10n**30n,edges=[];let total=0;
function smooth(m){
 if(m<1n)return false;
 for(const p of P)while(m%p===0n)m/=p;
 return m===1n;
}
function rec(i,n,sig){
 if(i===P.length){if(n>1n){total++;let s=sig-n;if(smooth(s))edges.push([n,s]);}return;}
 const p=P[i];let pow=1n,sum=1n;
 while(n*pow<=X){rec(i+1,n*pow,sig*sum);pow*=p;sum+=pow;}
}
rec(0,1n,1n);edges.sort((a,b)=>a[0]<b[0]?-1:1);
if(total!==462691||edges.length!==60||edges.at(-1)[0]!==49392000n)throw Error("scan");
```

## Three archive lenses

- [S334 aliquot boundary](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session334_switching_compass_and_three_strands_20261114/ALIQUOT_BOUNDARY.md): formerly two prime axes, now the marked block argument handles arbitrary support.
- [HYP-2215 side-channel jackknife](https://github.com/eliottcassidy2000/math/blob/c310115144b41fb18824eafb1bf69e9925a516e2/05-knowledge/hypotheses/HYP-2215-carrier-atlas-side-channel-transfer.md): test whether a literal coordinate is free by changing only its prime exponent.
- [HYP-2208 anti-coset transporter](https://github.com/eliottcassidy2000/math/blob/c310115144b41fb18824eafb1bf69e9925a516e2/05-knowledge/hypotheses/HYP-2208-anti-coset-transporter-atlas.md): homogeneous block ratios are the actual transporter, not arbitrary equality of quotient magnitudes.

The result extends the peer's fixed-support bounded-defect result to unbounded smooth defects; it also distinguishes a proved finite count from an effective primitive-recursive height certificate. No claim about unrestricted aliquot, odd perfect, or Collatz convergence.
