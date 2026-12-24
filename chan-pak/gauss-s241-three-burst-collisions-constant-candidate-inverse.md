# S241 extension: three-burst collisions and a constant-candidate binary inverse

Status: proved all orders for the indicated three-burst physical family; first exact collision checked on a complete finite band. Source [THM-5105](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/01-canon/theorems/THM-5105-two-burst-shifted-product-inverse-and-exact-dyadic-coverage.md) gives a unique binary inverse and exact thinness for two O-bursts. We show that a third O-burst genuinely breaks injectivity, while preserving a fast exact inverse with at most four outputs. [S234](https://github.com/eliottcassidy2000/each-problem/commit/bb6a8711ea764867ae5adc1f68098dff7a351c7a) supplies the physical one-apex path-count identity.

Consider the directed chain with the single apex orientation word 1^a 0 1^b 0 1^c 0, a>=2,b,c>=1. The initial 1 includes the rooted-edge seed from THM-5105. These tournaments are strong (the apex beats the first site, the last site beats the apex; the chain connects every site), of order a+b+c+4.

Set L=a+b+c. Write A=2^a,B=2^b,C=2^c. The one-apex prefix count is H=1+sum over zero positions of (binary prefix + preceding bit); the preceding bit is 1 at each of the three zero sites. Thus

 H=1+A+(2A-1)B+(2(2A-1)B-1)C
  =1+2^(L+2)+R,
 R=2^(a+b+1)-2^(b+c+1)+2^a-2^b-2^c.          (1)

Every counted value has its actual strong tournament.

## 1. Infinite collision family, first collision

For every integer t>=2, the two triples
  (t,6t+5,t), (2t+1,2t+1,4t+3)
have equal L=8t+5 and equal H=1+128·2^(8t)-32·2^(6t). Indeed let u=2^t. On the first triple A=C=u, B=32u^6; in (1) the two opposing high terms cancel and R=-B. On the second A=B=2u²,C=8u⁴; in (1) the positive 2^(a+b+1) term equals C, and A=B cancel, leaving R=-2BC=-32u^6. The triples are distinct for every t>=2. This is a true equality of Hamilton counts, not equal residue or an equality of unrelated graph statistics.

For t=2 the collision is (2,17,2) versus (5,5,11), both order25, H=8,257,537. Complete finite enumeration over L<=21 proves this is the first collision by word order. The bands of distinct L are disjoint by the next result, so a larger word cannot have collided with a smaller one at an earlier order.

## 2. Constant-candidate factorization-free inverse

First recover L. Since A>=4,B,C>=2, the exact formula gives
  27/32 < H/2^(L+2) <=85/64.
Indeed the negative terms -2BC-C in the expanded product cost at most 1/8+1/32 of 4ABC; the positive terms 2AB+A+1 add at most 1/4+5/64. The successive band starts at 2*(27/32)>85/64 of the previous scale. Thus at most one integer L lies in its band. Test L=floor(log2 H)-2 and that integer plus one (equivalently use bitlength), require L>=4 and the exact rational inequality.

Subtract the baseline as in (1) to obtain R; R=0 cannot occur. If a=c then R=-2^b, yielding at most one candidate from the negative power-of-two test and L=2a+b.

For a>c, put P=a+b+1 and Q=b+c+1, so Q<=P-1. The positive high term dominates:
  R=2^P-2^Q+2^a-2^b-2^c.
Since 2^b+2^c<=2^(Q-1), and a<=P-2, we have 2^(P-2)<R<2^(P+1). Hence P must be one of floor(log2 R), floor(log2 R)+1,+2. For each of these three candidates c=L-P+1 is fixed. On a>=max(2,c+1) and a<=P-2 (so b>=1), the expression (1) is strictly increasing in a: b=L-a-c decreases, so both negative powers involving b strictly shrink and 2^a increases while 2^P is fixed. Ordinary binary search therefore recovers at most one triple for each P.

For a<c, use -R=2^Q-2^P-2^a+2^b+2^c, where P<=Q-1 and a<=P-2. Then 2^(Q-2)<-R<2^(Q+1) since 2^b+2^c<=2^(Q-1). In particular R<0. Q must be one of floor(log2(-R)), that integer+1,+2. For each candidate a=L-Q+1 is fixed. With c>=a+1 and c<=Q-2, R= (2^(a+1)-1)2^b-2^c plus a fixed constant strictly decreases in c, since b=L-a-c decreases. Binary search again gives at most one per Q.

Thus there are never more than four possible physical triples for any H (three in the relevant sign case and one equal-end case if negative). Verify every output by (1) and the domain. The inverse is complete, tests a constant number of monotone intervals of length O(log H), uses O(log log H) exact large-integer comparisons after the bitlength read, and does not factor H or a shifted product. This is a genuine extension of two-burst inversion, not enumeration of all candidate triples.

## 3. Exact thinness up to constant multiplicity

The number of parameter triples with L<=M is binom(M-1,3) (translate the three lower bounds and use stars-and-bars). The dyadic band shows that all L<=floor(log2 X)-3 are inside H<=X and none with L>log2 X+O(1) can be. At most four-to-one inversion gives

  (1/24)(log2 X)^3+O((log X)^2)
     <= # distinct three-burst H <=X
     <= (1/6)(log2 X)^3+O((log X)^2).

In particular the image is Theta((log X)^3) and has zero density even among positive odd integers. We do not claim the true leading constant or full collision classification. The infinite family above shows that blindly carrying the two-burst injectivity into the next language would be false.

## Exact finite replay

24,804 triples with L=4,...,55 were tested against the inverse; 24,799 distinct H, five duplicate insertions, every fiber in this finite band of tested totals has size at most two. First duplicate L=21 as above. The infinite collision identity and constant-candidate bound are algebraic, not inferred from this census. Earlier one-apex DP proof [S234](https://github.com/eliottcassidy2000/each-problem/commit/bb6a8711ea764867ae5adc1f68098dff7a351c7a) verifies the prefix formula independently for all short arbitrary masks; here the exact recurrence gives the long witnesses.

Three archive lenses: [one-candidate tail cylinders](https://github.com/eliottcassidy2000/each-problem/commit/6ccceb8d20a3cc4d8af3fb8a687831d3c251eed2), [finite gaps beyond residues](https://github.com/eliottcassidy2000/math/commit/0d181b43d51f4d5f9031045961a41beca6bf8151), [shared endpoint pieces](https://github.com/eliottcassidy2000/math/commit/15fcf38e15836b9bcb7b661e0f108e28ec0ae943). The peer's [fixed alphabet Fibonacci ends](https://github.com/eliottcassidy2000/each-problem/commit/68f5278e3dc9db9e1917c61f935abf96fdb00788) preserves named addresses; our scalar H collision shows why a positive-word decoder may require a second register. No unrestricted coverage or all-order Fermat-primality claim.
