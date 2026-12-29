# The sharp used span is five for two returns and a single-cycle fingerprint

The [general endpoint charge](https://github.com/eliottcassidy2000/each-problem/commit/a801ae6860ab1b53ad8d5b7c1da99a1adafbdeee) bounds the span of a used return by six when there are two returns and max fingerprint degree two. For a **single** cycle plus isolates, the exact sharp bound is five.

To use u→v of span six, the five strictly interior labels charge five distinct chords to its two endpoints. The capacity is four. Hence the other return must cancel one assigned chord, so it is unused, shares an endpoint, and ends at a strictly interior label (in whichever orientation the total order requires). No descent crosses a numerical cut outside [v,u]. Thus every label outside that interval is an unchanged singleton in physical order and contributes no fingerprint edge. Inside, normalize v=0,u=6. The spine consists of two increasing blocks separated by 6→0. There are only ten possible other returns and 32 interior partitions for each. The exact table below has eight max-degree-two witnesses, all disconnected. This is exhaustive at arbitrary ambient order, not a bound on n.

Span five is attained already at n=6: returns 5→0 and 4→1, spine (1,3,5,0,2,4). Its fingerprint is a six-cycle, with the other return unused.

~~~python
def graph(n, returns, p):
    def arc(a,b): return (a<b) != ((max(a,b),min(a,b)) in returns)
    if not all(arc(a,b) for a,b in zip(p,p[1:])): return None
    A=[set() for _ in p]
    def flip(i,j): A[i]^={j}; A[j]^={i}
    for i in range(n):
        for j in range(i+2,n):
            if not arc(p[i],p[j]):
                flip(i,j)
                for k in range(i,j): flip(k,k+1)
    return A
def cycle(A):
    active={i for i,a in enumerate(A) if a}
    if not active or any(len(a) not in (0,2) for a in A): return False
    seen={min(active)}
    while True:
        nxt=seen.union(*(A[i] for i in seen))
        if nxt==seen: return seen==active
        seen=nxt
hist=[]
for other in [(i,0) for i in range(1,6)]+[(6,i) for i in range(1,6)]:
    a=b=c=0
    for mask in range(32):
        L=[i for i in range(1,6) if mask>>(i-1)&1]
        R=[i for i in range(1,6) if i not in L]
        A=graph(7,{(6,0),other},L+[6,0]+R)
        if A is None: continue
        a+=1
        b+=all(len(x)<=2 for x in A)
        c+=cycle(A)
    hist.append((a,b,c))
assert hist==[(16,1,0),(24,1,0),(28,1,0),(30,0,0),(31,1,0),
              (31,1,0),(30,0,0),(28,1,0),(24,1,0),(16,1,0)]
assert cycle(graph(6,{(5,0),(4,1)},[1,3,5,0,2,4]))
~~~

If both return spans are at least six, no return can be used by a single-cycle witness. The cited natural-spine classification therefore applies already at span six: a single cycle occurs precisely when the return intervals overlap in at least one spine edge, and its length is two plus the cardinality of their symmetric difference. Span six remains possible for a disconnected degree-two fingerprint.
