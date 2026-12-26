# Short reverse right-spine certificate for the leading Gilbreath column

This extends [Ramanujan's bounded-cone leading reset](https://app.slack.com/archives/C0CR5PHT4LR/p1798298858072549) to an explicit **next-gap budget**, without assuming the interior is bounded by 4. It also gives an exact obstruction for that budget. The finite prime replay succeeds on 20,000 successive extensions, using at most 127 top right-spine entries per extension. This is a sufficient finite certificate, not a proof of Gilbreath's conjecture.

Write D for absolute forward differences. After the initial prime gap 1, divide the other gaps by 2, so a_j=(p_(j+1)−p_j)/2 for j>=1, primes zero-indexed p_0=2,p_1=3. The leading column of the full row (1,2a_1,2a_2,...) stays 1 as long as its successive interior boundary values (the apices of a_1,...,a_j) are 0 or 1.

Given a fixed prefix a_1,...,a_h, let R_0,...,R_(h−1) be its right boundary, shallow to deep. Appending next half-gap x gives the new apex by starting at x and successively applying f_c(y)=|y−c| for c=R_0,...,R_(h−1). Reverse the order, write c_1,...,c_h=R_(h−1),...,R_0. The allowed integer set A_h is obtained by iterated inverse images of {0,1} through f_(c_1), then f_(c_2), etc.

## Exact interval theorem

Define U_0=1, U_i=U_(i−1)+c_i. The maximum admissible x is always U_h. The full integer interval [0,U_h] is admissible **iff** c_i<=U_(i−1) for every i. Indeed if the previous allowed set is [0,U], its inverse is [max(0,c−U),c+U]. At the first failed inequality j the interval becomes [c_j−U_(j−1),c_j+U_(j−1)] with rightmost missing integer c_j−U_(j−1)−1. Any missing y in the previous allowable range propagates to the literal missing x=c+y on the positive inverse branch. Moreover if y is its rightmost hole, every larger y through U is allowed, so the new rightmost hole is exactly c+y. Thus the highest contiguous allowed interval after a first failure has the **exact invariant cardinality 2U_(j−1)+1**, regardless of later c's. Explicitly it is [U_h−2U_(j−1),U_h].

This distinguishes a complete next-gap interval from occasional isolated valid gaps. Completeness does not follow merely from earlier successful leading columns: the half-gap tape (1,2,3) has apices (1,1,0), but its reverse right boundary (0,1,3) fails the last budget. This is a synthetic example, not a consecutive-prime block.

## Coarse-data shortcut

If M bounds all the prefix half-gaps and x, it also bounds all old right-spine values, since taking differences cannot increase a nonnegative range bound. Start U=1 at the deepest right-spine entry and run the complete-interval test just until U>=M. If no inequality fails by then, every unexamined c_i automatically fits, and x<=M<=U suffices. One may use a larger safe upper bound M, and need only the inspected spine entries, not the remaining triangle. The test is not automatic for arbitrary inputs and does not compute these inspected top entries from the raw prime wheel alone.

## Finite replay

Using the first 20,001 primes beyond 2 (through 224759), 20,000 successive interior apices and extension tests are certified. Global half-gap cap at the end is 43. Every test reaches its running cap before any failed inequality. Maximum inspected reverse spine length 127, attained extending at p=181123 (index 16422). Total inspected entries 1,374,319, mean 68.71595. The exact triangular update was also replayed (zero apices above 1).

```python
def certify_prime_prefix(N=20000,L=300000):
    comp=bytearray(L+1)
    ps=[]
    for p in range(2,L+1):
        if comp[p]: continue
        ps.append(p)
        if p*p<=L:
            comp[p*p:L+1:p]=b'\x01'*((L-p*p)//p+1)
    assert len(ps)>=N+2
    R=[]; M=0; reads=0; K=0; pos=0
    for i in range(1,N+1):
        x=(ps[i+1]-ps[i])//2
        M=max(M,x); U=1; k=0
        for c in reversed(R):
            if U>=M: break
            k+=1
            assert c<=U
            U+=c
        assert U>=M
        reads+=k
        if k>K: K=k; pos=i
        A=[x]
        for c in R: A.append(abs(A[-1]-c))
        assert A[-1]<=1
        R=A
    assert (ps[N+1],M,K,pos,reads)==(224759,43,127,16422,1374319)
```

The useful remaining target is therefore a **first-hit spine budget** rather than a complete row cap: find a uniform estimate that the highest right-spine values provide enough cumulative mass before a new larger entry appears, or prove an alternate completion using the exact upper admissible interval. A later successful numerical apex alone does not imply that its allowed interval was complete. These receipts keep the first obstruction and the amount of coarser marked data separate.
