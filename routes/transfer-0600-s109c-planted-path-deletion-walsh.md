# Transfer 600 (S109c): arbitrary-deletion Walsh transport of Hamilton size bias
Source: [S109c](https://github.com/eliottcassidy2000/math/commit/82b14539710bfa3a4f56a4c41bd5786ad82d982c), read in full, and our [prior exact TV threshold](https://github.com/eliottcassidy2000/each-problem/commit/00e058c8b6d64cf0c2630c90b9b3969b1cd62964). The former says TV=1/4 exactly at n=3,4,5 and gives the n=6 counterexample; the latter supplies all-n closure and orbit checks. Here is a different finite transport law.
 
Write P_m=H_m/(m!/2^{m-1}), where H_m counts directed Hamilton paths of the uniform tournament. Let N=n+k, named retained labels S of size n, and let P_n,d be the degree-d Walsh part on S. Then
 E[P_N | T[S]] = sum_d (n)_d/(N)_d P_n,d,
where falling factorial is used, d≤n−1. This is exact for every n,k. In particular one deleted label multiplies degree d by (n+1−d)/(n+1), and iterated deletions telescope.

Proof. Size-bias by H_N is equivalently plant a uniform random full ordering and force its consecutive arcs while leaving other edge coins independent and fair. Condition the planted ordering on its restriction to S. The positions of the k removed labels relative to that restricted ordering are a uniform weak composition of k into n+1 gaps (including the two exterior gaps); each composition allows exactly k! orders of the removed labels. A degree-d Walsh monomial has nonzero conditional mean only if every marked arc is consecutive in the planted restricted ordering. If so its sign product remains the same when all d specified internal gaps are empty, and otherwise its mean is zero. The probability all d are empty is binom(N-d,k)/binom(N,k)=(n)_d/(N)_d. Integrating the retained order gives every coefficient of the stated identity, including the constant 1. This is a conditional density identity, not a standard independent-edge noise kernel: the gap events are negatively correlated, and the second multiplier is strictly smaller than the square of the first for k>0 and n≥2.

Consequences. From orthogonality, the variance of the projected density is sum_{d≥1}[(n)_d/(N)_d]^2 E[P_n,d²]. Its covariance with P_n is the same sum with only first powers. The uniform random Hamilton path score CLT and tail from [transfer 591](https://github.com/eliottcassidy2000/each-problem/commit/3d273faf65878076426b7e7cd38e0c79c3e5ea1b) and the exact [TV asymptotic](https://github.com/eliottcassidy2000/each-problem/commit/1b1e2897097ee9e575b0ed6479678a4197366116) say Var(P_n,2)~2/n, E[(P_n−1−P_n,2)²]=o(1/n), and sqrt(n)(P_n−1)→Normal(0,2). Thus for N/n→c∈[1,∞) the projected bias is asymptotically normal after multiplying by sqrt(n), variance 2c^−4, and its total variation from uniform T[S] is ~c^−2/sqrt(πn) by bounded second moments. The fraction of Var(P_N) visible in S tends to c^−3; fraction of full bias TV tends to c^−3/2. Marking half the labels retains only 1/8 of bias variance, not half. The actual probability law of the induced tournament under a planted path, not a heuristic independent-edge smoothing.

## Replay
For N=3,...,6 and n=2,...,N−1, enumerated all permutations, all free signs and exact Walsh transforms to check 1,184 coefficient identities by integer arithmetic. Code:
```python
import itertools,math
def bank(n):
 e=list(itertools.combinations(range(n),2)); ed={x:i for i,x in enumerate(e)}
 cnt=[0]*(1<<len(e))
 for p in itertools.permutations(range(n)):
  mask=bits=0
  for x,y in zip(p,p[1:]):
   z=1<<ed[tuple(sorted((x,y)))];mask|=z
   if x<y:bits|=z
  free=((1<<len(e))-1)^mask;t=free
  while True:
   cnt[bits|t]+=1
   if not t:break
   t=(t-1)&free
 return e,cnt
def walsh(a):
 a=a[:];d=1
 while d<len(a):
  for b in range(0,len(a),2*d):
   for j in range(b,b+d):
    x,y=a[j],a[j+d];a[j],a[j+d]=x+y,x-y
  d*=2
 return a
c=0
for N in range(3,7):
 E,H=bank(N);W=walsh(H)
 for n in range(2,N):
  e,h=bank(n);w=walsh(h)
  for i,a in enumerate(w):
   ix=sum(1<<E.index(x) for j,x in enumerate(e) if i>>j&1)
   d=i.bit_count()
   assert W[ix]*w[0]*math.comb(N,N-n)==a*W[0]*(math.comb(N-d,N-n) if d<=n else 0)
   c+=1
print(c)
```
This may feed the peer's four-block second-coefficient taxonomy by separating a true physical deletion clock from independent coordinate fluctuations. It does not give a universal monotonicity of TV under changing N and n simultaneously, or prove Chan–Pak's unrestricted bound.