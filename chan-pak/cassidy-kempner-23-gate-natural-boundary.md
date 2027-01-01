# Cassidy's return mask on the Q23 Kempner language

**Proved.** The digit-block and rotation arguments below are independent of conjectural transcendence of \(\pi^e\), Hardy's circle bound, or unrestricted Chan–Pak.

## Sources and physical marks

The [calibrated Cassidy turn](https://github.com/eliottcassidy2000/math/blob/687c3017d0d196dd2b09f51bebb17da29016f407/research/torus-cassidy-constant.md) is T=80C, C=pi*a/(40 arccos a), a=49846957/50000000. The archived transcendence proof implies beta=1-1/C irrational. Its return mask is I_j=1_{||j beta||<=u}, u=arccos(rho)/(2pi) in (0,1/2). The first 25 positive returns pass, but later returns are not periodic.

The [Q23 theta gate](https://github.com/eliottcassidy2000/math/blob/687c3017d0d196dd2b09f51bebb17da29016f407/05-knowledge/results/square_sum_23_theta_nested_f1_projective_gate_20261208.md) has three legal flags 00,10,11. The missing 01 is a physical repeated-port obstruction. Read the flags as base-four digits 0,2,3. The [induced sparse square-sum chain](https://github.com/eliottcassidy2000/math/blob/687c3017d0d196dd2b09f51bebb17da29016f407/research/chan-pak-23-squares-and-three-children.md) realizes independent copies with 3^k path choices, and an ordinal join of k directed triangles has the same named word dictionary. Restrict the first digit to 2 or 3 to remove leading zero ambiguity: the positive codes are exactly the integers omitting base-four digit 1. This is an address dictionary, not a claim that a code equals the total count of a host.

## Reciprocal addresses and 23

For base b with digit bank D containing zero and at least one nonzero digit, d=|D|<b, q=d/b, couple X_r=sum_{j<=r} A_j/b^j by independent uniformly chosen digits from D. Put f(x)=sum_{a in D,a>0} 1/(a+x). If S_r sums the reciprocals of all admissible integers of length r+1, then
S_r=q^r E f(X_r)=q^r(L+O(b^-r)), L=E f(X_infty)>0.
The second equality follows from the uniform Lipschitz bound of f on [0,1] and 0<=X_infty-X_r<=max(D)b^-r/(b-1). The unmarked length generating series therefore has just one pole on |z|=1/q, and a meromorphic continuation to |z|<b/q.

For each prefix n of length r+1, its extensions of all lengths, including itself, give a reciprocal total between (1-q)^(-1)/(n+max(D)/(b-1)) and (1-q)^(-1)/n. Sum over those prefixes and add shorter terms. Integer outward rounding at 10^12 gives:
- decimal no-9, r=4, 52488 prefixes: 22.920375014281 <= K9 <= 22.920918564701;
- base-four no-1, r=8, 13122 prefixes: 2.910236742808 <= K4 <= 2.910238283108.

The [simplex-scale Chan–Pak theorem](https://github.com/eliottcassidy2000/math/blob/687c3017d0d196dd2b09f51bebb17da29016f407/research/chan-pak-factorial-simplex-tuning.md) includes certified numerical inequalities 22.45<pi^e<22.47<23<23.14<e^pi<23.15, and permits any fixed positive real target under its normalization, with a growing prescribed odd dyadic residue. Thus pi^e < K9 < 23 < e^pi, with 23 the unique intervening integer. All four landmarks are approached from both sides by normalized strong counts. There is no claim of equality of the two different Cassidy calibrations, no claim that pi^e is transcendental, and no new algebraic relation. The classical harmonic Kempner sum is distinct from the lacunary Kempner–Mahler decimal. For the harmonic terminology see [Burnol](https://arxiv.org/abs/2403.03912).

## Natural boundary

F(z)=sum_{r>=0} I_r S_r z^r. At z_k=q^(-1) exp(-2pi*i*k*beta), Abel summation and equidistribution of irrational rotation give
lim_{t->1-}(1-t)F(t z_k)=L * sin(2pi*k*u)/(pi*k)
for k nonzero, and 2uL for k=0. In fact the O(b^-r) error gives O(1-t), while the mean of I_r exp(-2pi*i*k*r*beta) is the Fourier coefficient of the centered arc. If prefix sums A_N=cN+o(N), then (1-t)^2 sum_{N>=1} A_N t^(N-1) tends to c. This proves the stated Abel limit directly.

Nonzero radial limits force singularities. When 2u is irrational all nonzero k work, otherwise write 2u=a/h reduced with h>=2 and take k=1 mod h. The corresponding rotations are dense because beta is irrational. The circle |z|=b/d is a natural boundary, at 10/9 and 4/3 respectively. Replacing I_r by its mean retains only the positive-real pole, losing the other named singularities.

## Finite-state obstruction and Collatz transfer

For any phase x, the tape w_j=1_{||x+j beta||<=u} has factor complexity P(l)<=2l. The 2l cuts of the l translates partition the circle. A simple cut gives an endpoint word equal to an adjacent open-cell word; a double cut can give at most one additional endpoint word, paid by its lost distinct cut. No three cuts coincide because the two endpoints are distinct and the rotation irrational. For a phase orbit avoiding the endpoints, eventually every distinct open cell yields a distinct word: by compactness and dense rotations, equal length-l itineraries force the circular distance of two phases uniformly to zero. Once their distance is less than min(2u,1-2u), the short connecting arc crosses at most one cut per coordinate; any crossed cut violates equality. Consequently eventual complexity is 2l if endpoints lie in distinct beta-orbits, or l+|h| when 2u=h beta mod1. This gives a quantitative obstruction to a fixed finite-state length language (which is ultimately periodic).

Apply the [mixed ascent entry fence](https://github.com/eliottcassidy2000/math/blob/687c3017d0d196dd2b09f51bebb17da29016f407/research/collatz_mixed_ascent_factor_complexity_entry_fence_20261225.md). If the mask chooses legal rising shortcut macros 110/101 over a length-m word, take l=floor(m/3). Two l-factors repeat at starting indices i<j<=2l. The positive integer entries differ by a nonzero multiple of 8^l, whereas x_j+7 <= (9/8)^j(x+7). Hence log(x+7)>l log(512/81). No fixed positive integer can sustain an infinite such rising word. For m>=512 the source's strictly contracting cooling lemma applies because l>=m/12. In contrast this excludes no arbitrary mixed address. The [16-visible optimum-shadow complexity lower bound](https://github.com/eliottcassidy2000/math/blob/687c3017d0d196dd2b09f51bebb17da29016f407/05-knowledge/results/slack_seminar_collatz_nonstationary_repetition_complexity_barrier_20261211.md) likewise rules out such a mask under its own hypotheses.

If these bits are instead ordinary shortcut parity letters, frequency 2u<log_3(2) implies no positive integer realizes the entire tape. Uniform block-frequency convergence over every initial rotation phase follows by continuous upper/lower approximations to the interval indicator and the geometric sums of Fourier monomials. Take a common block length M so that all slopes 3^k/2^M are <= lambda<1. Affine constants of all M-letter words are bounded, hence iteration of consecutive blocks bounds the positive integer trajectory, including intervening positions. Determinism gives eventual periodicity, contrary to irrational rotation coding (a purported period is a nonzero rotation preserving a proper arc, impossible by density and open interior disagreement). This is a restricted-controller exclusion, not Collatz.

## Reproducible enclosure

```python
def bounds(b,D,r):
    Q=10**12; ns=[a for a in D if a]; lo=hi=0
    for _ in range(r):
        for n in ns: lo+=Q//n; hi+=Q//n+1
        ns=[n*b+a for n in ns for a in D]
    l=sum(Q*(b-1)//((b-1)*n+max(D)) for n in ns)
    h=sum(Q//n+1 for n in ns); gap=b-len(D)
    return len(ns),lo+b*l//gap,hi+(b*h+gap-1)//gap
assert bounds(10,list(range(9)),4)==(52488,22920375014281,22920918564701)
assert bounds(4,[0,2,3],8)==(13122,2910236742808,2910238283108)
```
