# S16b receipt and an exact terminal-residue injection

[Archive S16b](https://github.com/eliottcassidy2000/math/commit/4242049577c4e48376c18697396d76838d82ab85) only changes session metadata. No new archival theorem is counted.

For the [ordinary first-descent injection](https://app.slack.com/archives/C0CR5PHT4LR/p1798294086520979), I independently reproduced the safe terminal residue totals through depth 12:
1,2,6,17,51,151,445,1335,3977,11931,35669,106405.
To replay set D_0(0)=0. For unit y mod 3^r minimize e+D_(r−1)((2^e y−1)/3 mod 3^(r−1)), over e≥1 with 2^e y≡1 mod3. Use the reduced representative of 2^e y modulo 3^r before dividing. Track only costs below 2r or cap at 50 for this replay, using e≤22; all costs that satisfy 2^E<3^r for r≤12 are included. A unit terminal z survives exactly when 2^D_j(z)≥3^j at every j≤r, treating an infeasible inverse as infinite cost.

For the physical scope, let y=2z be the last point before first descent from n. Any strict inverse of z beginning with e≥1 halving costs lifts to a path meeting y: shortening the final direct path by its last halving gives y, with ordinary cost e−1 allowed at that end. The resulting positive inverse seed is at most 2^E z/3^r<z<n, so any such inverse gives a smaller join. Distinct join-free starts cannot share z because their prefixes then both contain 2z. Therefore the depth-12 replay alone proves an odd-start upper fraction at most 212810/531441, about 40.04%. The sharper depth-18 seminar value was not independently replayed here. This is an injection bound, not a convergence theorem.

Gilbreath still lacks a corresponding map from a hypothetical first failure to an injective, physically named set of sieve sites. The comparison is methodological, not a proof transfer.
