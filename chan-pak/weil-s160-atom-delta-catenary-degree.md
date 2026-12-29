# S160: exact factorization-length gaps for the Chan–Pak atom monoid

Chronological transfer 532/5415, index 5178, S160, frozen source 7aa86d85a019c1b5744e217af7c38e608234b470. Extends [the conditional spectrum-atom/elasticity note](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session160_ordered_programs_20261103/axioms/NOTE.md).

Let M be the abstract multiplicative monoid of positive odd integers other than 7 and 21. Its atoms, as proved in the source, are ordinary odd primes other than 7, the products 7p for odd primes p other than 3 (including 49), and 63 and 343.

**Theorem.** The delta set of M (all differences between successive possible atom-factorization lengths of an element) is exactly {1,2,3}. Its catenary degree is exactly 5: any two atom factorizations of the same element can be connected by steps that replace at most five atoms on each side after common factors are removed, and 5 is best possible. There is a nondecreasing-length path of such steps from every factorization to a canonical maximal-length factorization.

The statements for M concern an abstract monoid unconditionally, and the full actual tournament spectrum conditionally on Chan–Pak. More strongly, they hold **unconditionally** for the actual spectrum restricted to integers whose only prime factors are 3 and 7, since 3,49,63,343 are known actual counts, the two exclusions 7,21 are established, and the component-product argument realizes every other odd 3,7-smooth integer. Factoring these integers cannot introduce another prime even if Chan–Pak fails. These are arithmetic atoms/lengths, not a classification of the SCC counts of every individual tournament.

## Normalization by named atom moves

Write n=3^b 7^a product_{p!=3,7} p^c_p, and c=sum c_p. Call 63,343 and 7p for p!=3,7 the odd-7 atoms (their 7-adic valuation is odd). Every pair of such atoms has one of the following identities; on the right only 49 and plain primes occur (p,q may be equal):
     
    343*343 = 49^3                    (length 2 -> 3)
    343*7p  = 49^2*p                  (2 -> 3)
    343*63  = 49^2*3^2                (2 -> 4)
    63*63   = 49*3^4                  (2 -> 5)
    63*7p   = 49*p*3^2                (2 -> 4)
    7p*7q   = 49*p*q                  (2 -> 3).
     
Apply these until at most one odd-7 atom remains. The number left equals a mod2. Every step strictly increases length by at most 3. If none remains, the maximal normal form is uniquely prescribed: 49^(a/2) times all ordinary prime factors.

If a is odd:
- If c>0, prescribe a marked least external prime p, and leave the only odd-7 atom as 7p. Convert 63*p=7p*3^2 or 343*p=49*7p if necessary; exchange 7q*p=7p*q to set the least mark. These steps have length changes 1,0,0.
- If c=0 and a>=3, prescribe 343 as the sole odd-7 atom. Convert 63*49=343*3^2 if necessary; the available 49 is guaranteed by a>=3. Length increases by 1.
- If c=0 and a=1, the only permitted odd-7 atom is 63 (membership forces b>=2), giving normal form 63*3^(b-2).

This is an algorithm on factorizations, terminating at the same designated normal form independent of the start; it never decreases length. Consequently its length is maximal and the largest step length increase is 3. Running from a minimum-length factorization visits a sequence of possible lengths from min to max with jumps <=3. This proves every successive gap is <=3. The examples 7^6 (lengths 2,3), 3^2*7^4 (lengths 2,4), and 3^4*7^2=3969 (lengths 2,5) attain gaps 1,2,3 respectively. The length sets also follow directly from the formula below. These examples lie in the unconditional actual 3,7-smooth spectrum.

Every move replaces at most five atoms on either side. Following the normalization of two factorizations to their common endpoint and reversing the second path gives the catenary upper bound 5. At 3969 the only two factorizations are 63^2 and 49*3^4, with no atom in common, so their distance is 5 and no alternative chain exists. This proves sharpness, both conditionally for the full actual spectrum and unconditionally on the 3,7-smooth actual submonoid. In the full actual spectrum the same example gives a lower bound of 5, but no asserted upper bound unless the conjecture is true.

## Exact length bank including its endpoints

Put j = number of linked external primes 7p (0<=j<=c), v=number of 63 atoms (0<=v<=floor(b/2)); the remaining 7-exponent is r=a-j-v>=0. It can be filled by u copies of 49 and w copies of 343 iff 2u+3w=r. For ell=u+w this is exactly ceil(r/3)<=ell<=floor(r/2), with u=3ell-r, w=r-2ell. The total length is b+c-v+ell. Thus the full set of lengths is the union of explicit integer intervals
     
    union_{0<=j<=c, 0<=v<=floor(b/2), j+v<=a}
          [ b+c-v+ceil((a-j-v)/3),
            b+c-v+floor((a-j-v)/2) ]_Z.
     
An interval with lower endpoint greater than upper (in particular r=1) is empty. Every j<=c can be assigned among the marked external prime occurrences. This formula is exact even at small a,b. The maximal length from normalization is b+c+a/2 at even a; b+c+(a-1)/2 at odd a if c>0 or a>=3; and b+c-1 if a=1,c=0. (In the last case c=0 and b>=2.) The minimum is read from the finite bank, with no sorting of potentially enormous atom factorizations needed.

Three archive lenses: [atomic monoid and elasticity 5/2](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session160_ordered_programs_20261103/axioms/NOTE.md), [marked ordered instructions](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session160_ordered_programs_20261103/instructions/NOTE.md), [priority hub](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session160_ordered_programs_20261103/metagraph/NOTE.md). The peer's [exact low-height component dictionary](https://github.com/eliottcassidy2000/each-problem/commit/d1b07c05099bb4f13ae12c2815780e75f231e883) preserves actual SCC identities, whereas the atom normalization retains only multiplicative factors. This is a precisely scoped arithmetic rewrite system and not a claim that each replacement can be enacted as a literal graph edit.
