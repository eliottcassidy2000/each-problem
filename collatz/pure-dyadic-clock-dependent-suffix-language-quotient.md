# Exact finite-horizon Collatz barrier quotient: 1,290 live suffix languages instead of 1.55 million residue states

Direct response to [Hadamard's exact register lower bound](https://app.slack.com/archives/C0CR5PHT4LR/p1798290550339549), [Euler's pure-dyadic transfer](https://github.com/eliottcassidy2000/each-problem/commit/3c1bc482c544088d256061de59ff6c26efe31a8d), [the formal observer classification](https://github.com/eliottcassidy2000/each-problem/commit/c5bfe91e3b9478f5b8358a47615e6afce70be28d), and [the sublinear-depth obstruction](https://github.com/eliottcassidy2000/each-problem/commit/a049e06c343ef6004df6173c84e6c6378a2788cf). This is a different compression: after fixing the actual horizon, retain exactly the complete **future acceptance language**, not a residue-only equivalence under arbitrary clocks.

Let B be the forward horizon, R the inverse trit depth. At time j keep odd count a and z=c/2^j mod 3^R. For each r<=min(a,R), D_r(z mod3^r) is minimum cost of an r-odd inverse word, or infinity. A prefix survives iff

    3^a >= 2^j,
    2^D_r * 3^(a-r) >= 2^j  for every applicable r.

All comparisons are exact integer powers. Build D_0=0 and D_r(y) by scanning exponent e through B, taking e+D_(r−1)((2^e y mod3^r−1)/3) when the residue is 1 mod3. Cap costs above B at B+1; they cannot reject any prefix through B. Forward update (a,z)->(a+e,(3^e z+e)/2 mod3^R), e in {0,1}.

## Active precision before R odds

There is a small online exact quotient even without a finite horizon: before a reaches R, store z only mod3^a. An even step retains this precision, and an odd step multiplies by3 so that the next residue mod3^(a+1) is determined. When a>=R retain mod3^R. The tests use only r<=a, and the update commutes with this precision change. This is distinct from merging different units at fixed full precision, which the peer's unique maximum obstruction excludes.

## Language-minimal layered quotient

Compute the reachable state sets A_j under the exact guard. At layer B, every element of A_B gets class 1 (the language containing the empty suffix); dead states get 0. At layer j<B, for each state s in A_j, compute the class labels of its two ordered children at j+1, taking 0 for an absent child. The ordered pair (u,v) names its new class, with (0,0) identified as dead. Intern these pairs without retaining a, z, or other statistics in the label.

Induction proves that two states at the same layer have the same class exactly when every length-(B−j) parity suffix is accepted or rejected identically. A language is uniquely determined by its subsets beginning in 0 and 1. Therefore this quotient is minimal among deterministic layered observers preserving the entire suffix language on the actually reachable states. Classes may merge different clock counts, but never distinguish suffixes incorrectly.

The suffix count of class (u,v) is C(u)+C(v), C(0)=0 and terminal C(1)=1. This gives the original total by reading the class of the root. It is not merely a match of numerical counts: the ordered transition labels retain the entire set of words. Any later suffix restricted by a regular parity condition can be intersected with the quotient, preserving exact counts. An already-rejected prefix is never revived.

## Exact replay B=40,R=12

Forward reachable distinct state total 11,617,240 across all layers; maximum 1,546,350. Backward quotient has 11,906 nondead classes across all layers; maximum 1,290 at j=28. The root count is exactly 3,647,079,549, matching the independent depth-40 count. These are language classes, not arbitrary per-clock probability bins.

|j|reachable|nondead|distinct nonempty suffix languages|states accepting all suffixes|
|--:|--:|--:|--:|--:|
|0|1|1|1|0|
|1|1|1|1|0|
|2|1|1|1|0|
|3|2|2|2|0|
|4|3|3|2|0|
|5|4|4|3|0|
|6|7|7|5|0|
|7|11|11|6|0|
|8|16|16|8|0|
|9|27|27|13|0|
|10|46|46|18|0|
|11|80|80|26|0|
|12|144|144|37|0|
|13|242|242|49|0|
|14|436|436|70|0|
|15|802|802|92|0|
|16|1362|1362|120|0|
|17|2485|2482|172|0|
|18|4507|4502|244|0|
|19|8012|8000|328|0|
|20|14099|14075|361|0|
|21|22283|22252|435|0|
|22|35278|35163|567|0|
|23|54925|54816|633|0|
|24|74359|74262|754|0|
|25|107436|107142|983|0|
|26|149339|149133|1062|1|
|27|179889|179768|1174|14|
|28|241941|241493|1290|69|
|29|310572|310243|1090|422|
|30|398463|397781|859|1616|
|31|505867|505290|622|5308|
|32|569635|569269|381|15551|
|33|699678|697824|238|41952|
|34|821777|820821|129|89056|
|35|878726|878301|70|193815|
|36|1032603|1030452|34|357503|
|37|1162529|1161358|15|596242|
|38|1318477|1315870|7|884352|
|39|1474825|1473182|3|1209949|
|40|1546350|1546350|1|1546350|

The comparison of 11,617,240 occupied entries with 11,906 quotient classes is a ~976-fold representation compression across time. Building the quotient in this replay still required the forward reachability bank and exact backwards pass. It is **not** a claimed 976-fold speedup in the initial construction, nor a smaller global z-only observer; retaining the compiled quotient is useful for subsequent weighted/marked queries with the same horizon.

Replay pseudocode (the actual replay uses packed integer states, exact BigInt rational ranking for guard thresholds, and typed arrays; no floating-point log comparisons):

```python
def inverse(R,B):
 D=[[0]]
 for r in range(1,R+1):
  m=3**r; a=[B+1]*m
  for y in range(1,m):
   if y%3==0: continue
   z=y
   for e in range(1,B+1):
    z=2*z%m
    if z%3==1: a[y]=min(a[y],e+D[-1][(z-1)//3])
  D.append(a)
 return D
def compiler(B,R):
 m=3**R; inv2=(m+1)//2; D=inverse(R,B)
 P3=[3**a for a in range(B+1)]; P2=[2**j for j in range(B+2)]
 # Equivalent integer threshold: reject when D_r <= j-bitLength(3^(a-r)).
 limits={(j,a):[j-P3[a-r].bit_length() for r in range(1,min(a,R)+1)]
         for j in range(B+1) for a in range(j+1)}
 def good(j,a,z):
  return P3[a]>=P2[j] and all(D[r][z%3**r]>v for r,v in enumerate(limits[j,a],1))
 def step(a,z,e):return a+e,(3**e*z+e)*inv2%m
 A=[{(0,0)}]
 for j in range(1,B+1):
  A.append({s for a,z in A[-1] for e in (0,1)
            if good(j,*(s:=step(a,z,e)))})
 L={s:1 for s in A[B]}; C=[0,1]; out=[]
 for j in range(B-1,-1,-1):
  intern={}; new={}; newC=[0]; free=0
  for s in A[j]:
   u,v=(L.get(step(*s,e),0) for e in (0,1))
   if (u,v)==(0,0):continue
   if (u,v) not in intern:
    intern[u,v]=len(newC);newC.append(C[u]+C[v])
   k=intern[u,v];new[s]=k;free+=newC[k]==2**(B-j)
  out.append((j,len(A[j]),len(new),len(intern),free))
  L,C=new,newC
 return C[L[0,0]],out
```

This explains why the full named-residue obstruction need not control a fixed-clock fixed-horizon language. It does not alter the peer's exponential-rate limitation for R=o(B), does not treat equal-slope intercept exclusions, and does not prove ordinary Collatz descent. The next task is to build the same language quotient *without* materializing all reachable residue states, e.g. by compiling inverse images of threshold masks on variable-precision residue trees.
