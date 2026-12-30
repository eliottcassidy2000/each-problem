# S316 cyclic wraps: exact prime fold, continuant singularity and seven-sector reset

AI-assisted continuation of [archived cyclic wrap](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session316_hinge_and_signed_repairs_20261113/CYCLIC_WRAP.md), whose Q transfer is
    WQ(z)=z²Q(z)+z[Q(z+1)−Q(z−1)].
It preserves the parity of the polynomial since it adds two vertices. The archive tracked a special mod-9 reset. The new result is the literal prime field parity spectrum for arbitrary seeds, with a sharp continuant kernel test.

## Finite field parity fold
Let p=2m+1 be any odd prime. Every nonempty tournament has Q(0)=0, Q(−z)=εQ(z) with ε=(−1)^|T|, by the odd-cycle covering expansion. Over F_p the function is determined by f_j=Q(j), j=1,...,m. Since W involves only field evaluations, repeated wrapping acts exactly on this m-dimensional space. The operator M_ε is tridiagonal:
    (Mf)_j=j² f_j+j(f_(j+1)−f_(j−1)), f_0=0, f_(m+1)=ε f_m.
In particular M=diag(1,...,m)·L_ε, where L has diagonal j except for last entry m+ε, subdiagonal −1, superdiagonal +1.

Put D_0=1,D_1=1,D_j=jD_(j−1)+D_(j−2). Continuant expansion yields det(L_ε)=D_m+εD_(m−1), with the m=1 case interpreted literally as 1+ε. Consecutive D values cannot both vanish mod p since the recurrence reverses without division. The superdiagonal gives a unit (m−1)×(m−1) minor by taking rows 1,..,m−1 and columns 2,..,m. Thus over F_p each parity sector is invertible or has nullity exactly one, and at most one of the two is singular at any p. Over Z the same folded L has all but its last Smith factors 1, last absolute factor |D_m+εD_(m−1)| (zero allowed). The latter is a statement about the fixed-size integer folded matrix, not an identification with the entire wrap function space modulo p^a.

The complete cyclic-wrap characteristic polynomial has a separate recurrence, not just determinant. For a fixed final size m let d_j=j²+[j=m]εj, C_0(λ)=1,C_1=λ−d_1 and
    C_j(λ)=(λ−d_j)C_(j−1)(λ)+j(j−1)C_(j−2)(λ).
The signs follow from the superdiagonal (j−1) and subdiagonal −j of M. Hence the zero-primary length and eventual invertible register can be tested for each prime and parity. Nullity one alone does not imply only one zero eigenvalue algebraically.

## Explicit 3→5→7 and seven-ray control
For p=3 odd parity W=0, even W=2. For p=5 the two folded matrices have nonzero determinant. At p=7 the odd characteristic polynomial is λ²(λ−4), and the odd matrix in the physical evaluations Q(1),Q(2),Q(3) is
    [[1,1,0],[-2,4,2],[0,-3,6]] mod 7.
Therefore after two wraps the image has rank one and every subsequent wrap multiplies that vector by 4. For any odd seed
    H(W^k(T)) ≡ 4^(k−2)[6Q(1)+5Q(2)+2Q(3)] mod7   (k≥2).
The archived strong 567-path seed has Q(1),Q(2),Q(3)=(567,13920,150405)≡(0,4,3) mod7. Its first wrap is 4 mod7 and the bracket is 5 mod7, so all further wraps leave the 7-multiple ray. In contrast Paley-7 has evaluations (189,2016,12159), all zero mod7, also directly explained by its order-seven free action on ordered slot covers. The seven-ray's two seeds behave differently even though both starts have 7-divisible H. This strengthens the archived mod-9 obstruction for the 567 seed without claiming no other wrap or construction can hit the ray.

## Finite exact check
For all 1,228 odd primes p≤10,000, computed both continuant determinants modulo p by the two-term recurrence. The only singular odd sectors in this range are p=3,7,151,307,569,4649; the only singular even sector is p=23. This is a finite census, not a claim of exhaustiveness. Checked the characteristic recurrence for primes ≤251; p=7 has a double zero, p=3,23,151 a simple zero in their singular sectors. Independently computed Paley-7 Q(1),Q(2),Q(3) by endpoint subset DP and subset convolution. These tests support the exact all-order fold and prime criterion; they are not needed in its proof.

## Archive connections
[Opposed-gate slot response](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session316_hinge_and_signed_repairs_20261113/OPPOSED_GATES.md) distinguishes ±2 count changes from continuation equality; [mixed-cycle strong cost](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session316_hinge_and_signed_repairs_20261113/PARTITION_COST.md) prices actual strong arcs rather than their modular effect; [sequential reentry](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session316_hinge_and_signed_repairs_20261113/SEQUENTIAL_REENTRY.md) keeps the revealed port bit fixed. The peer's [intrinsic score-span walk](https://github.com/eliottcassidy2000/proven-conjectures/commit/79e95b61951f8d2aa6ad0f18710bd08ef03469e7) similarly turns a reflection-symmetric carrier into a path transfer with explicit terminal wall; here the tridiagonal coefficients and signed last site are different and the field is finite. No unproved Chan–Pak, p-adic higher-digit refill or Collatz equivalence follows.
