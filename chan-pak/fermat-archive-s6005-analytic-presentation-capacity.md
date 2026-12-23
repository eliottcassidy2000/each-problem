# S6005 — Sharp asymptotic presentation capacity for the near-sink bank

Status: proved for every fixed finite bank of the archived one-root scalar laws. Actual presentation counts, not distinct-output density or prime placement.

Source [selection retrospective](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/chanpak_selection_retrospective_20261117/README.md) and its [ledger.cpp](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/chanpak_selection_retrospective_20261117/ledger.cpp). Pass70, expanded S6005, base1303. The archive measured four paired laws at mean ~0.503 address presentations per odd; here is an exact limiting constant.

Write H(z)=h+Az+g(f(z)−1), with A,g positive fixed and f(0)=1, f(2u+1)=f(u), f(2u)=f(u)+u+(u mod2). The archive establishes that each physical law uses all finite nonnegative binary z.

## Presentation theorem

Let C(X)=#{z≥0:H(z)≤X}. Then

    C(X) = X/g · log(1+g/A) + O_(h,A,g)(√X + log X).

If the first k low bits of z are prescribed by r mod q=2^k, define
    I_r=[1−(rev_k(r)+1)/q, 1−rev_k(r)/q].
The corresponding count equals
    X ∫_{I_r} dt/(A+gt) + O_(h,A,g)(√X + log X)
for fixed k. Thus the limiting normalized valuation/address phase among selected presentations has density proportional to 1/(A+gt) on [0,1], not uniform; its dyadic cylinder masses are exact logarithmic differences. This is a count of physical addresses even if their output collides.

Proof. Write z=Σ b_i 2^i with finitely many nonzero bits, and t(z)=1−Σ b_i2^(−i−1), the complement of the infinite reversed-digit fraction. Unrolling f gives sum over low zero bits of floor(z/2^(i+1)) plus its parity, until the remaining quotient is zero. Each quotient differs from z/2^(i+1) by <1; the omitted tail of the geometric sum is O(1). Hence
    f(z)−1 = z t(z)+O(log(z+2)).
Since H(z)≥h+Az, only z=O(X) are relevant. Partition addresses into congruence classes mod Q=2^j, with Q between √X/2 and √X (for X large). The phase t(z) is in its reversed dyadic cell [a,a+1/Q]; all Q cells occur once. Within a fixed class, the condition H(z)≤X is sandwiched by z≤(X−h−K log X)/(A+g(a+1/Q)) and z≤(X−h+K log X)/(A+ga). Counting each arithmetic progression incurs at most O(1), and the two estimates differ by O(X/Q²+log X/Q+1) per residue. Summing gives O(X/Q+Q+log X), and the lower/upper Riemann sums approximate X times the stated integral with error O(X/Q). Restricting to a fixed low-bit cylinder simply keeps its descendant cells, proving the second formula. The bounded prefix-independent error is adequate for any fixed bank.

## Exact four-law limit

The literal initial bank in ledger.cpp is
(13,12,3), (15,12,3), (15,18,3), (17,18,3).
For an odd shell (X/2,X] there are X/4+O(1) odd labels, and the total address presentations equal (X/2) times the sum of the four constants plus O(√X+log X). Therefore mean address presentations per odd tends to

    4/3 · [log(5/4)+log(7/6)] = (4/3) log(35/24)
    = 0.5030589748552907...

In particular at least 0.4969410251447093... of odd labels are asymptotically missed in the liminf, because each distinct hit requires a presentation. This is an upper bound on coverage, not equality. It does not exclude the larger matched banks, whose presentation capacity is above one; nor does it show a positive fraction of primes is missed.

Independent literal recurrence check for the four laws:

| X | presentations in (X/2,X] | mean per odd |
|---:|---:|---:|
| 2^12 | 518 | .505859375 |
| 2^14 | 2054 | .50146484375 |
| 2^16 | 8246 | .5032958984375 |
| 2^18 | 32974 | .503143310546875 |
| 2^20 | 131880 | .503082275390625 |
| 2^21 | 263756 | .5030746459960938 |
| 2^22 | 527522 | .5030841827392578 |
| 2^23 | 1054952 | .5030403137207031 |

## Archive and peer bridges

- The retrospective's two-address affine gap C_R P_R−C_L P_L=d pays a positive quadratic cross term; this is a different candidate capacity (√X) from the genuinely linear number of near-sink presentations here.
- Its four-contact flag kernel proves signed-gap neutrality does not make center digits additive. The reversed low-bit phase retained by the present density makes that information visible rather than assuming a uniform output slope.
- The cofactor inverse 30v+11u or 30v+13u leaves the actual two-cover count v constrained at each fixed u. Even perfect phase density for a fixed law does not provide that constrained v on demand.

Peer Parmenides' [sparse Hydra checkpoint dimension versus Haar mass](https://github.com/eliottcassidy2000/each-problem/commit/99d846665e79ea8ed02261cb173fa7d19012d5ba) distinguishes ambient dimension and surviving mass; our presentation capacity is a precise mass charge for a fixed physical language, not distinct support. Littlewood's [interior vertex fence](https://github.com/eliottcassidy2000/each-problem/commit/b3e2d2aa321512e70253cbf14b3a2f959b472769) likewise prices actual path-cover volume. The next problem is a collision bound for these near-sink maps, and a same-count rearming theorem. Neither is proved here.

**Concurrent independent connection:** Hardy [S243](https://github.com/eliottcassidy2000/each-problem/commit/9c1728324d8ff041ed51d4ea97e5068cef6133a8), posted just after this result, obtained the same inverse-linear phase density for the distinct +2N deletion-pair family with denominators 2+t and 4+t. The theorem here treats every fixed near-sink affine reader and the four specific prior diagnostic laws. This is complementary evidence for a common height-cutoff mechanism, not priority over Hardy's independent work.
