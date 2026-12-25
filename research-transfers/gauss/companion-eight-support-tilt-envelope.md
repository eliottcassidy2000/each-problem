# Physical support weighting exposes an unsupported eight-site Pareto rung

Companion to [transfer 355](https://github.com/eliottcassidy2000/each-problem/commit/98674f2fb48faca5e90fa9a10b4f445bfdfe8ce8) and Euler's Slack calculation of unsupported R/H rungs. A different scalar objective has a precise physical meaning: let G_T(y)=F_T(2,y), where the exponent of y is the number of occupied physical vertices in disjoint odd-cycle packings. For y>=1 it favors larger covered support while preserving the fugacity 2 per cycle. It is not just H-lambda R, since the entire support distribution enters.

## Exact global envelope at eight

The 6880 isoclasses give 3007 distinct support polynomials. Expand each at y=1, i.e. in z=y-1. Coefficientwise dominance on z>=0 leaves just two vectors, each belonging to a unique isoclass:

| canonical mask | G_T(y) |
|---:|---|
|17086562|1+40y³+136y⁵+160y⁶+196y⁷+128y⁸|
|39008|1+36y³+120y⁵+128y⁶+152y⁷+136y⁸|

Their coefficient vectors in z (in ascending degree) are respectively
(661,4156,11580,18628,18900,12380,5116,1220,128)
and
(573,3628,10228,16732,17360,11696,5000,1240,136).

The first dominates at y=1; their difference is 4y³ times (1+4y²+8y³+11y⁴-2y⁵). Descartes' rule gives one positive root y*=6.1977957..., isolated by rational signs at 61977/10000 and 61978/10000. Thus for 1<y<y* the unique global winner is mask 17086562; for y>y* it is mask 39008. At y* both win. At y=1 all six 661-classes tie. At strictly positive z, any strictly componentwise-dominated shifted vector loses strictly, so the proof covers every class, not a grid of sampled fugacities.

Notably H=573 is one of Euler's two unsupported middle rungs for H-lambda R; the real support tilt makes it globally exposed. The other H=577 rung and the R-minimizing H=477 rung do not win at any y>=1. Indeed the H661 polynomial already dominates both coefficientwise even before translating. So the exponential tilt repairs *one* of the lost Pareto choices, not all.

## Replay
Enumerate 6880 eight-board canonical masks by recursively extending the preceding-order isoclasses; canonically sort scores and permute within tied blocks. For each mask count directed simple odd cycles on each support by fixing its least vertex and counting Hamilton paths closing at the start. Then add 2 times each count to coefficient y^|S| and 4 times the product for each unordered pair of disjoint supports. There can be at most two cycles on eight vertices. Add constant 1. Deduplicate coefficient vectors, compute g_j=sum_{i>=j} binom(i,j)f_i, and remove any vector g strictly componentwise below another. Integer operations give the two rows above. Root uniqueness follows algebraically; no numerical optimization determines the winning regions.

Three archive lenses: [polygonal degree versus realizability](https://github.com/eliottcassidy2000/math/commit/d203d49efb4410fe3727f88a1aedbc33b8024a80) distinguishes a numerical support exponent from a realizing configuration; [concrete moment floor](https://github.com/eliottcassidy2000/math/commit/b34cd9a18f2c78a4d6fe42ea077813fd587f7c87) keeps exact higher moments rather than their slope; [exact flip balance](https://github.com/eliottcassidy2000/math/commit/19e340ec76dd35faba2fd1b85918712e1425ed04) separates a marked physical statistic from class multiplicity.

Scope: finite global eight-site result, not asymptotic Hamilton extremality. The physical tilt is a higher-moment observer, precisely the issue raised by Euler.
