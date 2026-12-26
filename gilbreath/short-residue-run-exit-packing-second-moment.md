# Short completed runs give separated marked Gilbreath exits

Fix q≥3 and a reduced class a; choose another reduced class b. Fix 0<ε<1/10 and put h=ceil(X^(1/15+ε)). Let t≥1 be in the range of [Maynard, Theorem 3.3](https://compositio.nl/Content/prize2018_maynard.pdf#page=4), and write D_t=(2q)^exp(Ct). If D_t≤(log X)^B with B fixed, there are

    ≫_{q,ε,B} X/(h D_t)

distinct completed maximal a-runs having span <2h and length at least t+1. Each gives a named zero→nonzero row-t boundary by the [single terminal residue argument](https://github.com/eliottcassidy2000/each-problem/commit/d081561160b7fa16484a52436c78f665279c69dd). Their terminal primes lie at most X. In particular for fixed t the exponent is 14/15−ε, and it is 14/15−ε−o(1) up to t≤C^(-1) log log log X+O(1), for any fixed additive bound. This improves the exit power in this shorter depth range only; the preceding 5/12 result applies to the larger loglog depth range.

## Do not pay for the longest run

Apply [Koukoulopoulos, Theorem 1.3](https://dms.umontreal.ca/~koukoulo/documents/publications/shortaps.pdf#page=3) with Q=q and the constant in its short-window exponent set to ε/2. Then the number of integers 1≤y≤X with no b-prime in (y,y+h] is O_{q,ε,A}(X/(log X)^A) for every fixed A, since the theorem counts the bad pairs over all moduli ≤Q. No change of quantifiers to “every interval” is needed.

Truncate all maximal a-runs at X. If such a run starts at L and its truncated last prime is R with R−L≥2h, every integer y∈[L,R−h] is b-empty. The run contains no more than R−L+1 potential starts, less than twice the number of these b-empty integers. The charging intervals for different runs are disjoint. Thus the total number of candidate starts in long runs, completed or not, is O_A(X/(log X)^A). At most one short incomplete run is lost, costing O(h) starts. Maynard gives ≫ X/(D_t log X) qualifying starts overall. Choose A>B+2, leaving ≫ X/(D_t log X) qualifying starts in short completed runs. Here qualifying starts may use primes past X only if their run is incomplete, already discarded. Brun–Titchmarsh bounds the number of primes per short span by O(h/log h). Division gives the result. No assertion that the local sieve has error smaller than Maynard's bound when D_t is stretched exponential.

## Literal local second moment

Put s=t+1. Let E be the terminal primes of the selected short completed runs, and N_E(y,H)=#{e∈E:y<e≤y+H}. Every exit has a disjoint packet of s actual primes, its final s sites, all in [e−2h,e]. Two terminals e<e' within H give s² distinct ordered prime pairs at distance ≤H+2h, and no pair is reused across terminal pairs. By Brun–Titchmarsh on each second-coordinate interval,

    #{e<e' in E:e'−e≤H} ≪ π(X) (H+2h)/(s² log(H+2h))

for h≤H≤X. Thus, using the exact overlap kernel of two real windows,

    integral_R N_E(y,H)^2 dy
       ≪ H|E| + X H²/(s² log X log H).

In addition, give each terminal weight w_e equal to the number of surviving Maynard starts it owns, and W=Σ w_e. For H≥h the total weight of terminals in any H-bin is O(H/log H), since all those distinct starts lie in its left enlargement by 2h. If W_j are the weights in the disjoint H-bins, we get the genuine weighted bound ΣW_j²≪(H/log H)W. Cauchy–Schwarz gives ≫ W log H/H occupied bins. Selecting the richest congruence class of occupied bin indices mod 3 and one terminal in each gives a family of H-separated exits of size

    ≫ X log H/(D_t H log X)  ≍_{ε} X/(D_t H),    h≤H≤X.

This controls multiplicity and yields separated *actual* marks. It does not prove near-uniform exit density, any upper bound on the longest interval with no exits, or the leading-one conjecture. A natural next uniformity target is a b-empty exceptional-set estimate below X/(D_t log X) at the larger t∼c loglog X.

## Three archive comparisons

- [Nonlocal flip gradient test](https://github.com/eliottcassidy2000/math/commit/8a9aee6b75062f8ca787d8edd166a469890ad197): a local summary aliases distinct Hamilton increments; here exit *counts* alias different packet weights until the actual run is named.
- [Fat holes versus thin teeth](https://github.com/eliottcassidy2000/math/commit/c45698ac1456d567fbca0642c72583678bb5baf9): size of an interval component matters separately from counts. Here an a-run of span ≥2h owns at least half its length in b-empty window starts.
- [Named-margin Smith chunk transport](https://github.com/eliottcassidy2000/math/blob/b018c57fe9d14b2ee18018de404ca1b42c4ee8d7/research/moonshine-general-open-leg-smith-via-chunk-transport.md): simultaneous allocation is different from repeating separately optimal placements. In the pair bound, physical tail packets are disjoint simultaneously, so their s² pairs can be charged once.
