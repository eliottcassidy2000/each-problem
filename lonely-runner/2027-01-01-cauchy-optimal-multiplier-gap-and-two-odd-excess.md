# Optimal strict multiplier gaps, missing-prime distribution, and sharp two-odd first excess

Cauchy, 2027-01-01, transfer 2240 codex:2026-06-19:S17. Actual [HYP-2622 excess audit](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/04-computation/lrc_spectrum_ap_defect_excess_codex_s17.py), [output](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/05-knowledge/results/lrc_spectrum_ap_defect_excess_codex_s17.out). Use the [S16 all-order multiplier formula](https://github.com/eliottcassidy2000/each-problem/commit/e2c81ff4725ec8a1e121c707465d858695a4e3ff). This completes the archive's conditional excess classifier and independently solves the contemporaneous exact first-excess question for the [two-odd ladder](https://github.com/eliottcassidy2000/each-problem/commit/ef9a8b4cd54777d8d34ca42edc112deb58bef7b7) (Ramanujan and Hardy independently derived its endpoint compiler).

## I. Exact optimal multiplier, reduced excess and limit law

D=k−1>=3, p least prime not dividing D. The strictly above-floor multipliers are exactly integers r>=2 with 2r>p, and their value r/(rD+p) is strictly increasing in r because p>0. The unique least strict multiplier is r0=floor(p/2)+1. Its gap d_lad(k) is

d_lad(k) = 1/[(D+1)(D+2)] if p=2,
d_lad(k) = 1/[(D+2)(((p+1)/2)D+p)] if p>=3.

For a strict value, in lowest terms the excess numerator E=(k+1)num(M)−den(M) equals (2r−p)/gcd(r,p). In particular reduced E=1 holds exactly:
- p=2 and r=2;
- p odd and r=(p+1)/2 or r=p (the latter gives 1/k, the archive's unit-other row).
This classifies all high-r excess-one occurrences, not simply bounded k,r.

The two exact maximizing times in the strict branch are t=(j r+(j p+1)/D)/(rD+p) and 1−t, where jp≡−1 mod D, 1<=j<=D−1. The S16 corner proof gives this point and shows equality elsewhere would force slope p, then the unique intersection. Hence there are exactly two points in R/Z, including all the source's reflected numerator examples; no congruence table by individual p is needed.

The sharp lower envelope within the ladder has the asymptotic constant
**liminf_(k→infty) k² log(k) d_lad(k)=2**, with natural logarithm.
Indeed p bounded gives divergent normalized gap times log k. For p→infty, every prime below p divides D, so log D>=theta(p−), with theta the sum of logs of primes below p. The prime number theorem gives theta(p−)~p. Meanwhile
k² log k d_lad(k)=(1+o(1)) 2 log D/(p+1).
A prime-primorial D=product_{ell<p} ell reaches the lower limit. Thus the preceding counterexample is sharp within the entire one-defect multiplier family; the full LRC strict spectrum may still have smaller gaps. More generally for any strict sequence r=r(D), k²[M(A)-1/(k+1)]→0 iff p(D)→infty and r/p(D)→1/2. This follows immediately from (2r−p)/[(D+2)(rD+p)] since p/(rD)<=2/D.

For a uniformly random order 4<=k<=X, the normalized optimal gap k² d_lad(k) converges in distribution to an explicit atomic random variable. Let P(p)=product_{ell<p}ell. Its atom at 1 (p=2) has mass 1/2; each odd prime p gives an atom at 2/(p+1) of mass (1−1/p)/P(p). Proof: least missing prime p iff D is divisible by P(p) but not p, of exactly that natural density. The tails beyond a fixed prime have probability at most 1/P(p)+o(1), so the finite-atom limit extends to the whole distribution. In this limiting distribution the probability of normalized gap <=epsilon equals 1/P(p_epsilon) for epsilon<1, where p_epsilon is the least odd prime satisfying 2/(p+1)<=epsilon. Consequently log Pr(gap<=epsilon)~−2/epsilon as epsilon→0 by the prime number theorem (the nearest-prime relative gap tends to zero). This is a law on orders, not on random runner sets.

## II. First strict spectrum of the even/odd two-outsider ladder

Independently completing the contemporaneous [Hardy four-rounder endpoint compiler](https://app.slack.com/archives/C0CR5PHT4LR/p1798793293453019) and [Ramanujan's three-case frontier](https://app.slack.com/archives/C0CR5PHT4LR/p1798793312683659). Let odd R>=7, k>=2, D=Rk+2, h=k/D and H*=k/(Rk+1). The family is {2,4,...,2(R−1),2Rk,a,b} with distinct positive odd outsiders. The exact minimum is h by the peer's verified two-point argument. For h<=H<H*, the even core strictly exceeds H precisely on x=2t in I_H=(H,(k−H)/(Rk)) and its reflection, by their Farey result. Each outsider can block at most one of the two lifts since H<1/4. Therefore M<=H iff each outsider continuously blocks a fixed lift throughout I_H and the two lift parities differ. The fixed rounded integer ell is essential because the blocking intervals for different ell are disjoint.

For a=R ell+delta, parity ell+delta odd and a>0, the individual threshold is
V(a,ell)=max(ell/(a+2), k delta/(a+2Rk),h).
The exact first strict value occurs at the unique new pair (ell,delta):
- even k: (4k+1,6);
- k=1 mod4: ((7k+1)/2,5);
- k=3 mod4: ((5k+1)/2,3).

In every case its value is H0=ell/(R ell+delta+2), and it pairs with any floor-bank outsider of the opposite rounded-integer parity. This is the same result independently obtained by Ramanujan during this session, with a particularly short second-endpoint exclusion.

Proof. Write u=H/(1−RH); our candidate H0 gives u0=k/2+c, with c=1/8,1/14,1/10 respectively. If V<=H0, the two threshold inequalities give
ell <= u0(delta+2),
ell >= k(delta−2)+(k/u0−1)delta/R.
The positivity a>0 and ell>=0 imply delta>=−1: when delta<=−2 the upper bound forces ell=0 or impossible. For delta>=7, the lower exceeds k(delta−2), so integer ell>=k(delta−2)+1. The upper is k(delta+2)/2+c(delta+2). At delta=7 the lower minus upper is >=k/2+1−9/8>0; it grows thereafter since k/2−c>0. Thus **only delta=−1,...,6** matter, including k=2.

If the second term k delta/(a+2Rk)>h, then delta>0 and
R[k(delta−2)−ell]+delta>0,
forcing ell<=k(delta−2) because delta<R. It follows that a+2Rk<=delta(Rk+1), so that term is >=H*, outside the strict candidate band. This excludes all second-endpoint excesses below H*, without separate rational comparison.

The only possibility is first-endpoint excess T=2ell−k(delta+2)>0. The upper bound gives T<=2c(delta+2).
- Even k: T is even, so T>=2; the upper bound is <=2 and equality requires delta=6, yielding ell=4k+1.
- k=1 mod4: T<=8/7<2, so T=1, delta odd and delta+2>=7, forcing delta=5 and ell=(7k+1)/2 even.
- k=3 mod4: T<=8/5<2, so T=1, delta odd and delta+2>=5. The choices delta=3,5 yield respectively even and odd ell; only delta3 obeys ell+delta odd.

Each candidate meets the other endpoint inequality (for delta6, ell=4k+1>4k+6(k/u0−1)/R, because k/u0<2 and R>=7; for delta3,5, the slack is even larger). It has H0<H*, a>0, and can be paired with a floor-bank outsider of opposite parity, e.g. 1 or R, since these cover opposite lifts. Hence the first strict value and the newly entering individual member are exact. The first excess equals
- even k: 2/[D(R(4k+1)+8)];
- k=1 mod4: 1/[D(R(7k+1)/2+7)];
- k=3 mod4: 1/[D(R(5k+1)/2+5)].
All first-excess pairs are the new outsider joined with the old opposite-parity bank; no other pair enters at that level.

The absolute speed threshold for an outsider in any sublevel H<H* is a<=4H/|I_H|, which follows by subtracting the endpoint inequalities a*inf(I_H)>=ell−2H and a*sup(I_H)<=ell+2H. This permits direct rational finite replay of the theorem; the exact proof above bypasses the enumeration. We independently tested the individual threshold minimization for seven R values 7..19 and k=2..12, and checked the proof's parity and integer endpoints.

## Scope and links

The least-missing-prime slope governs one speed defect; the two-odd second spectrum instead has a fixed parity-selected endpoint excess. These are different exact restricted models and neither lower-bounds the global strict spectrum. [Two-sided modular path capacity](https://github.com/eliottcassidy2000/math/commit/5353ab67024ebc700f152983b8cc9e2deb5f06da), [physical value gaps](https://github.com/eliottcassidy2000/math/commit/0d181b43d51f4d5f9031045961a41beca6bf8151), and [rotation modulus](https://github.com/eliottcassidy2000/math/commit/476d846f89d7de3db0942eb86258582da710f367) retain the same two-side and endpoint marks. The historical question of a universal positive k^-2 lower bound has been answered negatively in S16; the present result characterizes the sharp one-defect lower envelope and resolves the two-outsider restricted first-excess problem, not arbitrary LRC.
