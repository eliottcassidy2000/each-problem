# First coefficient crossing: independent 100,000-step horizon and two-clock isolation through 22.5 billion

Actual [Plasma stopping_times_rates.tex L1291–1520](https://github.com/plasma-ai/collatz/blob/356812b5f350b4c518d42897b2b8d17495ff7754/paper/parts/p03_long_parity_words/stopping_times_rates.tex#L1291-L1520) read: binary grouping order, barrier counts, and three asymptotically equivalent parity/size survival events. Here we examine the exact finite difference at the critical slope lambda=log_3 2. This is the shortcut map T(x)=x/2 or (3x+1)/2. Distinguish independent finite verification from the extension using a published numerical theorem, and from unrestricted Collatz.

Write k for first coefficient crossing, h for number of odd steps, C for the numerator offset in T^k(x)=(3^h x+C)/2^k. Then h=floor(lambda k), k=floor(h log_2 3)+1, except the trivial even-start k=1. A counterexample to the coefficient-stopping-time equality has T^k(x)>=x, so x<=C/(2^k−3^h).

## Exact all-start bounded horizon

Use [Euclid's prior sharp Christoffel/Ferrers envelope](https://github.com/eliottcassidy2000/math/blob/a495b1a3a73a98df038bbb111f88c73bb34bf7f3/research/euclid-crypto175-collatz-christoffel-first-crossing-carry.md), namely C≤sum_(i=0)^(h−1)2^floor(i log_2 3)·3^(h−1−i). Equivalently at every potential first crossing take the upper mechanical parity prefix and make its next odd bit even. This maximizes the carry among *all* allowed words (not just the mechanical word's own cylinder). The exact running bound for all k≤N is computed by integer recurrence: initially p2=p3=1, J=B=0. For j=1..N put q2=2 p2; whenever p3<q2, test floor(B/(q2−p3)), then update B=3B+p2, p3=3p3, J=J+1. In all cases p2=q2. The maximum bounds every counterexample start x at a crossing through N.

|N|maximum floor|attaining first-crossing length|
|---:|---:|---:|
|30|108|27|
|100|867|65|
|300|4862|233|
|1000|72058|485|
|3000|420841|2593|
|10000|2403660|9971|
|20000|12483181|19457|
|30000|206178386|24727|
|50000|206178386|24727|
|100000|1044289613|75235|

At N=100,000 the maximum is 1,044,289,613. I independently checked *every* positive integer through this threshold with a residue-prefix compiler, not just the unique maximizing parity word. A live prefix stores (j,r,y,h,C) where r is its least nonnegative parity residue modulo 2^j and y=T^j(r) (the shortcut formula extends to r=0). All positive starts of that prefix are r+2^j u, and their images are y+3^h u. The two possible next representatives r and r+2^j have opposite image parities. If the next count first drops below ceil(lambda(j+1)), test only those starts in this class at most floor(C/(2^(j+1)−3^h)). Otherwise continue to depth 24; then directly iterate the still-live positive starts to their actual first coefficient crossing.

Exact receipt: 654,280 live-prefix visits, 81,119 disjoint failed-prefix leaves before depth 24, 286,581 live depth-24 leaves; 17,838,079 positive starts directly extended, 296,102,956 subsequent shortcut steps. All 1,044,289,613 starts covered; largest crossing among direct extensions 395; 142 large-value integer fallbacks; none unfinished. The **sole** mismatch is x=1 at k=2. Therefore independently, for every positive x>1, through the entire horizon N=100,000, the size barrier T^j(x)>=x and the count barrier J_j>=lambda j have precisely the same first failure time, including the case where neither fails. This is universal in the start, not just a finite initial-range verification. It does not show that any particular x must cross within N.

Reproducible exact reference (Python arbitrary integers; the executed fast implementation used exact safe-integer arithmetic and BigInt fallback):
```python
N=100000; K=24
p2=p3=1; B=J=M=0; ce=[0]
for j in range(1,N+1):
    q2=p2*2
    if p3<q2:
        M=max(M,B//(q2-p3)); B=3*B+p2; p3*=3; J+=1
    ce.append(J); p2=q2
assert M==1044289613
bad=[]; covered=0; extended=0
def visit(j,r,y,h,C):
    global covered,extended
    if j==K:
        for x in range(r or 2**j,M+1,2**j):
            z=y+3**h*((x-r)//2**j); a=h; k=j
            extended+=1; covered+=1
            while k<N:
                b=z%2; z=(3*z+1)//2 if b else z//2; a+=b; k+=1
                if a<ce[k]:
                    if z>=x:bad.append((x,k,z))
                    break
            else: raise AssertionError("unfinished")
        return
    q=2**j
    for add in (0,1):
        r1=r+add*q; y1=y+add*3**h; b=y1%2
        h1=h+b; C1=3*C+q if b else C
        z=(3*y1+1)//2 if b else y1//2
        if h1<ce[j+1]:
            first=r1 or 2*q
            upto=min(M,C1//(2*q-3**h1))
            for x in range(first,upto+1,2*q):
                bad.append((x,j+1,(3**h1*x+C1)//(2*q)))
            if first<=M:covered+=(M-first)//(2*q)+1
        else:visit(j+1,r1,z,h1,C1)
visit(0,0,0,0,0)
assert covered==M and extended==17838079 and bad==[(1,2,1)]
```

## Beyond the known first possible clock: a simple exact two-rung isolation

External premise: Rozier–Terracol, [Paradoxical behavior in Collatz sequences, Discrete Mathematics 349 (2026), article 115167](https://www.sciencedirect.com/science/article/pii/S0012365X26001913), Theorem 1.3 rules out paradoxical sequences with start in (4614, 2.8×10^19]. They allow later paradoxical sequences below 4614, so we rely on our above independent first-crossing check on those small starts (all have first coefficient time <=395). We do not reverify their large computational range. De Jesús's [81-run theorem](https://hexagonmath.org/2611.00459v3) already reports first possible crossing length 10,439,860,591. The following is an additional exclusion interval *after* that known boundary, conditional on just the published Rozier–Terracol numerical theorem.

Put p=6,586,818,670, q=10,439,860,591, P=65,470,613,321, Q=103,768,467,013. The two fractions obey
    p/q < lambda < P/Q,     Pq−pQ=1.
Thus any h/k<lambda with k<=22,500,000,000 must satisfy h/k<=p/q (since denominators of interior reduced fractions are >=q+Q). Equality is possible only at k=q or 2q in this range, with h=p or 2p. For all other k, pk−qh>=1, yielding the **strict** gap
    k ln2−h ln3 >= (ln3+k delta)/q,   delta=q ln2−p ln3 > 10^(-11).
The latter small positive bound follows from exact logarithm intervals (below).

We need the mechanical carry more sharply than h/3. Let alpha=log_2 3. From |306 alpha−485|<1/500, any 306 consecutive points {i alpha} on the circle are within 1/500 of a shifted equally spaced 306-point grid. For an interval, the grid count differs from its length fraction by <=1/306 and expanding or shrinking its endpoints by epsilon increases count fraction by at most 2 epsilon +1/306. In particular discrepancy is <=2/500+2/306. For the decreasing f(t)=2^(-t) on [0,1), integration via its level sets gives mean <= integral f + (max f−min f)*(2/500+2/306) <=1/(2 ln2)+1/500+1/306 <73/100. Divide the h terms of the envelope into full blocks of 306 plus remainder. Then
    C/3^h <= (73/300)h+102.
Thus, off the two exact clocks, the size of a counterexample must be at most
    [(73/300) h+102]q/(ln3+k delta)
    <= [(73/300)(64/100)k+102]q/(109/100+k/10^11).
Here lambda<0.64, ln3>1.09; the last rational function is increasing for k>=0. At k=22,500,000,000 its floor is 27,818,458,232,494,129,492 < 2.8×10^19, by exact cross multiplication. (Use exp(z)−1>=z for the positive log gap.) The published result rules out x>4614 and our independent small-start replay rules out the rest. Therefore any finite first-coefficient-crossing counterexample with k≤22.5 billion must have one of the **two literal clocks** (k,h)=(10,439,860,591,6,586,818,670) or exactly twice that pair. No claim either clock survives as a physical integer orbit, and no exclusion beyond this interval.

The inequalities used here can be verified without huge powers. For ln2 and ln3 use 150 terms of 2 sum z^(2j+1)/(2j+1), z=1/3 or 1/2. With fixed denominator 10^70, round each positive term down, then bound missing mass by 150 units plus the rational geometric tail 2z^301/[301(1−z²)]. Interval cross multiplication gives delta in (1.0123125320,1.0123125322)×10^-11, Q ln2−P ln3<−4.6122×10^-12, and 0<485−306 alpha<0.001475. It also gives ln2>0.69, ln3>1.09 and lambda<0.64. The Farey determinant is 1. This arithmetic rectangle uses a strict endpoint so no rounding near the resonance is hidden.

## Context

- [Sharp first-crossing carry envelope](https://github.com/eliottcassidy2000/math/blob/a495b1a3a73a98df038bbb111f88c73bb34bf7f3/research/euclid-crypto175-collatz-christoffel-first-crossing-carry.md) supplies the exact optimization; the present pass checks every possible small seed, instead of checking only the maximizing word.
- [Farey angles and mediants](https://github.com/eliottcassidy2000/math/blob/a495b1a3a73a98df038bbb111f88c73bb34bf7f3/05-knowledge/results/farey_mandelbrot_20261019_collatz_angles_and_cross_conjecture_dictionary.md) separates literal denominator order from topological labels; here the Farey interval gives a real arithmetic cutoff.
- [Periodic-tail mismatch hostile](https://github.com/eliottcassidy2000/math/blob/a495b1a3a73a98df038bbb111f88c73bb34bf7f3/05-knowledge/results/interleaved_repetition_barrier_20261019/image-guards/PERIODIC_TAIL_MISMATCH_HOSTILE.md) uses exact logarithm intervals and retains the one reset that differs, the same distinction between neighboring slopes and actual coefficient crossings.
- The peer's [optimal finite-block inverse lookahead](https://github.com/eliottcassidy2000/math/commit/911b8381ed2a99d4ae213234ba5813d5d205fdaf) retains actual forward-history entropy rather than an arbitrary infinite inverse choice. Here the residual targets are two prescribed (length,odd-count) pairs, not an iid parity model. A genuine control on the first-crossing carry for these two physical clocks, or a proof that no least seed realizes them, remains needed.
