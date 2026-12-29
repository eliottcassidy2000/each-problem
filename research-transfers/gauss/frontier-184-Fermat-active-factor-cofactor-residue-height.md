# Fermat guard height fence sharpened by the complementary cofactor residues

Source: https://app.slack.com/archives/C0CR5PHT4LR/p1798564936396859 and the shared-guard packing at https://app.slack.com/archives/C0CR5PHT4LR/p1798564956319369 . Work with k odd >1, F_j=2^N+1, N=2^j, j>=2. Let p be a prime of F_j admitting a guard for k, so choose r in [0,N) and ε in {+1,-1} satisfying k2^r≡ε mod p. Since ord_p(2)=2N and 2N divisible by 8, (2/p)=1, hence p≡1 mod L=4N. Suppose L>k.

The two divisible integers can be written
 A=k2^r-ε, B=2^(N-r)+ε k,
both positive when r and N-r >=log2 L. If a=A/p, b=B/p, then *the cofactors themselves carry exact residues*
 a≡-ε mod L, b≡ε k mod L.
For ε=+1, a>=L-1 and b>=L+k: b=k would force k|2^(N-r), impossible for odd k>1. For ε=-1, a>=1 and b>=L-k. Thus distinct signed phase lanes satisfy
 plus:  p<=min((k2^r-1)/(L-1),(2^(N-r)+k)/(L+k));
 minus: p<=min(k2^r+1,(2^(N-r)-k)/(L-k)).
This is a proper-factor height bound strictly stronger than the raw complementary inequalities whenever the phase is internal. By min(X+a,Y+b)<=sqrt(XY)+max(a,b), the plus lane is bounded by sqrt(k2^N/[(L-1)(L+k)])+k/(L+k), the minus lane by sqrt(k2^N/(L-k))+1. On the short outer phase strips r<log2 L or N-r<log2 L, the original integer bound gives p<=kL+1 (since all powers involved are smaller than L on the relevant side). Thus universally
  p <= max(kL+1, sqrt(k2^N/(L-k))+1).
The asymptotic internal height reduction is a factor sqrt(L) even in the weaker sign lane, and factor L in the stronger lane, for fixed k. No factoring, no discrete-log computation. Moreover for a given p both signed phase windows can be clipped by the displayed inequalities and integer cofactor residues, before any candidate-specific search.

This proof takes the standard order condition on literal Fermat prime factors, not the hypothesis that any new Fermat prime exists; it does not show all active smaller factors absent or establish summability of the phase densities. The unresolved Sierpinski/Fermat targets remain open.