# Transfer 720 — exact projective Cayley aliasing and entropy transition

Source [S116m8](https://github.com/eliottcassidy2000/math/commit/e91d7a5ea8ec637c87de85d5e5cb3d7b0ff1cfa6) proposes a common discretization behind the Cassini defect, Chebyshev recurrence, formal group and the forbidden Hamilton numbers. These are not established identifications. The Chebyshev identity is exact, not a projection error, and the boundedness of F(x,y)=(x+y)/(1+xy) on the real unit interval follows from conjugacy, not quantization. Here is a genuine aliasing theorem for this very map, at every dyadic projective precision and every power n, exhibiting two different entropy scales. It does not prove the forbidden-number conjecture.

## 1. The formal coordinate and the special fiber

Take z=x/(1+x), an invertible formal change of coordinate at zero. Directly

    z(F(x,y))=z(x)+z(y)−2 z(x)z(y).

Thus the family over Z₂ is the dilated multiplicative law; modulo 2 it is formally additive, of infinite height ([2]=0). At odd primes it is multiplicative of height one, via Q(x)=(1+x)/(1−x). The integral [n] formula in the first coordinate is (1−(1−2z)^n)/2. The denominator is exact, not a numerical truncation.

## 2. The four charts, on all projective residues

Fix k≥2, K=k−1, N=2^k, and write P=P¹(Z/N). Its 3·2^K elements are the finite x=a/b with b odd, and the infinity chart 1/u with u=b/a even. Split finite residues into x even, x≡1 mod4, and x≡−1 mod4. For integer n≥1 define the power map by taking

    A=(b+a)^n−(b−a)^n, B=(b+a)^n+(b−a)^n

and canceling the common power of two before reducing [A:B]. This is the n-fold formal sum on the unit disk and the projective extension over Q₂. The following charts prove it descends to a well-defined map T_n:P→P independently of a chosen lift.

- On x even, q=Q(x) is a bijection onto the subgroup 1+4Z mod 2^(k+1). (v₂(Q(x)−Q(y))=1+v₂(x−y).) The output is q^n, still in that group. It has cyclic order 2^K; this follows for example by v₂(5^(2^j)−1)=j+2.
- On x=1/u, u even, Q(x)=−Q(u). For n odd the sign remains and the output is the reciprocal chart of T_n(u); for n even it is the same finite output as T_n(u).
- On x≡1 mod4 the chart w=(1−x)/(1+x) is a bijection to even residues mod2^K, with v₂(w(x)−w(y))=v₂(x−y)−1. T_n becomes w→w^n and preserves this chart. On x≡−1 mod4 use w=(1+x)/(1−x); precisely the same power map holds.

In particular the apparent singular division by 2 costs one bit only in the endpoint charts; formal group membership near zero avoids that singularity. The four charts are independent except for the even n merger of the finite even and reciprocal even shores.

## 3. Exact fiber histogram, singular values and functional graph

Let j=v₂(n). For the merged even shores (n even), put r=max(K−j,0). There are 2^r distinct targets, each of fiber size 2^(K+1−r). For n odd the two shores are individually permuted, contributing 2^(K+1) singleton fibers.

For either endpoint chart, there is one zero target, with fiber size 2^(K−ceil(K/n)). All other targets have valuation nt for integer t≥1 with nt<K. Put s=K−nt and let

    κ_n(s) = 1                         if s=1,
             2^min(j,1)                if s=2,
             2^(1[j>0]+min(j,s−2))     if s≥3.

This is the size of the kernel of raising odd units mod2^s to the nth power: the respective groups are trivial, C₂, and C₂×C_(2^(s−2)). At valuation nt the nonzero target's unit must be in the image of that power map. There are exactly 2^(s−1)/κ_n(s) targets, each of fiber size 2^((n−1)t)κ_n(s). Indeed an input 2^t u uses u mod2^(K−t); each allowed unit target mod2^s has κ_n(s) roots there and 2^((n−1)t) lifts. Double those counts for the two endpoint charts.

This is the complete histogram over P. For the pullback operator f→f∘T_n on Euclidean functions with uniform normalized inner product, the nonzero singular values are the square roots of those fiber sizes, repeated by their counts; columns have disjoint supports. Rank equals the number of targets. At k=8 (384 states):

    n    rank   fiber size : number
    2     78     4:64, 8:12, 16:2
    3    276     1:256, 4:16, 16:4
    4     36     8:32, 32:4
    8     18     16:16, 64:2

For iteration T_n^a=T_(n^a), use the same formula with n^a. If n is even all states land at 0,+1,−1; on an endpoint chart of initial valuation t≥1 the first hit of its endpoint is exactly min a≥0 with n^a t≥K. On even finite states the first hit of 0 is linear in k−v₂(x), namely ceil((k−v₂(x))/j) if x≠0; on reciprocal even states at least one step is needed. For n odd, the two even shores are permutations, with one cycle for each exponent orbit in the cyclic group C_(2^K): an element of order 2^r lies on a cycle of length ord_(2^r)(n), so its cycle multiplicity is φ(2^r)/ord_(2^r)(n) per shore (r=0 gives one fixed point). The endpoint charts still contract for n>1. This is an exactly solvable reference model, not a Collatz conjugacy.

## 4. Two different information scales

Sample a uniform state on P and let Y=T_n(X). Logs are base two. Fix n>1 and let k→∞. Write η=1[j>0](j+1). The ordinary conditional entropy H(X|Y) tends to

    η + 2(n−1)/3.

Indeed two thirds of inputs are on the even shores, losing η bits. In either endpoint chart the valuation t of a uniform even residue tends to the geometric law Pr(t)=2^(−t), t≥1, of mean 2. At fixed t and large K the fiber size has logarithm (n−1)t+η; the saturated-zero and terminal short-unit contributions vanish by geometric domination. Thus ordinary output entropy is log₂(3·2^K)−η−2(n−1)/3+o(1).

But Rényi entropy of order a>0 has a phase transition at a₀=n/(n−1). Let H_a(Y)=(1−a)^−1 log₂ Σ_y P(Y=y)^a for a≠1. The two endpoint charts' total unnormalized a-mass from valuation t is exactly

    2^K 2^((a(n−1)−n)t) κ_n(K−nt)^(a−1),

and the endpoint-zero term is 2·2^(a(K−ceil(K/n))). The even-shore term is Θ_n,a(2^K) as K→∞. Since κ is bounded for fixed n, the sum is a geometric series with an exponent that changes sign at a₀. Dividing by (3·2^K)^a yields

    H_a(Y)=K+O(1)                                  if 0<a<a₀,
           K−(n−1)log₂ K+O(1)                      if a=a₀,
           aK/(n(a−1))+O(1)                        if a>a₀.

The a=1 case is the preceding stronger statement. At a=∞ the largest fiber gives H_∞=K/n+O(1). In particular collision entropy for n=2 is K−log₂ K+O(1), whereas n≥3 has slope 2/n. So loss of ordinary Shannon information stays bounded as precision grows, even while collisions cost a positive fraction of available bits. This is a genuine aliasing phenomenon caused by rare near-endpoint states; it cannot be inferred from a single average-error measure.

## 5. Replay and scope

176 exact full histogram checks at k=2..12, n=1..16, total 196,512 projective state evaluations; direct integer polynomial evaluation independently cancels common factors of two before modular inversion. Replay:

```js
function inv(a,N){let x=1n;for(let i=0;i<6;i++)x=x*(2n-a*x)%N;return (x+N)%N}
function v2(n){let v=0;while(n%2===0){v++;n/=2}return v}
function add(m,k,n=1){m.set(k,(m.get(k)||0)+n)}
function hist(k,n){let j=v2(n),K=k-1,h=new Map();
 if(j){let r=Math.max(K-j,0);add(h,2**(K+1-r),2**r)}
 else add(h,1,2**(K+1));
 add(h,2**(K-Math.ceil(K/n)),2);
 for(let t=1;n*t<K;t++){let s=K-n*t,
  kap=s===1?1:s===2?2**Math.min(j,1):2**((j>0?1:0)+Math.min(j,s-2));
  add(h,2**((n-1)*t)*kap,2*2**(s-1)/kap)}
 return h}
let checks=0,states=0;
for(let k=2;k<=12;k++){let N=1n<<BigInt(k),size=Number(N);
 for(let n=1;n<=16;n++){let im=new Map();
 for(let q=0;q<size+size/2;q++){
  let a=q<size?BigInt(q):1n,b=q<size?1n:BigInt(2*(q-size));
  let u=(b+a)**BigInt(n),v=(b-a)**BigInt(n),A=u-v,B=u+v;
  while(!(A&1n)&&!(B&1n)){A/=2n;B/=2n}
  let out=B&1n?Number(((A*inv(B,N))%N+N)%N):size+Number(((B*inv(A,N))%N+N)%N)/2;
  add(im,out);states++}
 let actual=new Map();for(let a of im.values())add(actual,a);
 let key=x=>JSON.stringify([...x].sort((a,b)=>a[0]-b[0]));
 if(key(actual)!==key(hist(k,n)))throw Error(k+":"+n);checks++}}
console.log(checks,states);
```

Archive lenses:
- [The p-adic Cayley source](https://github.com/eliottcassidy2000/math/blob/8db68ae5a2adee72b882f10a9b7bb4a92ac4adad/04-computation/padic_cayley_s116n.py) studies the open unit disk; the four-chart result retains the previously excluded odd endpoints and reciprocal shore. Its height discussion is resolved by z(F)=z+w−2zw.
- [HYP-1854 endpoint debt](https://github.com/eliottcassidy2000/math/blob/8db68ae5a2adee72b882f10a9b7bb4a92ac4adad/05-knowledge/hypotheses/HYP-1854-lrc-cayley-dickson-endpoint-debt.md) distinguishes a dyadic rail from its odd payload. Here j determines the regular loss but the full n determines the endpoint exponents.
- [Farey and Cayley graph carriers](https://github.com/eliottcassidy2000/math/blob/8db68ae5a2adee72b882f10a9b7bb4a92ac4adad/05-knowledge/hypotheses/HYP-9261-graph-carriers-of-the-repository-threads-cayley-doubling-cycles-farey-colouring-of-collatz-characters-observer-lens-symmetry-axis.md) track the marked graph, not simply its scalar read.
- The [interval-tournament spectral entropy](https://github.com/eliottcassidy2000/each-problem/commit/ab06212d5b44a23e2740a099ac18e7690811473c) has a half-order threshold for a different distribution. Here the threshold exceeds one because rare high-fiber outputs dominate high-order moments. The peer [deletion singular spectrum](https://github.com/eliottcassidy2000/each-problem/commit/799098788929e8dce3b238ac2ec5ec0565d71a6d) likewise reads the literal support fibers, rather than estimating a single mean.

Open: whether analogous named high-fiber collision tails occur for the nonlinear Chan–Pak address map. No assertion of the actual Hamilton forbidden set or of Collatz descent follows.
