# Exact finite clipping of arbitrary gaps in canonical signed Collatz affine histories

Status: all-gap theorem at each fixed block length b. Extends the [eight-step finite deletion ledger](https://github.com/eliottcassidy2000/each-problem/commit/e206404723cb7f6bc4939692e7b4d58984d0a3eb) and Shannon's [overlapping rewrite bank](https://github.com/eliottcassidy2000/each-problem/commit/3ff25d69d407dff922635d0c722445fab9863321). It removes the *unproved-tail overcount* at fixed b rather than proving ordinary Collatz.

For positive integer gaps k_1,...,k_b, signs s_i=±1, write K=sum k_i, t_i=sum_{j<i}k_j and C=sum_i s_i 3^(b-i)2^t_i. The corresponding signed accelerated affine map is (3^b x+C)/2^K. Fix the entering sign and final sign. Canonical means least switch count (including the entering sign) then lexicographically least gap vector among words with equal K,C,final sign. The previous note proves exact endpoint/cylinder preservation under this equivalence. Equal K gaps and C determine all signs uniquely by the first different term's 2-adic valuation.

**Theorem.** Put
```
M=2*3^(b-1), L=floor(log2 M), W=(2b-1)(L+1), H=2W+2.
```
Replacing every k_i by min(k_i,H) preserves canonicality exactly. In fact it induces a bijection of all affine competitors of a given word, preserving signs, event counts, entering/final signs, switch costs, and the gap-lex comparison to the candidate. Thus the complete weighted canonical b-block transfer is a rational function of q,u with denominator dividing (1-q)^b. No height or total K cutoff is assumed.

## Proof: two independent valuations

Encode a word by K columns in alphabet {0,+,-}; signed events occur at t_i, followed by zero columns until the next event or the end. For candidate and competitor, at column t let D_t be the difference of their signed 3-power weights (zero if absent). Equality C=C' is equivalent to the bounded integer carry path
```
c_0=0, c_(t+1)=(c_t+D_t)/2, c_K=0.
```
Indeed c_t is the low-column difference divided by 2^t; total equality forces each division integral, and conversely c_K=0 implies equality. Since |D_t|≤M we have |c_t|≤M by induction.

At a zero carry the two low-column sums coincide. If a events of the candidate have occurred, a>0, its low-column sum has exact 3-adic valuation b-a, as the last term is a signed power of 2 and all earlier terms have higher valuation. A zero sum has no events. Hence each zero-carry cut is also a cut at *equal event counts*. This prevents silent displacement of all of one word's events into a large gap of the other.

A nonzero-carry excursion starts at an occupied column and ends at an occupied column. Between consecutive occupied columns, the carry repeatedly halves; it cannot remain nonzero and integral for more than L blank columns. No nonzero integer can become zero by halving. There are at most 2b occupied columns. Consequently every nonzero excursion occupies an interval from first to last event of span at most W. Because the event counts coincide at both zero cuts, each excursion that contains any competitor event contains a candidate event too. An event at a zero-to-zero transition either occurs simultaneously in both words or is absent in both. Thus every competitor event lies at distance at most W from some candidate event. Moreover, every column within a nonzero excursion lies within W of some candidate event.

Consider a candidate gap k>H between successive events at e and e+k, or the final gap from e to the end K. The columns e+W+1,...,e+k-W-1 contain no competitor events and the carries on both sides of any such column vanish. There are enough such columns to delete exactly k-H of them in a fixed position (starting at e+W+1), from both words. The lower prefix differences and upper suffix differences are separately zero, so equality persists when the suffix is shifted. Signs and the switch counts are unchanged, as are the lex comparisons of the gap vectors: their first unequal cumulative event positions retain their strict relative order under common blank-column deletions. If all event positions agree, the gaps agree as the total length also agrees. The final sign is unchanged.

Conversely the clipped gap H still contains a safe blank column at e+W+1, for *every* competitor of the clipped candidate. Insert the deleted columns at that position in both words. Equality, marks, and comparisons are preserved, and the two operations are inverses. For terminal gaps the same argument uses only the last candidate event and the end. Apply successively to all large gaps. This proves the theorem including bijectivity and canonicality.

## Entire weighted transfer from a finite table

For every vector in {1,...,H}^b and every sign vector, decide canonicality against **all compositions of the same total K**, not merely competitors with clipped gaps. This is a finite test since K≤bH. For each canonical vector its entire equivalence class of *long-gap extensions* has generating weight
```
u^F * product_i (q^k_i if k_i<H, else q^H/(1-q)).
```
Sum by input/output seam flags, retaining the earlier exact prohibition of a sign switch immediately after gap 3. H>3, so clipping preserves all these marks and legality. This is the exact local b-block bank, including arbitrary long gaps, not a superset with an untreated K-tail. Using it in the previous Holder bound for max-history endpoint pressure gives P(t)≤(1-1/p)ln3+ln(rho(M_b))/(bp), with q=2^-p,u=e^-pt. Adding overlapping finite forbidden banks can only strengthen this upper bound. The full max-history pressure is not identified with this transfer unless a separate globally compatible canonicality argument is supplied. H=52 for b=3, H=392 for b=8; the generous cap is not claimed optimal.

## A finite-state alternative

The same proof gives a synchronous competitor automaton with finite carry c∈[-M,M], candidate/competitor event counts ≤b, previous signs, two switch counts ≤b, and a three-state comparison of the first differing event position. At the end check equal counts b, final signs equal, carry zero, and lower switch count or tied count plus lex-smaller gaps. Project the competitor tape nondeterministically, determinize, and complement. This accepts exactly canonical candidate tapes. Weight each transition q and u for a charged sign switch. Summing over all lengths is a rational matrix inverse; guard flags (first sign, gap3, and final gap3) can be added with finite memory. This alternative can avoid scanning every composition up to bH. A finite automaton for each fixed b is not one bounded-state automaton for unbounded b.

## Archive and peer connections
- [Guarded Zeckendorf Turing edit bank](https://github.com/eliottcassidy2000/math/commit/fff9930459e1c9ab223e63611e0635954f6c2209) shows why the seam guard must be included in the code. Here deleting blank columns does not change sign-switch cost or the gap3 guard.
- [Hofstadter rebound witness transfer](https://github.com/eliottcassidy2000/math/commit/c42f9a9f1a25780eca1bfa9d522cfe1c3b6cf6a4) charges an obstruction at a named receiving address. Here the 3-adic equality transfers each competitor event to a nearby named candidate event, not just a count.
- [S306 binary dual-code register](https://github.com/eliottcassidy2000/math/commit/0b5692a0f412a4f75e2951e6a131c4a757be5ff2) keeps exact dependence rather than a single correlation. Our bounded carry is likewise a literal dependence check, with 3-adic cuts additionally forced.
- Gauss's [all-height Farey interval repair](https://github.com/eliottcassidy2000/each-problem/commit/2a961410a2d8256224da728410a919d0ee6f4cde) demonstrates a different way to replace unbounded height by finite marked constraints, not an implication to Collatz.

Next: compute sharper W via reachable carry excursions or minimize the synchronous automaton at b=4,8. Compare rational upper transfers against the established threshold α*>.01039. No new numerical threshold or ordinary convergence claim is made.
