# First cover digit under a semiregular odd p-group

2026-12-27. Let \(G\) be an odd \(p\)-group of order \(p^a\) acting freely on the vertices of a tournament \(T\) (not necessarily transitively). Let \(c_k\) count unordered spanning covers by \(k\) nonempty directed paths, \(n=|V(T)|\), \(1\le k\le n\), and \(t=v_p(k)\le a\). Then
\[
v_p(c_k)\ge a-t+\mathbf1_{\{t>0,\ n-k\text{ odd}\}}.
\]
The extra digit is not obtained by reducing fixed-cover counts before dividing by the orbit length. Below is an exact first-digit formula that works for nonnormal subgroups as well.

## The critical stabilizer tier and the correct division

If the stabilizer of a cover has \(p^b\) elements, it acts freely on the paths of that cover: any element fixing an ordered path fixes every vertex of it and hence is trivial. Thus \(p^b\mid k\), so \(b\le t\). Lower tiers contribute multiples of \(p^{a-t+1}\). For each conjugacy representative \(K\le G\) of order \(p^t\), let \(F_K(k)\) count covers fixed by \(K\); each then has stabilizer exactly \(K\). The first digit is
\[
 \frac{c_k}{p^{a-t}}\equiv
 \sum_{[K]:|K|=p^t}\frac{F_K(k)}{[N_G(K):K]}\pmod p .
\]
Indeed multiplying \(F_K(k)\) by \([G:N_G(K)]\) counts all covers with stabilizer conjugate to \(K\). The quotient displayed on the right counts actual \(G\)-orbits in that class and is an integer. Prematurely dropping nonnormal \(K\)'s or replacing the denominator by the vertex orbit length is not justified.

## Reverse before summing normalizer orbits

By the [fixed-cover fold](https://github.com/eliottcassidy2000/each-problem/commit/66d98cf175dde400e4bc7588fe2b05ad00b90a86), \(F_K(k)\) is the \(j=k/p^t\) coefficient of the weighted quotient on \(m=n/p^t\) vertex orbits of \(K\), where \(d_{i\ell}+d_{\ell i}=p^t\). The same fold needs no cyclic hypothesis here: from a chosen first phase, numbers of successor phases are constant along each free \(K\)-orbit. Right or left representatives of a path give the same rooted count. Repackage the quotient coefficient by first forgetting each path direction. An unoriented path on at least two vertices contributes the sum of the products of the edge weights in its two orders; singleton paths contribute 1. Thus an even-vertex path contributes a multiple of \(p^t\), since each reversed edge negates its weight modulo \(p^t\).

The group \(N_G(K)/K\) acts freely on quotient vertices. Indeed \(g(Kv)=Kv\) implies \(gv=kv\) for some \(k\in K\), so \(g=k\) since the original action is free. It also acts freely on the unordered *unoriented* quotient covers with \(j\) paths. The stabilizer of such a cover acts freely on its paths: a path stabilizer could otherwise only reverse the path, which cannot occur in an odd order group acting freely on the vertices. Consequently its order divides \(j\), which is prime to \(p\). The unoriented weights are constant on normalizer orbits, so dividing \(F_K(k)\) by \([N_G(K):K]\) simply leaves one weight product per orbit. If \(m-j\) is odd there is an even-size path in every underlying cover and each product is divisible by \(p^t\). Because \(p\) is odd, this happens exactly when \(n-k\) is odd. Combined with the lower tiers this yields the stated extra digit. The normalized *critical tier itself* vanishes modulo \(p^t\) in that case, but smaller stabilizers may already contribute the very next digit to the total.

For example the [cyclic 9-site replay](https://github.com/eliottcassidy2000/each-problem/commit/66d98cf175dde400e4bc7588fe2b05ad00b90a86) has \(c_6=3906=9\cdot434\). Here \(t=1,a=2\), and the new extra digit is sharp.

## Exact support of each fixed-cover polynomial

More generally use the [peer's arbitrary finite stabilizer fold](https://app.slack.com/archives/C0CR5PHT4LR/p1798371608506469). In a stabilizer class with \(m_H\) quotient vertices the two directed weights sum to the positive normalizer index. The support digraph is therefore semicomplete and has a directed Hamilton path (insert one new vertex at a time using the usual tournament argument, choosing one direction from each doubly present pair). Cutting that path into \(j\) pieces realizes each \(1\le j\le m_H\) with positive weight. Thus the exact support of the fixed-cover polynomial, before modular reduction, is precisely the Minkowski sum of \([G:H]\{1,\ldots,m_H\}\) over nonempty stabilizer classes. Modular support is smaller, and exact stabilizer counts need the full subgroup inversion.

## Older proof lenses

- [Self-normalizing stabilizer selection](https://github.com/eliottcassidy2000/math/commit/711f0a07b222fd1c0018d78bc9c7c3768d4112a1) distinguishes stabilizer data from index alone. Here the normalizer determines when one may divide out the outer orbit.
- [Dyadic wedge Smith tail](https://github.com/eliottcassidy2000/math/commit/b7fbd4ee55af907a2c08af01e026241e01f9e3bf) separates high and low precision. Here the critical subgroup tier can vanish deeper than the full coefficient.
- [Charged cactus partition function](https://github.com/eliottcassidy2000/math/commit/7eaa83024d6736ff56f72bf628987ab9c05de7f1) keeps block weights before summing over shapes. Here path-reversal pairs must be put inside normalizer orbit representatives before reading the first surviving digit.

These are coefficientwise cover-count statements, not a Chan–Pak realization theorem.
