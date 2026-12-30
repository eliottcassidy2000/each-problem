# Doubled-prime translated grid: exact marked obstruction and one-short-bank theorem (S549)

Transfer 1847, [Oracle S549](https://github.com/eliottcassidy2000/math/commit/dd3fdd8adad684a1e6b9fdb97bbdcfe122ce85bf). The archive's simple fixed time 1/p for n=2p works only when no speed is divisible by p. Its first translation can actually absorb an entire bounded-ratio bank of multiples, with an exact finite obstruction to that translated grid.

Let p be prime, n=kp with integer k≥2, and V finite positive integer speeds. The desired clearance is 1/n. Suppose the divisible bank D={v∈V:p|v} is nonempty; let b=min D and B=max D. If B≤(n−1)b then every speed in D clears at all p marked times
t_a=a/p+1/(nb), a=0,...,p−1:
its phase modulo 1 is v/(nb)∈[1/n,1−1/n]. For each good speed v∉D, a↦av/p mod1 is a permutation of the p-grid. The open forbidden arc for its shifted phases has length 2/n≤1/p, so it forbids at most one a. The nonzero grid labels are already safe for every good speed v≤(k−1)b, by ||av/p+v/(nb)||≥1/p−v/(nb)≥1/n. Hence:

**If at most p−2 of the good speeds exceed (k−1)b, and B≤(n−1)b, there is a nonzero a giving every runner clearance≥1/n.**

This holds irrespective of how many short good speeds or divisible speeds there are. It is a sufficient condition for the original runner setup, not a restriction on arbitrary instances. The sign-reflected bank behaves identically under t→−t.

For general k≥2 the exact forbidden condition is dist(av+v/(kb),pZ)<1/k. Thus if the distance of v/(kb) to its nearest integer is <1/k, the unique label is the negative of that integer times v^(-1) mod p; otherwise none. When all short good speeds are at least b, they also clear at a=0 since v/(nb)∈[1/n,(k−1)/n], so even p−1 long speeds suffice in that case.

For the doubled case k=2 this specializes to an exact one-label-per-speed read. The forbidden condition for a good speed is
dist(av+v/(2b), pZ)<1/2.
If v/(2b) is half-integral, no grid point is forbidden (both closest reach exactly the permitted threshold). Otherwise the unique possible forbidden label is
a ≡ −round(v/(2b))·v^(-1) (mod p).
Thus no probabilistic independence hypothesis is involved; whether the whole translated grid fails is precisely whether the named forbidden labels cover all residues. For nonzero grid labels, only speeds >b can contribute.

**Sharpness for this grid, not for LRC.** For every odd prime p choose n=2p and the 2p−1 distinct speeds V={1,...,p}∪{2p+1,...,3p−1}. Here b=B=p. There are exactly p−1 long good speeds 2p+r (1≤r≤p−1); their nearest integer marks all equal 1 before multiplication by the inverse, so forbidden labels −r^(-1) exhaust the p−1 nonzero labels. Every short good speed 1,...,p−1 forbids a=0. Hence the translated grid fails everywhere, sharply at p−1 long good speeds; nevertheless t=1/(2p) succeeds for every speed because none is divisible by 2p. This explicitly separates failure of a resource-bounded grid from failure of LRC.

Replay p=3,5,7,11,13,17,19: all p−1 nonzero labels had exactly one forbidding runner, zero label had p−1 forbidding runners, and the ordinary 2p-grid witness cleared all. Checks used only integer modular arithmetic at denominator 2p².

This gives the bridge a literal phase/carry register, using the earlier cyclic offset support bank, two-wrap distinction and free-energy named critical coalition. It also corrects the archive: a near pair at scale 1/n does not imply a half-turn tie (which requires antipodality); rank-one n/2 need not be prime. No Goldbach or Lemoine existence theorem and no general LRC bound follows.
