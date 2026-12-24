# S338: the full minimum-triangle terrace misses density one of both prime lanes

Source: [S338 coverage board](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session338_coverage_20261114/BOARD.md), explicitly prioritizing coverage in the prime and 7p lanes. Use the complete [S337 terrace classification](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session337_rooted_line_surfaces_20261114/TERRACE.md) and [two-port transfer](https://github.com/eliottcassidy2000/each-problem/commit/4ce38bf50e6c63959f9ba3d32d64ff145e90ed87).

**Theorem.** Among integers <= X of the forms p and 7p, p prime, at most O(X^s) are Hamilton-path counts of strong minimum-cyclic-triangle tournaments of arbitrary order, where s=log(351/200)/log(1763/1000)=0.991978993... < 1. Thus each lane has relative density zero in this complete terrace. No assertion about tournaments above the minimum triangle height, or the unrestricted Chan–Pak conjecture.

## 1. A literal word restriction from arithmetic primality

For n>=4 the normalized strong terrace word starts and ends with a positive gap (normalization excludes sites 1 and n-2 from the anchor chain; the case of the single gap is included). Let a_1,...,a_k>=1 be positive gap lengths and q_i>=0 zero counts between positives. Its vertex count is n=1+k+sum a_i+sum q_i. Put w_i=2^a_i.

Use K_q=[[e,f],[f,g]] of the previous transfer, with triples (1,1,1),(1,2,2),(3,3,4), then tribonacci. Each step on (E,A) is diag(1,w) K_q, and H=E+A. For q=0 the matrix K_0=(1,1)^t(1,1) is rank one. Each such occurrence gives a product split, independently of everything outside the seam. With r zero-length corridors, there are r+1 positive integer factors; each is at least 3. Indeed outer factors contain at least the sum of coordinates (1,w); interior factors between consecutive splits include at least the positive gap matrix D(w)=diag(1,w). All K entries >=1. Therefore omega with multiplicity of H is at least r+1. Primality forces r=0, and H=7p forces r<=1. The extra length-13 reset also excludes further words, but is not needed in this upper bound.

## 2. Uniform growth in the restricted language

Let B=1763/1000. For every q>=1,a>=1,w=2^a the two-port step increases H by at least B^(q+1+a) on the cone A>=2E>=0. This cone contains the initial state (1,w_1). It is invariant under the transfer because f>=e,g>=f and w>=2; q=0 preserves it as well. To verify the growth, let P=e+wf, Q=f+wg. It is enough to check
Q>=B^(q+1+a), P+2Q>=3 B^(q+1+a),
the two extreme rays of the cone. These inequalities are exact at q=1,2,3 and a=1,2,3, using the table below (each pair Q,P+2Q):
- q=1: (6,17),(10,29),(18,53)
- q=2: (11,31),(19,53),(35,97)
- q=3: (20,57),(34,97),(62,177).

For fixed q each entry is a positive affine function of 2^a, so the ratio of successive values increases with a. In all six rows the ratio from a=2 to a=3 exceeds B, proving the inequalities for every a for q=1,2,3. For fixed a, each left side satisfies the tribonacci recurrence in q. Since B^3<B^2+B+1, the same inequalities propagate for every q. This is a uniform rational certificate, not a measured Lyapunov exponent.

The initial count 1+2^a >= (1/2)B^(a+1). The exceptional q=0 step multiplies H by 1+w and costs at most the same factor 2 relative to B^(a+1). At most one such exception is allowed. Hence H >= B^(n-1)/4 for both prime lanes, including one-positive words.

## 3. Weighted count of every order, including an exceptional seam

Let c=351/200=1.755. A normal step of length a+q+1 (a,q>=1) has total c-weight
P=sum_(a,q>=1)c^(-a-q-1)=1/[c(c-1)^2]<1.
The initial choice and the exceptional step each have weight G=sum_(a>=1)c^(-a-1)<infinity. Summing all words with zero or one exceptional step gives finite total
S=G/(1-P)+G^2/(1-P)^2
when weighted by c^(-(n-1)); the exceptional step's location is explicitly accounted for. Thus the number of such words with n<=L is at most S c^(L-1). For H<=X, section 2 gives n-1<=log_B(4X), so the count bound is O(X^(log c/log B)). Distinct words may collide, which only improves the upper bound. The parent n=3 and possible small degenerate cases contribute O(1). By the prime number theorem the number of candidates in either arithmetic lane is asymptotic to X/log X or X/(7 log X), respectively; our power saving implies relative density zero.

The theorem prices the whole normalized minimum-triangle terrace, not fixed-depth searches, and not solely bounded numbers of positive gaps. It strengthens the need to search outside this structural stratum. Prime targets require escape even if arbitrarily many legal triangle moves are allowed.

## Exact checks

```js
const K=[[1n,1n,1n],[1n,2n,2n],[3n,3n,4n]];
for(let q=3;q<=25;q++)K.push(K[q-1].map((v,j)=>v+K[q-2][j]+K[q-3][j]));
let checks=0;
for(let q=1;q<=25;q++)for(let a=1;a<=25;a++){
 const w=2n**BigInt(a),[e,f,g]=K[q],n=BigInt(q+1+a);
 const P=e+w*f,Q=f+w*g;
 const num=1763n**n,den=1000n**n;
 if(Q*den<num||(P+2n*Q)*den<3n*num)throw Error("cone");
 checks++;
}
if(1763n**3n>=1000n*1763n**2n+1000n**2n*1763n+1000n**3n)throw Error("recurrence");
if(351n*151n**2n<=200n**3n)throw Error("pressure");
for(let q=1;q<=3;q++){
 const [e,f,g]=K[q];
 for(const [base,slope] of [[f,g],[e+2n*f,f+2n*g]]){
  if((base+8n*slope)*1000n<1763n*(base+4n*slope))throw Error("ratio");
 }
}
console.log(checks);
```

625 exact cone checks plus the rational base/recurrence certificate. Related past lenses: the fixed-depth line escape in S337, S329's finite-seed two-port reset pressure, S336's independent endpoint product law. Gauss's S203 density-one stretched-exponential defect result (a7c407a2bcdb40c4b478d949a0023a988d1fdba3) has the complementary direction: a small defect leaves a thin arithmetic target set, here quantified without a bound on order or number of branching choices. Germain's two-root Carmichael count (32f0edaeda9746902cb251eadc624877ee6856e4) is a useful contrast between counting dictionary words and actual distinct targets.
