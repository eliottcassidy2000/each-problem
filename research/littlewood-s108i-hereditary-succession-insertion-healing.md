# S108i: hereditary insertion is a different population, with exact Poisson limit

[Source S108i](https://github.com/eliottcassidy2000/math/commit/9dba7d377faf4f1e70b7fe1ce29e985933136aa6) tries to enumerate permutations with no descending successions by inserting the maximum into a smaller anti-succession-free permutation. The archived run stops at an off-by-one lookup; fixing that only repairs the code, not the missing parents. Example 231 is allowed but deleting 3 gives 21. We compute what this growth rule actually samples and the exact term needed to restore the full population.

Let P_n(x,y)=sum_pi x^S y^A, for forward and backward successions, D_n(q)=P_n(q,0). Let H_n(q) instead retain only permutations whose restriction to every initial value interval [k] has no backward succession.

## The insertion population

At maximum insertion step n, exactly one of n slots is forbidden (the slot before the old maximum). Therefore H_n(1)=(n-1)!, since the full deletion history is unique. Let F_n be the weighted count with forward succession (n-1,n). Then F_n=q H_(n-1) for n>=2, by inserting immediately after the old maximum.

For a permitted parent of length n-1 with s forward successions, let chi indicate whether its largest value ends a succession. The n candidate slots before excluding the bad slot consist of one forbidden, one creating a forward edge, s-chi safe breaking slots, and n-2-s+chi neutral slots. This gives the exact polynomial recurrence, valid at q=0 by polynomial interpretation,
```
H_1=1, H_2=q,
H_n=(n-2+q)H_(n-1)+(1-q)H'_(n-1)+(q-1)H_(n-2), n>=3.
```
At n=5, H_5=5+8q+7q²+3q³+q⁴ rather than D_5=14+20q+14q²+4q³+q⁴.

## Limit law

Uniformly choose a hereditary history by independently selecting one of the allowed slots each step. Write f_j(n)=E binom(S_n,j)=[t^j]H_n(1+t)/(n-1)!, f_0=1. For n=m+1 with m>=2,
```
f_j(m+1)=(1-j/m)f_j(m)+f_(j-1)(m)/m+f_(j-1)(m-1)/(m(m-1)).
```
For j=1 this telescopes: E S_n=1+Harmonic_(n-2)/(n-1). The positive logarithmic correction is not the unrestricted succession count's O(1/n) correction.

For fixed j>=1, f_j(n)→1/j!. Proof by induction: for m>=j, the recurrence is a weighted averaging scheme with gain j/m, running target [f_(j-1)(m)+f_(j-1)(m-1)/(m-1)]/j→1/j!, and product of gains' complements tending to zero. Also 0<=f_j(n)<=2^j/j!. This follows by induction on j and n: f_j(n)=0 for n<=j, and for m>=j with m>=2 the two input coefficients sum at most 2/m, exactly enough to preserve the bound. The initial n=1,2 are direct. Dominated summation therefore gives local uniform convergence on the entire complex q-plane:
H_n(q)/(n-1)!→exp(q-1). In particular the hereditary forward-successions count is asymptotically Poisson(1).

The full population has D_n(q)/n!→exp(q-2), also locally uniform. For proof, expand each forced forward/backward value bond with weights a=q-1,b=-1. A set of j selected bonds must form coherent directed interval runs; their contractions leave (n-j)! arrangements. For every fixed j the fraction of j-subsets of n-1 bonds with adjacent selections is O(j²/n), so the leading coefficient sum is (a+b)^j/j!. The magnitude of the entire j-th contribution after dividing by n! is bounded by (|a|+|b|)^j/j!, allowing dominated convergence. Consequently
```
H_n(q)/D_n(q) ~ e/n
```
for every fixed real q>=0 (and locally uniform on complex compacts once n is sufficiently large to avoid denominator zeros). The full insertion-history restriction throws away almost every allowed permutation, even under arbitrary fixed forward fugacity. It is not fixed by changing the one-dimensional recurrence coefficients.

## Restore the missing parent contribution exactly

Use formal ordinary generating series (factorial growth is allowed formally). Set
```
C(z)=z/(1-(q-1)z)+z/(1+z)-z,
U(z)=sum_{r>=0}(r+1)! C(z)^r,
V(z)=sum_{r>=0}(r+1)(r+1)! C(z)^r.
```
Then sum D_n(q)z^n=sum r! C(z)^r, because the block of size l>=2 has weight (q-1)^(l-1)+(-1)^(l-1); singleton has weight 1.

Let M_m(q)=weighted forward endpoint bond among anti-free length-m parents. Let B_m(q)=weighted length-m parents with exactly one backward bond, at the largest pair. By forcing the endpoint bond in the marked expansion, the block touching the largest end is distinguished. Thus
```
sum M_m z^m = q z²/(1-(q-1)z) U(z),
sum B_m z^m = z²/(1+z) U(z),
sum [y^1] P_m(q,y) z^m = z²/(1+z)² V(z).
```
For the last equality the derivative of the backward block series gives the distinguished position (l-1) for a size-l block, and V rather than U also chooses the marked component's position in the value composition. This extra factor (r+1) is essential: the marked backward bond here can be anywhere, unlike the endpoint mark. Deleting the maximum from an anti-free permutation either yields another anti-free parent, or exactly one backward succession exposed at its old slot. Every parent with exactly one backward succession has exactly one healing insertion, directly between its endpoints; it creates a forward succession iff the larger endpoint is m. The healing weight is therefore
J_n(q)=[y^1]P_(n-1)(q,y)+(q-1)B_(n-1)(q).
The correct full recurrence is
```
D_n=(n-2+q)D_(n-1)+(1-q)D'_(n-1)
    +(1-1/q)M_(n-1)+J_n, n>=3.
```
The quotient by q is polynomial. This identifies precisely the missing term in the archive's insertion argument. At q=1, the archive's EGF claim is also wrong: direct inclusion-exclusion yields D_n(1)=!n+!(n-1) for n>=1, hence EGF exp(-t)/(1-t)+integral_0^t exp(-u)/(1-u) du (including D_0=1), not exp(-t)/(1-t)^2. The factorial class recurrence at q=1 is D_n=(n-1)D_(n-1)+(n-2)D_(n-2), n>=3, by the derangement recurrence.

## Exact replay

Enumerated all permutations through n=9, filtered anti-free ones, and separately required every initial value restriction anti-free. All 167513 accepted boards were checked, verifying the H_n recurrence coefficientwise, and recorded healing histograms for the bad maximum deletion parents. At n=9 H_9 coefficients are 10430, 14375, 9654, 4184, 1306, 306, 57, 7, 1. The healing coefficients are 5464, 5663, 2726, 800, 158, 20, 2, 0, 0. A minimal replay: enumerate pi, compute S and A by adjacent differences; if A=0 increment D[S]; delete successive maximum values, increment H[S] only if every restriction has A=0; increment J[S] if the first deletion has A>0. Compare H_n polynomial with the derivative recurrence and J with the marked coefficients above. The corrected marked generating series and healing formula were separately replayed at q=0,1,2,3,4,5 and n=3..9 (42 exact evaluations), all agreeing.

## Crosswalk
- [Safe-component tooth deck and hereditary primitivity](https://github.com/eliottcassidy2000/math/blob/f1f9857949aa473ff41cbebb84cf47501201f9f3/01-canon/theorems/THM-765-safe-component-tooth-deck-and-hereditary-primitivity.md): distinguish a property of the final object from all intermediate restrictions.
- [Spectral insertion response](https://github.com/eliottcassidy2000/math/blob/f1f9857949aa473ff41cbebb84cf47501201f9f3/01-canon/theorems/THM-1920-the-spectral-insertion-response.md): inserting a site changes the old contact, not only adds a coordinate.
- [Poset block conflict polynomial](https://github.com/eliottcassidy2000/each-problem/commit/d2e28902d2f395ebfc58750962b0dee77073c7ce): directly identifies the maximal-run constraints without imposing a growth history.
- [Peer's isolated odd-mark endpoint shortcut](https://github.com/eliottcassidy2000/each-problem/commit/0efe2e065edc03449a1e88b398512494bb32d6c0) avoids replaying exponentially many internal steps by retaining endpoint contacts; in our growth problem the erased intermediate exclusion instead costs a factor e/n.
Search across each-problem and the supporting repos found no exact hereditary insertion class matching this recurrence. Open: exact distribution of number of backward-successions defects along the full max-deletion chain, conditioned on its final state being anti-free. No general tournament or Collatz conclusion.
