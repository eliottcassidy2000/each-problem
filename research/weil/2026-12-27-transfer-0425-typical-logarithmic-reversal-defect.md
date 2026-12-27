# Transfer 425 (S217): the reversal defect has a universal typical logarithmic drift

Source [S217 run-entropy theorem](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session217_exact_inverse_and_gate_limits_20261107/run-entropy/PROOF.md). It gives delta(P)=P rev_a(P)/2^a-f(P) and exact full count N=alpha(2-gamma/Q)+h+D, with D=h[delta(P)+delta(R)]+B, B bounded in both word lengths. We calculate the typical correction, and price every atypical recipe without assuming the grammar's eventual coverage.

Let b_1,...,b_n be independent fair binary digits read left to right. The archived recurrence delta(2x)=delta(x), delta(2x+1)=delta(x)+(1+v(x))/2-(x mod2), with v(2x+b)=(v(x)+b)/2, gives exactly
delta = (1/2) sum_i b_i + sum_{j<i} w_(i-j) b_i b_j,
w_1=-3/4 and w_l=2^(-l-1) for l>=2.
Indeed each new bit contributes b_i/2 + b_i times the weighted reverse-prefix minus its immediate previous bit. Thus E delta = n/4+(1/4) sum_(l<n)(n-l)w_l = n/8+2^(-n-2) for n>=1 (zero at n=0). Use sum w_l=-1/2, sum l w_l=0.

Write x_i=2b_i-1 (independent Rademacher variables). The Walsh coefficient of x_i is a_i=1/4+(1/4)sum_(j != i) w_|i-j|, and the x_i x_j coefficient is w_|i-j|/4. Orthogonality yields the exact variance
Var delta=sum_i a_i^2 + (1/16)sum_(l<n)(n-l) w_l^2 = 7n/192+O(1).
The linear coefficients are exponentially boundary-local because sum w=-1/2, so their squares sum O(1). The quadratic sum uses sum w_l^2=7/12; the finite first moment of w_l^2 bounds the end correction. This is a literal Walsh cancellation, not independent-run modelling.

Changing one input bit changes delta by at most 1/2+2 sum |w_l|=5/2. Bounded differences therefore gives
Pr(|delta-E delta|>=t)<=2 exp(-8t^2/(25n)).
For independent padding words P,R of lengths a,b with total k, the same argument bounds their summed defect around k/8+O(1) by 2 exp(-8t^2/(25k)); its variance is 7k/192+O(1). No assertion of independence under target conditioning is used.

**Target-space consequence.** Fix any finite bank of strong cores and cut states of the source. Every legal count N has k=a+b<=log_2 N by the source's positivity bound. Also N<=C 2^k by the formula and fixed core coordinates: gamma>=0, alpha=O(2^k), D=O(k). Hence k=log_2 N+O(1). In a dyadic target interval X/2<N<=X, to have |D/h-(log_2 N)/8|>epsilon log_2 N a recipe must have |delta(P)+delta(R)-E sum|>=epsilon log_2 X-O(1). At each split its number is at most 2^k times the bounded-differences probability. Summing over k<=log_2 X, the k+1 splits and the fixed core bank gives O_epsilon(X^(1-c epsilon^2) (log X)^2) for an absolute c>0 (e.g. c=1/100 for large X, reducing the exponent to 0 for very large epsilon if desired by treating that case as empty or using a smaller epsilon). Therefore all but o(X) integers <=X admit NO legal recipe with such atypical logarithmic correction. In particular, if eventual occupancy were proved, almost every target's every legal recipe would have D=(h/8)log_2 N+o(log N) in this density sense, rather than only an O(log N) error. This gives a quantitative centered correction for analytic inverse attempts, but no exact occupancy, no uniform per-target bound, and no proof of Chan–Pak.

Three archive lenses: [corrected second-moment ledger](https://github.com/eliottcassidy2000/math/commit/28cdf1370da7f0bae639915852f031921e430b15), [parity-split resonance](https://github.com/eliottcassidy2000/math/blob/1b10419581589c2b2b4ab81a743302a7d2143979/agents/broadcast/MSG-2227-from-klein-2026-07-14-klein-s298-pushed-thm-744-pas.md), [rooted support-six coimage](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L54346-L54355). Peer [Collatz entropy bound](https://github.com/eliottcassidy2000/each-problem/commit/7aa092f66e09a6e2c7bf0454ff351cba435d39f7) likewise uses a literal height/length budget before counting words, but here the iid word bank is the counting source and no claim about actual orbit statistics follows.

Replay 65534 binary words through length15, comparing exact dyadic moments against the Walsh form.
```js
let checks=0,table=[];
const w=l=>l===1?-3/4:2**(-l-1);
for(let n=1;n<=15;n++){
let sum=0,sum2=0;
for(let x=0;x<2**n;x++){
 let v=0,d=0,prev=0;for(let i=n-1;i>=0;i--){let b=x>>i&1;if(b)d+=(1+v)/2-prev;v=(b+v)/2;prev=b}
 sum+=d;sum2+=d*d;checks++;
}
let mean=sum/2**n,vari=sum2/2**n-mean*mean;
let exact=n/8+2**(-n-2),v2=0;
for(let i=0;i<n;i++){let a=1/4;for(let j=0;j<n;j++)if(j!==i)a+=w(Math.abs(i-j))/4;v2+=a*a;}
for(let l=1;l<n;l++)v2+=(n-l)*w(l)**2/16;
if(Math.abs(mean-exact)>1e-12||Math.abs(vari-v2)>1e-11)throw Error([n,mean,exact,vari,v2]);
table.push({n,mean,vari});}
console.log({checks,table})
```
