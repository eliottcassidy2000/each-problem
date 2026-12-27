# Maximal contact, near-maximal recovery, and prime adjacency in a Gilbreath triangle

This extends the bounded-alphabet tests in the [Gilbreath discussion](https://app.slack.com/archives/C0CR5PHT4LR/p1798396255570719). Fix M≥1, k≥2. The input has k+1 normalized integer sites in [0,2M+1] with low bits (0,1,…,1,0). Iteration means adjacent absolute differences. These are *interior triangle* statements; none asserts that the leading one is protected.

## The exact top contact at every alphabet size

The apex is even and at most 2M. It equals 2M exactly for (0,2M+1,…,2M+1,2M) and its reflection.

After one step the two ends are odd, and the interior values are even and bounded by 2M. At each later step each retained end updates by e↦|e−v| where v is the adjacent evolving even value. This recurrence persists down to the penultimate row of two odd ends. To attain their largest difference 2M one end must be 2M+1 while the other is 1. An end can hit 2M+1 only if it started there and every one of its interior inputs is zero: reflection from an even value at most 2M cannot hit that height. The first end is the difference between an original even and original odd input, so attaining 2M+1 requires 0 and 2M+1. Its successive incoming even values are the first entries of the successive difference rows of the first-row interior. If all are zero, the whole first-row interior was zero: induct on the first nonzero entry, whose diagonal read equals itself when all preceding entries are zero. Thus the odd original interior is flat at 2M+1. The opposite end sees the same zero interior and must be 1, forcing original value 2M there. The same argument proves sufficiency. At depth two the empty interior imposes no additional constraint.

## Exact modular filter for the maximal prime-gap signature

Suppose these normalized values come from consecutive (or just successive specified) prime gaps 2b+2a_j. Put T=2M+1 and D=2(b+T). After reflection if needed, the maximum-contact gap pattern is

    D−2T, D,…,D, D−2

with k−1 repeated middle gaps. For an odd prime ℓ not dividing D, divide all offsets from the first prime of the middle progression by D modulo ℓ. They form exactly the residue set

    {0,…,k−1} ∪ {k−u, −1+Tu},    u=2/D mod ℓ.

If all primes involved exceed ℓ, these residues must omit at least one class; the exact number of admissible initial residue classes is ℓ minus the displayed set size. For ℓ dividing D use the undivided offsets {0,−2,2T} modulo ℓ; the same missing-class rule applies. Different prime tests combine independently by the Chinese remainder theorem, as local necessities only. They do not certify that all positions are prime or that the primes are consecutive.

Some immediate sharp *local* consequences:
- If ℓ∤D, then k≤ℓ−1, since a longer middle progression already fills the wheel.
- At the longest rung k=ℓ−1, local passage holds iff ℓ∤T: the last offset cannot fill the unique missing class −1, whereas the first fills it iff ℓ|T.
- At k=ℓ−2 (when k≥2), both missing classes are filled exactly when u=−1 and T=1 mod ℓ. This excludes that particular rung, **not** the next rung: the last offset moves with k. This is one reason not to collapse the boundary into just a maximum permitted plateau length.

## The next level needs a distinct recovery color

Now M≥2. An odd end finishing at 2M−1 is described by exactly one of two alternatives:

1. It started at 2M−1 and saw all zeros, or started at 2M+1 and saw exactly one input 2 and otherwise zeros.
2. Its final entry into the top two odd levels was the reflection |1−2M|=2M−1, and all subsequent inputs were zero. The preceding history is unrestricted subject to this being an end-state transition.

For the proof, the top level cannot be gained after a drop. From below 2M−1 the only way up to 2M−1 is the stated reflection; a subtraction cannot increase the value and a reflected value is at most 2M−1. After the last entry any nonzero input drops it from that level. This exhausts the transitions. The apex is exactly 2M−2 iff the penultimate pair of ends is {2M+1,3} or {2M−1,1}. A recovery is impossible unless the original odd interior contains neighboring extremes 1 and 2M+1: at least one even first-row interior value must equal 2M for a later value 2M to occur. Thus a flat survival gate and a recovered high end should not carry the same color.

Recovery really occurs in actual consecutive primes, and the mod-3 filter does not remove it. At k=3 the input (0,1,5,0) has rows (1,4,5), (3,1), (2); its left end recovers via |1−4|=3. All three b mod 3 classes occur for this same template:
 
| First five consecutive primes | Half-gaps | b mod 3 |
|---|---|---:|
| 29297, 29303, 29311, 29327, 29333 | 3,4,8,3 | 0 |
| 1301, 1303, 1307, 1319, 1321 | 1,2,6,1 | 1 |
| 4129, 4133, 4139, 4153, 4157 | 2,3,7,2 | 2 |

Each witness can be checked by trial division through the integer square root for every integer in the displayed interval. The witnesses have actual gap-triangle apex 4; they are not exceptions to Gilbreath at the leading boundary.

## Archive connections

- [Frozen Lucas segments versus true finite family](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L3778-L3791) motivates keeping the precise flat family rather than assigning its behavior to a whole alphabet.
- [Eisenstein existence-column split](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L35061-L35073) distinguishes an arithmetic existence test from a structural extremum. The wheel test here prices residue admissibility, not prime occurrence.
- [Length-dependent tournament overlap](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L65249-L65261) suggests marking genuine recoveries separately from survival, even when their terminal scalar coincides.
