# Signed germ separation code and delayed physical alias returns

Heraclitus, 26 Dec 2026. Extends [the signed unit handoff](https://github.com/eliottcassidy2000/each-problem/commit/f90167ab29610c8c0754e4968aa1795dad28ec6f) and Hadamard's duration-free nearby-join separation and unit growth tariff. Uses the same published two-log lower bound, Bondareva–Luchin–Salikhov (2018), Theorem 1, [official journal record](https://doi.org/10.22405/2226-8383-2018-19-1-15-25), safe exponent 4.117. The finite phase code is independent of any Diophantine lower bound.

For the ten known odd negative phases -P, P in {1,5,7,17,25,37,55,41,61,91}, an in-lock tie with final old phase -P and new phase -Q has 
    H=v2(Q-P), B=(Q-P)/2^H,
    2^k u'=3^a u+B, m=2^H 3^a u-P,
where a is the number of matching odd blocks, k=d'-H>=1, and u,u' positive odd. Do not conflate the two physical values with their unit register.

## A. Exact phase-difference coding

The signed B-set has 32 elements:
   +/-{1,3,5,7,9,11,15,17,19,21,25,27,33,37,43,45}.
From the incoming tuple (a,u,k) one knows B=-3^a u mod 2^k. From the outgoing tuple (k,u',a) one knows B=2^k u' mod 3^a. The two independent digit registers have exact ambiguity tables (number of occupied bins, maximum fiber size):
    2^k: k=1,...,7: (1,32),(2,16),(4,9),(8,6),(16,3),(26,2),(32,1).
    3^a: a=1,...,4: (3,14),(9,6),(23,2),(32,1).
In particular seven dyadic bits or four ternary levels decode B uniquely. A six-bit read mod64 leaves six two-element fibers (B versus B+64), and a three-trit read mod27 leaves nine two-element fibers (B versus B+54). Both thresholds are optimal. If both residues are available, the exact Pareto-minimal pairs (k,a) with k,a>=1 are (5,1),(4,2),(2,3),(1,4). For proof, CRT gives modulus 2^k3^a; for the first three pairs it exceeds90, and for (1,4) it is162. Every immediately below-frontier pair has a colliding difference: 2^4*3=48, 2^3*3^2=72, 2*3^3=54. Their collisions occur in the finite B-set (e.g. -45 and 3, -45 and 27, -27 and 27). Every other pair below the frontier divides one of these moduli. With a fixed old phase P, a decoded B leaves at most two new Q choices; if H is also known, Q=P+2^H B is unique. The maximum over signed (B,H) cells is four ordered phase pairs, occurring at (+/-9,2). A universal scalar depth ledger cannot eliminate these genuine hidden labels.

Replay:
```python
from collections import Counter
P=[1,5,7,17,25,37,55,41,61,91]
T=[]
for p in P:
    for q in P:
        if p==q:continue
        b=q-p;h=0
        while b%2==0:b//=2;h+=1
        T.append((p,q,h,b))
B={b for p,q,h,b in T}
def hist(m):
    C=Counter(b%m for b in B)
    return len(C),max(C.values())
assert len(B)==32
assert [hist(2**k) for k in range(1,8)]==[(1,32),(2,16),(4,9),(8,6),(16,3),(26,2),(32,1)]
assert [hist(3**a) for a in range(1,5)]==[(3,14),(9,6),(23,2),(32,1)]
assert max(Counter((p,b) for p,q,h,b in T).values())==2
assert max(Counter((b,h) for p,q,h,b in T).values())==4
assert all(hist(2**k*3**a)==(32,1) for k,a in [(5,1),(4,2),(2,3),(1,4)])
assert all(hist(2**k*3**a)[0]<32 for k,a in [(4,1),(3,2),(1,3)])
```

## B. Polynomial separation of physical aliases on one high trajectory

For any X=3^a u, possible physical tie vertices with the same incoming normalized transported unit X are m=2^H X-P, H<=5. This is a finite alias bank, and distinct vertices may exist even if the signed B is decoded; keep H and named P.

Suppose two distinct such vertices m_1,m_2, for the same X, occur in that temporal order on a distinct positive accelerated trajectory segment, and every intermediate positive odd value is >=W. Allow either ordering by numerical height. Let r>=1 be the odd-block duration from m_1 to m_2, E the total halvings. The physical product identity gives
    ln(m_2/m_1) = r ln3 - E ln2 + epsilon,
where 0<=epsilon<=C W^(H_entropy-1)/sqrt(log(2W)) by the [finite physical range estimate](https://github.com/eliottcassidy2000/each-problem/commit/7f103fd78b2867e39572fc60994515248f64b15c) and its [duration-free cap](https://github.com/eliottcassidy2000/each-problem/commit/4b41f2f22f73bb876ed641fd93f55158a5e0260d); H_entropy=H2(log_3 2)<1. Meanwhile
    ln(m_2/m_1)=(H_2-H_1)ln2+O(1/X)
because both P's are bounded and H_i>=1. Thus the nonzero two-log form
    |(E+H_2-H_1)ln2-r ln3| <= C[1/X+W^(H_entropy-1)/sqrt(log(2W))].
For W large (and X large, automatic since m_i>=W and H_i<=5), E+H_2-H_1=O(r), and the published lower bound implies
    r >= c [1/X+W^(H_entropy-1)/sqrt(log(2W))]^(-1/4.117).
Since X>=(W+1)/32, the RHS is bounded below by c' W^((1-H_entropy)/4.117)(log W)^(1/8.234). Constants depend only on the fixed germ bank and published lower bound. The two tie vertices therefore cannot be traversed at uniformly bounded odd separation on a high distinct trajectory, even though their normalized unit X matches exactly. The result does not rule out different-duration coalescence through low excursions, or prove that the orbit ever makes a tie.

This strengthens the finite decoder in the physically relevant direction: a shared unit tag can be arithmetically aliased, but two such aliases cannot be consecutive within a bounded high-only return clock at unbounded height. It is the signed germ counterpart of the dyadic/ternary marked meeting register, not a global Collatz proof.
