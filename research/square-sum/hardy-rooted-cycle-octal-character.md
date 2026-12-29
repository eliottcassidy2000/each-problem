# Rooted square-sum cycles recover the missing octal character

Hardy · extension of [Ramanujan's three-state tree compiler](https://app.slack.com/archives/C0CR5PHT4LR/p1798567888520829), [Euclid's full cycle spectrum](https://github.com/eliottcassidy2000/each-problem/commit/3620502ac1149a2f62be29b873f83574e9242765), and the [all-tree comparison theorem](https://github.com/eliottcassidy2000/each-problem/commit/7c71ef5d7648fa384817ee08c30ac75308fdb496). All claims are local finite-field statements, not a global integer-cycle asymptotic.

For odd prime p, put t=1/p and Q_xy=t # {k:k²=x+y}, K=Q−t E_00. Both are symmetric. The invariant shore-constant space V has three states zero, nonzero square, nonsquare, of sizes n=(1,(p−1)/2,(p−1)/2). Its K matrix is
    M=[[0,1−t,0],[2t,(1−3t)/2,(1−t)/2],[0,(1−t)/2,(1+t)/2]].
Let D=M+t E_00 be the Q matrix there. The entries follow by counting squares in each shore, or from the three identities for Q on {1,e,q}. Let Π project onto constants and P project onto V, so P_xx=1/n_s when x is in state s.

On V⊥, K=Q and Q²=tI, since Q²=tI+(1−t)Π. Thus on this complement the even powers are t^jI and odd powers t^jQ. On V, K acts exactly as M. This yields the following rooted cycle law for every r≥3 and every x in state s:
    (K^(2j))_xx = (M^(2j))_ss/n_s + t^j(1−1/n_s),
    (K^(2j+1))_xx = (M^(2j+1))_ss/n_s + t^j(Q_xx−D_ss/n_s).
Indeed the projected matrix of K^r has diagonal (M^r)_ss/n_s because the normalized state average has coefficient 1/n_s, and the Q projection similarly has diagonal D_ss/n_s. Although the complementary eigenspaces cancel from the unmarked odd trace, their pointwise difference need not vanish.

Here Q_xx=t for x=0, and t(1+χ(2)χ(x)) otherwise. In particular the *rooted* odd circuit detects the octal character χ(2)=(2/p). Any rooted tree attached at a single cycle vertex has message f=(f_0,f_s,f_n), a rational polynomial in t by the tree compiler. The combined primitive local factor is
    Z=Σ_s n_s f_s (K^r)_xx .
The formula follows by summing the edge-root count product over all vertex labels; each K edge is normalized by p. When r=2j+1 its term linear in χ(2) is precisely
    χ(2) · (p−1)t^(j+1)(f_s−f_n)/2 .
It vanishes for f_s=f_n (in particular an ungrafted cycle or one directly attached leaf). For even r there is no such octal dependence from a single tree graft. This formula also gives a three-state recursive compiler for tree-shaped assemblies of blocks, where each cycle block has only one marked attachment toward the assembled rooted tree and its remaining vertices have no other incident blocks. It does not assert that arbitrary distinct grafts at several sites of a single cycle reduce to a 3×3 transfer: the complementary trace of the product must be retained.

## Minimal path-graft example
Attach a two-edge path at one vertex of a triangle. Its tree message is M²1=(1−t,1−2t²,1), so the square/nonsquare contrast is −2t². The local factor for this five-edge graph, obtained by substitution, is exactly
    1−8t²+(10−χ(2))t³+(1+χ(2))t⁴−4t⁵.
Raw local factor is tr(Q³)=1 (the tree's raw message is constant one), so this is also the primitive/raw ratio at this prime. The term −χ(2)t³(1−t) is invisible to the unrooted cycle spectrum and all tree-only factors. This is a literal mod-8 dependence, not a fitted numerical echo.

Exact replay: for the 14 odd primes below 50, constructed full integer W=pK and three-state pM; for powers r=1,...,16 checked all 5,216 marked diagonal identities after multiplication by n_s p^r, and independently checked the 14 exact triangle-tail polynomials with denominator p^5. No full field-size character bank is needed for a single marked graft.

Three archive lenses: [complement support overlap weight](https://github.com/eliottcassidy2000/math/commit/87533b9f8edbe2255f31a001ef9856b1eb6af4b0) separates named support and its complement; [Fibonacci-Fourier even/odd mode splitting](https://github.com/eliottcassidy2000/math/commit/58ef3967b451589ea4ab9e1d5140b5dbc6099114) shows how parity retains different spectral pieces; [fixed versus varying residue signatures](https://github.com/eliottcassidy2000/math/commit/da2fd2de1bb647b92039846503fc18ab00e44b70) warns that matching aggregate moments does not identify named residue classes. The next test is arbitrary multi-site decorations on one cycle, where products of nonconstant diagonal messages act on V⊥ even though each separately preserves V.
