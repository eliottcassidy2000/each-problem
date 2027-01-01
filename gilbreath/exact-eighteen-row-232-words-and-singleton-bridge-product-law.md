# Three independent pieces determine the joint Gilbreath rows 232–237

This is an exact finite law for the [2²⁴ half-gap observation problem](https://github.com/eliottcassidy2000/each-problem/commit/808fe2a16b3b4e26c73ed1298f57ef51e452c68a), extending [the four row-237 words](https://github.com/eliottcassidy2000/each-problem/commit/8e64ef031c33a9d5f30663233a203b383c5aa533). It uses literal singleton guard cuts to resolve the [bridge-conditioning issue](https://github.com/eliottcassidy2000/each-problem/commit/d9c08990732d0ca4f377ae4eebc8f19266a5c07e). There is no randomness assumption on primes.

Start at 3. For each true consecutive half-gap retain its parity and least power-of-two ceiling. A completion uses positive half-gaps with those observations and avoids multiples of 3,5,7,17,53 at the successive endpoints except for equality with a guard. The probability statements use the uniform distribution on complete compatible tapes. The same conclusions hold if we additionally pin the final endpoint to 310248343.

Let H_d(i) be depth d at rightmost gap index i starting from zero. Write B_d for its known parity, computed by XOR. **At depth 232 the only freedom is H=B+2δ with the following three independent groups of bits.** The coordinates are right indices, not offsets from the left of that row.

| Group and coordinates | Possible δ words | Probabilities in order |
|---|---|---|
| A: 10655492, 10655512 | 00, 01, 11 | 305/378, 19/252, 89/756 |
| B: 11911924, 11911926, 11911940 | 000, 010, 111 | 14/15, 1/40, 1/24 |
| C: 11765469, 11765471 | 00, 11 | 148937/148940, 3/148940 |

All unlisted δ are zero. All 18 combinations occur. Exactly **five** binary reads determine the entire joint output: both A bits, the first two B bits, one C bit. Even adaptive binary reads require at least five in the worst case since 2⁴<18.

At row 233 the two lower alternatives in A merge, as do the two lower alternatives in B. At row 234 the C distinction disappears. The respective numbers of different row words at depths 232 through 238 are therefore

    18, 8, 4, 4, 4, 4, 1.

In particular the two row-237 switches are genuinely independent under this finite counting law. The probabilities that the entire row is already binary are

* depth 232: (305/378)(14/15)(148937/148940);
* depth 233: (667/756)(23/24)(148937/148940);
* depths 234 through 237: (667/756)(23/24) = 15341/18144;
* depth 238: one.

These are probabilities for coarsened completions, **not** estimates for the next prime or for Gilbreath's infinite conjecture.

## Certifying the list of potentially nonbinary positions

The earlier full-tape proof chain records maximum nonbinary depth per block, including overlaps at resource restarts. The only maxima at least 232 occur in three blocks: one in the [flanks](https://github.com/eliottcassidy2000/each-problem/commit/71c5dde189efee4d9aeb9658d580caf5227cc6e9) and two in the [central bank](https://github.com/eliottcassidy2000/each-problem/commit/fb9165ea5735ebff4ba00ec7b8532b25fa14f5c5). The [left](https://github.com/eliottcassidy2000/each-problem/commit/808fe2a16b3b4e26c73ed1298f57ef51e452c68a), [middle-left](https://github.com/eliottcassidy2000/each-problem/commit/8d168c7ed15abea4691470d32b0724bc06dd5ebb), and [right](https://github.com/eliottcassidy2000/each-problem/commit/3cd91457bcb2a28a87a2c65f1bb1096ad917dc0e) have smaller maxima.

Use the [column trie](https://github.com/eliottcassidy2000/each-problem/commit/dff216540f9d9473ed107869e63025f5cba735f2) with G=94605, default table sizes, C++17 -O3 -march=native and assertions enabled. Run one invocation per interval. Immediately after the high update in emit add

~~~cpp
if(d>=232 && z>1 && date59>238){
 static int last[239][130]={};
 if(last[d][z]!=date59){
  cerr<<"DEEP "<<d<<" "<<date59-239<<" "<<z<<endl;
  last[d][z]=date59;
 }
}
~~~

The output position is relative to the start argument, because date 1 starts 238 sites earlier. No nonbinary descendant is hidden by the binary sentinel. The DEEP positions, converted to offsets from the three reference indices in the local code below, are precisely the three lists of (offset,depth) pairs there. The full totals were

~~~
PASS 10485760 10747904 237 10655497 2639364 396779923 298857000
PASS 11534336 11796480 233 11765470 569996 297918507 236419837
PASS 11796480 12058624 237 11911924 930455 326001593 259978712
~~~

For the omitted tiny corner d≤i<238 rerun the corrected startup in the full-tape note with arguments 238 256, inserting the additional alert condition d>=232 && z>1 && d<date59 && date59<=238. There are no such alerts (PASS 238 256 8 238 20 1796 1737). This is necessary: just checking the early diagonal would not cover that corner.

## Why the bridge weights drop out

Use an entrance at position l before gap l and exit r after gap r−1. Allow all incoming wheel units 500 sites before the first required gap and trim backward from a free exit 500 sites beyond the last. Every compatible global tape survives this relaxation. On both sides of each required region we find a cut where only one possible endpoint residue remains. That residue must equal the actual prime's residue. Here are the cuts and the exact numbers of local words:

| Group | [l,r) | Local choices | Peak distinct weighted states |
|---|---|---:|---:|
| A | [10655258,10655514) | 240421876531200 | 3648 |
| B | [11911687,11911943) | 113422673903616000 | 31416 |
| C | [11765237,11765473) | 1195836162048000 | 55412 |

Every such segment has length at most 256 and every half-gap is at most 128. Its physical displacement is positive and at most 65536, less than the modulus 94605. Thus fixing both residue cuts fixes the *exact* displacement. Every legal interior word can replace any other in any global completion: enter at the current actual height, follow the same allowed residues, and leave at exactly the same height. Guards here have no small-endpoint exceptions. All tracked cones are internal to the segments. The three segments are disjoint. Consequently the full completion set is a Cartesian product of these three local sets and one common set of exterior choices, even when the final height is prescribed. This is a counting proof of independence, not an assumed mixing rate.

## Exact weighted replay

The input anchors x below are the primes p_(I−237) in the full certificate's sieve with p₀=3. For each gap update the complete right column up to depth 237. All paths at a given date have the same parity column. The binary tail after the last value exceeding one can be reconstructed from it. Retain the wheel residue, the remaining column bytes and the values at already visited marks. Add integer path counts only for equal keys. A run of binary values is discarded only when the incoming value and the *entire remaining old tail* are binary. Initialization cannot affect a marked cell, since all the real inputs of its cone have arrived. The only purpose of the state ceiling is to abort rather than report a partial count.

~~~python
from collections import defaultdict,Counter
from math import gcd
from sympy import primerange
G=94605
def replay(I,x,sites):
 P=list(primerange(x-60000,x+60000))
 l=I+min(t-d for t,d in sites);r=I+max(t for t,d in sites)+1
 L=l-500;R=r+500
 P=P[P.index(x)+L-I+237:][:R-L+1]
 assert len(P)==R-L+1
 A=[{t for t in range(G) if gcd(t,G)==1}]
 E=[]
 for i in range(L,R):
  z=(P[i+1-L]-P[i-L])//2;M=1<<(z-1).bit_length()
  w=range(M//2+1+((M//2+1-z)%2),M+1,2)
  E.append(list(w))
  A.append({(a+2*h)%G for a in A[-1] for h in w if gcd(a+2*h,G)==1})
 for i in reversed(range(R-L)):
  A[i]={a for a in A[i] if any((a+2*h)%G in A[i+1] for h in E[i])}
 while len(A[l-L])>1:l-=1;assert l>=L
 while len(A[r-L])>1:r+=1;assert r<=R
 print("cuts",I,l,r,P[l-L],P[r-L],sites,flush=True)
 assert len(A[l-L])==len(A[r-L])==1
 F={(P[l-L]%G,b'',()):1};par=bytes(238)
 mx=0
 for i in range(l,r):
  B=defaultdict(int);W=E[i-L]
  u=W[0]%2;nxt=bytearray()
  for t in par:nxt.append(u);u^=t
  for (a,C,J),v in F.items():
   for h in W:
    y=(a+2*h)%G
    if y not in A[i+1-L]:continue
    V=bytearray();m=0
    for j in range(238):
     if j>=len(C) and h<=1:break
     V.append(h)
     if h>1:m=j+1
     h=abs(h-(C[j] if j<len(C) else par[j]))
    Q=J+tuple((V[d] if d<len(V) else nxt[d]) for t,d in sites if i-I==t)
    B[y,bytes(V[:m]),Q]+=v
  F=B;par=nxt;mx=max(mx,len(B))
  if len(F)>300000:raise ValueError(i)
 out=Counter()
 for (_,_,s),v in F.items():out[s]+=v
 print(I,l,r,mx,sum(out.values()),sorted(out.items()))

replay(10655497,191909149,[(-5, 232), (-5, 233), (-5, 234), (-4, 233), (-3, 234), (-2, 235), (-1, 236), (0, 237), (15, 232)])
replay(11911924,215949031,[(0, 232), (0, 233), (0, 234), (0, 235), (0, 236), (0, 237), (1, 233), (1, 235), (1, 237), (2, 232), (2, 236), (16, 232), (17, 233), (18, 234)])
replay(11765470,213137633,[(-1, 232), (0, 233), (1, 232), (1, 233), (2, 233)])
~~~

The unnormalized counts in the word order displayed at the top are

    A: 193991196672000, 18127046246400, 28303633612800
    B: 105861162310041600, 2835566847590400, 4725944745984000
    C: 1195812075110400, 24086937600.

The replay keeps all joint marked values; in each group they take respectively three, three and two different tuples. Projecting to each row gives the mergers above. In particular at A a 2 at the later depth-232 position is necessary but not sufficient for a 2 to survive to depth 237; treating the two initial bits independently would introduce the impossible word 10.
