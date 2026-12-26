# Fixed-length multi-reset completions still have exponential worst-case cost

Transfer 388/5415, S188. Source: [four-letter reset compiler](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session188_structural_bridges_20261104/collatz/PROOF.md), at pinned archive. It proves that every prescribed length-L valuation word has a one-reset completion, and every one of the 2*3^(L-1) unit endpoint residues mod 3^L is represented by a word over {1,2,3,4}. Its exponential direct-reset cost need not apply to a flexible suffix; here is a bound that does.

Let U(n)=(3n+1)/2^v2(3n+1) on positive odd n. A word w of length L, total valuation A and carry B_w has endpoint m=(3^L n+B_w)/2^A. Thus the endpoint is constrained to m=B_w*2^(-A) mod 3^L. This is a unit. The source theorem identifies the full set of possible unit residues from the four-letter bank.

A completion is a positive source following w and then reaching 1 for the first time after j further odd steps, with j<=K. Let b be the sum of the j further valuations (ordinary division clock). We consider all words w independently, choosing a new source and suffix if necessary.

## Capacity bound, with the actual reverse arithmetical guard

Reverse the suffix from 1; E_a(x)=(2^a x-1)/3. Every intermediate is a positive odd unit: if a multiple of 3 is reached, there is no further odd predecessor, and the final reverse point itself must be a unit for the nonempty prescribed prefix. At the first reverse step, a is an even exponent >=4, and avoiding 3|E_a(1) means a=2 or 4 mod6. Thus the allowed exponents are exactly {4,8}+6Z_nonnegative. At every subsequent reverse step from a unit x, the integrality test fixes parity of a, and among the three exponent residues of that parity modulo6, exactly one makes 3|E_a(x). This follows because 2 has order 6 mod9. The other two positive representatives, in increasing order, are at least 1 and 3. Every legal exponent is one of these two plus 6h, h>=0.

Replace each physical reverse letter by a surrogate preserving its residue-choice index and h: first letter unchanged; subsequent letters use 1 or 3 plus 6h. This injects all physical suffix words into a state-independent weighted word bank and never increases total cost. It is injective because the physical exponents are reconstructed sequentially from the known root x and the retained choice indices and h. In particular no product independence assumption is needed.

For exact suffix length j the number with total clock <=b is at most

    [z^b] (1/(1-z)) * ((z^4+z^8)/(1-z^6))
                        * ((z+z^3)/(1-z^6))^(j-1).

For up to K letters sum this coefficient over 1<=j<=K. Each suffix ends in only one unit residue mod 3^L; hence this is also an upper bound for the number of reset phases served. It is an upper bound, not claimed sharp at j>1. The coefficient for each fixed j is b^j/(3^j j!)+O_j(b^(j-1)): each of the 2^j choice strings leaves a sum of j nonnegative h variables <=(b-O_j(1))/6, counted by a binomial coefficient.

Consequently, if every length-L four-letter word can be completed by at most K extra odd letters with additional division clock <=b, then for fixed K as L grows,

    b >= (2 K! 3^(L+K-1))^(1/K) (1-o(1)).

In particular any fixed number of extra odd steps still requires exponential worst-case added binary divisions. For b=o(3^(L/K)), the fraction of distinct unit endpoint phases served goes to zero. This is a fraction of phases, not a uniform random-word probability. K=1 gives leading constant 2*3^L, agreeing with S188's exact worst first-hit clock 2*3^L+2. We do not claim this bound is tight for K>1.

## Fixed repeated template: lower bound even for unlimited suffix length

For fixed nonempty template w let D=2^A-3^L, rho=B_w/D. If the prefix is w repeated r times, the exact endpoint m must satisfy Dm-B_w=0 mod 3^(rL), using the repeated geometric carry. If a first-hit completion follows, the integer Dm-B_w is nonzero. Equality would make m=rho a positive periodic point realizing the template; reaching 1 then forces m=1, but the remaining nonempty first-hit suffix excludes that. Thus |D|m+|B_w|>=3^(rL), so m>=(3^(rL)-|B_w|)/|D|. A suffix of j odd steps to 1 and total clock b satisfies 2^b=3^j m+B_suffix>3^j m. In particular

    b >= (rL+j) log_2(3) - log_2|D| - o(1).

This pointwise bound does not require the suffix length to be fixed. It is only linear in the repeated length; the preceding exponential *worst-phase* statement has different quantifiers. Neither supplies an infinite positive orbit or a compiler from an arbitrary prescribed input.

## Replay

With b=4,...,36 and j=1,...,6, enumerate actual reverse paths from 1 with exact integral inverse and unit guards, exclude y=1. Enumerate surrogate words with first alphabet {4,8}+6h and later {1,3}+6h, stopping at clock b. All 198 bounds hold. At b=36 the actual counts are 11,60,209,532,1034,1624; upper bank counts 11,66,286,840,2597,5180. At b=12 actual 3,4,3,2,1,0 versus 3,6,10,8,12,6. Positive unit predecessor arithmetic checked exactly using integers.

Archive lenses: S179 Fine-Wilf clock parser, S180 Cantor-residue capacity, S140 weighted reverse growth clock. Peer [marked forward/reverse CRT endpoint count](https://github.com/eliottcassidy2000/each-problem/commit/73403f28e12281423611a9a1375070bfac5b0b6f) distinguishes independent words from two reads of one word. Here the reverse suffix is a genuinely separate physical clock. No Collatz decision or claim of Turing completeness follows.
