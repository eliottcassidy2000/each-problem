# S5972 — Sharper power saving for the one-apex two-count selector

**Status:** rigorous upper bound for the restricted architecture, not general Chan–Pak. Rotation pass 37, base 1270, [source](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/six_reset_profile_progressions_20261116/README.md), section 4. We tighten its exponent 9/10 to 13/16.

Let a strong one-apex word of spine length m>=2 be w=(1,*,...,*,0). The archived two-colour path count is v(w)=2^(m+1)+sum_(i<j,w_i=1,w_j=0) 2^(m-(j-i))(3^(j-i-1)+1). Thus v>=2*3^(m-2). Let A(theta)=sum_w v(w)^(-theta), where the sum includes all addresses, not just isomorphism classes.

**Theorem.** A(13/16)<1. Consequently the number of distinct integer targets <=X in the source architecture, arbitrary ordered concatenations of one-apex strong components, arbitrary singleton padding folded into dyadic height and fixed finite affine reader bank with its positive uniform lower bound, is O(X^(13/16)). In particular its density is zero. This improves the previous O(X^(.9)) count without introducing a word-length cap.

Proof: enumerate all 2^(m-2) words for m=2..18. For each v set D=10^9 and use the least integer c>=0 satisfying c^16*v^13>=D^16. It is a rational certified upper bound c/D on v^(-13/16). The sums of c for each m in order are
```
132789960 119700412 105681739 91732848 78587565
66642740 56059590 46856354 38967344 32280328
26661298 21971356 18077065 14856160 12201149 10019992 8236199
```
Total 881322099 over 131071 addresses. For m>=19, use 2^(-13/16)<570/1000, 3^(-13/16)<410/1000 (both by 16th powers). Then the total omitted tail is bounded by
2^17*(570/1000)*(410/1000)^17/(1-820/1000)<109/1000.
So A<.990322099<1. The Dirichlet sum over ordered words is <=1/(1-A), and arbitrary dyadic heights contribute another convergent geometric factor. Every target at most X contributes weight at least a constant times X^(-13/16) in this sum, which proves the count bound.

Exact replay (Python integer arithmetic; floating estimate is merely a starting value, every rounding independently certified):
```python
D=10**9
Q=D**16
s=0
for m in range(2,19):
    row=0
    for x in range(2**(m-2)):
        w=[1]+[(x>>j)&1 for j in range(m-2)]+[0]
        v=2**(m+1)+sum(2**(m-j+i)*(3**(j-i-1)+1)
                       for i in range(m) for j in range(i+1,m)
                       if w[i] and not w[j])
        W=v**13
        c=int(D*v**(-13/16))+1
        while c**16*W<Q: c+=1
        while c>0 and (c-1)**16*W>=Q: c-=1
        row+=c
    print(m,row)
    s+=row
assert s==881322099
assert 570**16*2**13>1000**16
assert 410**16*3**13>1000**16
assert 2**17*570*410**17*1000*1000 < 109*1000**18*180
assert s+109*10**6<D
```

Connections: source's 63 primitive-prime exception has a nonprimitive 9-clock; its quadratic half-turn multiplier forces prime 43 for the fixed three-cycle; the Paley7 count 189=3*63 and exact same-(g,E,O) quintuple windows are separate structures. Peer [Erdos S56](https://github.com/eliottcassidy2000/each-problem/commit/81385d5ad87cbd2761433ab17278b2d5a4eb8f60) prices an exact primorial first emergence, whereas here the physical atom sum bounds possible output density. The two-triangle witness at 821861 from the source remains beyond the one-apex family. Next target: count richer blocks while retaining enough actual endpoint data; no universal impossibility or solution follows.
