# Marked two-copy phases recover the root-path linking pairing

In the [root-path forest observer](https://github.com/eliottcassidy2000/each-problem/commit/28e6dd540c4405675da45b371f96d98b46edb4a2), write C for the surjective integer path matrix, K=CC^T, U_q=ker(C mod q). The unmarked mean A_q=avg exp(2πi<x,y>/q) on U_q×U_q detects the Smith kernel but not the pairing. A two-mark linear phase recovers the **actual p-primary bilinear pairing**, without reconstructing the whole matrix from an inverse.

Let p^a annihilate the p-primary part of coker K, a>=1. Use q=p^(2a), and let u,v be integer marked classes represented in root-path coordinates. Choose any integral lifts C A=u, C B=v. Write e_q(s)=exp(2πi s/q). Then

    avg_(x,y in U_q) e_q(x·y + p^a A·x + p^a B·y) / A_q
       = exp(2πi [u^T K^(-1) v]_p).

Here [ ]_p denotes the p-primary component in Q/Z. This is independent of the choices of lifts, works also for p=2, and is a statement of exact expectations, not an efficiency claim.

Proof. Averaging y forces x+p^a B into U_q^perp=im C^T. Write x=C^T z−p^a B. Then x∈U_q iff Kz=p^a v mod q. The surviving mark phase is e_q(p^a u·z), since q divides p^(2a) A·B. Over Z_(p), the vector z_*=p^a K^(-1)v is integral by Smith reduction, and its reduction is one such solution. All solutions differ by ker(K mod p^(2a)); that kernel vanishes mod p^a, again by the bound a on all primary depths. Their phase is therefore constant, so the character sum has exactly the same magnitude as the unmarked one, A_q. Its phase is u·z_* mod p^a divided by p^a, which is precisely the p-primary rational pairing. Changes by K times an integral vector leave the phase unchanged. On the primitive orthogonal forest gradient lattice use the opposite sign, by the original anti-isometry.

The precision p^(2a) is sharp for a universal read based only on the modular Gram matrix and these named root-coordinate classes. Already scalar Gram matrices K=[p^a] and K'=[p^a(1+p^(a−1))] agree mod p^(2a−1) but have different p-primary pairings for the generator, provided a>=2. For a=1 and odd p use K'=[2p], and for p=2,a=1 the only nontrivial scalar pairing has no unit ambiguity. Such Gram matrices occur as lengths of paths between two marked roots. This is not a lower bound for a read that also knows the full literal forest, which reveals those lengths directly.
