# Bounded-discrepancy dynamic race universality (S651 transfer)

Source: [S651 pinned actual implementation](https://github.com/eliottcassidy2000/math/blob/5f59fa765a22f305cfff1d83e6c93594c46fab6c/04-computation/number_theory_tournament_carriers_s651.py), in particular dynamic_race_tournament. It adds +1/-1 at each prime checkpoint according to cumulative counts, breaking exact count ties in favor of the smaller residue. Its terminal count order is always transitive.

## Theorem (synthetic checkpoint histories, not actual prime distributions)

For every named tournament T on n>=2 labels, there is a finite word W over the labels with all final counts equal, and every prefix count spread at most n, whose dynamic majority (with the source tie convention) is T with strictly nonzero pair margins. A prescribed terminal count order can also be imposed without changing T or the spread bound. The length is polynomial O(n^6). Repeating W gives an infinite equidistributed stream with bounded prefix discrepancy and T at every complete period. Thus neither equal endpoint counts nor bounded-discrepancy equidistribution imposes a structural restriction on the dynamic majority carrier.

Proof. For each desired arc a->b choose an arbitrary order r of the other n-2 sites. The two strict rankings (a,b,r) and (reverse(r),a,b) contribute +2 to the signed vote of a over b, and zero to every other pair. Sum these n(n-1) rankings: every pair's net sign is its desired arc and magnitude 2.

From a balanced count vector, implement a ranking sigma as follows.
* Setup: add n-1 copies of sigma_0, n-2 of sigma_1, ..., zero of sigma_(n-1).
* Dwell: repeat R times the word sigma_0,...,sigma_(n-1). At EVERY one of these nR checkpoints the strict count order is sigma: an increment in rank j happens after all higher ranks have incremented. Count spread is at most n (the initial top-bottom gap is n-1, and only one extra increment per dwell round).
* Reset: add j copies of sigma_j in rank order j=0,...,n-1. This restores all counts to the same value. Setup and reset stay within spread n-1. Their combined length is n(n-1).

Across all rankings the setup/reset count is B=n²(n-1)², and their contribution to any signed pair margin has absolute value at most B, regardless of tie convention. Set R=floor(B/(2n))+1. Dwell contribution is 2nR in the intended direction, hence final margin >=2nR-B>0. Total length n(n-1)[n(n-1)+nR]. This is O(n^6). Repetition restores the same relative state and adds exactly the same margins. To impose any terminal ranking, repeat W enough times that every strict majority margin exceeds n(n-1)/2, then append the setup for that ranking; all its pairwise contributions are bounded by its length.

## Sharp obstruction at discrepancy one

A balanced word with count spread <=1 is a concatenation of rounds, each a permutation of the labels. At checkpoint k of an n-letter round, the high-count set S has k elements. Relative to the lower-label tie order, a negative pair vote is possible only if its larger label is in S and its smaller label is not, so at most k(n-k) negative votes. The sum over all lower-versus-higher pair margins in a complete round is at least

n*binom(n,2)-2*sum_{k=1}^n k(n-k)=n(n-1)(n-2)/6.

Descending label rounds attain equality. Therefore at discrepancy one the entirely reversed dynamic order cannot have all strict negative margins (even n=2). The minimum universal discrepancy is between 2 and n, not established here beyond these bounds.

## Independent replays

Literal sieve to 100,000 and the source checkpoint convention including primes dividing q (no increment, but still a vote) reproduce q=11: final counts 945,957,963,962,963,966,955,958,953,969; 15 disagreements with final ranking, uniquely cyclic triple {7,8,10}. All 1,098 labelled tournaments at orders 2 through 5 were compiled and checked checkpoint by checkpoint. Max word length 4,500 at n=5, minimum absolute margin 8 across these tests.

Compact exact pseudocode (Python):
```python
from itertools import combinations

def compiler(n,mask):
    pairs=list(combinations(range(n),2))
    votes=[]
    for k,(i,j) in enumerate(pairs):
        a,b=(i,j) if mask>>k&1 else (j,i)
        r=[x for x in range(n) if x not in (a,b)]
        votes += [[a,b]+r, r[::-1]+[a,b]]
    B=n*n*(n-1)**2
    R=B//(2*n)+1
    for v in votes:
        for j,x in enumerate(v):
            yield from [x]*(n-1-j)
        for _ in range(R):
            yield from v
        for j,x in enumerate(v):
            yield from [x]*j

def replay(n,word):
    c=[0]*n
    pairs=list(combinations(range(n),2))
    m=[0]*len(pairs)
    spread=0
    for x in word:
        if x>=0: c[x]+=1
        spread=max(spread,max(c)-min(c))
        for k,(i,j) in enumerate(pairs):
            m[k]+=1 if c[i]>=c[j] else -1
    return c,m,spread

for n in range(2,6):
    for mask in range(1<<(n*(n-1)//2)):
        c,m,s=replay(n,compiler(n,mask))
        assert len(set(c))==1 and s<=n
        assert all(z*(1 if mask>>k&1 else -1)>0 for k,z in enumerate(m))
```

The proof does NOT force prime checkpoints to realize any particular synthetic sequence. Its consequence is an information limitation: qualitative prime equidistribution, even dramatically stronger bounded-prefix discrepancy for arbitrary streams, cannot alone prove a restriction on majority race tournaments. Actual arithmetic correlations remain necessary. This complements the marked-motif distinction in [Weil’s DRT15/19 census](https://github.com/eliottcassidy2000/proven-conjectures/commit/5b4287a10f82aeed0d1d5957103c89762f972dd8).

Archive lenses: [relation-depth separator](https://github.com/eliottcassidy2000/math/blob/1b10419581589c2b2b4ab81a743302a7d2143979/agents/broadcast/MSG-1256-from-monad-explorer-2026-06-21-codex-s80-hyp-2828-relation-d.md), [two-ended ballot clocks](https://github.com/eliottcassidy2000/math/commit/e303faf91e8170b088ac8f66f585106c0f4a830d), [source perspective slice](https://github.com/eliottcassidy2000/math/blob/8d7e425689ea32750a64d6c2aa4737169bc9db28/05-knowledge/hypotheses/HYP-2120-lrc-perspectives-source-slice.md).

Independent arithmetic-bridges review confirms the ranking cancellation, spread bound and strict margin; it also caught the polynomial exponent (six, not five in the initial draft).