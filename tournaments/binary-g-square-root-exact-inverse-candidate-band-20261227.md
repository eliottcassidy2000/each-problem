# Exact square-root inverse search for the binary g witness readout
2026-12-27.

For g(0)=1, g(2u+1)=g(u), g(2u)=g(u)+u+(u mod2), and fixed positive integers a,c, nonnegative b, define F(v)=a g(v)-b(1-(v mod2))+c(v+1). (Fixed rational coefficients reduce by clearing denominators.) The question here is finding ALL literal input witnesses for a target N in a fixed finite menu of such readouts, not whether all targets have witnesses, and not a new tournament operation.

**Theorem.** For every fixed triple (a,b,c), all nonnegative v with F(v)=N can be enumerated in O(sqrt(N+1) polylog(N+2)) bit operations and O(polylog(N+2)) working memory apart from output. A fixed finite menu multiplies the bound by its size. This is an exact arithmetic inverse, not a context-free selector or polynomial-in-bit-length algorithm.

First g can be evaluated left-to-right with two unbounded registers (x,G), initialized (0,1). On input bit d, update G<-G+(1-d)(x+(x mod2)), x<-2x+d. Induction gives 1<=g(v)<=v+1: odd v use previous g; for 2u with u odd, g(u)<=u, while with u even use g(u)<=u+1. Leading zeros do not change it.

Split v=Bp+s with B=2^k, 0<=s<B, k>=1, and let R_k(s) reverse exactly k bits (including padding). Let Z=[s<B/2] indicate leading suffix bit zero. Traversing the suffix and summing prefix contributions at zero bits gives the exact identity
g(Bp+s)=g(p)+g(s)-1+p(B-1-R_k(s))+(p mod2)Z.
Indeed before suffix bit j (MSB-first, j=1,...,k), the current prefix is 2^(j-1)p plus the shorter suffix prefix. The coefficients 2^(j-1) at zero bits sum to B-1-R_k(s). The only parity contribution different from evaluating g(s) starting at prefix zero is the initial p-parity when the first suffix bit is zero.

Now enumerate s and e=p mod2. Define
D_s=cB+a(B-1-R_k(s)) >=cB,
K_(s,e)=a(g(s)-1+e Z)+c(s+1)-b(1-(s mod2)).
Then exactly F(Bp+s)=D_s p+a g(p)+K_(s,e).
Set Y=N-K_(s,e)-a. If Y<0 there is no p. Otherwise the simple bounds 1<=g(p)<=p+1 force
ceil(Y/(D_s+a)) <= p <= floor(Y/D_s).
Only test integers of parity e in this interval by exact g. Its width <=aY/[D_s(D_s+a)] <= O((N+b+1)/B^2), since K>=-b. Choose B the first power of two >=sqrt(N+b+1), with k>=1. There are O(sqrt(N+1)) suffixes and O_(a,b,c)(1) prefix candidates per suffix; all numbers involved have O(log(N+2)) bits, with g and reversal evaluated in O(log N) register operations. Output may be streamed; no sort is necessary for correctness.

Replay (exact BigInt):
```js
function g(x){let p=0n,G=1n;for(let d of x.toString(2)){if(d==="0")G+=p+(p&1n);p=2n*p+BigInt(d)}return G}
function rev(x,k){let r=0n;for(let i=0;i<k;i++){r=2n*r+(x&1n);x>>=1n}return r}
function F(x,a,b,c){return a*g(x)-b*(1n-(x&1n))+c*(x+1n)}
function inverse(N,a,b,c){
 let k=1;while((1n<<BigInt(2*k))<N+b+1n)k++;
 let B=1n<<BigInt(k),out=[];
 for(let s=0n;s<B;s++){
  let D=c*B+a*(B-1n-rev(s,k));
  for(let e=0n;e<2n;e++){
   let K=a*(g(s)-1n+e*(s<B/2n?1n:0n))+c*(s+1n)-b*(1n-(s&1n)),Y=N-K-a;
   if(Y<0n)continue;
   let lo=(Y+D+a-1n)/(D+a),hi=Y/D;
   if((lo&1n)!==e)lo++;
   for(let p=lo;p<=hi;p+=2n){let x=p*B+s;if(F(x,a,b,c)===N)out.push(x)}
  }
 }
 return out.sort((a,b)=>a<b?-1:a>b?1:0) // sorting only for small test
}
let num=0;
for(let [a,b,c] of [[1n,0n,1n],[3n,8n,2n],[10n,5n,1n]])
 for(let N=0n;N<=2000n;N++){
  let expected=[];
  for(let x=0n;x<=(N+b)/c;x++)if(F(x,a,b,c)===N)expected.push(x);
  if(String(expected)!==String(inverse(N,a,b,c)))throw Error('inverse');
  num++
 }
console.log(num) // 6003
```
Additionally 8,128 padded suffix/prefix identities (p<32, 1<=k<=7, all s) checked exactly.

This is a meet-in-the-middle arithmetic candidate band: reversal of the low half enters the coefficient of the high half, and the residual g(p) has a uniformly bounded correction interval at that split. It supplies a computable exact selector for targets *that are in this readout image*, with no fixed pushdown language claim. Whether the image (or a larger physical grammar) covers an absolute interval, and whether the inverse can be made polynomial in bit length, remain separate questions.