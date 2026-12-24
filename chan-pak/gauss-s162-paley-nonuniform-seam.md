# S162 extension: exact nonuniform Paley seam and repeat-module escape

Archive pass 74/5415. Source: [S162](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/00-navigation/S162.md), especially [module barrier](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session162_mrb_square_20261103/square_transfer/MODULE_BARRIER.md) and [MRB star filters](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session162_mrb_square_20261103/mrb_star/NOTE.md). New result: exact single-vertex obstruction and two-vertex repair for Paley(11), with an infinite repeat ladder. Not a global Chan–Pak proof.

## 1. Balanced cut certificate
Let B be a vertex-transitive tournament, n>1, H its Hamilton path count, C2 its ordered two-nonempty-path cover count. Put L(b,a) equal to the number of ordered covers by nonempty paths with first ending b and second starting a; L(a,a)=0. Attach w with w->S, rest->w. Paths starting and ending at w have respective contributions |S|H/n and (n-|S|)H/n. Interior w occurs exactly in a cover with b outside S, a inside S. Thus
H(B+w_S)=H+sum_{b notin S,a in S} L(b,a).
Both row and column sums of L equal C2/n by transitivity. Therefore the directed cut equals half the cut of its symmetric weights q_ab=L(a,b)+L(b,a). A singleton increases H by D=C2/n; a doubleton increases it by 2D-q_ab. Over an odd prime p dividing H, every single-vertex attachment remains divisible by p iff D=0 and every q_ab=0 modulo p. This is an exact necessary and sufficient obstruction: if D nonzero choose a singleton; otherwise if q nonzero choose a pair. For a prime cyclic tournament B on p vertices, translation acts freely on Hamilton words and ordered nonempty path covers, so p divides H and C2; D itself need not vanish mod p.

For Paley(p), p=3 mod4, the affine square-multiplier subgroup is transitive on unordered pairs. Therefore q is constant and H(B+w_S)=H+(C2/(n(n-1)))|S|(n-|S|). The individual ordered weights need not agree. This identifies the extra pair sidecar lost by the uniform module test and uses only vertex and pair orbits, not an assumption of independent comparisons.

## 2. Same-mark repeat module
Fix a, and replace w_{\{a\}} by transitive t-vertex W, all of W->a and B-a->W. W is a module but B is not. Any Hamilton word has at most two maximal W-runs: any nonterminal run is immediately followed by a. With one W-run, the contracted count is H+D. With two W-runs, the second is terminal. Either the first is initial, contributing H/n, or a nonempty B path precedes it and a second nonempty B path starts at a. The latter count is D-H(B-a), since the second path cannot be just a (it has to enter the terminal W run). Thus the number of ordered two-run outer placements is E=D-H(B-a)+H/n. The internal ordered two-nonempty-cover count of a transitive module is 2^t-2, so
H(B+W_t)=H+D+(2^t-2)E.
For nontransitive vertex-transitive B, strong connectivity follows from its SCCs forming a linearly ordered quotient permuted transitively, hence there is just one SCC. Every W vertex reaches B via a, and B reaches every W vertex via another B vertex, so the construction is strong for t>=1. This is a literal repeated tournament, not a weighted count.

## 3. Exact Paley(11) values and minimum
For B on Z/11, i->j iff j-i in {1,3,4,5,9} (or its converse):
H=95095, D=144210, H(B-a)=15745, H/n=8645,
q=28842, E=137110.
All one-vertex extensions are 95095+14421*s*(11-s), divisible by 11. Every t>=1 gives a strong tournament with count
239305+137110*(2^t-2).
For t=2 it is 513525 = 11*46684+1. In general it is divisible by 11 exactly when t=1 mod10, since E=6 mod11 and ord_11(2)=10. Thus the minimum number of added vertices able to escape divisibility is exactly two, irrespective of how a single added vertex meets B. No restriction is imposed on the new edges being square-sums; the S162 marked-edge relabelling can give a chosen edge square-sum endpoints, not every edge.

## 4. Finite cyclic classification through 13
Enumerate every circulant tournament on a prime p by independently choosing sign of residues 1,...,(p-1)/2. Up to **labelled masks**, the numbers for which D=0 mod p are 0,0,0,12,0 at p=3,5,7,11,13 respectively. Among those the number with all q=0 is 0,0,0,2,0. The two at p=11 are the quadratic residue mask and its converse (bit d-1 chooses +d, masks 29,2). The other ten exceptional masks need two outgoing marks on one added vertex, not two added vertices. Thus for these primes the minimum number of added vertices is one except the two Paley masks, for which it is two. This classification is a finite exact control, not a theorem about larger primes.

Reproduction pseudocode (integer subset DP):
```python
def read(p, mask):
    N = 1 << p
    A = [sum(1 << ((i + (d if mask>>(d-1)&1 else -d)) % p)
             for d in range(1,(p+1)//2)) for i in range(p)]
    end = [[0]*p for _ in range(N)]
    start = [[0]*p for _ in range(N)]
    for i in range(p):
        end[1<<i][i] = start[1<<i][i] = 1
    for m in range(1,N):
        for i in range(p):
            if not m>>i&1: continue
            for j in range(p):
                if m>>j&1: continue
                z = m | (1<<j)
                if A[i]>>j&1: end[z][j] += end[m][i]
                else: start[z][j] += start[m][i]
    L = [sum(end[m][0]*start[(N-1)^m][a]
             for m in range(1,N-1) if m&1 and not m>>a&1)
         for a in range(1,p)]
    return sum(end[-1]),sum(L),sum(end[N-2]),[L[i]+L[p-2-i] for i in range((p-1)//2)]
for p in [3,5,7,11,13]:
    zero=both=0
    for mask in range(1<<((p-1)//2)):
        H,D,deleted,q=read(p,mask)
        if D%p==0:
            zero+=1
            if all(x%p==0 for x in q): both+=1
    print(p,zero,both)
print(read(11,2))
```
The numeric example was additionally counted directly by endpoint DP on B, its deletion, each one/two-mark example and the two-added-vertex construction.

## 5. Dictionary
- S162 square-sum interval transfer has an all-uniform run divisibility barrier. This extension moves the mark instead of discarding it, and obtains a sharp nonuniform escape threshold.
- S162 MRB star projector: degree-two cut coefficients are precisely the extra pair probes needed when singleton derivatives vanish. The even/odd phase is not enough by itself.
- S161 one-hole path-cover comparison: contracting a transitive module with at most two runs separates the erased component from the terminal spill. In the Paley case the entire correction is a one-dimensional 2^t clock.
- Kaczynski's fresh [all-mask repeat theorem](https://github.com/eliottcassidy2000/each-problem/commit/9a5bc497e9cb03f3b7974870cc861d0e4fb6c6fe) treats a regular odd circular quotient with many repeat connectors. Here the mark restricts the run count to two; the exact lower coefficients matter more than growth base. Heraclitus's cyclic inertia phase result motivates separating odd permutation orbits from pair-coefficient ambiguity, but does not imply this tournament theorem.

Next: classify primes with D=0 for Paley(p), using deletion and pair receipts rather than assuming a single uniform mark always repairs. The all-p classification and full Hamilton count spectrum remain open.
