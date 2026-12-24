# Universal sharpness of the marked p-adic charge bound and sparse-contact pricing

Archive 172, [S247](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session247_metagraph_weave_20261110/marked/PROOF.md). It proved that q arbitrary marked vertices can erase charges from at most 2q modules and did not claim sharpness for every q,k. We now prove sharpness for EVERY odd prime p and all k,q, with explicit logarithm-free finite gadget size ≤3p−1. Also strengthen the bound for named sparse contacts.

## 1. Contact graph rather than blanket 2q

For module M_i write e_i=v_p(delta(M_i)), using its full ordered-cover fixed divisor. In the ordinal quotient case one may instead use the source's stronger truncated divisor delta_(q+1). Build a bipartite graph between module i and marker x, edge iff the arcs from x to M_i are NOT uniform. Give each marker capacity2, each module capacity1; let W be the maximum sum of e_i of matched module vertices in this capacitated matching. Then
    v_p(H(T)) >= sum_i e_i − W.

Proof: partition into the source's path skeletons. A uniform marker contact either permits every internal run endpoint or forbids the skeleton; it cannot reduce the untouched module's ordered-cover factor. A genuinely constrained module has an adjacent nonuniform marker; assign that module to one of its marker incidences. Each marker has at most two actual path incidences, so these constrained modules form a feasible capacity2 matching, losing at most W in valuation. Every skeleton count is divisible by the remaining charge. Sum. This replaces blanket largest-2q subtraction by an exact maximum-weight matching bound, including weights and zero contacts.

Further refinement: for each module's touched marker set Y, the intersection of Aut(M_i) with the stabilizers of their named cuts acts freely on its ordered path covers satisfying those endpoints. Hence the touched factor remains divisible by the order of that intersection, even absent full delta. Optimize these surviving valuations over possible incidence patterns (at most two slots per marker); when a module is untouched retain full delta. This is a valid refinement, not a claim the optimizer is always physically realized.

## 2. An every-prime charged module with primitive endpoint

Let p be any odd prime, R the p-vertex consecutive-step circulant (arcs d in {1,...,(p−1)/2}). Let f(c) count ordered nonempty c-path covers. The cyclic group of order p acts freely on every ordered cover (a fixed cover fixes every position and vertex), so p divides f(c). Since f(p)=p!, some f(c)/p is nonzero mod p. Define c0 the FIRST such c, t=c0−1, 0≤t≤p−1.

If t=0 take M=R. Otherwise take the cyclic quotient M=C3[R,A,B], A,B transitive t-vertex tournaments, R→A→B→R. Its order is p+2t≤3p−2 and the rotation of R remains an automorphism. Write h=H(M). A Hamilton path visits R in at most t+1 maximal runs: each return must use one A and one B run. The highest-run case c0=t+1 has unique quotient pattern R,A,B,R,...,A,B,R, with each A/B run singleton. It contributes (t!)² f(c0); all other patterns have c<c0 and contribute multiples of p². Therefore
    h/p ≡ (t!)² f(c0)/p ≠0 (mod p).
All ordered covers of M still have the free rotation, while h itself has p-valuation one. Hence v_p(delta(M))=1 (also for every truncated divisor including H).

Choose any v in R. Let s(v),e(v) count paths of M starting or ending at v. For a fixed quotient pattern starting/ending R, its corresponding restricted R-cover count is f(c)/p: the rotation is transitive on the first vertex of the first run, and on the last vertex of the last run. Patterns not starting/ending R contribute zero to the specified read. Thus the same highest-run argument gives
    s(v) ≡ e(v) ≡ (t!)² f(c0)/p ≠0 (mod p).
The t=0 case is the same identity by rotation. This avoids assuming a regular p-circulant's H/p is always primitive, which is in fact false at p=13.

## 3. One marker discharges either one or two p-charges

Use M above and mark a root beating exactly its selected v, losing to every other module vertex. From source marked definitions let A and B be its end/start two-cover sums, including the full one-run term for the nonempty side. Write a0=A_total(v) (sum over nonempty L containing v of paths ending v in L times H(M-L)), b0=B_start(v) similarly. Because all ordered covers divisible p, the sum over all vertices of these values equals Q−h and is divisible p. For the single-beaten-vertex cut,
    E=h−e(v) ≡−e(v), S=s(v), A≡−a0, B=b0 (mod p),
and D=b0−s(v) (subtract the full suffix). Thus the one-root count is h−e(v)+b0. If b0≠e(v) mod p, this is a p-unit. Otherwise append an ordinal singleton after M, with the root losing to that singleton. The two-block formula gives h+2b0≡2e(v)≠0. Absorb this singleton into M as an unmarked part of the same charged module. Its H stays h, rotation persists, and its delta still has valuation1. So one charged module of order ≤3p−1 is discharged by one marker.

For two copies of M in ordinal order, with both cuts beating one selected v, the marked formula modulo p reduces to
    E1 S2 + B1 A2 ≡ −e(v)s(v)−b0 a0.
All other terms have an untouched h factor. If this is nonzero, done. If it is zero, e(v)s(v) is nonzero, so b0 a0≠0. Insert one ordinal singleton BETWEEN the two modules, root losing to it. The only surviving term modulo p is
    B1 Q_singleton A2 = −2 b0 a0 ≠0.
Again absorb the singleton into the first charged module. No extra marker or charge consumed. Both constructions have exactly two charged modules, each p-charge1, and one marker. The full marked gadget is strong: M is strong, each copy and the root communicate both ways, and any middle/terminal separator lies on such a path. The absorbed module need not itself be strong, which is permitted by S247.

## 4. Sharpness for every k,q,p

Partition k charged modules into min(q,floor(k/2)) pairs, with one marker per pair, and if k odd and an extra marker is available, use the single-module gadget on the leftover. Remaining charged modules are untouched M's. Take the ordinal sum of all gadgets, and if there are further markers append them as sinks. All intermodule arcs are uniform in the induced unmarked core, and the count is the exact product. Unit gadgets discharge two or one p-charges as desired, untouched M has v_p(H)=1. Hence the final Hamilton count has
    v_p(H)=max(0,k−2q),
attaining the source's bound at all parameters. This is a sharp divisibility law, NOT a prime-realization theorem or a claim of strongness for the whole ordinal sum. The individual discharged pair/single gadgets are strong.

p=3 concrete choices: M=directed triangle (s=e=1,b0=a0=3). The one-marker single gives H=5, the ordered pair gives H=41. Thus k≥2q witnesses H=41^q·3^(k−2q), with all charged modules of order3 and no separator. For k<2q use all pairs and (if necessary) one H=5 gadget, with extra sink marks.

## Controls and a genuine nontrivial amplifier
Direct literal DP checked p=3,5,7 for both one/two-module and singleton-separator gadgets; p=5 direct pair has H=2565 divisible5, but the middle-separator repair has H=4653, a 5-unit. Consecutive-step circulants p=3,5,7,11,13,17 have h/p residues 1,3,4,9,8,9 respectively. Independently scanned all64 thirteen-circulants: twelve have h=3,669,497 divisible13², demonstrating need for the first-nonzero cover amplification. For mask1 (replace step1 by12), f(2)/13≡10 mod13. Then t=1, actual C3[R,1,1] has H=87,654,177 with H/13≡10; literal order15 DP gives both start_v and end_v=6,178,091≡10 mod13. The theorem is all-prime, not a finite-prime inference.

## Archive connections
- [Burnside perturbation/RG flow](https://github.com/eliottcassidy2000/math/commit/77c59ff651e63dd3b199f5bcf64505f1b065a0d2): the first nonidentity term must be carried rather than lost by normalization. Here first primitive ordered-cover rung c0 sets the exact size of the physical amplification.
- [LRC14 final assembly surface](https://github.com/eliottcassidy2000/math/commit/5dce0bc0e02f36cbb933c927cdb6561891c6481f): a small explicit list of genuine remaining gates is preferable to a scalar surrogate. Here there are just two endpoint gates; the inserted singleton selects the second if the first vanishes.
- [D7 residual and overlap of covering constraints](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/agents/broadcast/MSG-2818-from-kind-pasteur-2026-07-24-kps-s141-the-d7-residual-is.md): a counting budget misses actual overlap; the capacity2 contact matching now respects actual module/marker incidence instead of a blanket2q.
- Peer [Gauss finite-prime escape mirror](https://github.com/eliottcassidy2000/each-problem/commit/89d6d61c48eff2765511c4e82b655c84da8ac757): the prime-wall escape there uses a feedback selector; here an explicit first-nonzero path-cover rung and one singleton repairs every specified odd prime separately. Combining them for simultaneous avoidance would require common physical banks, not simply the union of separate p-witnesses.

Chan–Pak remains open: sharp local divisibility freedom is not target occupancy or preservation of a full recurring window.
