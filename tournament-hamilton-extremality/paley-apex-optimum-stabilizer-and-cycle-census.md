# Transfer S10: the maximum Paley-apex family, marked and unmarked

Historical source [S10](https://github.com/eliottcassidy2000/math/commit/1fe24bf02b2d70da85c121fb9c72d352e63b39f9). Its order-eight Paley extension versus H=661 comparison becomes a full all-prime extremal-family count. Neither this theorem nor the old Paley asymptotics asserts global Hamilton maximality; [the interval wins at 19](https://app.slack.com/archives/C0CR5PHT4LR/p1798463124367889).

## 1. Maximal extensions are all balanced masks
Let p=2m+1 be prime, p=3 mod 4, and R=P_p, the Paley tournament of square differences. Add a vertex x with out-neighbors S. Its H count is a strictly increasing affine function of |S|(p-|S|), hence exactly the masks of sizes m,m+1 maximize H *among one-apex extensions of this fixed R*. This known scalar quadratic phenomenon is proved in the [named cut law](https://github.com/eliottcassidy2000/math/blob/a06d2db0dcc8cca2991dedb2b3e5fd449a445210/research/hadamard-single-apex-hamilton-cut-paley-quartic-20261223.md) and independently by splitting the path:
paths with x at an endpoint contribute H(R), since R is vertex transitive. With x internal, sum W_uv over u outside S, v inside S, where W_uv counts old ordered two-path covers ending at u and starting at v. Arc transitivity makes W_uv constant on each of the two oriented pair types, and regularity gives exactly |S|(p-|S|)/2 cross arcs in each direction. The coefficient is positive (there exist such covers; every Hamilton path splits at an arc). Thus one scalar cannot identify the mask, even within the optimizing family.

## 2. Exact unmarked classes and automorphism census
The automorphism group on prime p is the affine group of square multipliers and translations, of order pm: Burnside's prime-degree theorem in its affine formulation (see [Müller's proof](https://arxiv.org/abs/math/0310200)) applies because a tournament group is not doubly transitive. It contains the given p-cycle of translations and all square multipliers; the affine group in these coordinates follows because the regular p-Sylow subgroup is normal in a solvable prime-degree action. No assumption about composite prime-power Paley groups is made.

Every maximizing extension has a regular deletion, namely removal of x. If two distinct vertices admit regular deletions, the score rule forces opposite scores and identical exterior contacts: the [S8 twin proof](https://github.com/eliottcassidy2000/each-problem/commit/688a569c7580e2e4075c2737412b26ee0c8a130e) proves this directly without the self-converse hypothesis. Hence this happens precisely for one split-root orbit, which admits two marked descriptions, one of mask size m and the other m+1. Any other extension has a unique regular-deletion vertex. A converse exchanges sizes, so cannot fix a uniquely identified vertex at even order. The sole self-converse maximal extension is the twin class. Thus unmarked maximum extensions have 2B_p-1 isomorphism classes, where B_p is the number of m-subset orbits under the affine group.

Burnside gives exactly
 B_p = [binom(p,m)+p sum_{d|m,d>1} phi(d) binom(2m/d,m/d)]/(pm).
Identity fixes all m-subsets, any nonidentity pure translation fixes none. Each square multiplier of order d>1, with any translate, has one fixed point and (p-1)/d cycles of length d. An invariant m-subset cannot contain that fixed point because m is divisible by d, and must choose m/d of those cycles.

The full stabilizer census is also explicit. For each divisor d>1 of m, let
 E_d = sum_{d|e|m} mobius(e/d) binom(2m/e,m/e).
At a fixed center this counts subsets whose multiplier stabilizer is precisely the order-d subgroup. A nontrivial stabilizer of a proper nonempty subset has no translations and is cyclic, with a unique center: it embeds into the multipliers, and commuting affine transformations with a nonidentity slope have the same fixed point. Thus N_d=p E_d is the number of size-m masks with exact stabilizer order d; N_1=binom(p,m)-sum_{d>1}N_d. For each d the unmarked extension class count of automorphism order d is
 2 d N_d/(pm) - 1[d=m].
The subtraction is exactly the marked twin duplication. Its true automorphism order is m, since every automorphism preserves the directed pair individually and restricts to the rooted Paley stabilizer. For all uniquely-deletable extensions the unmarked group is simply the marked mask stabilizer. This proves the whole table, not just a census of scalar values.

Exact examples (p : total classes; order : number):
3 : 1; 1:1.
7 : 5; 1:2, 3:3.
11 : 19; 1:16, 5:3.
19 : 1091; 1:1076, 3:12, 9:3.
23 : 10691; 1:10688, 11:3.
31 : 1292725; 1:1292610, 3:100, 5:12, 15:3.

The named mask law has 2 binom(p,m) masks, 2p of them clone descriptions. The uniform mask probability of the sole self-converse class is p/binom(p,m); the uniform isomorphism-class probability is 1/(2B_p-1). Uniform *labelled tournament boards* in this family have one fewer apex mark on the clone after forgetting the designated apex: the count is (p+1)! (2 binom(p,m)/p-1)/m and the clone probability is p/(2 binom(p,m)-p). Thus there are three distinct exact probability measures on the same family. Compare [Euler's Bessel optimizer sampling contrast](https://app.slack.com/archives/C0CR5PHT4LR/p1798463780398989).

## 3. Correct the S10 full odd-cycle inventory
The archived script broke after the first directed cycle on each support. Multiple cycles on the same support are distinct vertices of the conflict graph, and must all be kept. Exact outmask witnesses in order 0..7:
T661=[112,161,195,135,14,28,58,113];
T657=[100,161,194,7,15,156,58,89].
Counting every cyclic ordering once, starting at its smallest physical site:
- T661: length-3,5,7 counts (20,68,98), disjoint pair counts (3+3:40,3+5:32). Z=1+186z+72z², and Z(2)=661.
- T657: (20,84,114), pair counts (31,24). Z=1+218z+55z², and Z(2)=657.
The 661 tournament has *fewer* odd cycles (32 fewer), but 17 more disjoint pairs. Thus the net H gain is -64+68=4. Triangle-only evaluations are 201 and165, respectively; the longer/mixed contribution is 460 and492, so it is the triangle-pair difference that makes T661 win, not a larger long-cycle count. This corrects the claimed 76–78 vertices of the full graph (that was support counts), and distinguishes the first nonneutral joint term from the scalar number of cycles.

Replay snippet:
```python
def packs(a):
    n=len(a); C=[]
    for v in range(n):
        def visit(u,M,l):
            if l>=3 and l%2 and (a[u]>>v)&1:
                C.append((M,l))
            for w in range(v+1,n):
                if not (M>>w)&1 and (a[u]>>w)&1:
                    visit(w,M|(1<<w),l+1)
        visit(v,1<<v,1)
    from collections import Counter
    return (Counter(l for M,l in C),
            Counter(tuple(sorted((l,k))) for i,(M,l) in enumerate(C)
                    for N,k in C[:i] if not M&N))
assert packs([112,161,195,135,14,28,58,113])==({3:20,5:68,7:98},{(3,3):40,(3,5):32})
assert packs([100,161,194,7,15,156,58,89])==({3:20,5:84,7:114},{(3,3):31,(3,5):24})
```

Archive lenses: [S192 analytical cycle-index table](https://github.com/eliottcassidy2000/math/commit/738d456140271628e9b95e05ff0d09a6d4c65432) gives the marked orbit census methodology; [joint facet rigidity failure](https://github.com/eliottcassidy2000/math/commit/c87a87dc179329f50b7782b0ebec9c1cfd2eb1a0) warns that the coarser scalar extremal objective does not imply a unique physical carrier; [same phase, different threshold](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/agents/broadcast/MSG-1252-from-kind-pasteur-2026-06-21-kind-pasteur-s30-thread-b-res.md) motivates explicitly separating the marked and unmarked descriptions, rather than treating them as interchangeable. All four are separate from maximization over arbitrary regular or circulant tournaments.
