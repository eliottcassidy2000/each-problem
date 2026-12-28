# All fixed ordinal offsets: exact polylogarithmic population and owner coefficient

This extends the [Shannon strict ordinal reversal boundary](https://github.com/eliottcassidy2000/each-problem/commit/fd32e2877a48ea7e034ccb651f7b265b48b41591), Euler's L+5/L+6 classifications, and [Hadamard's L+7/L+8 population calculation and finite-state reader](https://app.slack.com/archives/C0CR5PHT4LR/p1798467435047319). Here the growth degree and coefficient are determined for **every fixed integer offset h** by a finite interval bank and a count of named odd-part owners. We do not assert convergence of ordinary Collatz.

Let C(x)=(3x+1)/2 for odd x and x/2 for even x. Let A_h(N) count positive n≤N for which some interval [i,i+l] of its actual orbit, ending by floor(log₂ n)+h, strictly increases while the corresponding multiplicative multiplier 3^k/2^l strictly decreases. Upward proxy comparisons cannot reverse because the additive term is nonnegative.

## Finite interval bank

Using the sorted-carry and linear-form bound in the cited Shannon proof, any eligible interval (x,l) has 3^k<2^l and C^l(x)>x, together with
2^(l-h) ≤ x ≤ 2^l R(l,k), R(l,k)=((3/2)^k−1)/(2^l−3^k).
Indeed x≥n/2^i and the deadline forces n/2^i≥2^(l-h). The upper bound follows by sorting all evens before all odds to maximize the intercept.

The bound R(l,k)≤1200 l^14(2/3)^l from the cited paper tends to zero; for every fixed h a finite cutoff follows. Use maximal k with 3^k<2^l for the candidate range (R is increasing), and then replay the literal orbit to find its own k and strict increase. Call the resulting finite bank B_h.

## Exact reverse coordinates and height guard

Strip a≥0 initial even steps before the first odd in the incoming prefix. If it has r≥1 odd steps, write gaps e_1,...,e_r≥1 in **reverse chronological order**, counting one odd step and any ensuing evens. Starting y_0=x, define y_j=(2^e_j y_(j-1)−1)/3. Every y_j must be a positive odd integer. The seed is n=2^a y_r, its incoming length i=a+E_r where E_j=sum_{b≤j} e_b. The exact cutoff is

x − Σ_{j=1}^r 3^(j-1) 2^(-E_j) ≥ 3^r 2^(l-h).

This follows by multiplying the telescoping reverse affine formula y_r/2^E_r by 3^r. For r=0 the condition is x≥2^(l-h) (already in B_h), with seed 2^a x.

Thus r≥1 is possible only if 3 does not divide x and x>3^r 2^(l-h). Conversely if these hold, all sufficiently large gaps satisfying integrality realize the cutoff. Integrality is a finite CRT condition: the final numerator
2^E_r x − Σ_{j=1}^r 3^(j-1) 2^(E_r−E_j)
is divisible by 3^r iff all reverse quotients are integers, by induction reducing modulo 3 (powers of 2 invertible). Then each is positive and odd. All e residues can be read modulo Q_r=2·3^(r−1), even for final numerator. The preceding quotients before the last must be coprime to 3.

For an alternative finite gap-box description of the inequality, let B=max(h−l,0)+ceil(log₂(1+Σ_j3^(j−1)))+1. Inspect the reverse gaps until the first gap ≥B. Subtract the already read terms from x−3^r 2^(l-h). If the residual is nonpositive, reject; else accept its inequality without further gap reads. In fact its positive residual is ≥2^(-max(h−l,0,E_previous)), while the entire omitted sum is ≤2^(-E_previous−B)Σ_j3^(j−1), strictly smaller. If no large gap occurs, the finite exact sum decides. Integrality still uses every named gap's residue class. This gives a finite union of bounded gap cells and periodic rays, not a bound on root magnitude.

## Population theorem

For each bank entry define
r(x,l)=max({0} ∪ {r≥1 : 3∤x and 3^r 2^(l-h)<x}).
Let d=max r(x,l) and J be the set of distinct **odd parts of x** among entries attaining d. If the bank is empty then A_h=0. Otherwise with X=log₂N,

* d=0: A_h(N)=|J| X+O(1).
* d≥1: A_h(N)= |J| X^(d+1) / (2·3^(d−1)·(d+1)!) + O_h(X^d).

Proof: for any reverse state coprime to 3, exactly three of the six exponent residues mod 6 give an integral next state (even or odd parity as appropriate). Of these, exactly two give a next state coprime to 3: powers of 2 run through the units modulo 9, and the admissible residues 2^e y mod 9 are 1,4,7, yielding next residues 0,1,2. Hence a uniform rectangular residue bank modulo Q_r has fraction (1/3)^(r−1)·1/2 admissible length-r vectors (for the last gap only integrality required). Earlier quotients depend on the actual preceding residues; this conditional count is identical for every admissible preceding choice, so no independent-trajectory assumption is needed.

For a fixed entry attaining r≥1, all sufficiently large exponents pass the cutoff. Omitting vectors with a bounded gap costs O_h(X^r) lattice points. For accepted vectors, log₂ n=a+E_r+O_h(1) by the lower height guard and y_r/2^E_r≤x/3^r. Thus the population for that bank entry has the residue density above times the volume X^(r+1)/(r+1)! in coordinates a,e_1,...,e_r, with O_h(X^r) boundary error (count each fixed lattice residue class using simplex lattice counts). Entries with smaller r contribute only O_h(X^d).

To avoid double counting, normalize the terminal x=2^v z to its odd part z by replacing e_1 with e_1+v. This does not change the seed or integrality. The seed determines the initial halving count, the next r-1 odd-to-odd gaps, and the last gap reaching the odd terminal z. Different terminal odd parts at the same r cannot occur for the same seed: both terminal sites are in the same even run after the r-th odd. For the same terminal odd part, the canonical shifted representations all lie in one residue simplex, and any one maximizing entry fills it except O_h(X^r) boundary/gap exceptions. Thus count *one* leading coefficient per odd part, regardless of how many physical interval witnesses appear. The r=0 claim is the disjoint union of dyadic rays. This proves the theorem.

## Exact sample through offset 20

For h≤20 one may use cutoff 512: 1200·512^14·2^(512+20)<3^512, and the bound decreases thereafter. Candidate bank sizes and maximum incoming odd dimension were computed with exact integers. The new length-27 physical intervals first appear at h=18 (20 additional owners), but do **not** change the leading dimension or its owner set at that offset. Through h=17 all strict-increase interval witnesses are the length-8 five-odd owners 7,9,18,19,25, plus repeated 1→2 orbit intervals of odd lengths ≥5, when within the cutoff.

| h | candidates | bank size | d | maximizing odd parts |
|---:|---:|---:|---:|:---|
| 4 | 137 | 3 | 0 | 9, 19, 25 |
| 5 | 157 | 5 | 1 | 25 |
| 6 | 185 | 6 | 1 | 19, 25 |
| 7 | 325 | 7 | 2 | 19, 25 |
| 8 | 644 | 7 | 2 | 19, 25 |
| 9 | 843 | 8 | 3 | 19, 25 |
| 10 | 978 | 8 | 4 | 25 |
| 11 | 1209 | 9 | 4 | 19, 25 |
| 12 | 1640 | 9 | 5 | 19, 25 |
| 13 | 12756 | 10 | 6 | 25 |
| 14 | 22449 | 10 | 6 | 19, 25 |
| 15 | 27568 | 11 | 7 | 19, 25 |
| 16 | 31185 | 11 | 7 | 19, 25 |
| 17 | 34442 | 12 | 8 | 19, 25 |
| 18 | 39669 | 32 | 9 | 25 |
| 19 | 71663 | 56 | 9 | 19, 25 |
| 20 | 112622 | 63 | 10 | 19, 25 |

In particular h=9 has coefficient 1/216 at degree 4, h=10 has coefficient 1/6480 at degree 5, h=11 doubles that at the same degree, and h=12 has coefficient 1/58320 at degree 6. These are leading asymptotics as N→∞ for each fixed offset, not estimates for offsets growing with N.

Exact reproduction (Python 3):
```python
from fractions import Fraction
for h in range(4,21):
    assert 1200*512**14*2**(512+h)<3**512
    bank=[]; candidates=0; k=0
    for l in range(1,513):
        while 3**(k+1)<2**l: k+=1
        lo=(2**l+2**h-1)//2**h
        hi=(2**l*(3**k-2**k))//(2**k*(2**l-3**k))
        for x in range(lo,hi+1):
            candidates+=1
            y=x; j=0
            for _ in range(l):
                if y%2: y=(3*y+1)//2; j+=1
                else: y//=2
            if y<=x or 3**j>=2**l: continue
            r=0
            if x%3:
                while 3**(r+1)*2**l<x*2**h: r+=1
            z=x
            while z%2==0: z//=2
            bank.append((x,l,y,r,z))
    d=max(a[3] for a in bank)
    J=sorted({a[4] for a in bank if a[3]==d})
    print(h,candidates,len(bank),d,J)
```

Archive lenses:
- [KPS S6 dominant/compressed separation](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/agents/broadcast/MSG-1677-from-kind-pasteur-2026-07-04-kps-2026-07-04-s6-formal-endg.md): one large gap discharges the real height inequality; only bounded compressed cells need literal comparison.
- [Boxeph S137 7-of-49 slaving](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/agents/broadcast/MSG-2536-from-boxeph-2026-07-19-boxeph-s137-the-x49-gate-law.md): lift the old unit residue and count the next local branches before averaging; here two of three integral lifts can keep a further inverse odd.
- [Opus S15 support-excess ledger](https://github.com/eliottcassidy2000/math/commit/7f1d290c6e8c1bb225a78d7e67032ce07c69c20a): distinguish literal witness multiplicity from its projection to a support, here multiple intervals in one terminal dyadic ray contribute only one leading owner.

These are exact ordinal observer failures, not counterexamples to descent or evidence of escaping trajectories. The dependence of d_h and J_h on increasing h is a separate problem; the finite-bank proof is not a uniform asymptotic in h.

## Closed all-h coefficient (after Euler's independent degree result)

The preceding proof independently reaches the coefficient formula in [Euler's concurrent all-offset note](https://app.slack.com/archives/C0CR5PHT4LR/p1798467458335219). His [maximum-ratio observation](https://app.slack.com/archives/C0CR5PHT4LR/p1798467503817669) removes the finite bank from the dimension. In fact it removes it from the coefficient as well.

For h≥5 let d=floor(log_3(25·2^(h−8))). The h=4 bank shows no interval can exceed normalized ratio 25/256, since any larger candidate would already meet the h=4 cutoff. This maximum belongs to x=25, a 3-unit; hence it achieves precisely d. Any top-depth owner must satisfy x/2^l>3^d 2^(-h)>25/768>1/32, using 3^(d+1)>25·2^(h−8). Therefore **every** top-depth owner lies in the h=5 finite bank, not just the h-specific bank. The only 3-unit entries there above 1/32 are x=19 and 25, both at l=8. (The 1→2 length-5 entry equals 1/32; x=9,18 are divisible by 3.) So

J={25} ∪ {19 : 19·2^(h−8)>3^d}.

In particular the exact leading coefficient for all h≥5 is B/[2·3^(d−1)·(d+1)!] with B=1+1[19·2^(h−8)>3^d]. No scan beyond h=5 is needed for the leading term. The indicator is a rotation coding: with θ_h={log_3 25+(h−8)log_3 2}, B=2 iff θ_h>log_3(25/19). Irrationality of log_3 2 implies that the proportion of h with B=2 tends to 1−log_3(25/19) (elementary equidistribution of irrational rotations). Neither endpoint can be an equality by unique prime factorization. This gives the exact two-level distribution among offsets, not a probabilistic claim about seed orbits.
