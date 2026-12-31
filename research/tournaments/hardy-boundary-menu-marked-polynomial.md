# Exact marked boundary-menu weighting on ordered tie charts

Source: [Cauchy's open-menu Hamilton weight](https://github.com/eliottcassidy2000/each-problem/commit/fb3d220bfc8e6b31622166e4063919f668bdef72), [Hadamard binary-run switch observation](https://app.slack.com/archives/C0CR5PHT4LR/p1798699007004429), [Hardy simultaneous anti-twin theorem](https://github.com/eliottcassidy2000/each-problem/commit/5b09b61976e8bc93ae5b0ec78786ba1acc25f983). This is a named chart-weighted enumeration, not an unlabelled board census.

Fix an ordered composition n=m_1+...+m_k of tied folded-coordinate blocks. Fix a linear original tie order of each block. Each vertex has one hemisphere bit. Between blocks the original arc agrees with the block order iff the two bits agree; within each block the original arc always follows the tie order. Quotient the signatures by simultaneous bit complement.

Switch by the hemisphere bits to obtain a witness for the original wall board. Between blocks all arcs now point forward. Within an original tied block of length m, the switched board is a cut of its transitive order by a binary word. With at most two runs its switched tournament is transitive (swap the run order if needed), with all SCCs singletons. With at least three runs it is strongly connected: any three consecutive alternating runs form a strongly connected cyclic three-block blowup, and successive such triples overlap, giving the entire block one SCC. There are exactly 2m binary words with at most two runs, including the two constant words.

A source/sink mark is required to be an endpoint of the original order restricted to its switched SCC, and all marked sites must be in distinct SCCs. By the simultaneous anti-twin theorem this ensures the corresponding double-reflection extension is realizable via this witness.

**Fixed marks.** For any exact marked bank on this chart, the number of signatures accepted by THIS witness is

    (1/2) product over blocks of c_m,

where c_m=2^m if the block has no mark or exactly one mark at its prescribed original endpoint, and c_m=2m otherwise. All marks pass on the <=2-run block, and in the strong case exactly the no-mark or single-extreme-mark possibility passes. The formula divides by two once, globally, not once per tied block. If there are at least two blocks, distinct signatures modulo global complement give distinct labelled original boards, since the interblock graph is connected and its arcs determine every relative bit. This does not imply that a failed chart witness makes the board globally marked-infeasible: another chart's witness may work.

**All mark banks.** Let x and y count source and sink marks (a vertex can be marked at most once). The exact multivariate marked signature count for this fixed composition is

    (1/2) product P_m(x,y),
    P_m(x,y)=2m(1+x+y)^m+(2^m-2m)(1+x+y).

For <=2 runs every vertex has three choices independently. For >=3 runs the only selections are no mark, the source at the first original vertex, or the sink at the last. For m=1,2 the second term vanishes. With z=1+x+y, summing over ALL ordered compositions of n gives the rational generating function

    B(t,z)= 2zt/(1-zt)^2 + z[2t/(1-2t)-2t/(1-t)^2],
    F(t,x,y)= B(t,z)/(2(1-B(t,z))).

The product theorem follows from literal SCCs, not merely from equal mark counts. F(t,0,0)=t/(1-4t), so all named charts without marks have count 4^(n-1) (2^(n-1) compositions and 2^(n-1) hemisphere signatures). The generating function counts boundary chart multiplicities, not the number of unique walls.

**One uniformly sampled mark.** Pick a uniform ordered composition of n, a uniform normalized hemisphere signature, and a uniformly random vertex, with prescribed source polarity. Its probability of being a source of its actual original SCC equals [t^n] G(t)/(n 4^(n-1)), where

    G(t)=∂F/∂x at x=y=0
        = {t(1-2t)+2t²(1-2t)^2/(1-t)^3}/(1-4t)^2.

The bracketed numerator evaluates to 43/216 at t=1/4. The other singularity is at t=1, and partial fractions at the double pole give

    Pr(source-eligible) = 43/54 + O(1/n).

Sink polarity has the same law. At n=13 the number of one-source-mark signature/chart/vertex triples is 182,063,876; the unmarked chart count is 16,777,216 and the fraction is 0.8347578965700589. The independent-all-mark-bank count by cardinality (sum x=y=s) at n=13 is

    16777216, 364127752, 3787907752, 24821819792, 113646267184,
    382123912160, 967133163008, 1859836647424, 2710769465088,
    2951653078528, 2329922791424, 1260874534912, 418823262208,
    64434348032.

## Exact replay

All 21,845 normalized chart/signature pairs across n=1..8, grouped into 255 compositions. For each construct the actual switched orientation, compute its SCC partition by bitset reachability, then multiply 1+2s for each SCC (the original order on it is transitive, giving exactly one source and one sink option). Sum these polynomials over signatures. Compare after multiplication by 2 against product P_m(s,s) for every composition. All coefficients matched. The full n=13 bank is computed by integer convolution recurrence A_0=1,A_n=sum_{m=1}^n P_m A_(n-m), then divide by 2 for n>0.

Connections: [S16 conflict-aware Hamilton overlap](https://github.com/eliottcassidy2000/math/commit/39724d73d3090c353a5e3cfec3a5298a6674e7fe) shows why constraints must be read before moments; [rigid palindromic tower strata](https://github.com/eliottcassidy2000/math/commit/2d6d6de533058930de152794bca33c92ce012de7) give a different exact word grammar; [S67h finite spectrum parity split](https://github.com/eliottcassidy2000/math/commit/58ef3967b451589ea4ab9e1d5140b5dbc6099114) illustrates a rational generating series replacing a scalar analogy. No unmarked boundary-menu count or Lonely Runner theorem is claimed. 
