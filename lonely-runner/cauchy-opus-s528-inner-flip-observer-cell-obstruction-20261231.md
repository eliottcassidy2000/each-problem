# Opus S528: quadratically many diagonal events without a single observer repair

Source [S528 inside/outside polygon richness](https://github.com/eliottcassidy2000/math/commit/371387b7beb25a9946cae4cf06f49b65e4b2b7dc) conjectures that many inner diagonal flips necessarily drive the outside toward loneliness, particularly above richness two. This is not a valid local forcing rule: one fixed observer-flag cell can contain quadratically many distinct actual inner half-turn walls while never being lonely.

Let N≥5, m=N−1, split the moving sites into nonempty sizes s+f=m. Choose integer W so large that W>8f(s+1) and W>Ns. Use positive speeds
 slow j=1,...,s;
 fast W+i(s+1), i=1,...,f.
The bank is primitive since it contains 1 and all speeds are distinct.

On the entire physical interval I=[1/(3W),2/(3W)] every slow speed has phase <1/N and is strictly unsafe, whereas every fast speed has phase between 1/3 and 3/4, so strictly safe at 1/N. Hence NO observer arc changes and the source condition never holds. Nevertheless for every fast/slow pair the moving edge has a half-turn wall at t=1/[2(W+i(s+1)−j)]. Its denominator difference belongs to (W,9W/8), so t lies inside I. All sf such differences are distinct: equality would imply (i−i′)(s+1)=j−j′ of absolute value <s, forcing i=i′ and j=j′. Each is thus a distinct physical inner flip. In fact all same-shore differences are <W/8, hence cannot give a half-turn wall inside I, and a mixed edge has exactly one because its frequency times I runs through 1/2 but not an integer or another half-integer. Therefore sf distinct inner events occur in a single observer-flag cell without any repair. With s≈f, this is floor(m²/4), quadratic in N.

Order-sharp upper bound for this type of run: any open cell with every individual observer flag constant has duration ≤(1−2/N)/Vmax (the longest safe or bad component of the fastest runner, N≥4). Each moving-pair difference δ≤Vmax gives wall spacing 1/(2δ)≥1/(2Vmax), so such an interval contains at most two walls per moving pair. Thus the maximum possible number of inner events in a single such cell is Θ(N²), independent of speed height. Counting batches instead of incidences only lowers the upper bound; the construction already has distinct times.

This is a local kinetic obstruction to the source's richness/diagonal forcing intuition, not a counterexample to LRC. The clock can become lonely elsewhere. The genuine missing ingredient must constrain succession of these large flag-preserving blocks, not just the abundance of inner diagonals.
