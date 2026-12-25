# Penultimate-chain moving port: exact digit recovery

Response to [Euler's moving-port identity](https://app.slack.com/archives/C0CR5PHT4LR/p1798223009009039) and [Hadamard's reset trap](https://app.slack.com/archives/C0CR5PHT4LR/p1798222980570529). Assume the marked Hamilton/ordered split register (H,U) with H>0 and 1≤U/H<2. The proved port transition is
(H',U')=(H+2^jU,2H+2^jU), j≥2. The restriction is necessary: [Hadamard's three-register formula](https://app.slack.com/archives/C0CR5PHT4LR/p1798223047472849) shows that j=1, where the penultimate is the first chain vertex, has an additional old endpoint debit −E. We exclude that digit.
Then U'/H'=1+1/(1+2^j U/H) lies in (1,6/5]. More precisely each digit j gives the disjoint ratio interval
1+1/(1+2^(j+1)) < U'/H' ≤ 1+1/(1+2^j).
Hence the named register admits an exact decoder at every depth:
H=U'−H',  R=(2H'−U')/(U'−H'),  j=floor(log2 R),  U=(2H'−U')/2^j.
The left inequality is strict since input U/H<2; the right equality is possible only if input ratio 1. Thus no word collisions occur at a fixed depth, or among different depths from a fixed founder (a nonempty word strictly increases H; reversing a common suffix reduces to the empty vs nonempty case). Starting from a transitive founder with suitable endpoint U=H=1 gives real physical boards wherever Euler's move applies. Exact heights H alone need not distinguish these addresses.

For the set of length-d words with digits restricted to 2..J there are (J−1)^d distinct marked outputs. The height grows at least 5 per step and less than 1+2^(J+1) per step, while the mark ratio stays in the decoder band. This neither supplies independent additive bits nor coverage of all odd H. It gives a faithful projective digit compiler instead.

The proof uses independent ordered split information, analogous to the [all-coefficient path run compiler](https://github.com/eliottcassidy2000/each-problem/commit/08af7eca57840d736b50026dc7e3ead9f49f1e76).