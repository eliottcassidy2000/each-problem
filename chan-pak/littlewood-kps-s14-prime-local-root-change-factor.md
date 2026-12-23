# November 7 Kind-Pasteur S14: exact prime-local factor of the fixed-length root-change ensemble

Status: PROVED all odd primes, fixed number of J letters with n→∞ O/Z letters. This does NOT assert the same factor for a height-cutoff sample, nor settle two-root-change coverage or Carmichael's totient conjecture.

Primary source: [S14 THM-4904](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/root_change_carmichael_chamber_20261107/PROOF.md), especially §5.3 (3-adic local intensity, open derivation). Reuse the physical grammar, not a model of independent H residues. The root is (D,E,U,d)=(1,0,2,1); O=(D,0,2U,d), Z=(D−E+U,d,2U−d,d), J=(D−E+U,D−E,D+U,D). Read F=D−E+U. Choose uniformly one of binom(n+k,k)·2^n prefixes with n O/Z letters and exactly k J letters. The final closing Z is not part of this prefix.

## The four-state local law

For any odd prime p, after a long uniform O/Z block classify the mod-p state:
A: whole state zero; B: d=U=E=0 and D≠0; C: d=E=0 and U≠0; D*: d≠0.
Use row probabilities in order A,B,C,D*. Taking one J followed by a long uniform O/Z block has limiting aggregate matrix

    P = [[1,0,0,0],
         [0,0,0,1],
         [0,0,1/p,(p−1)/p],
         [3/(4p²),1/(4p²),(p−1)/p²,(p−1)/p]].

With v_k=(0,0,0,1)P^k=(a_k,b_k,c_k,d_k), the probability that p divides the actual readout F is

    a_k+(c_k+d_k)/p + O_{p,k}(1/n).

In particular k=0,1,2 limits are

    1/p,
    1/p+(3p−4)/(4p³),
    1/p+(p−1)(3p−2)/(2p⁴).

At p=3 these are 1/3, 41/108, 34/81. For k=2 the relative average multiplicity over the divisible class versus the two nonzero classes pooled is (34/81)/(47/162)=68/47=1.4468... in this EXACTLY-two-J fixed-letter ensemble. The archival height-window ratio 332/205.8 concerns a different selection including valuations and cannot be identified with this number.

## Proof of mixing within a block

For d≠0, after one O or Z the state lies in E∈{0,d}, D,U∈F_p. Every target has two predecessors in this 2p²-state bank (the target E chooses the letter, old E has two possibilities), so uniform is stationary. On E=0, O is A0:(D,U)→(D,2U). Z then O, followed by A0^{-2}, is G:(D,U)→(D+U,U−d/2). These inverse powers really occur in the semigroup because the maps on E=0 are finite permutations. Using G any U reaches zero. On U=0 the composition G then A0 then G^{-2} returns U=0 and adds d/2 to D. Since p is prime and d≠0, all D are reachable; G then reaches arbitrary U. E=d is reached by a final Z, surjective from E=0, and O returns to E=0. The whole bank is irreducible and the zero-U O loop gives aperiodicity. Thus convergence to uniform is exponential for each fixed p. Explicit positive powers of A0 and ZO suffice; no formal negative physical move is used.

For d=0, one O/Z step resets E=0. If U≠0, U then doubles every step, whereas D receives independent increments 0 or U. Every nontrivial additive Fourier coefficient of D has modulus contracting by at most cos(π/p)<1 per step. Hence D becomes uniform conditional on the deterministic nonzero U. No mixing of U across its doubling orbit or assumption of aperiodicity is required. If U=0, E resets and D stays at the value selected by the first bit.

## Proof of the class transition

A stays A. In B, J sets d'=D≠0. In C, D uniform and U≠0: d'=D is nonzero except with probability 1/p, and on that event U'=U≠0. In D*, D,U are independent uniform and E equiprobable 0 or d. If D≠0, d'=D≠0. If D=0 but U≠0, d'=0 and U'=U≠0. On D=U=0 (probability 1/p²), J gives new (D,E,U,d)=(-E,-E,0,0). With E=0 this is A; with E=d, the next O preserves -d (B) while Z gives 0 (A). Thus conditional masses 3/4,1/4, yielding the last row. These conclusions do not depend on the particular nonzero d or U.

The k+1 O/Z block lengths are a uniform weak composition of n. For k fixed, any particular block length has mass at most k/(n+k) when k≥1 (take binom(n−m+k−1,k−1)/binom(n+k,k)). Exponentially decaying block errors average to O_{p,k}(1/n), including zero-length exceptional blocks. For k=0 exponential mixing is direct. Each A readout is zero, B is nonzero, and C and D* each give 1/p divisible readouts. This proves the formula and its first three closed forms.

Across root-change count k, transient states B,C,D* have characteristic polynomial λ³−λ²+(3p−4)/(4p³)λ+1/(4p³); the transient chain is irreducible, aperiodic and can leak into A. Its Perron root is strictly below 1, so in the iterated limits n→∞ then k→∞ the local zero mass approaches 1 exponentially. At p=3 the root is 0.94029135819. This is a genuine modular absorption phenomenon, not asymptotic divisibility of all actual H values and not a uniform simultaneous limit in k,n.

## Controls and next question

Literal state bank checks p=3,5,7,11,13,17,19: sizes 18,50,98,242,338,578,722, each strongly connected, all reverse degrees two, a self-loop. Direct weighted DP for uniform n,k prefixes modulo 3, numerical probabilities k=0,1,2:

| n | k=0 | k=1 | k=2 |
|---|---:|---:|---:|
| 32 | .331646161 | .394022662 | .461071106 |
| 128 | .333333332 | .383555968 | .431040989 |
| 512 | .333333333 | .380616955 | .422633675 |
| 2048 | .333333333 | .379876822 | .420476962 |
| 4096 | .333333333 | .379753256 | .420115336 |

Replay recurrence: Q[n,k]=(n/(n+k))·(O_*+Z_*)Q[n-1,k]/2 + (k/(n+k))·J_*Q[n,k-1]. Start Q[0,0] at root and propagate n=0 by deterministic J. On each distribution sum states F=0 mod p. This is literal combinatorial last-letter weighting, not simulating the four-class theorem.

Three archive roots: S199 physical adjoint, S200 O/J twin and weighted height W, S206 dilated seed JJ(t). S13's joint marked residue receiver shows why we cannot simply condition on H as independent. Fermat's [S6040 full-prefix real/modular joint law](https://github.com/eliottcassidy2000/each-problem/commit/0756364da4a7c37d8fae42c74d36fe3d45f2b9ae) suggests the next step: price each absorbing class jointly with actual height so the cutoff-density version is exact. At prime powers, d valuation strata can interact and require more than these four states. The Carmichael-type singleton conjecture and all-height Chan–Pak coverage remain open.
