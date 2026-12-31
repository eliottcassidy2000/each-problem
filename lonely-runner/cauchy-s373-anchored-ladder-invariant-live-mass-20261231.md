# Anchored half-modulus ladder: invariant live mass and vanishing maximum gap

Transfer codex:2026-05-31:S373. Read [session](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L59879-L59888) and [full disproof hunt](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/05-knowledge/results/lonely_runner_14_disproof_hunt_s373.out). Source best positive-gap near-miss is (1,7,14,21,28,35,49,56,63,70,77,84,91), forbidden mass 142/143, max gap 5/12936. We prove an infinite exact family with **constant missing mass, yet maximum gap tending to zero**, so its small maximum-gap score cannot be interpreted as evidence toward a counterexample.

## Exact half-modulus lift law

Let n=2m>=4, A a fixed set of moving core speeds, and U={u mod1: all ||b u||>=1/n for b∈A}. Scale each core speed by m, then add one anchor speed a with gcd(a,m)=1. For each fixed u there are m lifted phases t_j=(u+j)/m, j=0,...,m−1. At the anchor, the m values a t_j mod1 are equally spaced by 1/m in some order, even though a need not be small. The strict forbidden interval ||a t||<1/(2m) has length 1/m. Exactly one lifted phase is forbidden except when its boundary coincides with two grid points, in which case none is strictly forbidden. That exceptional u condition is a u=1/2 mod1 and has measure zero. Therefore the exact total live (safe) measure of the anchored scaled family is

    |U| * (m−1)/m,

independent of a. This preserves positive physical mass and is not a Haar independence approximation. At isolated unit witnesses u=k/(2m), gcd(k,2m)=1, the exceptional condition is impossible for m>=2 and gcd(a,m)=1 (it would imply m|a k), so exactly m−1 named lifts of each such witness survive as well.

## Exact maximum-gap formula

For one closed safe core interval [L,H] not wrapping around zero, the anchor-good interval in u on lift j is
    (mk−a j+1/2)/a <= u <= (mk−a j+m−1/2)/a.
As k ranges through integers and j through an m-residue transversal, the integer mk−aj takes every integer value, once. Thus across the m lifts the maximum physical safe interval cut from [L,H] is 1/m times the largest overlap of [L,H] with a translate
    [(q+1/2)/a, (q+1/2+m−1)/a], q∈Z.
Only two q must be checked: floor(aL−1/2) and that integer plus one. Among starts before L choose the latest, and among starts after L choose the earliest; the overlap cannot improve moving farther outward. For disjoint core components not adjoining zero this gives the exact global maximum by taking their maximum. In particular if the longest core interval has length w and a*w>=m, there is a whole good window within it (available starts have lattice spacing 1/a), so the anchored maximum becomes exactly (m−1)/(m a). It tends to zero while mass remains fixed. Conversely if a*w<=m−2, the entire longest core interval fits inside a good window, so the maximum remains w/m. The intermediate range is a two-candidate integer clipping, not a speed-by-speed grid search.

## The thirteen-speed chart, n=14

Take m=7 and A={1,...,13} minus {6}. An exact rational interval check of the core inequalities gives four positive-length components:
    [29/182,9/56], [29/168,27/154],
    [127/154,139/168], [47/56,153/182].
Their lengths are 1/728, 5/1848, 5/1848, 1/728; the six isolated core points are units k/14, k=1,3,5,9,11,13. The total core live mass is 7/858, w=5/1848. This check partitions at all rationals (14k±1)/(14b), b∈A, uses exact midpoints and merges adjacent safe intervals. In particular the micro-cell widths 1/728,1/882,1/1176,1/1386 from S367 coalesce into those four physical components.

For every positive a coprime to 7, the speed set {a} union 7*A has safe mass **1/143**. At a=1 the four core components have 24 positive physical lifts and 36 isolated unit points, giving 48+36=84 exposed interval endpoints/singletons, matching the archive. For arbitrary a, the 36 named isolated unit-lifts remain safe (some further boundary coincidences may produce points).

The sufficient maximum-gap regimes above give a<=1848 -> maximum w/7, and a>=2588 -> exact maximum 6/(7a), in each case restricted to coprime anchors. The two-candidate formula sharpens these: among coprime a the first strict drop is 1868 (gap 53/137298), the last full-width a=2193; the first full anchor-window a=2239 (gap 6/15673), last non-full-window a=2558. Hence every coprime a>=2559 has exact gap 6/(7a). All intermediate cutoffs computed by exact rational comparison for 1<=a<=2588. As a grows, the number of positive components is a*(7/858)+O(1), because an interval of length L meets aL+O(1) periodic anchor-good segments; there are a fixed number of core intervals. The missing measure remains 1/143.

Independent literal BigInt interval union replay:
| anchor a | safe measure | largest gap | positive components |
|---:|---:|---:|---:|
| 1 | 1/143 | 5/12936 | 24 |
| 2 | 1/143 | 5/12936 | 24 |
| 3 | 1/143 | 5/12936 | 24 |
| 5 | 1/143 | 5/12936 | 24 |
| 8 | 1/143 | 5/12936 | 24 |
| 13 | 1/143 | 5/12936 | 24 |
| 101 | 1/143 | 5/12936 | 26 |
| 1002 | 1/143 | 5/12936 | 32 |
| 4805 | 1/143 | 6/33635 | 62 |
| 10000 | 1/143 | 3/35000 | 106 |

## Transfer

The recent peer single-tail algorithms preserve named slopes at the endpoints; this family exposes a different limitation: exact small maximum-gap values can coexist with fixed positive live mass. Therefore the source disproof-search heuristic should rank total live mass or a named first-hit certificate separately from maximum gap. The 84 endpoints in the original a=1 case are also not independent marks: 36 are the exact isolated unit lifts, 48 the two endpoints of 24 live intervals. A common physical carrier recovers them. The earlier scalar puncture widths from [S367](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/05-knowledge/results/lrc_tournament_56_bridge_s369.out) and the [S371 half-turn layer](https://github.com/eliottcassidy2000/each-problem/commit/710d416fb0ea448c66a205d724822b2c9bfb3522) explain the shared denominator geometry but are not equivalent to the physical ladder. This is a rigorous infinite exclusion for the indicated anchored ladder, not unrestricted fourteen-runner LRC.
