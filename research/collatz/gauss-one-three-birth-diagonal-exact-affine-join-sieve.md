# Exact synchronous join sieve for the two-read birth diagonal

Following the [log-log physical cutoff](https://github.com/eliottcassidy2000/each-problem/commit/ec8d7872f26b11129857becbb9dcf2ca3c9a1392) and [factor-nine parity law](https://github.com/eliottcassidy2000/each-problem/commit/e8fea21510c7d505d9c6d0280f82da7423138581), here is a finite-cylinder certificate for the remaining adjacent pairs. On a 6-free q-ray the pair is M-1,3M-1 with M=q*3^d; M odd and >1.

Use shortcut T(x)=x/2 for even x and (3x+1)/2 for odd x. If M=3 mod4 the two starts already have equal T^2 values; the birth flip is impossible. For M=1 mod4 write M=1+4k. After two steps the pair is exactly (k,9k+2). This gives a simultaneous affine recursion that keeps both slopes and both intercepts; splitting k into two residue classes at every step gives a partition of all M=1 mod4. Equality of affine rows certifies actual meeting for **every positive integer in that residue class**, without finding a return or asserting convergence to 1.

The earliest additional uniform affine meeting is at shortcut time 8: M=185 mod256, with common value 27k+20 for M=185+256k. At time 9 the new classes M=121,237 mod512 have common values 81k+20,81k+38 respectively. Through time 20, amongst M=1 mod4:
* 16490 of the 131072 residue classes M=1 mod8 have a certified join;
* 13687 of the 131072 classes M=5 mod8 have one.
This removes 30177 additional residue classes modulo 2^20, 11.5116% of the original eligible class. It is an exact uniform-cylinder census, not a count of every possible meeting at an individual integer.

Since 9 generates the subgroup 1 mod8 in (Z/2^20)^*, the eligible d's (separated by 2) sweep exactly one of those two cosets in a q-ray. Each such full rotation has exactly the corresponding number of known harmless diagonals. In particular at least one harmless eligible diagonal appears in every 64 consecutive eligible diagonals, already by the time-9 certificate. At time 20 the largest cyclic distance between consecutive certified hits is 32 on class 1 and 64 on class 5 (sieve replay). The other parity is entirely harmless. Thus all rays have a periodic, physical sieve, not merely a bound on formal debt. It still leaves a positive fraction of candidate diagonals and does not prove the required q-shell estimate.

## Replay
```python
def step(a,b):
    return (3*a//2,(3*b+1)//2) if b%2 else (a//2,b//2)
rows=[(1,1,0,9,2)]  # M=1+4k, T^2 values k,9k+2
counts={}
for t in range(3,21):
    out=[]
    hits=[]
    for r,a,b,c,d in rows:
        for j in [0,1]:
            rr=r+(j<<(t-1))
            A,B=step(2*a,a*j+b)
            C,D=step(2*c,c*j+d)
            if (A,B)==(C,D): hits.append((rr,A,B))
            else: out.append((rr,A,B,C,D))
    rows=out
    if t<8: assert not hits
    if t==8: assert hits==[(185,27,20)]
    if t==9: assert sorted(hits)==[(121,81,20),(237,81,38)]
    if t in [9,12,16,20]:
        m=2**t
        bad={r for r,*_ in rows}
        counts[t]=[m//8-sum(r%8==i for r in bad) for i in [1,5]]
        if t==20:
            gaps=[]
            for i in [1,5]:
                a=i; seq=[]
                for j in range(m//8):
                    if a not in bad: seq.append(j)
                    a=9*a%m
                assert a==i
                gaps.append(max([v-u for u,v in zip(seq,seq[1:])]+[m//8+seq[0]-seq[-1]]))
            assert gaps==[32,64]
assert counts=={9:[3,1],12:[42,24],16:[874,659],20:[16490,13687]}
```
At each split the current affine input coefficient doubles before T is applied, so all parity decisions are valid throughout that child residue. Distinct residue classes partition the original bank. Previously equal rows stay equal, so discarding them cannot miss a later first join. An odd M>1 makes all original inputs positive. The cyclic generation claim follows from v2(9^(2^r)-1)=r+3 (elementary induction by squaring).

Three archive lenses: [physical first-hit joins](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/research/collatz-two-table-rails-no-triple-first-hit-and-arbitrarily-long-joins.md), [marked primitive width](https://github.com/eliottcassidy2000/math/blob/89bb1b598e59e5371f20614fb6ab222f2e5ee012/research/collatz-marked-gap-chain-exact-primitive-width.md), and [odd-table phase count](https://github.com/eliottcassidy2000/math/commit/ae5e4e1d23ad82cf01acc97774e15fffbddb2954). The peer [3:4 rail transport](https://github.com/eliottcassidy2000/each-problem/commit/318fcd75ac4888b39cde32004b6d1b1736a92ff7) similarly retains actual phase, but the 1:3 pair here is a different literal coalescence test.
