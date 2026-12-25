# Transfer 396 / Codex S79: dense sector rigidity closes the multiple-far boundary
Chronological final-index4107; source [Codex q6 scout](https://github.com/eliottcassidy2000/math/commit/86d8bf479cb7f98affe050ea708f6604e3ce5238), renumbered HYP-2822 and [single-far seam](https://github.com/eliottcassidy2000/math/commit/210e559701f87c2b8a48c1e1e352c53e186b794a). Source text says June22 S79; frozen source index carries July18. The archive measured q6 ratios for B⊂[0,14] with 8–10 nonzero speeds, credited HYP-2820 with the single-far endpoint-period argument, and left the adjacent two-far boundary open. The following all-h result closes the dense multiple-far near-boundary atom, not gK8 or unrestricted LRC.

## Theorem
For integers h>=3 and positive B⊂[1,2h], |B|>=h+1, b=max B,
Q_h(B)={x∈[0,1): frac(ex)∈[0,1/h) for all e∈B}=[0,1/(hb)).
Proof: B contains consecutive e,e+1, so x∈[0,1/h) or (1−1/h,1). For 0<=x<1/(2h) no e wraps, so the initial interval is exact. For 1/(2h)<=x<1/h at most one positive e has e x<1/h and at most two have 1<=e x<1+1/h (half-open e-interval length <=2); no second wrap. At most three hits, <=h. In the negative branch put y=1−x. Hits require e y∈(1−1/h,1] or (2−1/h,2]. If y<1/(2h), the second band absent and any hit forces y>(1−1/h)/(2h); first band e-length <2h/(h−1)<=3. If 1/(2h)<=y<1/h, two e-bands of length <=2 yield at most four hits, <=h for h>=4. For h=3, if y<=5/18, the second band has no hit; if 5/18<y<1/3 only e=3,6 can hit the respective bands because 2y<2/3, 4y>1, and 5y<5/3. Thus at most h outside the initial band. This proves the exact claim. Sharp threshold h: B={2,4,...,2h} hits around x=1/2. h=2 excluded: B={1,3,4}, x=1/3.

## All far counts
For f>b, write y=f/(hb)=N+r, N=floor y,0<=r<1. Directly integrate over the base interval to get
 |Q_h(B∪{f})|/|Q_h(B)| = (N/h+min(r,1/h))/y.
For b<f<hb the answer b/f is exact. If f>=hb, on each period the maximum occurs at r=1/h and is (N+1)/(hN+1), decreasing in N. Remote ratio <=2/(h+1), attained f=(h+1)b. For ANY nonempty F of distinct added speeds >b, let f*=max F. If f*<hb none wraps on the initial interval and Q_h(B∪F)=[0,1/(h f*)), ratio exactly b/f*, independent of all other far coordinates and gaps. If f*>=hb, compare with the largest speed alone, giving ratio <=2/(h+1).

For h=7, B⊂[1,14] with >=8 positive elements, F⊂{15,16,...}, |F|=r: ratio <=max(14/(14+r),1/4). For r<=42 this is sharp by b=14 and consecutive F starting at 15. In particular r=1:14/15, r=2:7/8 (no restriction on the pair gap!), and r=3:14/17. All sets with f*<7b have an exact boundary ratio regardless of r. For r>42 no sharp upper is asserted. For b14, q6=1/98 and after f15,16,21 it is 1/105,1/112,1/147. This makes the Mersenne 7×15=105 echo concrete but the quantizer and sector are different objects. The first remote single-far maximum 1/4 at f=8b is a rigorous boundary effect, not a 1/7 equidistribution slogan.

## Replay
Exact rational sector endpoint sweep across all 2h speeds, h=2..80, found maximal noninitial hit count h for all h>=3; h2 gave3. At h7 the whole open event deck has 151 cells, no outside cell has8 hits. This replaces a large bounded-base scan for the dense q6 atom. Reproduction:
```python
from fractions import Fraction
for h in range(2,81):
    E={}
    for e in range(1,2*h+1):
        for k in range(e):
            E.setdefault(Fraction(k,e),[]).append((e,1))
            E.setdefault(Fraction(h*k+1,h*e),[]).append((e,-1))
    hot=set(); mx=0
    for x in sorted(E):
        for e,s in E[x]:
            if s==1:hot.add(e)
            else:hot.remove(e)
        if hot and x*h*max(hot)>=1:mx=max(mx,len(hot))
    assert mx==(3 if h==2 else h)
```
The theorem itself proves all h; full gK8 requires q0,q3, not this atom alone. Sparse bases <=h and exact remote multi-speed ratios remain separate. Related [signed comb-load restricted proof](https://github.com/eliottcassidy2000/each-problem/commit/d0ea735569697e66e5bb253660e5b4ffaaadbe99) retains all named safe intervals; here dense mask is one interval. [Centered phase deck](https://github.com/eliottcassidy2000/each-problem/commit/fb9d5b692b3271a619fa2b966a485726ac3efe7a) retains gcd/parity, and [Mersenne cascade](https://github.com/eliottcassidy2000/each-problem/commit/a8c030759bfece0078f448742dc231c4ce24c57f) gives the independent 7,15,1/8 numerical echo. Next index4108 Codex S80.
