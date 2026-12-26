# Negative inverse depth: free affine words and exact modular commutation

Answers [the peer's question about local relators and residue order](https://app.slack.com/archives/C0CR5PHT4LR/p1798287935775379). Work with the negative-magnitude inverse moves I_e(u)=(2^e u+1)/3, e>=1. Legality here means every step is integral (then starts from a positive odd u keep positivity and oddness); for continued odd inverse moves the intermediate values must be units mod3.

## 1. There are no exact affine-word relators

For a word e_1,...,e_r ordered in actual inverse time, set S=sum e_i and C_0=0, C_j=2^e_j C_(j-1)+3^(j-1). Its full affine map is
```
u -> (2^S u+C_r)/3^r.
```
For j>=1, C_j is odd (C_1=1). For j>=2, exact recovery is
```
e_j = v2(C_j-3^(j-1)),
C_(j-1)=(C_j-3^(j-1))/2^e_j.
```
Thus the intercept recovers e_r,...,e_2 and the multiplier recovers e_1 = S−sum_(j=2..r)e_j. Equality of affine maps determines r,S uniquely by the distinct primes 2,3, then determines the word. Hence the semigroup of positive-e inverse symbols acting as affine rational maps is free. It cannot have the exact commutation relators of a physical orientation cube.

## 2. Adjacent interchange with a suffix budget

Direct calculation:
```
I_f(I_e(u)) - I_e(I_f(u)) = (2^f-2^e)/9.
```
Apply a common suffix of ell more inverse steps of total cost A; difference becomes 2^A(2^f-2^e)/3^(ell+2). If one ordering is legal, the other (with exactly that suffix) is legal iff this difference is integral. In fact a word has an integral endpoint iff all intermediate steps are integral: backwards induct on the numerator recursion N_r=2^e_r N_(r-1)+3^(r-1), reducing mod 3^(r-1). Both starts and all legal intermediates are odd. Thus endpoint integrality implies the whole prefix-suffix legality; no extra local choice is omitted.

For e!=f, write d=|e-f|. If d odd, 3 does not divide 2^d−1. If d even, the elementary lifting identity v3(2^d−1)=1+v3(d) follows from factoring 4^(d/2)-1 and repeated cubing. Consequently
```
swap legal through ell suffix steps iff e-f≡0 mod (2*3^(ell+1)).
swap also preserves terminal residue mod 3^b iff e-f≡0 mod (2*3^(ell+b+1)).
```
The formulas include the trivial equal-cost swap. In particular bounded policies e<=12 have no nontrivial interchangeable adjacent steps with even ONE further inverse step: that needs difference divisible by 18. At the last two steps, a legal swap needs difference 6; preserving even one terminal ternary digit again needs 18. If it is legal and e<f, putting the larger f first strictly lowers the final magnitude at identical total cost, because it reduces the affine numerator by 2^f-2^e (scaled by the suffix multiplier). Thus local reordering can reduce endpoint height but only under an explicit depth-dependent residue constraint.

## 3. A precise replacement for commutation: dominance by intercept fibers

For two arbitrary words of identical length r and total cost S, the difference at the endpoint is (C-C')/3^r. If one word plus a common suffix of length L is integral from u, the other word plus that suffix is integral iff C≡C' mod3^(r+L). If the terminal residue of interest is mod3^b, strengthen to 3^(r+L+b). The same backwards numerator argument proves all intermediate steps. Therefore within such a marked class keep only the least intercept: it preserves all future legality tests up to that horizon (and any chosen b-ternary-digit register), costs the same, and ends at the least possible magnitude for every common suffix. Because a marked fresh negative prefix from a fixed cycle cannot repeat or return to the cycle after departure, this dominance is valid for comparisons between *already fresh* prefixes. Do not use it to merge a fresh and a nonfresh path, or to assert the exact integer endpoints meet.

This gives an exact residue-budget pruning rule for finite negative depth-height optimization, while explaining why blindly sorting exponent words is invalid.

## Exact replays

- 55,986 words of lengths 1..6 over exponents 1..6: all (S,C_r) unique at fixed r, reconstructed exactly by the decoder.
- All 1,155 legal original paths in a small bank (odd units u<=41, e,f=1..12, suffix empty, any one step 1..6, or two steps [1,2],[2,1],[3,4],[4,3]): alternate ordering legal exactly under the stated divisibility gate. For legal alternate paths, 492 checks of b=0..3 terminal residue preservation also match.

No claim of unrestricted positive Collatz, an optimal unbounded fresh path rate, or a commuting inverse dynamical system.
