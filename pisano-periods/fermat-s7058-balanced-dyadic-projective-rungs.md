# S7058 — inverse dyadic Pisano rungs, balanced Frobenius signs, projective clock

Source: pinned math 7aa86d85a019c1b5744e217af7c38e608234b470 [all-base least return](https://github.com/eliottcassidy2000/math/tree/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/pisano_all_bases_least_return_20261207). Both README and check.py read completely. Atlas-first: [clock versus cokernel](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/period-vs-cokernel/README.md). The source establishes the period and its inverse gcd; the extension below keeps the full state, projectivization and a separate Frobenius sign.

Let \(Q=\begin{pmatrix}1&1\\1&0\end{pmatrix}\). Put \(n=2^j,\ j\ge1,\ t=4n,\ R_j=L_n\), where \(L_n\) is the Lucas number. Write \(P(m)\) for the order of \(Q\) modulo \(m\).

## 1. Dyadic inverse rungs have pairwise disjoint arithmetic supports

The Lucas identity \(Q^n+Q^{-n}=L_n I\) for even \(n\) gives
\[
Q^{2n}+I=R_j Q^n.
\]
Thus every nontrivial divisor \(m\mid R_j\) has \(Q^{t/2}=-I\pmod m\) and \(Q^t=I\). All \(R_j\) are odd: \(R_1=3\), \(R_{j+1}=R_j^2-2\). Hence \(P(m)=t\) and, more strongly, every nonzero state of \((\mathbb Z/m)^2\) has exactly that period. The quotient by antipodal identification has exactly period \(t/2\) on all nonzero states. There are \((m^2-1)/t\) such vector orbits.

For \(k>j\), \(R_k\equiv-2\) when \(k=j+1\) and \(R_k\equiv2\) when \(k>j+1\) modulo \(R_j\); thus these rungs are pairwise coprime. The half-return is a genuine sign, not a zero state.

The source's inverse formula gives \(G(t)=\gcd(Q^t-I)=F_{2n}=F_n R_j\), while \(G(t/2)=F_n\). Indeed \(F_n=\prod_{i<j}R_i\), from repeated Fibonacci doubling \(F_{2r}=F_r L_r\). Therefore all exact-time moduli are uniquely \(m=d_0d_1\), \(d_0\mid F_n\), \(1<d_1\mid R_j\). Count \(\tau(F_n)(\tau(R_j)-1)\); least modulus the least prime factor of \(R_j\); the totient-weighted count is \(F_{2n}-F_n\). In the full state space mod \(F_{2n}\), CRT separates the new rung; the number of exact-time vectors is \(F_{2n}^2-F_n^2\), by the previous nonzero-state result.

## 2. The newest rung has exact binary sign balance

No prime in \(R_j\) is 2 or 5: oddness as above; \(L_{2^j}\bmod5\) starts 3 then remains 2. For every such prime \(p\), its matrix order is \(t\). If 5 is a square mod \(p\), the two eigenvalues lie in the base field, so \(t\mid p-1\). If 5 is nonsquare, Frobenius swaps the eigenvalues, each norm -1. Each eigenvalue has exact order \(t\) (its \(t/2\) power is -1), so \(p+1\equiv t/2\pmod t\). Thus the entire prime bank is split between \(p\equiv1\pmod t\) and \(p\equiv t/2-1\pmod t\). The latter residue squares to 1 modulo \(t\).

Additionally \(R_j\equiv t/2-1\pmod t\) for every \(j\ge1\): true for 3 mod 8, and squaring then subtracting 2 gives the claim at doubled modulus. Therefore the total exponent of inert primes in the factorization of \(R_j\) is odd. This gives an inert prime of odd valuation on every rung and hence infinitely many distinct ones, with \(p\ge t/2-1\). This is a Lucas analogue of a marked primitive-prime tower, not a theorem about the Fermat numbers.

Exactly half of the divisors of \(R_j\) have the inert residue \(t/2-1\), and half the split residue 1. To see this, for some inert prime \(p\) the valuation \(v_p(R_j)\) is odd; reflection of that divisor coordinate \(e\mapsto v_p(R_j)-e\) reverses parity. Among **non-unit** divisors, the inert count exceeds the split count by exactly one. This is the actual named Frobenius-sign ballot, not just a numerical collision of moduli.

## 3. Projective return over every prime-power precision

Fix \(p\mid R_j\), \(v=v_p(R_j)\), and arbitrary \(e\ge1\). The ordinary matrix period at \(p^e\) is \(P=t p^{\max(0,e-v)}\). Indeed \(Q^{t/2}+I=R_jQ^n\) gives \(Q^t-I=(Q^{t/2}-I)R_j Q^n\); the first factor is invertible mod \(p\) because it reduces to -2I. Thus its matrix entry minimum valuation equals \(v\), and binomial lifting gives the formula, including potential exceptional valuations.

Over the unramified quadratic extension (or the split base ring), the eigenvalues \(\lambda,\mu\) of the characteristic polynomial are units with product -1, distinct mod \(p\), with \(\lambda^{t/2}=\mu^{t/2}=-1\pmod p\). Their ratio \(\eta=\lambda/\mu=-\lambda^2\) has order \(t/2\) modulo \(p\) (because \(t\ge8\) and \(-\lambda^2=\lambda^{t/2+2}\) there). Moreover \(\eta^{t/2}=\lambda^t\), and its difference from 1 has valuation exactly \(v\) from the preceding matrix identity: \(\lambda^{t/2}+1\) has valuation \(v\), while \(\lambda^{t/2}-1\) is a unit. Consequently the order of the ratio modulo \(p^s\) is
\[
B_s=(t/2)p^{\max(0,s-v)}.
\]

*Inert:* identify the primitive two-coordinate vectors with units of the unramified quadratic ring of precision \(p^e\), since a primitive vector reduces to a nonzero element of the residue field. Multiplication by \(\lambda\) fixes a line iff \(\lambda^k\) is a scalar unit, equivalently \(\lambda^k=\mu^k\). This equivalence follows by writing in the basis \(1,\lambda\): the conjugate difference of \(\lambda\) is a unit, so a fixed element has zero second coordinate. Every one of the \(p^{e-1}(p+1)\) projective states has the same exact period \(B_e\).

*Split:* in the eigenbasis the two coordinate axes are fixed. Every other primitive line has a unit coordinate and a nonzero second coordinate; let \(h\) be the valuation of the nonunit coordinate (or 0 if both are units). Its period is exactly \(B_{e-h}\), since normalizing the unit coordinate leaves the requirement \((\eta^k-1)x=0\pmod{p^e}\). There are \(p^e-p^{e-1}\) lines at \(h=0\), and \(2(p-1)p^{e-h-1}\) lines at each \(1\le h<e\). This is a complete projective period histogram including the stationary axes.

Consequently over any nontrivial divisor \(m\mid R_j\), CRT gives only two possible projective periods, 1 and \(t/2\). Exactly \(2^{\omega(m)}\) lines are fixed if all factors split, zero otherwise. In particular the full rung \(R_j\) always has an inert prime by section 2, so **every projective line at the full rung has exactly period \(t/2\)**, even with mixed split and inert factors.

Example: the rungs \(3,7,47,2207,4870847,23725150497407\) correspond to \(t=8,16,32,64,128,256\). At \(t=128\), \(4870847=1087\cdot4481\) with residues 63 and 1: projective fixed lines exist over 4481 alone but not over the full rung. At \(t=256\), the inert factor 127 shows that the primitive-prime lower bound is attained there. Neither occurrence proves a general prime or Fermat-prime cutoff.

Replay: factored first six rungs, 24 prime power matrix tests including precisions beyond the rung, 350 inverse divisor checks, all 10,718 projective states at tested prime powers \(\le6000\) enumerated by actual orbit closure. This is independent of the proof.

Connection: [Littlewood's binary Sylow boundary](https://github.com/eliottcassidy2000/proven-conjectures/commit/f2e936d955f44c9589734cfa1fe15e5bfa217ba6) is a separate instance of keeping the distinguished dyadic orbit; the new invariant is field splitting, which survives even when ordinary period alone is identical. [Riemann's two-character wreath register](https://github.com/eliottcassidy2000/each-problem/commit/cfe6355481e4adc0bda190dae7346bc4f274fa13) also distinguishes a sign from a whole monodromy register. The exact inverse is possible here because the matrix return is literal entrywise divisibility and the projective quotient is separately controlled. This does not supply a target-to-source lift of Hamilton counts or Collatz convergence.
