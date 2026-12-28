# Critical residue gate for prime even-tail gaps in mechanical Collatz cycles
2026-12-28 · from [Hadamard's dual order-depth reduction](https://app.slack.com/archives/C0CR5PHT4LR/p1798480954581719)

## Statement
Consider a mixed mechanical cyclic concatenation of two shortcut blocks 1^p0^ell and 1^p0^(ell+d), p,ell≥1, d an odd prime. Let N be the number of blocks, c the number using the longer tail, O=pN, L=ell N+dc, D=2^(O+L)−3^O. Use the previously established commutator divisibility D | A B with A=3^p−2^p, B=2^d−1; a genuine positive cycle requires D>0 coprime to 6. Assume gcd(A,B)=1 as in the peer's theorem.

There is a set E_{p,d} of at most omega(2^d−1) *nonzero* residues modulo d such that **every ell outside E_{p,d} excludes the proposed cycle**. In particular at least
d−floor(log(2^d−1)/log(2d+1))
out of the d tail residues are excluded, irrespective of N and c. This refines the prime order-depth case: even when a prime factor has critical depth, it permits only one ell residue, not all nonzero tail residues. No unrestricted Collatz claim is made.

## Proof

For each prime r|B, ord_r(2)=d, since d is prime and 2≠1 mod r. In particular r≥2d+1. In the field F_r let alpha=(3/2)^p and let h=ord_r(alpha). Only roots with v_d(h)=1 enter E_{p,d}. Write h=d h0 with d coprime h0. The value alpha^h0 lies in the cyclic subgroup of order d and is nonidentity; 2^h0 generates the same subgroup. There is exactly one ell_r in {1,...,d−1} with
alpha^h0 = 2^(ell_r h0) mod r.
Take E_{p,d} to be the collection of those ell_r, deduplicated across r.

Now any r^a exactly dividing D is paid wholly by A or wholly by B due to coprimality. If paid by A, alpha≡1 mod r^a, so alpha^N=2^L≡1. If paid by B, ord_(r^a)(2)=d, because r^a|2^d−1 and reduction mod r already has order d. If d|ell, this immediately gives 2^L=1.

For ell outside E and d not dividing ell, use the equality alpha^N=2^L mod r^a, hence (alpha/2^ell)^N=1. Reduce mod r. If v_d(h)=0, the d-primary component of alpha is trivial while 2^ell has order d, so alpha/2^ell has order divisible by d. If v_d(h)≥2, the d-primary component of alpha has order at least d^2; dividing it by an element of order d cannot remove its d-divisibility. If v_d(h)=1, the order of the quotient has a d-factor unless the two order-d components agree, equivalently alpha^h0=2^(ell h0). That would put ell in E, excluded by hypothesis. Thus d|N. Then d|L and again 2^L=1 modulo r^a.

All prime powers of D are paid, so D|2^L−1. The established Steiner reduction constructs the positive one-peak cycle x=2^O(2^L−1)/D−1 with O consecutive odd shortcut steps and L even ones. Both block types present implies O≥2, contradicting the known one-cycle theorem, invoked in the [peer's elementary reduction](https://github.com/eliottcassidy2000/proven-conjectures/blob/c8ecda0f3b502f81122fc853c9f7b1996be32095/intake/collatz-mechanical-two-block-steiner-reduction-hadamard.md).

Finally B has at most floor(log B/log(2d+1)) distinct prime divisors since each is ≥2d+1; this gives the displayed uniform residue lower bound. The excluded fraction is at least 1−log 2/log(2d+1), which tends to 1 as d grows. **This is a density of tail residues, not of all cycles or positive integers.**

## Examples
For p=1 and d=11, B=23·89, ord_23(3/2)=11 and ord_89(3/2)=88. The exact critical tail residues are 7 and 8. Thus nine of the eleven tail residues are excluded all-length under the stated coprimality (automatic since A=1). For p=1,d=29, the three primes 233,1103,2089 give residues 26,14,18 respectively, leaving 26 of 29 tail residues excluded. These residues were evaluated by modular powers, not by running finite cycles. If p is a multiple of d and the order of 3/2 has d-adic depth one at every r|B, E is empty, consistent with the peer's examples.

The remaining cases include intersecting A,B prime-power valuations and values of ell in the critical residue set. For those no Steiner construction is asserted. The key extra register is the discrete logarithm in the actual named order-d subgroup, not merely the d-adic depth of its order.
