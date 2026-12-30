# Erdős 142: the two-block seam cannot gain three sites in six

Let R=r_3(n), with r_3(n) taken on [0,n). Then
**r_3(2n+6) <= 2R+2 for n >= 6.**
In addition, if n>=3 and an AP-free A in [0,2n+3) has more than 2R+1 sites, its seam is exactly
`{0,1,n,n+2,2n+1,2n+2}` on the nine sites `{in+j: 0<=i<=2, 0<=j<3}`.

## Two-interval cuts

For width s<=n, mark the three rows of s sites at 0,n,2n. For 0<=a<=b<=s, the disjoint n-intervals [a,n+a), [n+b,2n+b) omit precisely:
- row 0, offsets [0,a);
- row 1, offsets [a,b);
- row 2, offsets [b,s).

If |A|>=2R+t, every such cut must omit >=t occupied sites. A seam AP occurs whenever its three row numbers and its three offsets are both arithmetic progressions in the same ordering. Only these APs are required for the certificate.

## Width 3, gain 2

Each row must have exactly two occupied sites, or one hole. The holes' offsets u,v,w must be weakly decreasing: any strictly increasing ordered pair of holes from distinct rows belongs to a cut. The three vertical APs force the three holes to hit all three distinct columns. Thus (u,v,w)=(2,1,0). This pattern passes the seam constraints; the argument does not assert existence of a full extremizer with this seam.

## Width 6, gain 3

With only the interval cuts, the literal AP test leaves exactly the following two patterns, expressed as occupied offsets in successive rows:

    (014,025,125)
    (034,035,145)

Both fail the same disjoint pack: the n even sites beginning at 0 and the n odd sites beginning at 7. Its complement is the offsets 1,3,5 of row 0 and 0,2,4 of row 2. Each candidate occupies only two of these six sites. This gives the claimed upper bound, and the same upper bound for widths 3,4,5 by monotonicity.

## Exact replay

```python
s=6
sites=[(i,j) for i in range(3) for j in range(s)]
index={ij:k for k,ij in enumerate(sites)}
aps=[]
for k,(i,j) in enumerate(sites):
    for h in range(k+1,len(sites)):
        u,v=sites[h]
        w=index.get((2*u-i,2*v-j))
        if w is not None:
            aps.append((1<<k)|(1<<h)|(1<<w))
cuts=[sum(1<<(j+s*(0 if j<a else 1 if j<b else 2))
          for j in range(s)) for a in range(s+1) for b in range(a,s+1)]
assert len(aps)==36 and len(cuts)==28
survivors=[m for m in range(1<<(3*s))
           if all(m&p!=p for p in aps)
           and all((m&p).bit_count()>=3 for p in cuts)]
assert survivors==[sum(1<<k for k in ks) for ks in (
    (0,1,4,6,8,11,13,14,17),
    (0,3,4,6,9,11,13,16,17),
)]
parity=sum(1<<k for k in (1,3,5,12,14,16))
assert [(m&parity).bit_count() for m in survivors]==[2,2]
```

This is an upper bound for actual interval maxima, not a converse or an estimate for either signed arithmetic mean in the fixed-length dossier. The parity pack is necessary for this certificate: the two masks above meet the interval and seam-AP tests.
