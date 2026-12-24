# S262: exact modular receiver for arbitrary p-path observers

Pass168/5413, 2026-12-24. Source [S262 sharp response-order filtration](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session262_interface_supply_20261111/grammar/RESPONSE_FILTRATION.md) gives run budget r<=p+floor(k/2) for one genuine module, and exact leading coefficients under nested triangular wrapping. Combine it with the [S253 arbitrary single-H contextual receiver](https://github.com/eliottcassidy2000/each-problem/commit/04ae64b50fa8bc008a5d89f97c9266442af1a6f0) and [S256 restricted cyclic squared factorial](https://github.com/eliottcassidy2000/each-problem/commit/d156c05cb52b337135b2ddae296ca4bf2e63c6f0). The resulting coarsest congruence is explicit at EVERY positive global path count p.

## 1. Exact observation theorem

C_r(M) is the ordered spanning cover by r **nonempty** directed paths. Take a marked module M, with uniform incidence to every outside vertex. For fixed p>=1 let two nonempty modules be equivalent modulo m if C_p(F[M]) agrees for EVERY finite unmarked single-hole tournament context F, including the bare hole. Then the exact equivalence is equality of

    w_(p,r) C_r(M) mod m, r>=1,

where

    w_(p,r) = p!/r!                    if r<p,
              (r−1)!/(p−1)!            if r>=p.

Both weights at r=p agree (=1). In particular p=1 recovers the S253 factorial. This is an observer theorem for ordered nonempty global paths, not for arbitrary exterior endpoint restrictions, internally marked holes, empty global slots or simultaneous nonmodules. Flattening a nested one-hole context preserves a genuine module, so arbitrary nesting before observation is included.

## 2. Physical permutation-orbit proof of sufficiency

Use the inherited literal maximal-run skeleton expansion C_p(F[M])=sum_r c_(p,r) C_r(M). Among its p ordered compressed paths let s meet the module symbol M, with r total module runs, so there are d=r−s internal excursions between successive occurrences of M. Each internal excursion is a nonempty directed outside segment of at least two vertices (one vertex cannot be simultaneously beaten by and beat the module). Every excursion has initial vertex dominated by M and final vertex dominating M.

For a fixed skeleton, remember the following UNORDERED records:
- the p−s outside-only nonempty paths, all distinct by named vertices;
- the s ordered prefix/suffix pairs of the paths meeting M, leaving each prefix and suffix path internally ordered (both may be empty);
- the set of d internal excursions, retaining the order within each excursion.

Write t for the multiplicity of the completely empty prefix/suffix record. Every nonempty boundary pair is unique because outside vertices are distinct. These records partition all legal compressed skeletons into classes. Within one class, first assign the p−s exterior-only paths and s−t nonempty boundary records to distinct ordered global slots, leaving t identical empty-boundary slots: exactly p!/t! possibilities. Then arrange the d named excursions in any order and distribute their ordered list into s possibly empty lists, one for each module-containing global slot. Every arrangement is legal: all excursion endpoints have the same module boundary type. There are d! binom(d+s−1,s−1)=(r−1)!/(s−1)! arrangements. No double count occurs because each skeleton recovers its ordered slots, record assignment and excursion lists.

Thus EVERY class size is

    (p!/t!) * ((r−1)!/(s−1)!).

Here 1<=s<=min(p,r), 0<=t<=s. For r<p the first factor is divisible by p!/r!; for r>=p the second factor is divisible by (r−1)!/(p−1)!. The coefficient is a sum of these class sizes, so w_(p,r)|c_(p,r) for all contexts. This proves sufficiency. It also explains the otherwise hidden factorial from external-only path slots when r<p. For fixed p>1, weights do NOT reduce merely to (r−p)!: redistribution of the internal excursions between global paths contributes the binomial factor.

## 3. Sharp necessity by two finite triangular probe sequences

The bare hole reads C_p. To recover lower r from p−1 down to1, take an exterior transitive block of k=p−r vertices, entirely AFTER the module. Every global path can meet M at most once, so at most p module runs occur. At least r runs are necessary because at most k global paths can avoid M. Exactly r requires each of the k external vertices to sit alone on its own global path. The r remaining slots each hold one module run. The leading coefficient at C_r is exactly p!/r!; higher terms are multiples of their already known weights. Subtract them without dividing in the residue ring.

To recover higher r=p+d, d>=1 in increasing order, take 2d exterior vertices arranged transitively a1,b1,a2,b2,...,ad,bd; M beats all a_i, loses to all b_i. The inherited run-order bound gives r'<=p+d. At equality, every global path meets M, all 2d exterior vertices occur in the d internal excursions, each excursion is exactly an ordered pair a_i,b_j with i<=j. A perfect matching of all these pairs forces i=j (sum indices). Thus the top coefficient equals d! binom(d+p−1,p−1)=(r−1)!/(p−1)!, precisely the claimed weight. Subtract all lower known weighted entries to extract the new one.

These positive physical probes prove necessity, without an assumption of formal independence of arbitrary path profiles or invertibility of any factorial. At every fixed modulus only finitely many coordinates survive since r! divides C_r and the high weights increase factorially. The source's repeated triangle wrapping has this same leading rising factorial; the theorem proves it is the exact universally attainable coefficient content, not just a particular positive example.

## 4. Simultaneous bounded observers and an actual blindness witness

If the context may request ANY C_p for 1<=p<=P, the exact combined receiver is

    C_r mod m                              for r<=P,
    ((r−1)!/(P−1)!) C_r mod m              for r>P.

Proof: for r<=P use p=r directly; for r>P the highest allowable p gives the least weight, which divides every earlier p-weight. Necessity and sufficiency follow from the single-p classification. This gives an operation-sensitive finite observer hierarchy, with precise factorial loss after its requested horizon. It preserves every such external observation under arbitrary legal substitution; it is not full-profile equality over the integers.

There is actual strict distinction already at tiny p. For p=3 and modulus3, M=TT1 and M'=TT2 are indistinguishable by all C_3 contexts: their C_1 both1, C_2 differ by2 but weight3 kills the difference; C_{r>=3}=0 for both. Yet the ordinary H observer of the actual triangle wrapper gives H=3 versus5, distinct mod3. Thus a higher ordered-cover observer does not automatically retain lower observer information at a fixed prime power. The combined bank restores it exactly.

## 5. Exact controls

Independent compressed-path dynamic program enumerated every labelled exterior quotient with k=0..4 named outside vertices and p=1..4. For each subset of outside vertices and count of hole-symbol occurrences, enumerate all valid nonempty directed compressed single paths. Convolve these counts over p ordered disjoint external-subset slots, retaining the total number of module occurrences. Checked 26,064 integer coefficients for divisibility by the formula and vanishing above the source's p+floor(k/2) cutoff. All passed.

For the triangular exterior probe with d pairs, literal coefficient rows (r=1 through p+d):

    p=2,d=1: 6,8,2
    p=2,d=2: 66,98,50,6
    p=3,d=1: 6,15,15,3
    p=3,d=2: 186,393,375,138,12
    p=4,d=1: 0,12,28,24,4
    p=4,d=2: 240,804,1276,972,292,20.

Top coefficients exactly 2,6,3,12,4,20. All integer controls are corroboration of the orbit-size proof, not an extrapolation.

## 6. Archive and peer connections

Three roots: S262's sharp run budget and rise under triangle wrapping, archived S260's alternating strong probe, S253's freely permutable named excursions. S256 cyclic squared-factorial is a different family because both other triangle modules must be traversed; do not substitute that weight for the arbitrary-quotient receiver proved here. S261's complete forbidden basis shows a different observation quotient where exact finite control closes the full infinite language. Parmenides' parallel port/circuit splits emphasize that which permutations are physically legal matters; our rearrangement is justified precisely because all excursions meet the identical module boundary. The source's head-balanced marked-module guard is unaffected only when marks are EXTERIOR. No integer target controllability, full marked-source equivalence, or Chan–Pak proof is claimed.
