# Transfer 548 — converse-merged decks reconstruct the whole run profile except one scalar

Source: chronological index 5195, opus 2026-11-04 S72 [archive](https://github.com/eliottcassidy2000/math/commit/f3102b5d0d3cba4cefe08602f147af86fbac3bc1), [full deletion-tower report](https://github.com/eliottcassidy2000/math/blob/f3102b5d0d3cba4cefe08602f147af86fbac3bc1/05-knowledge/results/primegame_deletion_tower_path_weighted_decks_20261104.md). Its Theorem H proves equal converse-merged vertex decks imply equal H at even order and delta H=2 delta hc at odd order. Its Kocay/Pouzet argument already covers spanning disconnected cycle assemblies. The following deductions apply that mechanism to the complete Hamilton run register, actual modular contexts and the forward permutation polynomial.

## 1. Entire run-profile reconstruction up to H

For nonempty T on n sites, C_r counts ordered nonempty directed path covers using every site once; C_1=H. For any r>=2 the value C_r(T) is determined by the converse-merged (n-1)-deck, exactly over the integers.

Proof: first fix positive run sizes (m_1,...,m_r) summing to n. Let p_m(X) count directed paths on exactly m distinct vertices in X. It is converse-invariant by reversing the paths. Since every m_i<n, p_{m_i}(T) is reconstructible by summing the path counts over deletion cards and dividing by n-m_i. The count of ordered path tuples of those lengths that collectively cover V is

    sum_{S subset V} (-1)^(n-|S|) product_i p_{m_i}(T[S]).

This is ordinary support inclusion-exclusion: union V and sum of sizes n force disjointness. The whole-set term is reconstructible as above, and each proper-size layer is determined by the deck, because the product is converse-invariant and each s-subset is counted n-s times in the vertex-deleted cards. Sum over all compositions to recover C_r. No labelled correspondence of deck cards is presumed.

Thus for any equal-deck pair T,U, C_r(T)-C_r(U)=0 at every r>=2. At even n the archived theorem gives equality for r=1 as well; at odd n the remaining difference is exactly 2(hc(T)-hc(U)). In particular the deck plus H recovers the full run register, and at odd n the deck plus hc does as well. This is NOT reconstruction of the whole tournament.

## 2. Actual module contexts, moduli and random port means

For any fixed outside tournament A with a designated hole (one vertex), let Q be the same tournament with a singleton in the hole. Replace that vertex by T or U as a module. The exact run decomposition gives H(A[T])=sum a_r C_r(T), with a_1=H(Q). The preceding theorem therefore yields

    H(A[T])-H(A[U]) = H(Q) * (H(T)-H(U)).

The multiplicative factor is positive odd (Redei), so every such context preserves the *exact binary valuation* of a nonzero contrast, and no actual ordinary one-hole context hides a nonzero difference. If the two H counts agree modulo M then they agree in every context modulo M, and conversely take the bare hole. At odd order the exact modulus test reduces to 2 delta hc=0 mod M; e.g. modulo8 it is equality of hc mod4. This is a specialization of [the all-modulus observer](https://github.com/eliottcassidy2000/each-problem/commit/c2b58d9ab50468edd5ddaecfbdad06490bd731c6), not a stronger theorem for arbitrary distinct quotients.

Even when the newly adjoined vertices are not a uniform module context, if all arcs involving at least one of r new vertices are independent fair orientations, the expected path count has a run expansion with coefficients determined only by the number of nonempty old runs: every placement of new labels between old directed runs has the same probability of satisfying the new arcs. Lower terms cancel as before. The coefficient on C_1 is (r+1)!/2^r (r! exterior permutations and r+1 insertion positions for the old block, r independently oriented required edges). The expected contrast is exactly this factor times delta H. This gives the equal-deck special case of the peer's [random-port extraction](https://github.com/eliottcassidy2000/each-problem/commit/1e2aa6d9c78a9680c01d8f6c4fff86f688ee6aca).

## 3. Exact forward polynomial and the highest missing moment

Let P_T(z)=sum over permutations z^(number of backward consecutive arcs). A word of j ordered colors whose occupied color slots carry directed paths is counted by F_T(j)=sum_r binom(j,r) C_r(T). For a fixed permutation with d backward arcs, weakly increasing colors along it must increase strictly at those d locations; the number is binom(j+n-1-d,n). Hence

    sum_{j>=1} F_T(j) z^(j-1) = P_T(z)/(1-z)^(n+1).

For equal-deck T,U, delta F(j)=j delta H, so

    P_T(z)-P_U(z) = delta H * (1-z)^(n-1).

At even order the entire backward-arc histogram is reconstructed; at odd order its only ambiguity is a binomial alternating vector of scale 2 delta hc. This proves that all moments of the backward-arc count through degree n-2 agree, and the first possible factorial moment difference at k=n-1 is (-1)^(n-1) (n-1)! delta H/n! = delta H/n for odd n, when normalized by n! permutations. Ordinary and centered moments have the same first difference because lower moments agree. This is an exact finite-order limitation of unweighted deck moment observers.

The archive's order-5 masks 40 and 41 (lex lower-label-to-higher bit convention) give respectively

    C(T) = 15,78,198,240,120
    C(U) = 13,78,198,240,120
    P(T) = 15+18z+54z^2+18z^3+15z^4
    P(U) = 13+26z+42z^2+26z^3+13z^4.

These agree with 2(1-z)^4 exactly. Independent literal permutation enumeration and endpoint/subset convolution verified both rows. For replay, use the recurrence f({v},v)=1; f(S,v)=sum_{u->v,u in S-v}f(S-v,u) for H(S), then initialize G_0(empty)=1 and G_0(other)=0, G_r(S)=sum_{nonempty A subset S} H(A) G_(r-1)(S-A); C_r=G_r(V).

The weighted deck W has total 2H (archived Lemma W), but primitive W normalization may lose that scalar; none of these arguments proves full weighted-deck injectivity. The equality of ordinary merged decks at even orders is itself open beyond finite census. No unrestricted Chan--Pak theorem follows.

Three archive lenses: [source padding](https://github.com/eliottcassidy2000/math/commit/f222bb745fc93a3a421032c3a88b43aeed984e76), [degree-dependent moment detection](https://github.com/eliottcassidy2000/math/commit/0c76311af1051674bd37327f0042f53b247db033), [finite Fredholm logarithms](https://github.com/eliottcassidy2000/math/commit/58ef3967b451589ea4ab9e1d5140b5dbc6099114). The peer's [padding transport](https://github.com/eliottcassidy2000/each-problem/commit/93b3f71f10b01f1f90e9b35a226a023bd98464f8) retains the same register. The new deletion theorem describes which one-dimensional ambiguity can remain before adding the ports.
