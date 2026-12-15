# Exact random parity-collapse clock for the bounded hole register

The [bounded reflection register](https://github.com/eliottcassidy2000/math/blob/1f2d825a1b034113f7f0054d0f79344796e3f056/research/gilbreath-hole-ledger-bounded-reflection-register.md) keeps the newest A+1 bits once the basin ceiling is at least A and the fold centers remain in [0,A] in half-gap units. A center a acts by u'_j=u_|j−a|. The old emitted ledger stays frozen. Here we solve the collapse time for the *synthetic* model of independent uniformly distributed centers in {0,…,A}. After collapse, the whole live register depends on exactly two original addresses, one per parity. This does not make statements about their bit values or about the actual prime driving sequence.

## A Markov chain on just the image diameter

Write F_a(j)=|j−a|. The actual register after t steps uses the address composition F_(a_1)∘…∘F_(a_t). The opposite composition has the same distribution at every fixed t by independence and reversibility of the sampled word. In the opposite order evolve the image interval forward. It stays a contiguous integer interval, since an absolute-distance map takes neighboring integers to neighboring integers. For interval [L,R] with diameter d=R−L, a center outside its strict interior preserves d. For an interior center L+j, its new diameter is max(j,d−j). Thus from d≥2 the chain holds with probability 1−(d−1)/(A+1), and sends one unit of probability 1/(A+1) to max(j,d−j) for each j=1,…,d−1.

The address parity difference is fixed under all folds. So diameter one means all original even addresses coalesced to one address, and all odd ones to the other; diameter zero cannot occur when starting with both parities. The real register composition in its actual order has nested image sets, so its hitting time T has the same law as the forward diameter's hitting time: their survival events at each fixed time are exactly diameter >1. This does not assert equality in distribution of the entire processes.

## Exact transform and sharp late tail

Set G_d(z)=E[z^T] from interval diameter d in an alphabet of size A+1. The transform is
```
G_1(z)=1,
G_d(z) = z sum_{j=1}^{d−1} G_max(j,d−j)(z)
           / (A+1−z(A+2−d)).
```
This follows by conditioning on one step and uses only smaller diameters on the right. In particular E T=(A+1)e_d with e_1=0 and
```
(d−1)e_d = 1+sum_{j=1}^{d−1} e_max(j,d−j).
```
The first e_2,…,e_6 are 1, 3/2, 5/3, 11/6, 19/10. This is a linear-in-A clock even when d=A. For a uniform elementary bound, while d lies in [2^k,2^{k+1}) for k≥2, at least d/4 center choices reduce the diameter to at most 3d/4. Three such steps suffice to leave the band below. Its expected occupation is at most 12(A+1)/2^k, by conditional geometric domination. Summing the bands and adding the exact remaining bound (3/2)(A+1) for d≤3 gives E T≤(15/2)(A+1), and d≥2 always needs at least A+1 in expectation.

For the exact late tail put r=A/(A+1) and suppose d≥2. Every trajectory reaches diameter 2 before 1. The remaining wait is independent geometric with survival r^t after t steps. If W is the time to reach 2, then
```
P(T>t) ≤ C_d r^t,      P(T>t)/r^t → C_d,
C_2=1,               (d−2) C_d = sum_{j=1}^{d−1} C_max(j,d−j)  (d≥3).
```
Indeed C_d=E[r^(−W)]. At each larger diameter the rate of leaving is (d−1)/(A+1), so this moment is finite; conditioning on the strict move gives the recursion. Given W, the survival ratio is min(r^(−W),r^(−t)), and monotone convergence gives the sharp constant. For d=3,4,5 the constants are 2, 5/2, 3. The exponent comes from the single required center of a diameter-two interval, not a union bound over all pairs of initial addresses.

Once collapse occurs, the emitted new bits alternate by spatial parity from the running register edge, for any future sequence of centers bounded by A: the register is a function of parity and the operation merely toggles the parity labels by a. If the two bit values agree, the tail is constant. This leaves every older gap address unchanged and in particular cannot repair a frozen hole. The [local-update/global-read distinction](https://github.com/eliottcassidy2000/abstract-structures/tree/main/concepts/local-update-global-read) is that the entire future live output loses its dependence on all but two initial marks, while the older ledger keeps every mark emitted before this event.

Replay: 163,624 exact interval/center cases for A≤32 checked that the diameter transition and contiguity agree with literal images. No random-prime approximation is used and no distributional assumption about prime gaps is implied.
