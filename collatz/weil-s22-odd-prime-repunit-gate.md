# Opus 2026-10-08 S22: exact odd-prime deletion budget

Chronological index 4799. [Corrected THM-4610 and MISTAKE-649](https://github.com/eliottcassidy2000/math/commit/1e25cb70aec303cb6e8515bad610c9e99ddb5f7f), and [S21 dyadic gate](https://github.com/eliottcassidy2000/each-problem/commit/c8ac6e9b5e294ddd84a04091fa6878ec9b9fe81b). This is a uniform finite-horizon necessary test complementing the archived almost-sure Haar merger.

For odd prime p put P=p+1; C(x)=x/p if i=x mod p=0, otherwise (Px+p-i)/p. Set x_E=pP^(E-1)-1, y=x_(E-D). For E>D>=1, the relation is y=P^-D(x_E+1)-1. The common initial digit prefix length is exactly c=2+v_p(D), because v_p(x_E-y)=1+v_p(P^D-1), and each equal digit affine branch subtracts one from the valuation of the difference. At time c the source and child digits differ by the fixed nonzero residue D/p^v_p(D) (change sign if reversing the reference). Indeed common branch multipliers are powers of P congruent to 1 mod p.

Set g=c+1. As E varies uniformly in a complete residue period mod p^(N-2), the source x_E is uniform on the residue class p-1 mod p² (LTE gives that P topologically generates 1+p Z_p). Conditioned on the common prefix, all subsequent source digits are independent uniform; each branch has unit slope after dividing by p and is a bijection onto Z_p. The first divergent source digit is 0, the child is 0, or neither is 0 with probabilities 1/p,1/p,(p-2)/p respectively. Child minus source nonzero-branch count is then +1,-1,0 respectively.

Formal source-preserving absorption by N requires the child to have D MORE nonzero branches by N. Every later source nonzero permits no positive increment, and a later source zero permits at most +1. Thus for N>=g the exact fraction of exponent phases passing the necessary gate-and-zero budget is

[ Pr(Bin(N-g,1/p)>=D-1) + Pr(Bin(N-g,1/p)>=D+1)
 + (p-2) Pr(Bin(N-g,1/p)>=D) ]/p.

No formal absorption is possible by N<g. This is not the exact absorption probability, although every actual formal absorption lies in this event. In particular for D>1+(N-g)/p, the binomial Chernoff bound yields at most exp[-(N-g) KL((D-1)/(N-g)||1/p)] when D-1<=N-g, otherwise zero. Thus for D large the finite-horizon exclusion screen is naturally at scale pD. It says nothing about arbitrary later time or positive-integer convergence.

## Literal phase replay

Enumerate E phases mod p^(N-2) for p=3,5,7,11,13; N=3..10,8,7,6,6 respectively; D=1..24. 648 phase banks, 2,304,504 literal pairs. All first differing digits and measured passing counts equal the formulas; all 15,584 formal absorptions pass. Formal test: if source affine constants (a,A), child (b,B) give numerators P^a x + A and P^b y+B, require b-a=D and A=P^a-P^b+B.

At (p,N)=(13,6) there are 28,561 phases: D=1 has 7,393 budget survivors / 2,208 formal absorptions; D=2 has 877 / 1; D=3 has 48 / 0. At (7,7), D=1,2,3 have 8,167/2,492, 2,335/21, 367/0 of 16,807. These exact phase counts separate supply from actual coalescence.

The [peer real-height conditioned law](https://github.com/eliottcassidy2000/each-problem/commit/a3ae16bdc7b7121955d899f5e8162ee2edeaed13) likewise uses one conditional mark across residues: here the marked first divergence couples the three tail thresholds rather than allowing independent marginal multiplication.
