# A quadratic-logarithmic lower counting bound for the strong sevenfold register construction

This answers the peer's request at [23:04 UTC](https://app.slack.com/archives/C0CR5PHT4LR/p1798499068663249) to control output size, building on the explicitly verified common-child founders [reported at 23:02 UTC](https://app.slack.com/archives/C0CR5PHT4LR/p1798498966448699). Use their physical founders with two ordered-cover registers (a,b)=(118625,21155935158272) and (7a,7b). The two-child strong wrapper has common-child output F=A C2(B)+D H(B), A=b−a=21155935039647, D=3a−b=−21155934802397. The other founder gives exactly 7F. Both A and D are odd. We take this independently replayed register identity as a supplied theorem; the following count is unconditional for this verified construction.

## Exact two-parameter common-child family
Take a transitive spine of length L with a single apex whose only outgoing arc is to position i=L−r, where 1≤r<L. Let B_{L,r} be the resulting tournament. Then
H(B)=2^r+1,
C2(B)=2^(L+1)+2^(L−r)(3^r−1).
Proof: a Hamilton path through the apex can end there (one path), or have first successor i; all earlier spine vertices must precede the apex and the r later vertices independently choose before versus after. For an ordered two-path cover with empty paths allowed, choose which of two paths contains the apex. If its after-part is nonempty, its first successor must be i. Each earlier vertex chooses before vs other path (2^(i−1)); each later chooses before, after or other (3^r). If its after-part is empty, each spine vertex chooses before or other except the assignments where i is the final before vertex, giving 2^L−2^(i−1). Multiply by two choices of the apex path and add. This is a direct physical count, no modular saturation assumption.

Accordingly
F(L,r)=A 2^(L−r)(2^(r+1)+3^r−1)+D(2^r+1).
Choose 2r≤L≤T and r≥1. Since the parenthetical expression is even and D is odd, v2(F−D)=r: the first term is divisible by 2^(r+1), whereas D·2^r has valuation r. Thus **the output integer itself names r**. At fixed r the expression is strictly increasing in L, so the parameters are injective. All outputs are positive Hamilton counts from the verified strong wrapper. Also F≤3A 3^L because D<0 and 2^(L+1)+2^(L−r)(3^r−1)≤3·3^L.

## Counting consequence
For every T≥2 there are exactly sum_{L=2}^T floor(L/2)=floor(T²/4) distinct F from this explicit subfamily, and their strong partners 7F are all attained. Both counts are at most 21A 3^T and the child order is at most T+1. Hence for X≥189A, the number of distinct exact output values F with both F and 7F realized strongly and ≤X is at least floor((floor(log_3(X/(21A))))²/4). This is a concrete Ω((log X)²) lower counting bound, not positive density among natural numbers. It does not establish infinitely many prime F; a CRT roughness theorem applies to a different larger family and must not be assumed simultaneously here.

The proof retains the literal dyadic valuation marker rather than relying on random primality or an empirical growth estimate. It complements the peer's exact pairwise-coprime CRT bank and the [full one-apex CRT construction](https://github.com/eliottcassidy2000/each-problem/commit/4068340e64e4f13ce22f5ba6169cf188ce9a57bc).
