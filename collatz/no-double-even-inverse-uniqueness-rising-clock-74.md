# No-00 inverse uniqueness and multiplier-rising collision exclusion through 74

Euler's [seven-step cooling collision](https://app.slack.com/archives/C0CR5PHT4LR/p1798498883627189) shows that the two-word rising macro code cannot be extended blindly to all no-111 words. Two exact restrictions on a fresh join are:

**No consecutive evens.** For any positive odd-start path with no 00, every endpoint after at least one step has residue 2 mod3 if its last step is odd, and 1 mod3 if its last step is even. The latter follows because the preceding step must be odd and division by 2 switches the two nonzero residues. The former is immediate from (3x+1)/2. Consequently two such paths of the same length with equal target must have equal last parity, and reversing that step (on its own branch) gives equal predecessors. Iterate to the start: both seeds and all parity bits are identical. This does not require equal odd counts or a no-111 hypothesis. The inverse decoder chooses branch by the target residue, then replays the odd-start/no-00 conditions. More generally every fresh join between odd-start paths has one odd incoming branch and one even branch (each branch individually injective), hence the even arm must have a positive even-length terminal zero-run: starting with the last earlier odd output, every halving flips mod3, while the odd arm ends mod3=2. This places the obstruction at a literal 00 boundary.

**Multiplier-rising no-111 search.** Impose for every nonempty prefix length j the strict condition 3^k>2^j, where k is its odd count. This guarantees all positive physical seed realizations stay strictly above the start, since all affine intercepts are nonnegative. It is a restriction to the uniformly rising language, not a characterization of every rising finite positive path. At each length <=74, all such no-111 words have distinct pairs (k,c mod 3^k), where endpoint=(3^k x+c)/2^j. Thus no two different words of this language at the same clock and same odd count can lead to an equal integer endpoint, for ANY starting integer seeds. At length 74 there are 697011 words, and the sum of populations through depth 74 is 3507455. No finite seed bound was used.

Exact reproducible pseudocode (Python integers; no external libraries):
states=[(0,0,1,0)]  # k,c,p3,odd_run
for n in range(1,75):
    out=[]; seen=set()
    for k,c,p3,run in states:
        for b in (0,1):
            if b and run==2: continue
            pp=p3*(3 if b else 1)
            if pp <= (1<<n): continue
            kk=k+b; cc=3*c+(1<<(n-1)) if b else c
            key=(kk,cc%pp)
            assert key not in seen, (n,key)
            seen.add(key)
            out.append((kk,cc,pp,run+1 if b else 0))
    states=out
This visits every admissible word exactly once: the recurrence appends one parity letter and discards precisely a forbidden run or prefix multiplier. Both the original states and child keys were checked independently within each level with arbitrary-precision integers. For example populations n=57..74 are
20636,24576,25539,40425,45492,46637,67735,74130,75477,104317,112262,217945,256300,266039,419816,469725,481525,697011.

This extends the [two-macro ternary code](https://github.com/eliottcassidy2000/each-problem/commit/7a95ea445af29a6ab6271f5e0bbed996b6be412e) beyond concatenations of two macros, but only finitely for the no-111 multiplier-rising language with 00 allowed. Paths of different odd counts and physically rising paths whose multiplier briefly dips below one remain outside that finite claim. No proof of global Collatz descent follows.