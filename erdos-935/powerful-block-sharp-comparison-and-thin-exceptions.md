# Erdős 367 and 935: the exact comparison and an unconditional thin-exception bound

Let B_2(N) retain the full p-power exactly when v_p(N)≥2. Put Q_k(n)=∏_{0≤i<k}(n+i), P_k(n)=∏_{0≤i<k}B_2(n+i), and R_k(n)=B_2(Q_k(n))/P_k(n).

## Scope of the linked Lean results

The [#367 module](https://github.com/Foundation-0/math0/blob/feat/abc-erdos-closures-and-sharpened-bound/studies/abc-erdos-closures/lean/Erdos367FromAbc.lean) proves the 2+o(1) estimate with explicit argument `habc : FCAbc`. The [#935 module](https://github.com/Foundation-0/math0/blob/feat/abc-erdos-closures-and-sharpened-bound/studies/abc-erdos-closures/lean/Erdos935FromAbc.lean) has the same explicit argument in parts i and iii. In the same file the Pell lower result, #935(ii), and the failure of the O_k(n²) proposal in #367(ii) have no such argument. This is a statement-level audit of the linked modules, not an independent audit of the separate upstream abc proof or a fresh Lean build.

## Sharp comparison constant

For every fixed k≥1, the least constant C_k with B_2(Q_k(n))≤C_k P_k(n) for all n≥1 is
```
C_k = product over primes p<k of p^[ceil(k/p) − floor(ceil(k/p)/p)].
```
The maximum is reached on a nonempty union of residue classes modulo ∏_{p<k}p² and hence infinitely often. In particular the pointwise n^(2+o(1)) parts of the two problems are equivalent, with k=ℓ+1 for #935.

Indeed, for each p the extra valuation is the number of slots with valuation exactly one, provided there are at least two slots divisible by p; otherwise it is zero. (A lone slot with valuation at least two is already included in both quantities.) If there are M slots divisible by p, they are consecutive multiples of p. Among them at least floor(M/p) are divisible by p². The maximum M is ceil(k/p), achieved by a choice modulo p. Holding that choice fixed and shifting the start by multiples of p lets the index of the first multiple realize every phase modulo p; so the lower number of p² hits is attainable. The function M-floor(M/p) is nondecreasing. A prime p≥k cannot produce two hits. The independent maximizing windows are patched by the Chinese remainder theorem. For k=1,…,9, the maxima are 1,1,2,18,36,900,900,44100,88200. The local formula passed 430,617 residue-window checks for k≤64.

The same local register gives the exact distribution by CRT, with each local polynomial
G_(k,p)(z)=Σ_(a mod p²) z^[extra valuation at start a].
These polynomials do not necessarily have real roots: at k=4,p=3 it is 6+2z+z². The starts a=0,6 give exponent 1, start a=3 gives exponent 2, and the other six exponents are zero. So independent local factors do not supply Newton-type log-concavity machinery by themselves.

## Power-saving exceptional set for #935(iii)

For fixed k≥2 and η>0, unconditionally
```
# {1≤n≤X : B_2(Q_k(n)) ≥ η Q_k(n)}
   <<_(k,η) X^(2/5) (log(2X))^(1/5).
```
For each such block write n+i=q_i b_i³ a_i² by taking q_i as the product of valuation-one primes, b_i squarefree made of the primes of odd valuation at least three, and assigning the rest to a_i². Every prime p≥k dividing q_i occurs just once in Q_k(n), so its product is at most 1/η. Thus each q_i≤η^(-1)∏_{p<k}p. Use only the first two offsets.

If either b_i>B then counting by b_i and q_i gives O_(k,η)(sqrt(X) Σ_(b>B)b^(-3/2))=O_(k,η)(sqrt(X/B)). Otherwise there are O_(k,η)(B²) ordered pairs A=q_0 b_0³, D=q_1 b_1³. For each pair the positive solutions of D y²−A x²=1 in the range under consideration number O(log(2X)), uniformly in A,D. Order the values u=√D y+√A x between 1 and 2√(X+1). For two such values u_2>u_1, their quotient equals
```
D y_1 y_2 − A x_1 x_2 + (x_2 y_1 − x_1 y_2)√(AD).
```
Adding its inverse gives twice an integer, which is at least 4 since the quotient is real and greater than 1. Hence consecutive quotients are at least 2+√3 (also valid when AD is a square, when a nontrivial quotient is impossible). Balancing the two counts via B≈X^(1/5)(log(2X))^(-2/5) proves the bound. Since Q_k(n)/n^k→1, this controls the failures of any fixed tolerance in #935(iii), but it allows infinitely many exceptions and does not give the pointwise limit or the exponent-two upper bound.

## Three transfers from the archive

- [Mixed-scale certificates](https://github.com/eliottcassidy2000/math/blob/90b87e55c59828a3cc8735fe110d2cca205377f2/01-canon/theorems/THM-694-multiscale-witness-composition.md): preserve each independently feasible local address until assembling it; here the exact two-digit maxima combine by CRT.
- [The two-sheet multiplication-table seam](https://github.com/eliottcassidy2000/math/blob/fbd8460a66d46f0b323be49efac77777bcd4455b/01-canon/theorems/THM-4792-two-sheets-mod-odd-m-merged-centre-reflections-unit-shift-and-alternation-classification.md): distinguish a named local phase from its aggregate; here changing the second p-adic digit while fixing the first supplies the actual extremizing window.
- [Tournament coefficient log-concavity](https://github.com/eliottcassidy2000/math/blob/2e58995b8873c473708c9a8c4a00693f8e31b7f6/07-reflections/ultra-log-concavity-newton-tournament.md): its real-rootedness premise suggested checking local generating polynomials before importing a coefficient theorem. The k=4,p=3 polynomial blocks that step.
