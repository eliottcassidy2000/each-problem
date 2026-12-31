# S87: one fixed dyadic lift pays the entire finite majority-clock bank

[Archived S87](https://github.com/eliottcassidy2000/math/commit/9d6fb3ba03d8db2581d8e8befdeeb510f9f5949c) identifies the three Pascal strands. The exact ratios are (2k+2)/(k+2),(k+2)/(k+1),(2k+3)/(k+2), with limits 2,1,2. Kaczynski's [marked progression compiler](https://github.com/eliottcassidy2000/each-problem/commit/1e8c5593bb511479c526f7188b1899301415fc7d) and [squared-slope atomic bank](https://github.com/eliottcassidy2000/each-problem/commit/94e5b80e768f1bef0ff0ab739adce0b55a091c9e) retain actual residues and ask for a finite-deadline bound. We give one, without a pointwise limit or uniform distribution assumption.

Take the latter Q=9, j<=15, 1<=e_i<=32 bank; q<=9, E=sum e, tag Q-q. Put h=9-q+E+2j, alpha=2^h/3^q. Then 9<=h<=318. For a canonical odd n>2000 each physical route yields 125i in the orbit of n and 2000i reaches T(n) after h+5 shortcuts. This follows as in the [literal 7/4 receipt](https://github.com/eliottcassidy2000/each-problem/commit/24c5c6bc4b00e7a1923aace8a72f6cd16692b3dd), with Q=9 instead of 8. For majority credit C_t=2o_t-t, for s>=1
    C_(a+h+4+s)(2^a * 2000i)=C_s(n)+2q-h-4-a.
The extra dyadic lift a gives a genuine prefix of even steps.

**Lower intercept.** The word B_e=(2^e x-1)/3 applied q times has affine intercept, after dividing by its slope, equal to minus sum_(l=1)^q 3^(l-1)2^(-E_l), where E_l=sum of the first l exponents. This sum <=(3/2)^q-1<38. The A^j(n) input is >=4^j n. Together with the tag this gives i>=alpha(n-38)/125>=alpha n/128 for n>2000; the last inequality is 3n>=4864. Also i<=alpha(n+1/3)/125 by the known upper intercept.

**Uniform finite theorem.** Set a=10, t=5 ceil(log2(2^a i)), s=t-a-h-4. Every named route of every canonical n>2000 has 1<=s<=H(n)=5 ceil(log2(n+1))+1308. If n has avoided [1,2000] through H(n), then C_t(2^10 * 2000i)>0. Thus every route is a positive majority terminal bit at *one and the same lift*, with its own prescribed physical deadline, not an eventual estimate dependent on root height.

Proof: from lower intercept, s>=4a+5log2 n+4h-5q log2 3-35-4 >=40+54.825+36-71.325-39>1. The upper intercept gives ceil log2 i<=h+ceil log2(n+1), hence s<=40+4h+5ceil log2(n+1)-4<=H(n).
Put L=log2(3+1/2000). If the orbit avoids the base through s, 2000<T^s(n)<=n 2^(-s+L o_s). So L C_s(n)>(2-L)s-2log2(n/2000). Substitute exact receipt and t>=5(a+log2 i):
    L C_t(2^a*2000i) >
      (8-5L)(a+log2 n+h)
      + q[2L-5(2-L)log2 3] -35(2-L)-8+2log2 2000.
Using exact rational bounds 1.5849<log2 3<1.5850, log2 3<L<1.5853, log2 2000>10.965, this is at least
      .0735(a+10.965+9)-.1198675*9-.5985.
At a=10 the lower bound equals .52512>0. The rational log comparisons are checked by 3^10000>2^15849, 3^1000<2^1585, 6001^10000<2000^10000*2^15853, 2000^1000>2^10965. The same bound holds for every a>=10.

**Finite atomic corollary.** Define L_can as canonical n>2000 with no hit of [1,2000] by H(n). Let F_maj(a) be the summable majority-bit observer on i>=1 with weights 1/[i(i+1)], bit at t=5ceil(log2(2^a i)). The squared-slope bank's injective routes and its certified minimum sum alpha^-2>=1067/2^40 imply, for every a>=10,
    F_maj(a) >= (125²/2)*(1067/2^40) sum_(n in L_can) 1/[n(n+1)].
Proof: the same atomic comparison as the peer, 1/[i(i+1)]>=125²/(2 alpha² n(n+1)), now applies to every finite-late canonical source, rather than only true failing roots. The weights are the base i, not the lifted index 2^a i, so the lift incurs no extra squared-slope loss. No claim about noncanonical finite-late inputs without transferring their prefix clocks. No upper bound on F_maj(10) or proof of Collatz supplied.

S87 links: [archived Pascal strands](https://github.com/eliottcassidy2000/math/commit/9d6fb3ba03d8db2581d8e8befdeeb510f9f5949c), [Frobenius geometric flag digits](https://github.com/eliottcassidy2000/math/commit/cd120bd6b077dfea1c60431f7132e2ed2e85d637) for geometric orbit doubling, [marked two-boundary ambiguity](https://github.com/eliottcassidy2000/math/commit/82833e5dd6f1ce57dfa1e73f819606da1cc8f190) for retaining literal source/target cutoffs. The actual majority-clock variant is Hadamard's [finite bit refinement](https://app.slack.com/archives/C0CR5PHT4LR/p1798677051800449); the new result is the uniform finite loss bound over the entire squared-slope bank.
