# June 10 kind-pasteur S1: complete cubic spectrum of STRONG tournaments

Source [session close](https://github.com/eliottcassidy2000/math/commit/8eb7757b8b490ab96d5596f7d6daaf0640ffabb1) and [THM-462](https://github.com/eliottcassidy2000/math/blob/8eb7757b8b490ab96d5596f7d6daaf0640ffabb1/01-canon/theorems/THM-462-the-cubic-spectrum-of-tournaments-is-gap-free.md) prove all-tournament cyclic triple counts gap-free, using near-regular four-square top windows and dominant vertex embeddings. That embedding destroys strong connectivity. The exact strong spectrum is also gap-free, with a different lower window.

**Theorem.** For every n>=3,
{c3(T): T is a strongly connected tournament on n vertices} = {n-2,n-1,...,M(n)},
where M(n)=(n^3-n)/24 for odd n and (n^3-4n)/24 for even n.

## Lower endpoint
By Landau, sorted scores s satisfy prefix sums >=binom(k,2) and total binom(n,2). In a strongly connected tournament strict inequality holds at each proper nonempty prefix, because equality would mean no arcs out of that set. Conversely any tournament with strict inequalities for sorted scores is strong: its lowest SCC in the total condensation order would otherwise have no outgoing arc, and all its vertices have lower scores than every other vertex, giving a prefix equality.
The sorted score vector s*=(1,1,2,...,n-3,n-2,n-2), interpreting n=3 as (1,1,1), has prefix binom(k,2)+1 at every proper k. Any strong score vector is majorized by s*, so by convexity sum binom(s_i,2) <= sum binom(s*_i,2). The standard identity c3=binom(n,3)-sum binom(s_i,2) then gives c3>=n-2, attained by s*. The standard unconstrained upper bound M(n) remains valid.

## Low window preserving connectivity
For arbitrary tournament B on n-2 vertices add a source a to B and a sink b from B, plus the return arc b->a. The result is strong regardless of B because b->a->every B vertex->b. Cyclic triples are the old triples plus precisely n-2 triples a,x,b. THM-462's verified gap-free spectrum therefore realizes every c3 in [n-2,n-2+M(n-2)]. This is a different extension from the dominant-vertex move.

## Enlarged strict Landau top window
Set D=M(n)-(n-2+M(n-2)). Exact algebra gives D=(h-1)^2 for odd n=2h+1, and D=(h-1)(h-2) for even n=2h. For every deficit d=0..D and h>=8, write d=sum_{j=1}^4 a_j^2 by Lagrange, a_j>=0, A=sum a_j<=2sqrt(d).

Odd case: scores h±a_j with the remaining n-8 at h. Sum is correct, and c3=M(n)-d by the deviation identity. If a_max<=h-2, all scores in [2,2h-2]. For k<=3 the prefix bound >=2k>binom(k,2); for top j<=3, total <=j(2h-2) < j(2h+1)-j(j+1)/2. For 4<=k<=n-4 the prefix is >=kh-A, and regular prefix slack >=4h-6 >2(h-1)>=A. Hence all proper inequalities strict. If a_max=h-1 then d=(h-1)^2 and all three other a_j=0, so the scores are just 1,2h-1 and n-2 copies of h. Bottom and top small prefixes are immediately strict (only one extreme), and the same middle bound holds. No a_max>h-1 is possible.

Even case: h scores h-1 and h upper-half scores h with four pairs perturbed to h±a_j. Here a_max<=h-2 since d< (h-1)^2. Again c3=M(n)-d, minimum score>=2, maximum<=2h-2. Bottom k<=3 strict. For 4<=k<=n-4 the near-regular prefix slack >=4h-10, while A<=2sqrt((h-1)(h-2))<2(h-1)<4h-10 for h>=8. Top j<=2 strict. At j=3 the coarse bound is equality only if three distinct scores attain 2h-2, requiring d>=3(h-2)^2>(h-1)(h-2) for h>=8; impossible. So strict throughout. Landau then gives a strong realization in both cases.

The enlarged window realizes every c3 in [n-2+M(n-2),M(n)], and overlaps the low window exactly at its endpoint. Together these prove the full result for n>=17 (h>=8).

## Exact finite base and replay
Rather than enumerate labeled boards, dynamic-program all sorted strict-Landau score sequences for n=3..16. Start at (last,sum)=(0,0) with bit0 set. On step k choose score s from max(1,last) to n-2 and keep if prefix strict (total equality on final step). Shift the associated bitset by binom(s,2) and OR into the next (s,sum+s) entry. Every transition is a literal score sequence extension, so the final bitset is exact. Reading binom(n,3)-f gives:
[[3,1,1,1],[4,2,2,1],[5,3,5,3],[6,4,8,5],[7,5,14,10],[8,6,20,15],[9,7,30,24],[10,8,40,33],[11,9,55,47],[12,10,70,61],[13,11,91,81],[14,12,112,101],[15,13,140,128],[16,14,168,155]]
Direct labeled enumeration through n=7 independently matches the first five rows. This is a strong-score all-order theorem, not a Hamilton path extremum and not an assertion of priority over all literature.

Archive lenses: [score-class orbit covering](https://github.com/eliottcassidy2000/math/commit/41e5f8f818c11b768be7b38b8f44444c1b06fef6), [finite score corrections](https://github.com/eliottcassidy2000/math/commit/dbaa4af3c8b823cda9ec7ab194d9b4a28e6374f8), [relative good-vertex architecture](https://github.com/eliottcassidy2000/math/commit/f22f76c31092bfbf790d177a1c96917ef4ba75c6). The Pollock four-square representation survives a doubled-width window once the strict endpoint guards are charged; the cheap lower extension adds a single return edge and preserves the actual SCC.
