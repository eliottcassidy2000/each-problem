# Large unpaid roots can be removed from the harmonic birth problem

We combine the semantic [two first marks per 6-free core](https://github.com/eliottcassidy2000/each-problem/commit/652e6f4d083c5f345f8e23ceae156a087a19e2be) with the [physical inverse first-return gain bound at 9/2](https://github.com/eliottcassidy2000/each-problem/commit/980e5aa64af1ca6d3c382c8d2b4cdcf2a3785c36). The resulting high-root deletion is independent of escaping reciprocal debt. A stronger polylogarithmic gate is conditional on the generalized uniform strict-visit count from Principia's [Part IV D2/D3/A7](https://www.principia-math.com/api/ws/files/cb692817b6eae4ab735f43a928c61d0d); the attachment was not independently replayed here. In both cases the remaining small-root semantic problem is open.

## 1. Actual owner, even if a birth's odd arm does not return

Use T(x)=(3x+1)/2^k on positive odds, k=v2(3x+1), and a rational credit slope a with log_2 3<a<2. A first paid return is the first m≥1 with cumulative K_m≥am. Proper prefixes have positive credit am−K_m. Concatenated returns have terminal credit at a running minimum. Thus every reversed suffix of j odd steps has K_suffix≥aj. Set γ=3/2^a<1 and C any integer ≥γ/[3(1−γ)]. Along a concatenation v=Gu+c with G=3^m/2^K≤γ^m and

    c=(1/3)Σ_suffix G_suffix ≤ γ(1−γ^m)/[3(1−γ)] ≤ C(1−G).

In particular v−C≤G(u−C). For u>C every completed paid return strictly decreases the positive integer u, so repeated returns terminate uniquely at a root y, either y≤C or a positive odd state admitting no paid return. Denote this owner by r_a(u). This does not assume that an unpaid state returns. For a=7/4 one can take C=3. The centered inequality applies across an arbitrarily long concatenation, not merely a scalar one-step model.

For every actual semantic birth E(m)=1, choose the nonconverging arm w=m if f(m)=0 and w=3m+2 otherwise. Then m+1≤w+1≤3(m+1). Strip powers of two, w=2^j u, and take y=r_a(u). This owner exists even if u is itself unpaid. Each w has at most two preimages m under the named selection, because m=w or m=(w−2)/3. If keeping just one first mark per 6-free core, the map is injective: gcd-free part of w+1 is exactly that of m+1. No density or survival assumption on the converging arm is involved.

## 2. Root bank has a subcritical zeta exponent

Put σ(a)=H_2(1/a), with H_2 binary entropy. For any τ>σ(a), the sum of y^(−τ) over no-paid-return roots is finite.

Here is a direct proof not requiring the critical ballot asymptotic. Under Haar on odd residues the valuation word of length m has mass 2^(−K). Compare with independent geometric variables of mean a, whose word mass is (a−1)^(-m)((a−1)/a)^K. The likelihood ratio is (a−1)^m (a/[2(a−1)])^K. Since a<2 and strict survival implies K<am, the survival probability is at most g(a)^m with g(a)=(a−1)[a/(2(a−1))]^a. This uses only finite cylinder mass, not infinite independence of integer orbits.

For a dyadic interval [2^L,2^(L+1)), choose m=floor((L−1)/a). Each surviving word has dyadic cylinder modulus 2^(K+1) dividing 2^L; the count in the shell is exactly its period density times 2^L. Hence the root count is O_a(2^L g(a)^(L/a))=O_a(2^(σ(a)L)), using σ(a)=1+log_2(g(a))/a. Summing over shells proves the stated zeta bound. Adding the finite roots y≤C is harmless. This is a physical count with growing precision, not a prediction of individual termination.

## 3. Unconditional transfer with the independently supplied 9/2 certificate

The cited two-ended 7/4 certificate states that every target has sum of legal first-return gains^s <23/25 for s=9/2. Its geometric iteration gives a bound M=25/2 for the sum of gain^s over all concatenations leading to a given root. This is the formal G-weight estimate in that proof, not an estimate restricted to Discharge's escaping debt p.

For y>2C and source u≤Z, the centered inequality gives G≥(y−C)/(u−C)≥(y−C)/Z. Consequently there are at most M(Z/(y−C))^s such named odd sources. Each source contributes only one deterministic owner path. In the w-shell [X,2X), for each fixed j we have u≤2X/2^j. Sum over j≥0 and over roots y≥Y>2C to bound the number of selected arms by O(X^s Σ_(y≥Y)y^(-s)); the geometric sum Σ2^(-js) is finite. Double the constant for possible two preimages m. The harmonic birth cost on that shell with y≥Y is therefore

    O(X^(s−1) Y^(τ−s))

for any τ>σ(a), by the root-zeta bound. No assumption about the first-mark distribution was made.

At a=7/4 take τ=1971/2000, s=9/2, Y=X^(249/250). Exact entropy cross multiplication verifies σ(7/4)<1971/2000, and

    s−1+(249/250)(τ−s)=−221/500000<0.

Thus *all* semantic births whose selected bad arm w has r_(7/4)(oddpart(w))≥w^(249/250) have finite reciprocal sum. Up to a summable deletion the harmonic birth criterion only needs the lower-root bank. This is a consequence of the independent finite gain certificate; we did not execute its full DP again.

## 4. Conditional polylogarithmic gate from the strict-visit count

Explicit input (F_a): uniformly over physical odd roots y exceeding a fixed constant, the number of formal concatenated first-return histories of gain G≥t is O_a(1/t), for 0<t≤1. This is the generalized strict-visit theorem with slope ε<1−log_2(3)/a. For a completed reversed odd suffix K≥aj implies K−log_2(3)j≥(1−log_2(3)/a)K; intermediate inverse doublings only improve that barrier. Hence the generalized strict-visit estimate O(ε^(-3)2^B), B=log_2(1/t), implies (F_a). See the Principia Part IV source cited above. The original fixed 1/32 count is not sufficient for a arbitrarily close to log_2(3); the generalized version is an explicit extra input of this section.

Now replace the preceding s-moment count by O_a(Z/(y−C)) from (F_a). The birth cost with w in [2^k,2^(k+1)) and owner y≥k^p is bounded by O_a(Σ_(y≥k^p)y^(-1)). Summing over k and interchanging NONNEGATIVE sums gives

    Σ_k Σ_(y≥k^p) 1/y ≤ Σ_y y^(-1+1/p).

This is finite whenever 1−1/p>σ(a) by section 2. Unlike a truncated scalar potential, this uses the actual bad-arm owner and eliminates all its high-root births without spending the logarithm of the whole inverse tree at each shell.

At a=7/4 we can take p=68. Retuning to the *rational* slope a=317/200 gives σ(a)<19/20 exactly and 2^317>3^200. Thus p=20 suffices conditional on (F_a): all semantic births with owner ≥floor(log_2 w)^20 already have finite reciprocal sum. The unresolved harmonic criterion is reduced to births whose selected bad arm ultimately reaches a no-return root below that polylogarithmic threshold, including the fixed small-root branch.

Fixed roots may have nonsummable whole inverse trees; this proof does not infer summability of them. Neither the source's formal bound nor the rare-root estimate rules out a positive integer counterexample. This isolates a physical small-root task, complementary to the independently derived [log-log diagonal cutoff](https://github.com/eliottcassidy2000/each-problem/commit/ec8d7872f26b11129857becbb9dcf2ca3c9a1392). Combining them leaves only shallow first-mark diagonals with small unpaid bad-arm owners.

## Exact constant checks
```js
function entropyLess(A,B,P,Q){
  return 2n**(P*A)*(B**B*(A-B)**(A-B))**Q>A**(Q*A);
}
if(!entropyLess(7n,4n,1971n,2000n))throw Error("7/4 entropy");
if(7000n*250n-249n*(9000n-1971n)!==-221n)throw Error("shell tariff");
if(!entropyLess(317n,200n,19n,20n))throw Error("retuned entropy");
if(!(2n**317n>3n**200n))throw Error("retuned gain");
if(!entropyLess(7n,4n,67n,68n))throw Error("p68");
```

Archive mechanisms: [same-address inverse clock versus Paley](https://github.com/eliottcassidy2000/math/commit/a579ec3cc517e62d9434e9a25160ad2f9de0dbdf) separates integral receipt from scalar statistics; [first-spill shortest odd-budget rails](https://github.com/eliottcassidy2000/math/blob/f5d54e9568204aa2fac704031d16ca93f485d79a/research/collatz-first-spill-exact-odd-budget-negative-tree-optimization.md#addendum-the-all-seed-bound-and-every-attaining-residue-class) keeps the affine offset in named endpoint comparisons; [shared 56-state Pell early landings](https://github.com/eliottcassidy2000/math/blob/620c27929ee902fe355287ad7da7a5915aabfd71/research/collatz-third-square-join-early-landings-shared-56-state-bank.md) emphasizes that the root and the source are not interchangeable witnesses. These are method links, not proof transfers.
