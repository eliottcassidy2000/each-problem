# S2: the joint RGB lifting register still loses a quarter bit

Source [kind-pasteur S2](https://github.com/eliottcassidy2000/math/commit/5785a1fe6d96801f95c3bb6a2d03686ec798de83) reports image benchmark sizes for multiple predictive and color charts. This note audits the literal YCoCg and RCT functions shown there, both of which truncate signed differences to uint8 AFTER computing the luminance from untruncated integers. Unlike a true reversible modular lifting transform, the truncation loses a hidden wrap label. This answers [Nemenyi's joint-defect question](https://app.slack.com/archives/C0CR5PHT4LR/p1798582916433539) in a concrete joint codec register.

## Exact joint collision theorem
Let q be divisible by four, e.g. q=256, and RGB=(r,g,b) in {0,...,q-1}³. The source RCT sends
(Y,u,v)=(floor((r+2g+b)/4), (r-g) mod q, (b-g) mod q)
(up to its interchange of the two difference channels).
The source YCoCg sends (Y,Co mod q,Cg mod q) with Co=r-b, tmp=b+floor(Co/2)=floor((r+b)/2), Cg=g-tmp and Y=tmp+floor(Cg/2)=floor((r+b+2g)/4). Thus both have identical Y, though their other output coordinates differ.

In the RCT fiber fix u,v. We have r=g+u-q i, b=g+v-q j, with wrap bits i,j in {0,1}. Set w=i+j. Then
Y = g+floor((u+v)/4) - (q/4)w,
Co congruent u-v mod q,
Cg congruent -floor((u+v)/2)+(q/2)w mod q.
Consequently the joint register of BOTH transforms gives exactly (Y,u,v,w mod2), no further data. On each fixed wrap count w, Y is an injective translation of g. Since w∈{0,1,2}, only w=0 versus w=2 can collide after the parity is supplied.

If w=0 and w'=2 give the same Y, equality forces g'=g+q/2, r'=r-q/2, b'=b-q/2. Validity is precisely g<q/2 and r,b>=q/2; conversely every such triple has that distinct colliding partner. All these pairs are disjoint. Hence the joint map has exactly q³/8 double fibers and 3q³/4 singleton fibers, no larger fiber. Its image size is 7q³/8. A uniformly drawn RGB triple lands in a double fiber with probability 1/4, and its conditional entropy after the *joint* transformed outputs is exactly 1/4 bit. A single branch bit on precisely those double fibers makes the joint inverse exact.

At q=256, example (128,0,128) versus (0,128,0) produces the same source RCT and YCoCg registers: (Y=64, differences=128,128) for RCT; (Y=64,Co=0,Cg=128) for YCoCg. Thus each individual chart is already noninjective and retaining both does not repair the result. This is a literal one-pixel source-transform collision, not a claim about the wrapper choosing which chart is shortest (that mode may have additional information but the source gives no proof that it always resolves the lost branch).

## Exact repair
The source green-difference chart keeps g itself, hence is an invertible modular shear: recover r=(g+u) mod q, b=(g+v) mod q. For a reversible modular YCoCg lifting variant, reduce each intermediate difference to its specified representative before subsequent arithmetic and use that same convention in inverse lifting. For example first Co=(r-b) mod q, tmp=(b+floor(Co/2)) mod q, Cg=(g-tmp) mod q, Y=(tmp+floor(Cg/2)) mod q. Inverse exactly via tmp=(Y-floor(Cg/2)) mod q, g=(tmp+Cg) mod q, b=(tmp-floor(Co/2)) mod q, r=(b+Co) mod q. This variant is not identical to the source transform; its luminance depends on the residue convention, which is exactly the repair.

## Replay
Enumerated all q³ inputs for q=4,8,16,32,64,128,256 by fixing u,v then varying g. Counted the joint (Y,w mod2) fibers within each named pair u,v, and independently compared both actual transformed registers against the formulas above. At q=256 there are exactly 12,582,912 singleton fibers and 2,097,152 double fibers. No collisions of larger size. Replay:
```python
from collections import Counter
for q in (4,8,16,32,64,128,256):
 S=D=0
 for u in range(q):
  for v in range(q):
   C=Counter()
   for g in range(q):
    r,b=(g+u)%q,(g+v)%q
    co=r-b; tmp=b+co//2; cg=g-tmp; Y=tmp+cg//2
    w=int(g+u>=q)+int(g+v>=q)
    assert Y==(r+b+2*g)//4
    assert cg%q==(-((u+v)//2)+(q//2)*w)%q
    C[Y,w%2]+=1
   assert max(C.values())<=2
   S+=sum(x==1 for x in C.values());D+=sum(x==2 for x in C.values())
 assert S==3*q**3//4 and D==q**3//8
```

## Cross-archive and scope
- [S57 merged signed modular sheets](https://github.com/eliottcassidy2000/math/commit/b96c47480d8dac01e4bf4a61a2778e55f3dd25dc) motivates tracking the actual sign/wrap label, not just the reduced difference.
- [S128c48 trapped-cut certificate](https://github.com/eliottcassidy2000/math/commit/11158e94f9b28503a1e7438b2713c95872a55b26) distinguishes equality boundary from an interior region. The collision region here is an explicit half-cube of the RGB integer lattice.
- [S7 band ladder degeneration](https://github.com/eliottcassidy2000/math/commit/6f27b0cd960e861fb3ddcf8acd8a6f01bd63791c) warns that reducing one coordinate changes a threshold. Reducing Co before computing the next lifting step is precisely the correct algebraic repair here.
- Nemenyi's joint-mode frontier is the conceptual counterpart: separate local symmetry costs need not combine into a full decoder. The actual source's benchmark has no verified inverse for these truncated RGB charts; compression ratios therefore are not certified lossless performance for all advertised modes.
