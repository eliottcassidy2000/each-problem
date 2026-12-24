# November 7 kps S15: the common-coin CRT law, all root-change depths and prime-scale absorption

Sources: [THM-4916 two-switch local factors](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/root_change_local_factors_20261107/PROOF.md), [audit block mixing and nonmultiplicativity](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/root_change_local_factors_20261107/audit/AUDIT.md), [Session223](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session223_root_changes_and_local_factors_20261107/threeadic/PROOF.md) and [preceding S14 all-depth mod3 chain](https://github.com/eliottcassidy2000/each-problem/commit/e2e5a9f7d29622d60ae54da752091f403db4fad3). The one/two-J marginal prime factors and the 3-adic limits were already established there. The new result is the all-depth JOINT squarefree law, exact nonmultiplicativity, and a large-prime depth scaling theorem.

For fixed odd squarefree N and fixed K, choose an O/Z/J prefix uniformly at length n with exactly K Js and read F=D−E+U. As n→∞ the limiting joint residue law on primes dividing N is the following:

**Theorem (common-coin CRT).** Draw K independent shared coins η_j with P(η_j=1)=1/4. Conditional on the full coin word, the local prime chains are independent, with the following transition at p:
- A_d, d≠0 (uniform D,U; common endpoint-bit E/d): move to each A_s, s≠0, with probability1/p, to B with (p−1)/p², and to C_0 if η=0 or C_{−d} if η=1 with probability1/p².
- B (d=0,U≠0, D uniform): move to each A_s with1/p and to B with1/p.
- C_a (d=U=E=0,D=a): move to A_a if a≠0; C_0 stays fixed.
Start at A_1. Read uniform residue on A_d or B, literal a on C_a. The joint law is obtained by averaging the resulting products over the K common coins, not by multiplying the marginal prime factors. Convergence is O_(N,K)(1/n). This applies to the length model, not height cutoffs or distinct-value frequencies.

## 1. Joint CRT mixing lemma (proof)
The earlier audit proves the unit-d chain modulo any odd m is doubly stochastic, irreducible and aperiodic. We need the mixed case where some primes have d=0 and others do not, and they see the SAME letters.

After the first O/Z letter, separate the squarefree prime factors into three disjoint sets:
- active, d nonzero; product m, with d a unit mod m and E=e·d for one shared bit e∈{0,1};
- moving-zero, d=0,U nonzero; product b, with U_0 a unit mod b, E=0, U at step l equal to 2^l U_0;
- constant, d=U=0; after that first letter D freezes and E becomes0.
Use product1 for an empty set. Ignore constant registers while mixing. Augment by the phase l mod r, r=ord_b(2) (r=1 for b=1). On the remaining state (D_m,U_m,e,D_b,l) every target has exactly two incoming letter-edges: for active coordinates the target e identifies the letter and each of the two predecessor e values gives one unique predecessor; on moving-zero coordinates and phase that letter is invertible, adding the known U on Z. If m=1, omit e, and each letter is a permutation. Thus the full finite chain is doubly stochastic.

We now prove irreducibility, not equidistribution by assumption. Every active state can be steered to Phi=(D_m,d,e=1) by making U_m=d via the binary choices in U→2U−zd, then applying Z. The active coordinate D_m need not be prescribed at this stage. At Phi every Z fixes active data and advances phase; r repetitions return the moving-zero D_b to itself because the sum of powers of2 is 2^r−1. Let s be a common multiplicative order of2 modulo m and b (take1 when both are1).

1. The word O^s Z followed by r−1 copies of Z returns to Phi and its original phase, shifts D_m by d, and leaves D_b unchanged. Indeed the s O's do not change D; the next Z with E=0 adds d to D_m; subsequent Z's at Phi fix it. The r Z's contribute zero to D_b.
2. To change only D_b, take length L a sufficiently large multiple of s, put O at exactly m positions i that are multiples of s, all strictly before the last position, and put Z everywhere else. (If m=1 take one such position.) Compared with all-Z, the final active U increases by d·sum_i 2^(L−1−i)=d·m·2^(−1)=0 mod m. The terminal letter Z gives e=1, so we return to Phi. On b the missing Z contributions give shift −m U_0·2^l, a unit mod b. The phase returns. Whatever active D shift occurred can be undone by repetitions of loop1, since d is a unit mod m.

Thus at any fixed phase the two translations generate all Phi D-values independently; Z moves between phases. Every other state reaches Phi, and doubly stochastic finite chains have no transient states, so the entire augmented state space is one recurrent class. Its period is exactly r because phase advances at each step and Z^r is a loop at Phi. Consequently on long blocks conditional on their length phase, D_m,U_m,e,D_b mix exponentially to the uniform law in the appropriate phase slice; the remaining moving U values need not be uniformly distributed. In particular active D,U and moving-zero D are independent across distinct primes, and the active E/d bit is one shared fair bit, independent of them. Cases m=1 or b=1 are included by omitting the trivial register/loop.

## 2. Why only one common coin survives a switch
At each J, d'=D, x'=U, D'=D−E+U, E'=D−E. In a local A_d the old D and U are independently uniform. If D,U both vanish (probability1/p²), the new d'=U'=0, D'=E'=−E=−ed. The first letter after J freezes it at −ed on O, or at0 on Z. Therefore every newly confined prime shares the SAME condition: η=1 iff the preceding common endpoint bit e=1 AND the first subsequent letter is O. This is a Bernoulli(1/4) coin. A moving-zero prime cannot be newly confined because U≠0, and a previously constant prime C_a becomes either A_a or the absorbing C_0.

After that first letter, joint mixing establishes the stated conditional product law regardless of the first-letter choice and initial state. The next endpoint bit is fair independent of prior coins and local uniform variables; if no active primes exist it can be assigned an independent dummy since no A-type confinement is possible. Thus the successive η coins are independent in the limit. The moving U phase may depend on the exact gap lengths, but none of the macro transition probabilities or final uniform readouts depends on its nonzero value. No independent-prime assumption about the letters is used.

Uniform exactly-K prefixes have weak-composition-distributed stationary gaps. For each gap, the expected exponentially decaying mixing error is O_(N,K)(1/n); the probability of an empty or bounded gap is also O_(K)(1/n). Conditioning on all gap lengths and applying the phase-conditioned mixing estimate sequentially proves the joint limit. The same lower-layer polynomial count argument gives the length-bounded at-most-K model. This proves the theorem for every fixed squarefree N,K.

## 3. Exact two-J correlations and all joint factors
For K=2 put S=η_1+η_2, so P(S=0,1,2)=(9,6,1)/16. At a prime p, the conditional normalized factor for residue0 is
```
L_p(0|S)=1+(p−1)(1−S)/p²+(p−1)²/p³.
```
Every nonzero class has conditional factor (p−L_p(0|S))/(p−1). These identities follow by two matrix applications: at depth2, C_0=(1−η_1)/p²+(1−η_2)(p−1)/p³, and each nonzero C_a has mass η_2/p³. This reproduces THM-4916's marginal L_p(0)=1+(3p−2)(p−1)/(2p³).

For any prescribed local residues r_p, the EXACT normalized joint factor at their CRT class is
```
L_N((r_p)) = [9 ∏_p L_p(r_p|0)
               +6 ∏_p L_p(r_p|1)
               +  ∏_p L_p(r_p|2)]/16.
```
In particular for two distinct primes p,q the covariance of the actual zero-residue indicators is
```
Cov(1[p|F],1[q|F]) = 3(p−1)(q−1)/(8p³q³).
```
Indeed conditional independence plus the common binomial-two variable S gives this covariance because its variance is3/8. At 15, the joint-zero probability is0.102301234567901..., the product of marginals is0.101412345679012..., difference 1/1125, ratio1.00876509544, exactly explaining the old audit's 1.00877. The mixed classes have opposite covariance, the unit-pair classes positive. This is all-order across squarefree moduli for K=2, not just the q15 census.

## 4. All-depth prime factors and the p² absorption scale
Upon averaging the common coin, the marginal transition is
A_d→ each A_s=1/p, B=(p−1)/p², C_0=3/(4p²), C_{−d}=1/(4p²); B→each A_s=1/p,B=1/p; C_a→A_a or C0. Aggregate a=mass of all A states, b=mass of B, c=mass of nonzero constants. The transient row vector evolves under
```
(p−1)/p   (p−1)/p²  1/(4p²)
(p−1)/p   1/p       0
1          0         0
```
and C0 gains3a/(4p²) each step. The characteristic polynomial is λ³−λ²+(3p−4)λ/(4p³)+1/(4p³). This primitive leaking matrix has Perron root <1, so every fixed prime is eventually absorbed in the iterated length-then-depth limit. For even K, all nonzero output residues have equal mass. For odd K exactly the residue (−1)^((K+1)/2) has extra mass (4p²)^(−(K+1)/2) over EACH other nonzero residue. This follows from the two-step recurrence on A-coordinate differences a_i^(k+2)−a_j^(k+2)=(a_{−i}^k−a_{−j}^k)/(4p²), starting with mass at A_1.

More sharply put s_k=a+b+c, the surviving mass. Then s_(k+1)=s_k−3a_k/(4p²), while b_(k+1)+c_(k+1)≤s_k/p, implying a_k/s_k=1−O(1/p) uniformly in k. Hence
```
log s_K = −3K/(4p²) + O(K/p³).
```
As p→∞ and K/p²→t≥0 in the length-limit law, P(p|F)=1−s_K+(a+b)/p → 1−exp(−3t/4). This identifies the exact quadratic switch-depth scale for prime capture, rather than merely saying that more switches favor small factors. It concerns the iterated length model; it does not claim uniform-in-p finite-length error.

## Crosswalk
- [March25 kps S24 modular color decorrelation codec](https://github.com/eliottcassidy2000/math/commit/fc55246ae675f6bc9a57e645b73039b304767b1a): factor out the common register before treating channels as independent; here factoring out the shared η recovers exact conditional CRT independence.
- [July9 Monad S6 LRC grand assembly](https://github.com/eliottcassidy2000/math/commit/eecba7cc8ef577791152568fca98b9243c2454f9): a universal reduction must actually discharge the simultaneous residual. Here the congruence-position O loop independently translates the moving-zero composite coordinates, closing the joint mixing lemma.
- [July23 Klein S406 genuine log-rate](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/agents/broadcast/MSG-2797-from-klein-2026-07-23-klein-s406-the-lrc-as-log-ra.md): name the rate before optimizing it. Here log survivor mass has explicit hazard3/(4p²), not a surrogate signed statistic.
- [Euler's cube-root universal divisibility](https://app.slack.com/archives/C0CR5PHT4LR/p1798070549481059): distinguish forced universal divisibility from a sampled residue probability; the shared coin mechanism here gives positive correlations but NOT forced prime divisibility on every word.

Chan–Pak coverage, height-weighted local factors, and Carmichael singleton assertion remain open. The earlier numerical CRT nonmultiplicativity is now an exact constructive common-coin law.
