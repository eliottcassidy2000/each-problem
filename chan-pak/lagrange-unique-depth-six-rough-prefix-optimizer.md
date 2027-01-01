# A unique 96-node rough subtree at depth six and a loss for retaining the optimal prefix

Use the [three first-port joins and fixed-order mixer](https://github.com/eliottcassidy2000/each-problem/commit/0698117259fdd6d3ec13265efb6b31082052fe16). Compare the [modulus-105 bound and depth-five certificate](https://github.com/eliottcassidy2000/each-problem/commit/93f73f0554e5b65d02043df787ccb16adfae9e4d). The register is $(H,K,E)$, with update
$$
(H,K,E)\mapsto(H+2^r K,\ 2^rH+2\cdot3^{r-1}K-E,\ K),\quad r=1,2,3.
$$
Continuation words are ordered by application. A rooted prefix-closed set of words is admissible if there is a primitive state modulo each odd prime at which **every** retained first coordinate is nonzero. The state can depend on the prime, not on the word. All physical coordinates stay odd. The unit test at the root permits the normalization $H=1$.

The exact optima below include the root and impose no requirement to keep all three children. The last column counts distinct optimal **named word sets**, not choices of modular witnesses.
 
|depth|maximum total|number|
|---:|---:|---:|
|3|22|1|
|4|36|5|
|5|60|5|
|6|96|1|

At depth four keeping the unique depth-three optimum forces a unique 35-node optimum. The depth-six winner has layer sizes $(1,3,7,9,16,23,37)$, so it sacrifices one node already at depth five. No levelwise greedy maximization can attain all these optima. In contrast all depth-five winners have 24 leaves at depth five. The depth-six optimizer uses $(K,E)=(0,2),(0,3),(0,4),(0,7),(4,2)$ at primes $3,5,7,11,13$. At these successive primes the largest possible sizes are $231,138,106,99,96$. Larger primes do not reduce the optimum but must be checked.

### Reproducible proof

Number the root 0 and children of $i$ by $3i+r$. At each prime compute the full prefix-survival masks for all $p^2$ starting states, intersect with each surviving prior mask, and discard strict subsets. A contained mask can never yield a new maximum, because every future intersection is monotone. If one new mask preserves an entire prior mask the remaining choices for that prior mask can be skipped. Pruning below a claimed lower bound is safe because the final witness actually attains it. For $p$ at least the current maximum, every remaining bank is admissible: the root is fixed and the other fewer than $p$ nonzero linear forms forbid at most $p$ points each in the affine plane $H=1$. Unimodularity rules out identically zero forms. Thus no omitted large prime can change even the number of winners.

The following Python is sufficient; it prints a complete attaining tuple for each call. At cutoff 96 two maximal candidates remain after 13 and 17; the later-prime checks matter for uniqueness.

```python
def bank(depth,p):
    def walk(v,i=0):
        x,y,z=v
        if x==0:return 0
        r=1<<i
        if 3*i+1<N:
            for a in (1,2,3):
                r|=walk(((x+2**a*y)%p,(2**a*x+2*3**(a-1)*y-z)%p,y),3*i+a)
        return r
    return {walk((1,k,e)):(k,e) for k in range(p) for e in range(p)}
def front(d,need,lo):
    global N
    N=(3**(d+1)-1)//2
    S={(1<<N)-1:[]}
    for p in range(3,N,2):
        if any(p%t==0 for t in range(3,p,2)):continue
        if p>=max(s.bit_count() for s in S):break
        B=bank(d,p)
        B={s:t for s,t in B.items() if s&need==need and s.bit_count()>=lo}
        L={}
        for s,cert in S.items():
            for b,t in B.items():
                k=s&b
                if k.bit_count()>=lo:L[k]=cert+[(p,t)]
                if k==s:break
        S={}
        for k in sorted(L,key=int.bit_count,reverse=True):
            if not any((s&k)==k for s in S):S[k]=L[k]
        if not S:return None
        if p<=17:print(p,len(S),max(k.bit_count() for k in S))
    m=max(s.bit_count() for s in S)
    win=[s for s in S if s.bit_count()==m]
    print('OPT',d,m,len(win), S[win[0]])
    return win
s=front(3,1,22)[0]
front(4,1,35)
front(4,s,34)
front(5,1,57)
w=front(6,1,96)[0]
assert [((w>>((3**r-1)//2))&((1<<3**r)-1)).bit_count() for r in range(7)]==[1,3,7,9,16,23,37]
```

For the 96-node bank the local union of forbidden planes has probability at most $96/p$ on the primitive triple law and strictly less than one at every prime by the certificate. Apply the [interval lower sieve](https://github.com/eliottcassidy2000/each-problem/commit/988c2c0c80ac9dc4d58a6d2adbf69e837a8347bf) with 96 replacing four: the finitely many primes below 193 have positive joint survival and the remaining reciprocal-prime sum per block is bounded. This gives $\gg n^{-96}$ starting words **as a proportion** at each sufficiently large exact cost $n$ whose 96 counts all avoid primes up to $\exp(\epsilon n)$ for some fixed $\epsilon>0$. The single-integer bound in that proof gives exponentially many distinct root counts. This is not a simultaneous primality result; allowing the removal of fixed local divisors changes the optimization problem.
