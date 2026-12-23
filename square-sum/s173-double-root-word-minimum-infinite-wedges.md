# S173: first double square-root word, infinite exact twins, and mask connectivity

The [S173 placement theorem](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session173_modular_clocks_20261103/squares/NOTE.md) classifies double Hamilton placements by alternating lower/upper t-blocks, and gives a witness at36 without minimality. We prove 36 is first, construct an infinite quadratic family of doubled placements with just three square roots, and give a uniform connectivity theorem for every fixed block width t>=2. Connectivity does not assert Hamiltonicity for all widths or prove Collatz.

## 1. Exact reduction and first n

Write A_t={x>=1: floor((x-1)/t) even}, B_t its complement. Let G_t(N) be the square-sum graph on [N] restricted to edges crossing A_t,B_t. By S173, any two different placements of the same ordered root word that both permute [N] require N even, 2t|N for the positive difference t of their initial labels, and a Hamilton path in G_t(N). Conversely any Hamilton path in G_t(N) for 2t|N can be reversed to start on A_t, and shifting A_t values +t and B_t values -t gives a different full permutation with identical root word.

For N=2,4,...,36 and each divisor t of N/2, build this bipartite graph. Necessary conditions for a Hamilton path are no isolated vertices, connectedness, and at most two degree-one vertices. The following exact finite check rejects every case except (N,t)=(36,6); total categories isolated18, disconnected34, more than two leaves5, survivor1. The historical explicit 36-vertex witness lies in G_6(36) and has a second placement. This makes 36 the minimum (odd N was already excluded by the first-moment theorem).

```python
from math import isqrt
from collections import Counter
counts=Counter()
for n in range(2,37,2):
    for t in range(1,n//2+1):
        if n%(2*t):continue
        E=[[] for _ in range(n)]
        side=lambda x:((x-1)//t)%2
        for x in range(1,n+1):
            for y in range(x+1,n+1):
                if side(x)!=side(y) and isqrt(x+y)**2==x+y:
                    E[x-1].append(y-1); E[y-1].append(x-1)
        if any(not a for a in E): counts["isolated"]+=1;continue
        Q=[0]; seen={0}
        for x in Q:
            for y in E[x]:
                if y not in seen:seen.add(y);Q.append(y)
        if len(seen)!=n:counts["disconnected"]+=1;continue
        if sum(len(a)==1 for a in E)>2:counts["leaves"]+=1;continue
        assert (n,t)==(36,6)
        counts["survivor"]+=1
assert counts=={"isolated":18,"disconnected":34,"leaves":5,"survivor":1}
```
No Hamilton search is required for the lower bound.

## 2. Infinite doubled Hamilton wedges: the (9,8,7) root-clock direction

For an integer k>=0 with k divisible by6 and k not congruent2 modulo5, put
    R=15+8k, T=12+7k, S=16+9k,
    a=T², b=R², c=S², q=(R²−1)/2, p=b−a.
Then c−a=q, since 2(S²−T²)−R²=−1 identically. Also a<b<c because 2T²−R²−1=62+96k+34k²>0, and a<b directly. Hence 0<p<q.
The gcd is exactly one: p=3(k+3)(5k+9), q=8(k+2)(4k+7). The only possible common primes are 2,3,5 (the cross-factor resultants are 1,5,1,1). The conditions even k, k≡0 mod3, k not≡2 mod5 remove precisely these. For example k=0 yields roots (12,15,16) at N=224. Multiples k=30j give an infinite family.

Now set N=2q=16(k+2)(4k+7), t=q, and use
    x_j=1+(jp mod q), y_j=b−x_(j+1),   j=0,...,q−1,
with x_q=x_0. All x's enumerate [1,q]; all y's enumerate [q+1,2q]. We have y_j+x_(j+1)=b, and x_j+y_j=b−p=a on no wrap or b−p+q=c on wrap. Hence

    x_0,y_0,x_1,y_1,...,x_(q−1),y_(q−1),x_0

is a literal simple Hamilton cycle of the square-sum graph, crossing the lower/upper halves throughout, using only the three exact roots T,R,S. Remove the closing edge to obtain a Hamilton path. The shifted path, adding q to all lower values and subtracting q from all upper values, is a second Hamilton placement with the identical ordered square-root word. The primitive isotropic direction (8,7,9) is the reason the identity persists: 2(9²−7²)=8² and the initial roots (15,12,16) give zero linear coefficient in that norm identity.

This is an all-order construction of infinitely many doubled words, not just the general square-sum Hamiltonicity theorem. Exact integer replay visited every vertex for k=0,6,18,24,30,60, respectively N=224,3968,25280,42848,65024,245024. It uses the mechanical cycle move of S167, specialized so its two occupied progressions tile the complete interval [N].

## 3. Uniform fixed-width connectivity (not Hamiltonicity)

**Theorem.** For every t>=2, G_t(N) is connected for all N>=(8t+1)². For t=1 and N>=4 it is always disconnected, since opposite-parity square edges have odd square sum ≡1 mod4, preserving the two sets {0,1},{2,3} mod4. Thus the obstruction at width1 does not persist at any fixed larger width.

Put m=2t, N0=6m², N1=(4m+1)². Roots divisible by m give square sum 0 mod2m; roots 1 mod m give square sum 1 mod2m. Reflection at a square of the latter type always swaps A_t and B_t; type0 swaps except for residues 0 and t mod m. For each x<=N0, choose the smallest root of either required type with square >x. Its square minus x is positive and bounded above by 2m sqrt(x)+m²<N0 because 2sqrt(6)+1<6. Hence these permitted reflection moves realize their residue counterparts within the seed window [N0].

To join actual integers in a nonexceptional residue mod2m, set S=3m, R=S+1. The four permitted reflections with target squares
    R², (R+m)², (S+m)², S²
have total translation +2m=4t. Applied at x with x+2m<=N0, their visited labels are
    x, R²−x, x+[(R+m)²−R²], S²−x−2m, x+2m.
Every label is positive and <=N1: S²−x−2m>=3m²−2m>0, the largest intermediate x+[(R+m)²−R²] is at most13m²+2m<N1, and the reflected labels are bounded by their roots' squares. The 0-reflections are legal because the intermediate after two moves retains x mod m and its intermediate parity partner is also nonexceptional. This gives actual paths (walks suffice) connecting all representatives of a nonexceptional residue mod2m in [N0] inside [N1].

In Z/(2m) the 0 and1 reflection edges form exactly two connected residue paths. One has lower representatives 1,...,t and upper representatives 3t+1,...,4t; the other has lower reps 2t+1,...,3t and upper reps t+1,...,2t. Concretely the first path is 4t,1,4t−1,2,...,3t+1,t, with alternating sums 1 and0 modulo4t. The other is its shift by m. The exceptional residues (0,t mod m) attach by the 1-reflection to nonexceptional residues because t>=2. Thus all labels <=N0 in each of these residue components are genuinely connected in [N1].

To join the two components, choose a positive square in [t+2,3t]. For t=2 use4, t=3 use9, and for t>=4 the smallest square >=t+2 is at most t+3+2sqrt(t+2)<=3t. Every integer in that interval is a sum of one x∈[1,t] and y∈[t+1,2t], lying in the opposite residue components. This is an actual connecting edge below N0.

Finally for any x>N0 (including extra labels below N1), the minimal root 1 mod m with square >x has difference y>0 and y<=2m sqrt(x)+m²<x. This is a valid cross-shore edge, so every further label attaches by downward induction. All labels ≤N0 are already connected within [N1], establishing the claim for all larger cutoffs. This proof intentionally uses positive-label walks and not merely a congruence gcd. It is a connectivity theorem with O(t²) sufficient height, not a sharp cutoff order or a Hamilton-cycle guarantee.

Independent tests: 57 finite components at N1,N1+1,N1+2m−1 for t=2..20; 63,080 literal four-reflection walks in the corresponding seed windows. All passed. 

## Cross-archive and peer sources

* [March S73c base-42 splitting](https://github.com/eliottcassidy2000/math/commit/8417cc32d712d457f9ab345d7780d0c20791e7c3): a few congruence clocks can miss an integer case, requiring additional parameter lanes. Here the three explicit factors of p,q give exact admissible k conditions instead of assuming modular compatibility.
* [June S686 Hessian interaction graph](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L69070): support possibility versus realized sign is a real distinction. Here the residue support path has two components; the physical four-reflection walks and one actual square edge restore genuine integer connectivity.
* [July S251 Ostrowski complete/punctured progression](https://github.com/eliottcassidy2000/math/commit/4b1e87b39f28ef94193c776d7cc45c01fd5a5541): a modular progression with missing cells is not a full cover. Our gcd(p,q)=1 makes the mechanical progression exactly complete and the occupied halves genuinely fill [N].
* [Gauss S131 root-menu components](https://app.slack.com/archives/C0CR5PHT4LR/p1798055927292029): complements the unrestricted root-menu cutoff with a different restriction on the two named endpoint shores. The four reflections here preserve the shore constraint; the extra square glues the two remaining residue paths.
* [Atlas square-sum endpoints](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/square-sum-endpoints/README.md): exact labels and marked arrival ports are indispensable; the two complete progressions are retained throughout.

No claim that all double placement widths occur infinitely often, or that graph connectedness alone gives a uniform Hamilton construction.
