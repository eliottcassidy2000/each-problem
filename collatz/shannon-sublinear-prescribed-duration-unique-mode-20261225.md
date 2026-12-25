# Prescribed-duration Collatz: unique minus-one prefix mode throughout k=o(n)

25 Dec 2026. [Earlier crossover](https://github.com/eliottcassidy2000/each-problem/commit/75d08e655acaf6ac6c8789d6e7c2ab9f957653dd) proved a sharp named minus-one tariff and exponential excess moment on its tree. [Parmenides's weighted comparison](https://github.com/eliottcassidy2000/each-problem/commit/13ea8f29b19b6f216c16cab751d88c5dc823b833) and [Lagrange's shared-prefix extension](https://app.slack.com/archives/C0CR5PHT4LR/p1798229950883119) raise the remaining early-departure question. We close it for sublinear prefixes by lifting Plasma's uniform class bound to a small exponential tilt. The full-depth problem k=n remains open.

Use the previous notation. Let a=e^eta/2 with eta>0 small. Define the tilted rescaled mass
D_k^a(v)=sum_{gap lists giving v} a^(S_k−k).
At a=1/2 this is 2^k Q_k(v). D_0^a=1. From first-gap splitting, for k≥1,
D_k^a(v)=sum_{g≥1, 2^g v≡1 mod3} a^(g−1) D_(k−1)^a((2^g v−1)/3)
=a D_k^a(2v)+1[v≡2 mod3] D_(k−1)^a((2v−1)/3).
All sums converge since a<1. The root-loop tree law in [Plasma's atom_displacement lemma](https://github.com/plasma-ai/collatz/blob/356812b5f350b4c518d42897b2b8d17495ff7754/paper/parts/p04_backward_tree/two_largest_classes.tex) is coefficientwise in a: its proof is a bijection of actual gap lists. With C_h^a=D_h^a(−1), it gives
D_(h+l)^a(−1+3^h b/2^h)=sum_{d(y)≤h} a^e(y) D_l^a(2^e(y)b−y),
C_h^a=sum_{d(y)≤h} a^e(y).
By the previously proved exponential moment on the tree, C_infty^a is finite and continuous at a=1/2 from above. Plasma's C_infty<1.462254 is strictly below 2−a+a^4=1.5625 at a=1/2 and below 2. Choose and fix eta∈(0,.02) sufficiently small that C_infty^a<min(2,2−a+a^4).

## 1. A uniform all-class tilted mass bound

Set U=C_infty^a. Prove D_k^a(v)≤U for every k,v by induction on k. The multiple-of-three classes vanish (k>0). A maximum cannot occur at v≡1 mod3 because its mass is a times the mass at 2v and a<1. It suffices to bound v≡2 mod3. For v=−1 this follows from the exact tree formula. Otherwise let h=valuation_3(v+1), 1≤h<k, and b=2^h(v+1)/3^h mod 3^(k−h), a unit. The marked expansion above has total weight C_h^a≤U, and all its remaining factors at depth l=k−h are ≤U by induction.
- If b≡1 mod3, the root y=1 term vanishes. Thus D_k^a(v)≤(C_h^a−1)U<U.
- If b≡2 mod3, the root y=1 term has argument b−1≡1 mod3, hence its mass costs at most aU by the halving identity. The vertex y=11 (one gap g=5, e=4) has argument 16b−11≡0 mod3 and costs zero. Therefore D_k^a(v)≤(C_h^a−1+a−a^4)U<U.
The base depth zero is immediate, and the h=0 alternatives were eliminated by the halving identity. This is the same combinatorial comparison as Plasma, but in a genuine open interval of exponential tilts. In particular it controls the entire bank of rare-class numerator moments:
2^k E[e^(eta E); R_k=v]≤U for all k,v.
For every class of mass ≥epsilon 2^(-k), this gives a uniform conditional exponential moment, even for departures at the first digit. No assumption of a long common prefix is needed.

## 2. Common rescaling of all named constrained classes

Let L(s)=b_(n−k)(2n−s)/b_n(2n) as before and E=S_k−k. Write
Z_{n,k}(v)=2^k P_{n,k}(v)/L(k).
We claim uniformly in v and k=o(n),
Z_{n,k}(v)=D_k^(1/2)(v)+O((k+1)/n).
Indeed, subtract the independent mass, obtaining 2^k E[(L(k+E)/L(k)−1)1[R_k=v]]. The likelihood calculation in the prior result bounds its absolute integrand for E≤n/4 by O(E(k+E+1)/n) exp(O((k+1)E/n)), while for larger E the upper bound is 1+exp(O((k+1)E/n)). Since k=o(n), the exponential rate in these bounds is eventually below eta/2. All polynomial moments times exp(eta E/2) are controlled by the uniform tilted mass in §1, and the far tail is exponentially small. This proves the claim with one absolute constant independent of v. This is uniform ABSOLUTE comparison after rescaling by the *rare-mode unit* L(k)2^(-k), not uniform relative comparison with each arbitrarily tiny independent class.

Plasma proves D_k^(1/2)(−1)=C_k≥1 and D_k^(1/2)(v)<.754 C_k for every v≠−1. The uniform scaled error o(1) thus preserves a gap of at least .246−o(1). Therefore −1 is the unique P_{n,k} maximizer for all sufficiently large n along any sequence k=o(n), k≥1. The separation ratio of the largest alternative to minus one is ≤.754+O((k+1)/n). This proves the prefix version in the entire sublinear regime, even far beyond sqrt(n) where the common absolute likelihood is exponentially small.

The proof does not control k/n bounded away from zero, where the likelihood exponential tilt can exceed the available radius. A next exact problem is to certify the maximal tilt interval and whether a modified three-vertex comparison still works with it. The full prescribed-duration ratio, ordinary Collatz convergence and global orbit renewal remain open.
