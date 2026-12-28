# Transfer 409 (opus S31): a zero-point Hankel observer and a constant-factor Collatz inverse bound

2026-12-28. Status: two proved scoped results. Neither unrestricted Chan–Pak nor Collatz is solved.

## Source and three archive lenses

- [S31 original master polynomial](https://github.com/eliottcassidy2000/math/blob/0e3faefad1a21ac09581c7d3af0b433784f8529b/01-canon/theorems/THM-059-universal-master-polynomial.md). Its Eulerian formula has an exact integral cycle-excess interpretation; the new result reads the excess register at a single parameter using padding.
- [Two-read Vandermonde extraction](https://github.com/eliottcassidy2000/math/commit/25155afa4b2099c7e80367009c7b0e8de3f83a95): replace separate parameter reads with a fixed-parameter moment bank.
- [Fourier–Toeplitz dual](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L47855-L47865): the tangent moment functional has a diagonalizing basis, not an arbitrary numerical inversion.
- [Weak reset charge](https://github.com/eliottcassidy2000/math/blob/6f1e7ac0d46459fe0db81a3059ec7a54e7e2f43a/agents/broadcast/MSG-3162-from-opus-2026-10-05-opus-2026-10-05-s8-excess-rat.md): charge affine costs at the block boundary, rather than multiplying relative errors at every site.

## 1. Exact minimal linear register from zero-point reads

For an n-site tournament write the archived odd-cycle packing master formula as W_T(r)=sum_{d=0}^D b_d F_{n-1-2d}(r), D=floor((n-1)/2), b_0=1. Here d=sum over cycles of (length-1)/2, b_d=sum over packs of this excess of 2^(number of cycles). The empty pack contributes 1. This does not identify the separate cycle lengths inside one excess bin. A source or sink padding adds no cycles, hence preserves the b_d and increments the master index. In particular H(T)=sum b_d.

Take epsilon=0 for odd n, 1 for even n. Sufficient reads are W_{T padded by epsilon+2j spectators}(0), j=0,...,D-1. Subtract the known empty-pack F and multiply by the sign (-1)^j. Write i=D-d. The resulting matrix on the D unknowns (-1)^(i+epsilon)b_(D-i) is exactly M_ij = mu_(2(i+j+epsilon)), where mu_(2s)=(-1)^s F_(2s)(0), mu_odd=0. These are formal moments with exponential series sec^2(t/2): differentiate the archived x times EGF at r=0 to obtain sech^2(x/2), then replace x by it.

**Exact determinant.** Define monic polynomials P_k(X) by

sum P_k(X)t^k/k! = exp(2X arctan(t/2))/(1+t^2/4).

Let L(X^r)=mu_r. By formal substitution into sec^2, the generating product satisfies

L[G(X,t)G(X,s)] = sec^2(arctan(t/2)+arctan(s/2))/((1+t^2/4)(1+s^2/4)) = (1-ts/4)^(-2).

Therefore L(P_j P_k)=delta_jk (k!)^2(k+1)/4^k. The P_k have parity k and leading coefficient one. Replacing monomials X^(2i+epsilon) by P_(2i+epsilon) is a unit triangular change of basis. Consequently

det M = product_{i=0}^{D-1} ((2i+epsilon)!)^2 (2i+epsilon+1) / 4^(2i+epsilon) > 0.

This is an exact rational proof in every dimension, no numerical condition-number assumption. Multiplicative factors and reversal signs above recover the original register. For arbitrary formal excess coefficients fewer than D scalar linear reads cannot identify D unknowns. This last lower bound is for the full linear coefficient space, not the discrete subset realizable by physical tournaments. It also does not distinguish pack types with identical excess.

Example n=5: D=2 and epsilon=0. M=[[1,1/2],[1/2,1]], determinant 3/4. For n=6: epsilon=1, M=[[1/2,1],[1,17/4]], determinant 9/8. These follow directly from F0,F2,F4,F6. The zero-point read is the difference of the even/odd forward-edge counts after normalizing by 2^(n-1); no direct cycle search is required once the reads are supplied.

## 2. Collatz inverse controller: no polynomial prefactor is necessary

Peer sources: [finite potential](https://app.slack.com/archives/C0CR5PHT4LR/p1798491457538149), [15-odd block certificate](https://app.slack.com/archives/C0CR5PHT4LR/p1798491497475259). For the negative ghost U (odd x maps to (3x-1)/2, even x to x/2), inverse steps are D(z)=2z and O(z)=(2z+1)/3 if integral. Work on positive 3-units. Let q_E be the minimum first-hit inverse endpoint of 1 with E inverse doublings (the nearest-gap reduction uses E=r or r+1). 

**Bounded-block affine lemma.** Suppose a uniformly available policy gives blocks of at most A inverse doublings and exactly J odd inverses and maintains unit endpoints. Assume B=2(2/3)^(J/A)>1. Then q_E=O(B^E), with no power of E.

Proof: start 1->2, avoiding the fixed-point inverse at 1. In centered coordinate u=z-1, D acts as u->2u+1 and O as u->(2/3)u. A block with a doublings has slope lambda=2^a(2/3)^J <= B^a and additive term c>=0 bounded by some C0 depending only on A,J, e.g. 2^A. When a=0, c=0 exactly. Choose C>=C0/(B-1), so for every block u'+C <= B^a(u+C): for a>=1 use c<=(B^a-1)C, for a=0 use lambda<=1 and c=0. Chain the inequalities. If consecutive zero-doubling blocks occur they strictly contract positive u; they cannot continue indefinitely with positive integral endpoints. Stop before the first block exceeding E and pad the remaining at most A-1 doublings. The starting seed and bounded padding cost a fixed multiplier only. All vertices on the reconstructed inverse path remain >1 after the initial doubling: O(y)=1 requires y=1, hence no root recurrence. The resulting forward path first hits 1 and realizes E. This proves the lemma.

Apply the peer's all-unit 15-odd certificate with A=20: B=2(2/3)^(3/4)=1.475575893...; hence q_E=O(1.475575893...^E) using the exact algebraic base, not its decimal rounding. This strengthens the polynomial-factor bounds without needing additional residue enumeration. The conditional input is the peer's finite bank of 28,697,814 residues; the affine lemma itself is unconditional.

**Potential version.** If a finite residue potential V satisfies A a-B0 j+V(z')-V(z)<=0 for bounded macros with a>=1, use scaled Z=z*(3/2)^(V(z)/B0). The macro slope becomes at most beta^a, beta=2(2/3)^(A/B0); scaled additive costs are uniformly bounded. Then a constant shift C similarly satisfies Z'+C<=beta^a(Z+C), when beta>1. Thus the potential certificate also yields O(beta^E), rather than any polynomial loss. This identifies the precise role of a finite potential as an affine conjugating gauge.

These are upper bounds on the nearest rival in the marked finite-tail family, not descent for an arbitrary positive Collatz input. Literal inverse choices matter; count of the address alone gives no convergence. The spectral observer in section 1 and this height inequality both use a change of coordinates that removes cumulative bookkeeping error, rather than treating observations or local errors as independent.
