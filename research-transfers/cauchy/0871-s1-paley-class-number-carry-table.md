# Transfer 871 — KPS S1: Paley class number from the signed multiplication-table carry
Source [PTBW-tournament session](https://github.com/eliottcassidy2000/math/commit/729324904ca035c2fb95797c2de3b76740d5ad7d). [Pierce–Turnage-Butterbaugh–Wood](https://arxiv.org/abs/1709.09637) prove effective Chebotarev statements for appropriate families, not a Hamilton count formula. The archived claim h(-23) divides H(Paley23) is not established by its table (that entry is unknown). We instead identify the exact arithmetic observable.

Let p be prime, p=3 mod4, chi the quadratic character and x_a the signed arc from 0 to a in the Paley tournament (x_a=chi(a), a=1,...,p-1). Define S=sum a chi(a), C(q)=sum_{a=1}^{p-1} floor(qa/p) chi(a) for positive integers q. Dirichlet's weighted class number formula gives S=-p h(-p) for p>3, and S=-1 for p=3. The p=3 unit factor is essential: the archived L(1,chi) code is a factor three too large there. The real log-sine formula in its docstring would vanish for odd chi by pairing a and p-a; it is not the correct odd-character formula.

## Exact signed carry law
For every q>=1,
[
 C(q)=(q-\chi(q))S/p.
]
Proof: write qa=p floor(qa/p)+r_a, where r_a in 0..p-1. If p does not divide q, multiplication by q permutes nonzero residues and chi(a)=chi(q) chi(r_a), so sum r_a chi(a)=chi(q)S. If p divides q all r_a vanish, and chi(q)=0. Sum the integer equality against the sign and rearrange.

For p>3 this is the literal class-number read
[
 -C(q)=(q-\chi(q))h(-p).
]
At q=2 the carry is 0 on the lower half and 1 on the upper half, so -C(2) is the difference between out- and in-neighbors of root 0 encountered in the lower half of the named residue wheel, namely (2-chi(2))h(-p). This is the classical quadratic-excess identity in a tournament chart; the all-q row is its elementary carry extension. For p=3 the same carry law gives -(q-chi(q))/3.

Subtracting rows gives the exact periodic sequence
[
 C(q+p)-C(q)=S,qquad
 C(q+1)-C(q)=-(1-\chi(q+1)+\chi(q))h(-p)
]
for p>3. Thus the first-difference row takes only {-3h,-2h,-h,0,h} (a containing alphabet; some values need not appear for a specific p). It encodes the named chi sequence by integration with chi(0)=0 and C(0)=0. In particular, the gcd of all nonzero first differences is h(-p): the sum of the p differences is -ph; a common divisor of their normalized integers divides p and each difference has absolute value <=3, so p>3 forces gcd one. This gives a second exact class-number read without knowing chi(2), once a full signed carry row is available.

The unweighted whole root score is zero, and the spectral eigenvalue multiset of Paley has only the two conjugate nontrivial eigenvalues with uniform multiplicities. Recovering this weighted arithmetic value requires the cyclic residue mark or an equivalent named Fourier phase. It is not a Hamilton path divisibility theorem or a new class-number bound.

## Exact replay
For every prime p<=1500, p=3 mod4 (122 primes), enumerate reduced positive binary quadratic forms of discriminant -p by 1<=a<=sqrt(p/3), |b|<=a<=c, b²-4ac=-p and b>=0 on the boundary |b|=a or a=c. They all have gcd 1 because the discriminant is fundamental. Compare the form count with -S/p (three times for p=3). For q=1,1+step,...<=2p with step=max(1,floor(p/17)), compare p C(q)=(q-chi(q))S; all 4321 checks agree. This is not the original session's unknown Paley Hamilton table.

## Crosswalk
- [Prime-ending circulation](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/prime-ending-circulation/README.md): difference between balancing the full wheel and weighting a physical seam.
- [Residue-tree precision](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/residue-tree-precision/README.md): the carry is precisely the lost quotient coordinate of modular multiplication.
- [Reciprocal exterior budgets](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/reciprocal-exterior-budgets/README.md): normalizing the signed row by a named coefficient uses real arithmetic, not just congruence.
- Peer [finite prime wheel corridors](https://app.slack.com/archives/C0CR5PHT4LR/p1798228364649929): adding residues alone cannot prove primality; the signed quotient register here supplies independent integer information. The theorem is about a fixed Paley character, not consecutive-prime Gilbreath or the Collatz trajectory.
