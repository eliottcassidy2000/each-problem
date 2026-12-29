# Transfer 1593 — paid affine pairs: exact parity steering and seventh-root seam

Source [Kind-Pasteur May30 S3](https://github.com/eliottcassidy2000/math/commit/6a85864a93ed70e41ce9d81d2297289bdba9005a), HYP-1780 residue rank stratification: a projection may retain a small nontrivial residue which determines the first obstruction. Fresh source [relaxed reachability PR #369115](https://github.com/lefttosolve2/open-math-agents/pull/369115) explicitly permits affine steps at even inputs, not ordinary Collatz. This transfer extends the exact [run tariff](https://github.com/eliottcassidy2000/each-problem/commit/b27f5673a2653edcb9302e2b6d4d99f65c6c15e3) and [Hardy's two-step delay](https://github.com/eliottcassidy2000/each-problem/commit/959dd089e2f7e536de0b585a06b06ec305ef21e5) to arbitrary odd multipliers, full word steering and a simultaneous odd-modulus seam. The m=3 valuation itself is credited to the latter.

## 1. Paid pairs are an exact residue-coordinate action

Let m≥3 odd, s=±1, and A(x)=mx+s. Ordinary shortcut T_m(x) is x/2 at even x and (mx+s)/2 at odd x. Suppose the ordinary affine/halving block has output y>0. Before the halving, insert 2c additional affine moves starting from the even prehalving value. Each pair costs one optional affine step at an even input, so the control cost is c, not 2c. Following the halving the new output is B^c(y), where

B(y)=m²y+s(m+1)/2.

The shift Z=2(m−1)y+s gives the exact multiplicative coordinate

2(m−1) B^c(y)+s=m^(2c) Z.

The shift is odd. For any distinct nonnegative c,d, the elementary LTE identity gives

v₂(B^c(y)−B^d(y)) = v₂(m+1)−1+v₂(c−d).

Proof: divide Z(m^(2c)−m^(2d)) by 2(m−1). For odd m, v₂(m^(2e)−1)=v₂(m−1)+v₂(m+1)+v₂(e). Subtract the valuation of the denominator. The factor Z and any extracted power of m are odd. This is independent of y and s.

Put k=v₂(m+1)−1. At m=3, k=1, reproducing Hardy's first delayed branch. At m=5, k=0: one paid pair can toggle the immediate next parity. At m=7, k=2: the first two next parity decisions are protected. Thus the 3→5 transition changes *which physical parity bits a control can reach* even before comparing multiplicative drift.

## 2. Exact finite word steering, not just first disagreement

For every h≥1, set P=2^max(0,h−k). The map c↦B^c(y) modulo 2^h is a bijection from c=0,...,P−1 onto the full residue coset B^0(y) modulo 2^min(h,k) inside Z/2^h. Indeed all outputs lie in that coset; the valuation formula proves their distinctness and exact period P.

The map from a starting residue mod2^h to its h successive ordinary shortcut parity bits is a bijection. This follows inductively by expressing x=2u+b: T_m(x)=u if b=0, and m u+(m+s)/2 if b=1, both bijections of u modulo 2^(h−1) because m is odd.

Consequently a single paid run leaves precisely the first min(h,k) ordinary branch bits fixed and can steer *every* remaining binary word. Each such choice has a unique minimum nonnegative cost c in [0,P−1]. The worst minimum is P−1, and the uniform suffix mean cost is (P−1)/2. This is an exact bijection, not a statistical independence assumption about Collatz orbits.

In particular at m=3 the one-run ability to realize every downstream h-bit word costs up to 2^(h−1)−1 paid moves; at m=5 it costs up to 2^h−1. With cost cap K<P, at most K+1 of the P possible suffixes are accessible, exactly K+1 as c varies. If a desired branch word differs too early in the protected prefix, no amount of payment at this run suffices. Earlier or later runs can change the optimization; these are one-run statements.

## 3. Keeping the cyclic seventh-root/seam and the physical parity bit simultaneously

At m=3 and m=5, m² is respectively 2 or 4 modulo 7, both of order 3. In the shifted coordinate Z, extra affine pairs thus traverse exactly one three-element multiplicative orbit (or the fixed zero residue). The two nonzero orbits are the Paley square and nonsquare shores. This supplies the named seam discussed in [the seventh-root sieve](https://github.com/eliottcassidy2000/each-problem/commit/e3e4090c80c0ba60dfeee56d58f74380aa10ec07).

If 7∤Z, prescribing one attainable seam phase fixes c modulo 3; prescribing an attainable h-bit word fixes c modulo P. By CRT these are independent congruences. The combined pair (word, phase) is read bijectively as c ranges from 0 to 3P−1. Thus there are exactly 3P accessible pairs, worst minimum control cost 3P−1, and uniform mean (3P−1)/2. If 7|Z the seam is fixed, and the earlier period P applies. No control changes shores on this odd local clock.

A seam at the *end* of the selected h ordinary shortcut blocks is equally tractable: for fixed word the composed shortcut map is an affine unit modulo 7 (slope a product of odd m or 1 divided by powers of 2). Hence desired final phase is equivalent to a unique phase at the output of the controlled run. For a word, exactly the transformed three phases are possible, or one in the shifted-zero case. The theorem retains both phase and actual branch-word legality, without silently admitting forbidden affine moves for free.

More generally let L be an odd modulus coprime to m. If Z mod L is not a unit, let ell=L/gcd(Z,L). The period of the shifted seam is ord_ell(m²), with ell=1 interpreted as period 1. A prescribed word fixes c modulo P and a reachable seam fixes c modulo q=ord_ell(m²). The joint congruences are solvable iff their representatives agree modulo gcd(P,q); each attainable pair has unique least c<lcm(P,q). This exposes exactly when the odd clock can be glued without losing the dyadic leg.

## 4. Paid height cost

For y≥1 and either sign,

B^c(y)=m^(2c)(y+s/[2(m−1)])−s/[2(m−1)]
       ≥ (1−1/[2(m−1)]) m^(2c)y.

Therefore a worst target word for the one-run compiler incurs not merely exponential control count in h but double-exponential intermediate height as h→∞ at fixed m,k. The joint mod-7 target can multiply the worst control budget by almost three. This is why an unconstrained reachability certificate with flexible even-input affine moves cannot, from its endpoint alone, be interpreted as an ordinary deterministic certificate. The bounds do not rule out other distributed-control routes, nor imply ordinary Collatz convergence/nonconvergence.

## 5. Exact replay and source lenses

Integer replay for m∈{3,5,7,9,11,15}, both signs, y=1..32, c=1..64: 24,576 exact difference valuation checks. For each y,m,s, h=1..8, all c in the minimal residue period: 110,272 applications, verifying the exact distinct parity-word count. For m∈{3,5}, both signs, y=1..24, h=1..7, replayed all 49,530 (word,seam) joint-period points; final-phase fibers checked for 18,288 attained words. All agree; the proof does not depend on these ranges.

Pseudocode: initialize Y=y, loop c; take the h shortcut parity bits of Y by integer arithmetic, record (word, (2(m−1)Y+s) mod7), then update Y←m²Y+s(m+1)/2. Count distinct records. To check the final phase, group records by word and collect final states mod7. No floating point enters.

Archive links: [S3 residue rank stratification](https://github.com/eliottcassidy2000/math/commit/6a85864a93ed70e41ce9d81d2297289bdba9005a), [divisor-Ferrers overlap](https://github.com/eliottcassidy2000/math/commit/acd945edaef6e8f14c9ac024424ae4645494ae3a), [stopped basin currents](https://github.com/eliottcassidy2000/math/commit/95b55e703be284d4a61b3fc91268dd6b68e594e1), and [pair resonance versus screening](https://github.com/eliottcassidy2000/math/commit/a204b5da02f9918beb40424a559392ccd2b9c43b). This is the actual arithmetic rank refinement of a finite cyclic phase glued to an ordinary parity prefix, not a deduction of convergence from structure.

The relaxed PR itself proves a different reachability statement; no claim of repairing its Young-diagram closure under zero-control, and no ordinary Collatz proof. No external submission.